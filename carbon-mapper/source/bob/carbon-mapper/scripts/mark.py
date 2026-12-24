"""Draws the matches onto the screenshot and saves an ordinary PNG. Uses only the standard library."""
import base64, json, pathlib, shutil, struct, subprocess, tempfile, zlib

LETTERS = {int(k): v for k, v in json.loads((pathlib.Path(__file__).resolve().parent / 'letters.json').read_text()).items()}
BLUE, AMBER = (15, 98, 254), (142, 106, 0)
LONGEST = 2400


def decode(data):
    """Pixels of an 8-bit PNG as (width, height, bytearray of RGB), or None if it is another kind of file."""
    if data[:8] != b'\x89PNG\r\n\x1a\n':
        return None
    w, h, depth, kind, _, _, laced = struct.unpack('>IIBBBBB', data[16:29])
    n = {0: 1, 2: 3, 3: 1, 4: 2, 6: 4}.get(kind)
    if depth != 8 or laced or not n:
        return None
    i, packed, colors = 8, [], b''
    while i + 8 <= len(data):
        size, name = struct.unpack('>I4s', data[i:i + 8])
        if name == b'IDAT':
            packed.append(data[i + 8:i + 8 + size])
        elif name == b'PLTE':
            colors = data[i + 8:i + 8 + size]
        i += 12 + size
    raw, step = zlib.decompress(b''.join(packed)), w * n
    out, before = bytearray(), bytearray(step)
    for y in range(h):
        at = y * (step + 1)
        how, row = raw[at], bytearray(raw[at + 1:at + 1 + step])
        if how == 1:
            for x in range(n, step):
                row[x] = (row[x] + row[x - n]) & 255
        elif how == 2:
            row = bytearray([(a + b) & 255 for a, b in zip(row, before)])
        elif how == 3:
            for x in range(step):
                row[x] = (row[x] + (((row[x - n] if x >= n else 0) + before[x]) >> 1)) & 255
        elif how == 4:
            for x in range(step):
                a, b, c = (row[x - n], before[x], before[x - n]) if x >= n else (0, before[x], 0)
                p, q, r = abs(b - c), abs(a - c), abs(a + b - c - c)
                row[x] = (row[x] + (a if p <= q and p <= r else b if q <= r else c)) & 255
        before = row
        out += row
    if kind == 2:
        return w, h, out
    rgb = bytearray(w * h * 3)
    for c in range(3):
        if kind == 3:
            rgb[c::3] = out.translate(bytes(colors[c::3].ljust(256, b'\0')))
        else:
            rgb[c::3] = out[c if kind == 6 else 0::n]
    return w, h, rgb


def load(path, w, h):
    """Read the screenshot. Other formats and very large pictures go through a converter that is already on the computer."""
    data = pathlib.Path(path).read_bytes()
    if max(w, h) <= LONGEST:
        found = decode(data)
        if found:
            return found
    with tempfile.TemporaryDirectory() as t:
        to, src = pathlib.Path(t) / 'x.png', str(pathlib.Path(path).resolve())
        tries = [['sips', '-s', 'format', 'png', *(['-Z', str(LONGEST)] if max(w, h) > LONGEST else []), src, '--out', str(to)]]
        tries += [[c, src, '-resize', f'{LONGEST}x{LONGEST}>', '-depth', '8', 'PNG32:' + str(to)] for c in ('magick', 'convert')]
        for t in tries:
            if shutil.which(t[0]):
                try:
                    subprocess.run(t, check=True, capture_output=True, timeout=60)
                    found = decode(to.read_bytes())
                except (OSError, subprocess.SubprocessError):
                    continue
                if found:
                    return found
        try:
            from PIL import Image
            im = Image.open(path).convert('RGB')
            im.thumbnail((LONGEST, LONGEST))
            return im.width, im.height, bytearray(im.tobytes())
        except Exception:
            pass
    return decode(data)


def draw(path, w, h, boxes, to):
    """boxes: [left, top, width, height, text, unsure]. Returns False if the screenshot could not be read."""
    found = load(path, w, h)
    if not found:
        return False
    W, H, px = found
    k = W / w
    letters = LETTERS[13 if W < 1100 else 18 if W < 2000 else 26]
    line = 2 if W < 2000 else 4

    def fill(l, t, r, b, color):
        l, t, r, b = max(0, l), max(0, t), min(W, r), min(H, b)
        for y in range(t, b) if r > l else ():
            px[(y * W + l) * 3:(y * W + r) * 3] = bytes(color) * (r - l)

    boxes = sorted(boxes, key=lambda b: -b[2] * b[3])
    names = []
    for l, t, bw, bh, text, unsure in boxes:
        l, t, r, b = round(l * k), round(t * k), round((l + bw) * k), round((t + bh) * k)
        color = AMBER if unsure else BLUE
        for box in ((l, t, r, t + line), (l, b - line, r, b), (l, t, l + line, b), (r - line, t, r, b)):
            fill(*box, color)
        names.append((l, t, r, b, text, color))
    taken = []
    for l, t, r, b, text, color in reversed(names):
        glyphs = [letters['g'].get(c, letters['g']['?']) for c in text]
        tw, th = sum(g[0] for g in glyphs) + 8, letters['h'] + 2
        fits = lambda x, y: x >= 0 and y >= 0 and x + tw <= W and y + th <= H and not any(x < c and a < x + tw and y < d and e < y + th for a, e, c, d in taken)
        spots = [(l, t - th), (r - tw, t - th), (l, b), (r - tw, b), (l, t), (r - tw, t), (r, t), (l - tw, t)]
        x, y = next((s for s in spots if fits(*s)), (max(0, min(l, W - tw)), max(0, min(t, H - th))))
        taken.append((x, y, x + tw, y + th))
        fill(x, y, x + tw, y + th, color)
        x += 4
        for gw, bits in glyphs:
            ink = base64.b64decode(bits)
            for i, v in enumerate(ink):
                gx, gy = x + i % gw, y + 1 + i // gw
                if v and 0 <= gx < W and 0 <= gy < H:
                    at = (gy * W + gx) * 3
                    for c in range(3):
                        px[at + c] += (255 - px[at + c]) * v // 255
            x += gw
    rows = b''.join(b'\0' + px[y * W * 3:(y + 1) * W * 3] for y in range(H))
    part = lambda n, d: struct.pack('>I', len(d)) + n + d + struct.pack('>I', zlib.crc32(n + d))
    pathlib.Path(to).write_bytes(b'\x89PNG\r\n\x1a\n' + part(b'IHDR', struct.pack('>IIBBBBB', W, H, 8, 2, 0, 0, 0)) + part(b'IDAT', zlib.compress(rows, 6)) + part(b'IEND', b''))
    return True
