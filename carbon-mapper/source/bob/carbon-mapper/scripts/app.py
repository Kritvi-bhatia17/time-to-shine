#!/usr/bin/env python3
"""The Carbon mapper website, running inside Bob. The page sends screenshots here and Bob reads them.

  python3 app.py start               start the page in the background and print how to open it
  python3 app.py next                wait for the next job from the page, then print what to do
  python3 app.py done <id> <file>    hand a finished mapping (JSON) back to the page
  python3 app.py stop                stop the page

Run it from the project folder. It listens on this computer only and sends nothing anywhere.
Uses only the standard library.
"""
import base64, hmac, http.server, json, os, pathlib, re, secrets, signal, subprocess, sys, time, urllib.parse, urllib.request

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from pack import check, group, mapped, size  # noqa: E402

PORT = int(os.environ.get('CARBON_MAPPER_PORT', '8765'))
URL = f'http://localhost:{PORT}/'
SITE = pathlib.Path(__file__).resolve().parent.parent / 'app'
DATA = pathlib.Path.cwd().resolve() / 'carbon-mapping'
JOBS, HISTORY, PULSE = DATA / 'jobs', DATA / 'history', DATA / 'jobs' / 'listening'
VERSION = 3
TYPES = {'.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css'}
SAFE = re.compile(r'^[a-z0-9]{4,40}$')
MAX_BODY = 60_000_000
CODE = pathlib.Path.home() / '.carbon-mapper-code'
FIGMA = ('read', 'result', 'cancel', 'lessons')  # what the Figma plugin may ask for


def figma_code():
    """A code that stays the same on this computer. The Figma plugin has to send it."""
    try:
        found = CODE.read_text().strip()
        if len(found) == 8:
            return found
    except OSError:
        pass
    found = ''.join(secrets.choice('ABCDEFGHJKMNPQRSTUVWXYZ23456789') for _ in range(8))
    CODE.write_text(found)
    CODE.chmod(0o600)
    return found


def write(path, value):
    """Write in one step, so nobody reads half a file."""
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_name(path.name + f'.{secrets.token_hex(4)}.tmp')
    tmp.write_text(json.dumps(value), encoding='utf-8')
    tmp.replace(path)


def read(path):
    try:
        return json.loads(path.read_text(encoding='utf-8'))
    except (OSError, ValueError):
        return None


def listening():
    try:
        return time.time() - PULSE.stat().st_mtime < 4
    except OSError:
        return False


