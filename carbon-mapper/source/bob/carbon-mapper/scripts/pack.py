#!/usr/bin/env python3
"""Checks a mapping, then writes these files next to it:
  -mapped.png the screenshot with every match drawn on it, an ordinary picture
  .html       the same as a page you can zoom and click
  .md         a summary table
  .scan.json  mapping plus screenshot, only needed to edit it on the website

Usage: python3 pack.py mapping.json [screenshot.png|jpg|webp]
Uses only the standard library. Nothing is sent anywhere.
"""
import base64, html, json, os, pathlib, struct, subprocess, sys, urllib.parse, webbrowser

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from mark import draw  # noqa: E402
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


PAGE = '''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>@NAME@: Carbon mapping</title><style>
*{box-sizing:border-box}body{margin:0;font:16px/1.45 "IBM Plex Sans",Helvetica,Arial,sans-serif;color:#161616;background:#fff}header{background:#161616;color:#fff;padding:14px 24px;font-weight:600}
main{display:grid;grid-template-columns:minmax(0,1fr) 360px;gap:24px;padding:20px 24px}@media(max-width:900px){main{grid-template-columns:minmax(0,1fr)}}
.bar{display:flex;gap:4px;margin-bottom:8px}button{font:inherit;cursor:pointer;border:0;background:#f4f4f4;color:inherit;min-height:44px;padding:0 16px}button:hover{background:#e0e0e0}:focus-visible{outline:2px solid #0f62fe;outline-offset:-2px}
.v{overflow:auto;border:1px solid #e0e0e0;max-height:calc(100vh - 150px)}.s{position:relative}.s img{display:block;width:100%}
.b{position:absolute;border:2px solid var(--c);background:none;padding:0;min-height:0}.b:hover,.b.on{background:color-mix(in srgb,var(--c) 22%,transparent);z-index:9999!important}.b span{position:absolute;right:-2px;top:-2px;transform:translateY(-60%);background:var(--c);color:#fff;font:600 12px/18px Helvetica,Arial,sans-serif;padding:0 5px;white-space:nowrap}.b.sm span{right:auto;left:100%;transform:none}.b.sm.end span{left:auto;right:100%}.b.top span{transform:none}.bare .b span{display:none}
.r{width:100%;display:grid;grid-template-columns:28px 1fr;gap:12px;text-align:left;background:none;border-bottom:1px solid #e0e0e0;padding:12px 4px;align-items:start}.r.on{background:#edf5ff}.r i{font-style:normal;background:var(--c);color:#fff;font-weight:600;font-size:13px;text-align:center;line-height:24px}.r b{display:block}.r small{color:#525252;font-size:14px}p{margin:0 0 10px;color:#525252;font-size:14px}</style></head><body><header>@NAME@</header><main><div><div class="bar"><button id="o" aria-label="Zoom out">−</button><button id="i" aria-label="Zoom in">+</button><button id="f">Fit</button><button id="n" style="margin-left:auto">Hide names</button></div><div class="v"><div class="s">@IMG@@BOXES@</div></div></div><div><p>Blue is a confident match. Brown needs checking. Click one to find it on the image. To change a match, tell Bob in the chat.</p>@ROWS@</div></main><script>
const v=document.querySelector('.v'),s=document.querySelector('.s'),$=i=>document.getElementById(i);let z=1;const zoom=n=>{z=Math.max(1,Math.min(5,n));s.style.width=z*100+'%'};$('o').onclick=()=>zoom(z-.5);$('i').onclick=()=>zoom(z+.5);$('f').onclick=()=>zoom(1);$('n').onclick=e=>{e.target.textContent=v.classList.toggle('bare')?'Show names':'Hide names'};
document.onclick=e=>{const t=e.target.closest('[data-g]');if(!t)return;document.querySelectorAll('.on').forEach(x=>x.classList.remove('on'));document.querySelectorAll('[data-g="'+t.dataset.g+'"]').forEach(x=>x.classList.add('on'));const row=t.classList.contains('r'),x=document.querySelector((row?'.b':'.r')+'[data-g="'+t.dataset.g+'"]');if(x)x.scrollIntoView({block:'nearest',inline:'nearest',behavior:'smooth'})};
</script></body></html>'''


def check(items, w, h):
    """Clean items with pixel boxes, and a list of problems."""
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
        if w:
            ok = isinstance(b, list) and len(b) == 4 and all(isinstance(v, (int, float)) for v in b)
            if not ok or min(b) < 0 or b[2] <= 0 or b[3] <= 0 or b[0] + b[2] > 1010 or b[1] + b[3] > 1010:
                wrong.append(f'{where}: box must be [left, top, width, height] in thousandths of the image')
                continue
            new['box'] = [round(b[0] * w / 1000), round(b[1] * h / 1000), round(b[2] * w / 1000), round(b[3] * h / 1000)]
        out.append(new)
    return out, wrong


