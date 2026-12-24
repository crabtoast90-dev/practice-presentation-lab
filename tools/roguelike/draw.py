# Paid image calls for the three-act roguelike (same ledger and the same $10 as act one), with a COSTS.md line per call and a hard stop at $9 of its $10.   python3 tools/roguelike/draw.py jobs.json
import base64, json, os, sys, threading, time, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor
from io import BytesIO
from PIL import Image
EP, LEDGER, STOP, BEFORE = 'google/nano-banana-3/edit', 'hero/act/calls.jsonl', 9.0, 59.50 - 0.31
lock = threading.Lock(); flying = [0]


def inline(v):
    if isinstance(v, str) and v.startswith('file:'):
        b = BytesIO(); Image.open(v[5:]).convert('RGBA').save(b, 'PNG'); return 'data:image/png;base64,' + base64.b64encode(b.getvalue()).decode()
    return [inline(x) for x in v] if isinstance(v, list) else v


def call(url, body=None):
    req = urllib.request.Request(url, data=json.dumps(body).encode() if body else None, headers={'Content-Type': 'application/json'}, method='POST' if body else 'GET')
    with urllib.request.urlopen(req, timeout=180) as r: return json.load(r), dict(r.headers)


def spent(): return sum(json.loads(l)['usd'] or 0.15 for l in open(LEDGER)) if os.path.exists(LEDGER) else 0


def log(row):
    with open(LEDGER, 'a') as f: f.write(json.dumps(row) + '\n')
    n, t = sum(1 for _ in open(LEDGER)), spent(); L = open('COSTS.md').read().split('\n'); i = max(k for k, l in enumerate(L) if l.startswith('2026-')) + 1
    L.insert(i, f"{time.strftime('%Y-%m-%d')} | fal | Timed-press roguelike, call {n}: {row['note']} (Nano Banana 3) | ${row['usd'] or 0:.3f} | this test ${t:.2f} · fal ~${BEFORE + t:.2f}"); open('COSTS.md', 'w').write('\n'.join(L))


def run(job):
    t0 = time.time()
    with lock:
        if spent() + 0.15 * (flying[0] + 1) > STOP: return job['out'] + ' NOT SENT: the budget is used up'
        flying[0] += 1
    try:
        sub, _ = call(f"https://queue.fal.run/{EP}", {k: inline(v) for k, v in job['input'].items()})
        while True:
            st, _ = call(sub['status_url'])
            if st['status'] == 'COMPLETED': break
            if time.time() - t0 > 900: raise TimeoutError
            time.sleep(3)
        res, h = call(sub['response_url'])
        with urllib.request.urlopen(res['images'][0]['url'], timeout=180) as r: Image.open(BytesIO(r.read())).convert('RGBA').save(job['out'] + '.webp', lossless=True, method=4)
        units = next((v for k, v in h.items() if k.lower() == 'x-fal-billable-units'), None)
        with lock: log(dict(out=job['out'], note=job.get('note', ''), usd=float(units) if units else None, usage=res.get('usage'), secs=round(time.time() - t0)))
        return f'{job["out"]} ${units} {round(time.time() - t0)}s'
    except urllib.error.HTTPError as e: return f'{job["out"]} FAILED {e.code} {e.read().decode()[:300]}'
    except Exception as e: return f'{job["out"]} FAILED {type(e).__name__} {e}'
    finally:
        with lock: flying[0] -= 1


with ThreadPoolExecutor(8) as ex:
    for r in ex.map(run, json.load(open(sys.argv[1]))): print(r, flush=True)
print(f'spent ${spent():.2f}')