class Page(http.server.BaseHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def send(self, status, body, kind='application/json'):
        if not isinstance(body, bytes):
            body = json.dumps(body).encode()
        self.send_response(status)
        self.send_header('content-type', kind + '; charset=utf-8')
        self.send_header('content-length', str(len(body)))
        self.send_header('cache-control', 'no-store')
        if self.headers.get('origin') == 'null' and self.path.startswith('/api/') and self.what() in FIGMA:
            self.send_header('access-control-allow-origin', 'null')
            self.send_header('access-control-allow-headers', 'content-type, x-carbon-mapper, x-carbon-code')
            self.send_header('access-control-allow-private-network', 'true')
        self.end_headers()
        self.wfile.write(body)

    def what(self):
        return self.path.split('?')[0].strip('/').removeprefix('api/').partition('/')[0]

    def local(self):
        """Only the page itself, or the Figma plugin with the right code, may talk to the server. Other websites may not."""
        host, origin = self.headers.get('host'), self.headers.get('origin')
        if host not in (f'localhost:{PORT}', f'127.0.0.1:{PORT}'):
            return False
        if origin in (None, f'http://{host}'):
            return True
        code = self.headers.get('x-carbon-code', '').encode()
        return origin == 'null' and self.path.startswith('/api/') and self.what() in FIGMA and hmac.compare_digest(code, figma_code().encode())

    def do_OPTIONS(self):
        self.send(200, {})

    def do_GET(self):
        if not self.local():
            return self.send(403, {})
        path = self.path.split('?')[0].strip('/')
        if path.startswith('api/'):
            if self.headers.get('x-carbon-mapper') != '1':
                return self.send(403, {})
            what, _, key = path[4:].partition('/')
            if what == 'ping':
                return self.send(200, {'folder': str(DATA), 'version': VERSION})
            if what == 'history' and not key:
                rows = [read(f) for f in HISTORY.glob('*.meta.json')]
                return self.send(200, [r for r in rows if r])
            if not SAFE.match(key):
                return self.send(404, {})
            if what == 'history':
                found = read(HISTORY / f'{key}.json')
                return self.send(200 if found else 404, found or {})
            if what == 'result':
                done = read(JOBS / f'{key}.result.json')
                return self.send(200, {'items': done, 'listening': listening() or (JOBS / f'{key}.taken').exists()})
            return self.send(404, {})
        if path == 'config.js':
            return self.send(200, b'window.CM_SERVER = ""; window.CM_BOB = true;', 'text/javascript')
        if path.startswith('view/'):
            name = urllib.parse.unquote(path[5:])
            kind = {'.html': 'text/html', '.png': 'image/png'}.get(pathlib.PurePath(name).suffix)
            f = DATA / name
            if not kind or '/' in name or '\\' in name or name.startswith('.') or f.is_symlink() or not f.is_file():
                return self.send(404, {})
            return self.send(200, f.read_bytes(), kind)
        path = path or 'index.html'
        f = SITE / path
        if '/' in path or f.suffix not in TYPES or not f.is_file():
            return self.send(404, {})
        self.send(200, f.read_bytes(), TYPES[f.suffix])

    def do_POST(self):
        if not self.local() or self.headers.get('x-carbon-mapper') != '1':
            return self.send(403, {})
        try:
            n = int(self.headers.get('content-length', 0))
            if not 0 < n <= MAX_BODY:
                return self.send(413, {})
            body = json.loads(self.rfile.read(n))
            what = self.path.strip('/').removeprefix('api/')
            if what == 'read':
                m = re.fullmatch(r'data:image/(png|jpeg|webp);base64,([A-Za-z0-9+/=]+)', body['image'])
                raw = base64.b64decode(m[2])
                w, h, kind = size(raw)
                key = f'{int(time.time())}{secrets.token_hex(3)}'
                shot = JOBS / f'{key}.{"jpg" if kind == "jpeg" else kind}'
                JOBS.mkdir(parents=True, exist_ok=True)
                shot.write_bytes(raw)
                write(JOBS / f'{key}.job.json', {'id': key, 'kind': 'read', 'image': str(shot), 'w': w, 'h': h})
                return self.send(200, {'id': key})
            if what == 'lessons':
                key = f'{int(time.time())}{secrets.token_hex(3)}'
                write(JOBS / f'{key}.job.json', {'id': key, 'kind': 'lessons', 'text': str(body['text'])[:20000]})
                return self.send(200, {'id': key})
            if what == 'cancel' and SAFE.match(body['id']):
                (JOBS / f'{body["id"]}.job.json').unlink(missing_ok=True)
                return self.send(200, {})
            if what == 'history' and SAFE.match(body['data']['id']) and body['meta']['id'] == body['data']['id']:
                write(HISTORY / f'{body["data"]["id"]}.json', body['data'])
                write(HISTORY / f'{body["data"]["id"]}.meta.json', body['meta'])
                return self.send(200, {})
            if what == 'forget' and SAFE.match(body['id']):
                for end in ('.json', '.meta.json'):
                    (HISTORY / f'{body["id"]}{end}').unlink(missing_ok=True)
                return self.send(200, {})
        except (SystemExit, KeyError, TypeError, ValueError):
            pass
        self.send(400, {})


def running():
    """The folder and version of the page that is open now, or None."""
    try:
        req = urllib.request.Request(URL + 'api/ping', headers={'x-carbon-mapper': '1'})
        with urllib.request.build_opener(urllib.request.ProxyHandler({})).open(req, timeout=2) as r:
            found = json.load(r)
            return found.get('folder'), found.get('version', 1)
    except (OSError, ValueError):
        return None


def stop():
    pid, now = JOBS / 'server.pid', running()
    if now and now[0] == str(DATA) and pid.exists():
        os.kill(int(pid.read_text()), signal.SIGTERM)
        for _ in range(20):
            if not running():
                break
            time.sleep(.1)
    pid.unlink(missing_ok=True)


def ensure():
    """Make sure the page is running for this project. Returns what is wrong, or nothing."""
    now = running()
    if now and now[0] == str(DATA) and now[1] < VERSION:
        stop()  # left over from before an update
        now = running()
    if now and now[0] != str(DATA):
        return f'The page is already open for another project ({now[0]}). Run "app.py stop" there first.'
    if not now:
        JOBS.mkdir(parents=True, exist_ok=True)
        extra = {'creationflags': 0x00000208} if os.name == 'nt' else {'start_new_session': True}
        p = subprocess.Popen([sys.executable, __file__, 'serve'], stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, **extra)
        (JOBS / 'server.pid').write_text(str(p.pid))
        for _ in range(40):
            if running():
                break
            time.sleep(.25)
        else:
            return f'The page did not start. Port {PORT} may be in use. Set CARBON_MAPPER_PORT to another number and try again.'
    keep = DATA / '.gitignore'
    if not keep.exists():
        keep.write_text('# Screenshots from the page stay on this computer\njobs/\nhistory/\nopen-in-bob.html\nlatest-mapped.png\n')
    return ''


def link(page):
    """An address that opens a mapped page in the browser, or nothing if it cannot be served."""
    try:
        return '' if page.parent != DATA or ensure() else f'{URL}view/{urllib.parse.quote(page.name)}'
    except OSError:
        return ''


def start():
    wrong = ensure()
    if wrong:
        sys.exit(wrong)
    DATA.joinpath('open-in-bob.html').write_text(f'<!DOCTYPE html><meta charset="utf-8"><title>Carbon component mapper</title><style>html,body,iframe{{margin:0;border:0;width:100%;height:100%;display:block}}</style><iframe src="{URL}" allow="clipboard-write" title="Carbon component mapper"></iframe>', encoding='utf-8')
    print(f'READY\nAddress: {URL}\nFile for Live Preview: {DATA / "open-in-bob.html"}\nFigma code: {figma_code()}')


def following(limit):
    JOBS.mkdir(parents=True, exist_ok=True)
    end = time.time() + limit
    while time.time() < end:
        PULSE.touch()
        for f in sorted(JOBS.glob('*.job.json')):
            job = read(f)
            if not job:
                continue
            f.unlink(missing_ok=True)
            if job['kind'] == 'lessons':
                return print('LESSONS\nThe person sent these corrections. Follow "Learn from corrections" in SKILL.md.\n\n' + job['text'])
            (JOBS / f'{job["id"]}.taken').touch()
            return print(f'READ\nid: {job["id"]}\nscreenshot: {job["image"]}\nsize: {job["w"]} x {job["h"]}\n\nLook at the screenshot, map it, write the JSON to {JOBS / (job["id"] + ".json")} and run:\npython3 {__file__} done {job["id"]} {JOBS / (job["id"] + ".json")}')
        time.sleep(1)
    print('WAITING\nNothing was submitted yet. Run "next" again.')


def done(key, file):
    shot = next((p for p in JOBS.glob(f'{key}.*') if p.suffix in ('.jpg', '.png', '.webp')), None) if SAFE.match(key) else None
    if not shot:
        sys.exit(f'There is no screenshot with the id {key}.')
    data = read(pathlib.Path(file))
    items = data.get('items') if isinstance(data, dict) else data
    if not isinstance(items, list) or not items:
        sys.exit('The file needs an "items" list with at least one element.')
    w, h, _ = size(shot.read_bytes())
    good, wrong = check(items, w, h)
    if wrong:
        sys.exit('Fix these and run again:\n- ' + '\n- '.join(wrong))
    write(JOBS / f'{key}.result.json', items)
    (JOBS / f'{key}.taken').unlink(missing_ok=True)
    picture = DATA / 'latest-mapped.png'
    made = mapped(shot, w, h, group(good), picture)
    print(f'DONE\n{len(items)} elements are now on the page.' + (f'\nPICTURE: {picture}' if made else '') + '\nRun "next" to wait for the next screenshot.')


def main():
    a = sys.argv[1:]
    if a == ['start']:
        start()
    elif a == ['serve']:
        http.server.ThreadingHTTPServer(('127.0.0.1', PORT), Page).serve_forever()
    elif a and a[0] == 'next':
        following(int(a[1]) if len(a) > 1 else 90)
    elif len(a) == 3 and a[0] == 'done':
        done(a[1], a[2])
    elif a == ['stop']:
        stop()
        print('STOPPED')
    else:
        sys.exit(__doc__)


if __name__ == '__main__':
    main()
