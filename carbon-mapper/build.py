"""Copies core.js into the extension and Figma plugin, rebuilds kit.json, and stamps the scripts
in index.html with a version so browsers never mix old and new files. Run before every push."""
import hashlib, json, pathlib, re
R = pathlib.Path(__file__).parent
core = (R / 'core.js').read_text()
(R / 'source/extension/core.js').write_text(core)
ui = R / 'source/figma/ui.html'
safe = core.replace('</script', '<\\/script')
ui.write_text(re.sub(r'(<script>)/\* Carbon mapper core.*?(</script>)', lambda m: m[1] + safe + m[2], ui.read_text(), count=1, flags=re.S))
kit = []
for name, files in {'extension': ['manifest.json', 'background.js', 'core.js', 'panel.js', 'README.md'], 'figma': ['manifest.json', 'code.js', 'ui.html', 'README.md']}.items():
    kit += [{'kit': name, 'name': f, 'text': (R / 'source' / name / f).read_text()} for f in files]
bob = R / 'source/bob/carbon-mapper'
(bob / 'app').mkdir(exist_ok=True)
for f in ['index.html', 'app.js', 'core.js', 'reader.js', 'sample.js']:
    (bob / 'app' / f).write_text(re.sub(r'\.js\?v=\w+', '.js', (R / f).read_text()))
kit += [{'kit': 'bob', 'name': str(f.relative_to(bob)), 'text': f.read_text()} for f in sorted(bob.rglob('*')) if f.is_file() and '__pycache__' not in f.parts]
(R / 'kit.json').write_text('[\n' + ',\n'.join(json.dumps(k) for k in kit) + '\n]')
v = hashlib.sha1(b''.join((R / f).read_bytes() for f in ['core.js', 'reader.js', 'sample.js', 'app.js', 'config.js'])).hexdigest()[:8]
page = R / 'index.html'
page.write_text(re.sub(r'src="(core|reader|sample|app|config)\.js(\?v=\w+)?"', lambda m: f'src="{m[1]}.js?v={v}"', page.read_text()))
