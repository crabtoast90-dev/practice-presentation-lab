# Paid fal calls for the squad night (registry-operation.html), with a COSTS.md line per call and a hard stop at this build's own $20 cap.   python3 -I tools/registry-operation/gen.py jobs.json
# A job: {"ep": "...", "input": {...}, "out": "hero/spies/x", "note": "what it is", "max": 0.2}   "file:<path>" in the input is sent inline. "max" is the most the call can cost.
import base64, json, mimetypes, os, sys, threading, time, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor
LEDGER, STOP, BEFORE = 'hero/registry-operation/calls.jsonl', 20.0, 0
lock = threading.Lock(); held = [0.0]
PER_SEC = {'minimax/h3-max-turbo/image-to-video': {'480P': .025, '768P': .04, '1080P': .08}, 'minimax/h3-max/image-to-video': {'768P': .08, '1080P': .16}, 'meta/muse-video-2/image-to-video': {'720p': .08}, 'kling/v4.5-preview/image-to-video': {'480p': .066, '1080p': .246}}
FLAT = {'google/lyria-3.5': .10}


def inline(v):
    if isinstance(v, str) and v.startswith('file:'): return f'data:{mimetypes.guess_type(v[5:])[0]};base64,' + base64.b64encode(open(v[5:], 'rb').read()).decode()
    if isinstance(v, dict): return {k: inline(x) for k, x in v.items()}
    return [inline(x) for x in v] if isinstance(v, list) else v


def call(url, body=None):
    req = urllib.request.Request(url, data=json.dumps(body).encode() if body else None, headers={'Content-Type': 'application/json'}, method='POST' if body else 'GET')
    with urllib.request.urlopen(req, timeout=300) as r: return json.load(r), dict(r.headers)


def spent(): return sum(json.loads(l)['usd'] for l in open(LEDGER)) if os.path.exists(LEDGER) else 0


def log(row):
    with open(LEDGER, 'a') as f: f.write(json.dumps(row) + '\n')
    n, t = sum(1 for _ in open(LEDGER)), spent(); L = open('COSTS.md').read().split('\n'); i = max(k for k, l in enumerate(L) if l.startswith('2026-')) + 1
    L.insert(i, f"{time.strftime('%Y-%m-%d')} | fal | Registry operation, call {n}: {row['note']} ({row['ep']}) | ${row['usd']:.3f} | this build ${t:.2f} of $20"); open('COSTS.md', 'w').write('\n'.join(L))


def media(o):
    if isinstance(o, dict):
        if isinstance(o.get('url'), str): yield o['url']
        else:
            for v in o.values(): yield from media(v)
    elif isinstance(o, list):
        for v in o: yield from media(v)


def run(j):
    t0, ep, inp = time.time(), j['ep'], j['input']; most = j['max']
    if ep in PER_SEC: most = PER_SEC[ep][inp['resolution']] * inp['duration']
    if ep in FLAT: most = FLAT[ep]
    if most > 2: return j['out'] + ' NOT SENT: over $2'
    with lock:
        if spent() + held[0] + most > STOP: return j['out'] + ' NOT SENT: the budget is used up'
        held[0] += most
    try:
        sub, _ = call('https://queue.fal.run/' + ep, inline(inp)); st = {}
        while st.get('status') != 'COMPLETED':
            if time.time() - t0 > 1500: raise TimeoutError
            time.sleep(4); st, _ = call(sub['status_url'])
        res, h = call(sub['response_url']); units = next((v for k, v in h.items() if k.lower() == 'x-fal-billable-units'), None)
        usd = most if ep in PER_SEC or ep in FLAT else float(units) if units and ('nano-banana-3' in ep or 'gpt-image' in ep) else float(units) / 100 if units and ep.startswith('tripo3d/') else j['max']      # tripo's units are cents
        with lock: log(dict(out=j['out'], ep=ep, note=j['note'], usd=usd, units=units, secs=round(time.time() - t0), server=(st.get('metrics') or {}).get('inference_time')))
        json.dump(res, open(j['out'] + '.result.json', 'w')); saved = []
        for i, u in enumerate(media(res)):
            p = j['out'] + (f'-{i + 1}' if i else '') + (os.path.splitext(u.split('?')[0])[1] or '.bin'); urllib.request.urlretrieve(u, p); same = [q for q in saved if open(q, 'rb').read() == open(p, 'rb').read()]; saved.append(p) if not same else os.remove(p)      # tripo sends the same model three times
        return f"{' '.join(saved)} ${usd:.3f} units={units} {round(time.time() - t0)}s"
    except urllib.error.HTTPError as e: return f"{j['out']} FAILED {e.code} {e.read().decode()[:400]}"
    except Exception as e: return f"{j['out']} FAILED {type(e).__name__} {e}"
    finally:
        with lock: held[0] -= most


with ThreadPoolExecutor(12) as ex:
    for r in ex.map(run, json.load(open(sys.argv[1]))): print(r, flush=True)
print(f'spent ${spent():.2f} of ${STOP}')
