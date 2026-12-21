# World Labs Atlas API helper (docs: https://docs.atlas.worldlabs.ai). The cloud proxy adds the key; nothing here holds one.
# As a module: run(task, body, outdir) submits one PAID task, waits, saves operation.json and downloads every output.
#   python3 tools/atlas.py resume <operation id> <outdir>    picks up a task that is still running (never submit it twice)
# Every submission is appended to hero/atlas/calls.jsonl (what, when, id).
import base64, hashlib, json, os, sys, time, urllib.error, urllib.request
API = 'https://api.atlas.worldlabs.ai/api/v2'
LOG = os.path.join(os.path.dirname(__file__), '../hero/atlas/calls.jsonl')

def call(path, body=None, headers=None, tries=6):
    for i in range(tries):
        req = urllib.request.Request(API + path, data=None if body is None else json.dumps(body).encode(),
                                     headers={'Content-Type': 'application/json', **(headers or {})}, method='GET' if body is None else 'POST')
        try:
            with urllib.request.urlopen(req, timeout=120) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            msg = e.read().decode()[:1500]
            if e.code in (404, 429, 500, 502, 503, 504) and i < tries - 1:   # retried with the same idempotency key: no double charge
                time.sleep(float(e.headers.get('Retry-After') or 4 * (i + 1))); continue
            raise SystemExit(f'HTTP {e.code} {path}: {msg}')
        except (urllib.error.URLError, TimeoutError):
            if i == tries - 1: raise
            time.sleep(5)

def upload(path):   # local file -> asset id (inline, under 10 MiB)
    a = call('/assets', {'asset': {'displayName': os.path.basename(path), 'base64': base64.b64encode(open(path, 'rb').read()).decode()}})
    return (a.get('asset') or a).get('id') or (a.get('asset') or a).get('assetId')

def fetch(node, outdir, name=''):   # download every {assetId,url} in a response, named by its place in it
    if isinstance(node, dict):
        if node.get('url') and node.get('assetId'):
            p = os.path.join(outdir, name); urllib.request.urlretrieve(node['url'], p); b = open(p, 'rb').read(4)   # links carry no extension: name by content
            ext = {b'\x89PNG': '.png', b'v/1\x01': '.exr', b'glTF': '.glb', b'RIFF': '.webp'}.get(b, '.jpg' if b[:2] == b'\xff\xd8' else '.spz' if b[:2] == b'\x1f\x8b' or b == b'NGSP' else '.bin')
            os.rename(p, p + ext); p += ext; node['file'] = os.path.basename(p); node.pop('url')
        else:
            for k, v in node.items(): fetch(v, outdir, f'{name}_{k}'.strip('_'))
    elif isinstance(node, list):
        for i, v in enumerate(node): fetch(v, outdir, f'{name}{i:02d}')

def wait(op, outdir, t0=None):
    t0 = t0 or time.time(); os.makedirs(outdir, exist_ok=True)
    while True:
        o = call(f'/operations/{op}')
        if o.get('done'): break
        time.sleep(6)
    if o.get('error'): json.dump(o, open(outdir + '/operation.json', 'w'), indent=1); raise SystemExit(f'task failed (free): {json.dumps(o["error"])[:800]}')
    fetch(o['response'], outdir)
    json.dump({k: o[k] for k in ('id', 'metadata', 'response') if k in o}, open(outdir + '/operation.json', 'w'), indent=1)
    print(f'{outdir}: done in {time.time() - t0:.0f} s', flush=True); return o['response']

def run(task, body, outdir, note=''):
    key = hashlib.sha256((task + outdir + json.dumps(body, sort_keys=True)).encode()).hexdigest()[:40]
    t0 = time.time(); o = call(f'/tasks:{task}', body, {'Idempotency-Key': key})
    open(LOG, 'a').write(json.dumps({'at': time.strftime('%F %T'), 'task': task, 'id': o['id'], 'out': os.path.relpath(outdir), 'note': note}) + '\n')
    print('submitted', task, o['id'], flush=True)
    return wait(o['id'], outdir, t0)

if __name__ == '__main__' and sys.argv[1:2] == ['resume']: wait(sys.argv[2], sys.argv[3])