def picture(name, img, w, h, groups):
    e = lambda t: html.escape(str(t), quote=True)
    color = lambda low: '--c:' + ('#8e6a00' if low else '#0f62fe')
    boxes, rows = [], []
    for n, (i, g) in enumerate(groups, 1):
        title, low = CATALOG[i]['name'], [x for x in g if x['conf'] < 75]
        for x in g:
            l, t, bw, bh = x['box']
            size_class = (' sm' if bw < w * .05 else '') + (' end' if l > w * .82 else '') + (' top' if t < h * .02 else '')
            boxes.append((bw * bh, f'<button class="b{size_class}" data-g="{n}" title="{e(title)}: {e(x["label"] or x["from"])}" style="{color(x["conf"] < 75)};left:{l / w:.3%};top:{t / h:.3%};width:{bw / w:.3%};height:{bh / h:.3%}"><span>{n} {e(title)}</span></button>'))
        labels = ', '.join(dict.fromkeys(str(x['label'] or x['from']) for x in g))
        alts = ', '.join(dict.fromkeys(CATALOG[a]['name'] for x in low for a in x['alts']))
        rows.append(f'<button class="r" data-g="{n}" style="{color(bool(low))}"><i>{n}</i><span><b>{e(title)}{" × " + str(len(g)) if len(g) > 1 else ""}</b><small>{e(labels[:140])}{"<br>Check: could be " + e(alts) if alts else ""}</small></span></button>')
    boxes = ''.join(b for _, b in sorted(boxes, key=lambda b: -b[0]))
    out = PAGE
    for k, v in {'@NAME@': e(name), '@BOXES@': boxes, '@ROWS@': ''.join(rows), '@IMG@': f'<img src="{img}" alt="{e(name)}">'}.items():
        out = out.replace(k, v)
    return out


def group(items):
    """Matches gathered by component, in alphabetical order. The position is the number on the picture."""
    groups = {}
    for it in items:
        groups.setdefault(it['id'], []).append(it)
    return sorted(groups.items(), key=lambda x: CATALOG[x[0]]['name'].lower())


def mapped(screenshot, w, h, ordered, to):
    """Save the screenshot with every match drawn on it. Returns False if this file type cannot be drawn on."""
    try:
        return draw(screenshot, w, h, [[*x['box'], f"{n} {CATALOG[i]['name']}", x['conf'] < 75] for n, (i, g) in enumerate(ordered, 1) for x in g], to)
    except Exception:
        return False


def show(picture, page):
    """Open the picture in the editor this runs in, or the page in the browser. Returns where it was sent."""
    if os.environ.get('CARBON_MAPPER_QUIET'):
        return ''
    app = os.environ.get('__CFBundleIdentifier', '')
    inside = os.environ.get('TERM_PROGRAM') == 'vscode' or any(k.startswith('VSCODE_') for k in os.environ)
    if picture and sys.platform == 'darwin' and app and inside and not app.startswith('com.apple.'):
        try:
            if subprocess.run(['open', '-b', app, str(picture)], capture_output=True, timeout=15).returncode == 0:
                return 'sent to a tab in this editor'
        except (OSError, subprocess.SubprocessError):
            pass
    try:
        return 'the page was sent to the browser' if webbrowser.open(page.as_uri()) else ''
    except Exception:
        return ''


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
    elif any(isinstance(it, dict) and it.get('box') for it in items):
        sys.exit('STOP: no screenshot file was given, so there is no picture to show. Do not send only the table.\n'
                 'Find the screenshot on disk and run again with its path. If you cannot find it, ask the person to drag it into the project folder and tell you its name.')
    out, wrong = check(items, w, h)
    if wrong:
        sys.exit('Fix these and run again:\n- ' + '\n- '.join(wrong))
    name = str(data.get('name') or src.stem)
    page = {'name': name, 'kind': 'shot' if img else 'code', 'w': w, 'h': h, 'items': out, 'unknown': {}}
    if img:
        page['img'] = img
    scan = src.with_name(src.stem + '.scan.json')
    scan.write_text(json.dumps({'tool': 'carbon-mapper', 'version': 1, 'pages': [page]}))
    ordered = group(out)
    cell = lambda s: str(s).replace('|', '\\|').replace('\n', ' ')
    rows = ['| No. | Carbon component | Uses | In the product | To check |', '|---|---|---|---|---|']
    for n, (i, g) in enumerate(ordered, 1):
        c, low = CATALOG[i], [x for x in g if x['conf'] < 75]
        labels = ', '.join(dict.fromkeys(x['label'] or x['from'] for x in g if x['label'] or x['from']))
        alts = ', '.join(dict.fromkeys(CATALOG[a]['name'] for x in low for a in x['alts']))
        rows.append(f"| {n} | {cell(c['name'])}{'' if c['package'] == '@carbon/react' else ' (' + (c['package'] or 'not in core Carbon') + ')'} | {len(g)} | {cell(labels)[:120]} | {('Could be ' + alts) if alts else 'Yes' if low else ''} |")
    md = src.with_name(src.stem + '.md')
    shot = src.with_name(src.stem + '-mapped.png').resolve()
    made = bool(img) and mapped(sys.argv[2], w, h, ordered, shot)
    md.write_text(f'# {name}: Carbon mapping\n\n' + (f'![Screenshot with every match marked]({urllib.parse.quote(shot.name)})\n\n' if made else '') + '\n'.join(rows) + '\n', encoding='utf-8')
    print(f'{len(out)} elements, {len(ordered)} components.\nSummary: {md}')
    if img:
        view = src.with_name(src.stem + '.html').resolve()
        view.write_text(picture(name, img, w, h, ordered), encoding='utf-8')
        from app import link
        address = link(view) or view.as_uri()
        opened = show(shot if made else None, view)
        try:
            place = shot.relative_to(pathlib.Path.cwd().resolve()).as_posix()
        except ValueError:
            place = str(shot)
        say = ['REPLY WITH EVERYTHING BELOW THIS LINE, WITH BOTH LINKS:', '']
        if made:
            say += [f'**Mapped image:** [{shot.name}]({urllib.parse.quote(place)})', '']
        say += [f'**Interactive version (zoom and click):** [{address}]({address})', '', *rows]
        print(f'Opened: {opened or "nothing"}\n\n' + '\n'.join(say))


if __name__ == '__main__':
    main()
