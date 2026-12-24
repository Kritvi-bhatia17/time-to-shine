#!/usr/bin/env python3
"""Checks a mapping, then writes a .scan.json (mapping plus screenshot, to open on the site) and a .md summary.

Usage: python3 pack.py mapping.json [screenshot.png|jpg|webp]
Uses only the standard library. Nothing is sent anywhere.
"""
import base64, json, pathlib, struct, sys

HERE = pathlib.Path(__file__).resolve().parent
CATALOG = json.loads((HERE.parent / 'references' / 'catalog.json').read_text())


def size(data):
    """Width, height and type of a PNG, JPEG or WebP."""
    if data[:8] == b'\x89PNG\r\n\x1a\n':
        return (*struct.unpack('>II', data[16:24]), 'png')
    if data[:2] == b'\xff\xd8':
        i = 2
        while i < len(data) - 9:
            if data[i] != 0xFF:
                i += 1
                continue
            m = data[i + 1]
            if 0xC0 <= m <= 0xCF and m not in (0xC4, 0xC8, 0xCC):
                h, w = struct.unpack('>HH', data[i + 5:i + 9])
                return w, h, 'jpeg'
            if m == 0xFF:
                i += 1
            elif m == 0x01 or 0xD0 <= m <= 0xD9:
                i += 2
            else:
                i += 2 + struct.unpack('>H', data[i + 2:i + 4])[0]
    if data[:4] == b'RIFF' and data[8:12] == b'WEBP':
        k = data[12:16]
        if k == b'VP8X':
            return 1 + int.from_bytes(data[24:27], 'little'), 1 + int.from_bytes(data[27:30], 'little'), 'webp'
        if k == b'VP8 ':
            return struct.unpack('<H', data[26:28])[0] & 0x3FFF, struct.unpack('<H', data[28:30])[0] & 0x3FFF, 'webp'
        if k == b'VP8L':
            b = int.from_bytes(data[21:25], 'little')
            return (b & 0x3FFF) + 1, ((b >> 14) & 0x3FFF) + 1, 'webp'
    sys.exit('The screenshot must be a PNG, JPEG or WebP file.')


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    src = pathlib.Path(sys.argv[1])
    try:
        data = json.loads(src.read_text())
    except (OSError, ValueError) as e:
        sys.exit(f'Could not read {src}: {e}')
    items = data.get('items') if isinstance(data, dict) else None
    if not isinstance(items, list) or not items:
        sys.exit('The file needs an "items" list with at least one element.')
    w = h = 0
    img = ''
    if len(sys.argv) > 2:
        raw = pathlib.Path(sys.argv[2]).read_bytes()
        w, h, kind = size(raw)
        if len(raw) > 12_000_000:
            sys.exit('The screenshot is over 12 MB. Save a smaller copy and try again.')
        img = f'data:image/{kind};base64,' + base64.b64encode(raw).decode()
    wrong, out = [], []
    for n, it in enumerate(items, 1):
        where = f'item {n} ({it.get("label") or it.get("from") or "no label"})' if isinstance(it, dict) else f'item {n}'
        if not isinstance(it, dict) or it.get('id') not in CATALOG:
            wrong.append(f'{where}: id is not in references/catalog.md')
            continue
        new = {k: it.get(k, d) for k, d in {'id': '', 'kind': '', 'from': '', 'label': '', 'why': [], 'alts': [], 'where': ''}.items()}
        new['conf'] = it.get('conf', 60)
        bad = [a for a in new['alts'] if a not in CATALOG]
        if bad:
            wrong.append(f'{where}: unknown alts {", ".join(map(str, bad))}')
        b = it.get('box')
        if img:
            ok = isinstance(b, list) and len(b) == 4 and all(isinstance(v, (int, float)) for v in b)
            if not ok or min(b) < 0 or b[2] <= 0 or b[3] <= 0 or b[0] + b[2] > 1010 or b[1] + b[3] > 1010:
                wrong.append(f'{where}: box must be [left, top, width, height] in thousandths of the image')
                continue
            new['box'] = [round(b[0] * w / 1000), round(b[1] * h / 1000), round(b[2] * w / 1000), round(b[3] * h / 1000)]
        out.append(new)
    if wrong:
        sys.exit('Fix these and run again:\n- ' + '\n- '.join(wrong))
    name = str(data.get('name') or src.stem)
    page = {'name': name, 'kind': 'shot' if img else 'code', 'w': w, 'h': h, 'items': out, 'unknown': {}}
    if img:
        page['img'] = img
    scan = src.with_name(src.stem + '.scan.json')
    scan.write_text(json.dumps({'tool': 'carbon-mapper', 'version': 1, 'pages': [page]}))
    groups = {}
    for it in out:
        groups.setdefault(it['id'], []).append(it)
    cell = lambda s: str(s).replace('|', '\\|').replace('\n', ' ')
    rows = ['| Carbon component | Uses | In the product | To check |', '|---|---|---|---|']
    for i, g in sorted(groups.items(), key=lambda x: -len(x[1])):
        c, low = CATALOG[i], [x for x in g if x['conf'] < 75]
        labels = ', '.join(dict.fromkeys(x['label'] or x['from'] for x in g if x['label'] or x['from']))
        alts = ', '.join(dict.fromkeys(CATALOG[a]['name'] for x in low for a in x['alts']))
        rows.append(f"| {cell(c['name'])}{'' if c['package'] == '@carbon/react' else ' (' + (c['package'] or 'not in core Carbon') + ')'} | {len(g)} | {cell(labels)[:120]} | {('Could be ' + alts) if alts else 'Yes' if low else ''} |")
    md = src.with_name(src.stem + '.md')
    md.write_text(f'# {name}: Carbon mapping\n\n' + '\n'.join(rows) + '\n')
    print(f'{len(out)} elements, {len(groups)} components.\nCheck on the image: {scan}\nSummary: {md}')


if __name__ == '__main__':
    main()
