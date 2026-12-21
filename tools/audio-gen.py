# Paid audio calls on fal, several at once: submit, wait, save the result JSON and the audio file.
#   python3 -I tools/audio-gen.py <endpoint> <jobs.json> <out-dir>
# jobs.json: [{"name": "palm_strike-1", "input": {...}}, ...]. A job whose audio file already exists is skipped.
# FAL_KEY is injected by the cloud proxy.
import json, os, sys, time, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor

ep, jobs_path, out = sys.argv[1:4]
os.makedirs(out, exist_ok=True)
auth = {'Authorization': f'Key {os.environ["FAL_KEY"]}'} if os.environ.get('FAL_KEY') else {}


def call(url, body=None):
    req = urllib.request.Request(url, data=json.dumps(body).encode() if body is not None else None,
                                 headers={'Content-Type': 'application/json', **auth}, method='POST' if body is not None else 'GET')
    with urllib.request.urlopen(req, timeout=120) as r:
        return json.load(r)


def run(job):
    name = job['name']
    if any(f.startswith(name + '.') and not f.endswith('.json') for f in os.listdir(out)):
        return f'{name}: already there'
    try:
        sub = call(f'https://queue.fal.run/{ep}', job['input'])
    except urllib.error.HTTPError as e:
        return f'{name}: rejected {e.code} {e.read().decode()[:300]}'
    t0 = time.time()
    while True:
        s = call(sub['status_url']).get('status')
        if s == 'COMPLETED':
            break
        if time.time() - t0 > 900:
            return f'{name}: timed out ({sub.get("request_id")})'
        time.sleep(4)
    try:
        res = call(sub['response_url'])
    except urllib.error.HTTPError as e:
        return f'{name}: failed {e.code} {e.read().decode()[:300]}'
    json.dump(res, open(f'{out}/{name}.json', 'w'), indent=1)
    a = res.get('audio') or (res.get('audio_file') if isinstance(res.get('audio_file'), dict) else None)
    if not a:
        return f'{name}: no audio in result'
    ext = os.path.splitext(a['url'].split('?')[0])[1] or '.mp3'
    urllib.request.urlretrieve(a['url'], f'{out}/{name}{ext}')
    return f'{name}: saved in {time.time() - t0:.0f} s'


jobs = json.load(open(jobs_path))
with ThreadPoolExecutor(6) as ex:
    for line in ex.map(run, jobs):
        print(line, flush=True)
