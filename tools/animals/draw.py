# Animal test: tools/sprites/draw.py's paid image calls, plus a COSTS.md line per call, a hard stop at the budget, and a job may name its own endpoint.
#   python3 -I tools/animals/draw.py jobs.json      jobs: [{"out": "path-without-ext", "note": "...", "input": {...}, "ep": "optional"}]
import base64, json, mimetypes, os, sys, threading, time, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor
EP, LEDGER, STOP, BEFORE = 'google/nano-banana-3/edit', 'hero/animals/calls.jsonl', 8.0, 21.54
lock = threading.Lock()


def inline(v):
    if isinstance(v, str) and v.startswith('file:'): return f'data:{mimetypes.guess_type(v[5:])[0]};base64,' + base64.b64encode(open(v[5:], 'rb').read()).decode()
    return [inline(x) for x in v] if isinstance(v, list) else v


def call(url, body=None):
    req = urllib.request.Request(url, data=json.dumps(body).encode() if body else None, headers={'Content-Type': 'application/json'}, method='POST' if body else 'GET')
    with urllib.request.urlopen(req, timeout=180) as r: return json.load(r), dict(r.headers)


def spent(): return sum(json.loads(l)['usd'] or 0.15 for l in open(LEDGER)) if os.path.exists(LEDGER) else 0


def log(row):
    with lock:
        with open(LEDGER, 'a') as f: f.write(json.dumps(row) + '\n')
        n, t = sum(1 for _ in open(LEDGER)), spent(); L = open('COSTS.md').read().split('\n'); i = max(k for k, l in enumerate(L) if l.startswith('2026-')) + 1
        L.insert(i, f"{time.strftime('%Y-%m-%d')} | fal | Animal test, call {n}: {row['note']} (Nano Banana 3) | ${row['usd'] or 0:.3f} | this test ${t:.2f} · fal ~${BEFORE + t:.2f}"); open('COSTS.md', 'w').write('\n'.join(L))


def run(job):
    t0 = time.time()
    try:
        if spent() > STOP: return job['out'] + ' NOT SENT: $8 reached, ask Brian'
        sub, _ = call(f"https://queue.fal.run/{job.get('ep', EP)}", {k: inline(v) for k, v in job['input'].items()})
        while True:
            st, _ = call(sub['status_url'])
            if st['status'] == 'COMPLETED': break
            if time.time() - t0 > 900: return job['out'] + ' TIMEOUT'
            time.sleep(3)
        res, h = call(sub['response_url'])
    except urllib.error.HTTPError as e: return f'{job["out"]} FAILED {e.code} {e.read().decode()[:300]}'
    urllib.request.urlretrieve(res['images'][0]['url'], job['out'] + '.png')
    units = next((v for k, v in h.items() if k.lower() == 'x-fal-billable-units'), None)
    log(dict(out=job['out'], note=job.get('note', ''), usd=float(units) if units else None, usage=res.get('usage'), secs=round(time.time() - t0)))
    return f'{job["out"]} ${units} {round(time.time() - t0)}s'


with ThreadPoolExecutor(8) as ex:
    for r in ex.map(run, json.load(open(sys.argv[1]))): print(r, flush=True)
print(f'spent ${spent():.2f}')
