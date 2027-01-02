"""Paid fal calls of the video fit test, each with a line in its own ledger and in COSTS.md, and a hard stop at $32 (80% of $40).   python3 -I tools/swordswoman-video-fit/gen.py jobs.json
A job: {"ep", "input", "out", "note", "usd"}; "file:<path>" in the input is sent inline."""
import base64, json, mimetypes, os, sys, threading, time, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor
H = 'hero/swordswoman-video-fit/'; LEDGER, STOP = H + 'calls.jsonl', 32.0; lock = threading.Lock(); held = [0.0]
def price(ep, i, j):
    if ep == 'fal-ai/sam-3/3d-body': return .02
    if ep == 'kling/v4.5-preview/image-to-video': return {'480p': .066, '1080p': .246}[i['resolution']] * i['duration']
    if ep == 'kling/v4.5-preview/draft-to-video': return .246 * j['seconds']
    raise ValueError(ep)
def inline(v):
    if isinstance(v, str) and v.startswith('file:'): return f'data:{mimetypes.guess_type(v[5:])[0]};base64,' + base64.b64encode(open(v[5:], 'rb').read()).decode()
    return {k: inline(x) for k, x in v.items()} if isinstance(v, dict) else v
def call(url, body=None):
    for n in range(4):
        try:
            r = urllib.request.Request(url, data=json.dumps(body).encode() if body else None, headers={'Content-Type': 'application/json'}, method='POST' if body else 'GET')
            with urllib.request.urlopen(r, timeout=300) as a: return json.load(a)
        except urllib.error.HTTPError as e:
            if body or e.code < 500 or n == 3: raise
        except OSError:
            if body or n == 3: raise        # a paid request is never sent twice by itself
        time.sleep(3)
spent = lambda: sum(json.loads(l)['usd'] for l in open(LEDGER)) if os.path.exists(LEDGER) else 0
def run(j):
    t0 = time.time(); usd = price(j['ep'], j['input'], j)
    if usd > 2.5: return j['out'] + ' NOT SENT: over the limit for one call'
    with lock:
        if spent() + held[0] + usd > STOP: return j['out'] + ' NOT SENT: $32 reached'
        held[0] += usd
    try:
        sub = call('https://queue.fal.run/' + j['ep'], inline(j['input'])); st = {}
        with lock: open(H + 'sent.jsonl', 'a').write(json.dumps(dict(out=j['out'], ep=j['ep'], id=sub['request_id'], result=sub['response_url'])) + '\n')        # so a stopped session can still fetch what it paid for
        while st.get('status') != 'COMPLETED':
            if time.time() - t0 > 1500: raise TimeoutError(sub['request_id'])
            time.sleep(2); st = call(sub['status_url'])
        res = call(sub['response_url'])
        with lock: open(LEDGER, 'a').write(json.dumps(dict(out=j['out'], ep=j['ep'], note=j['note'], usd=round(usd, 4), secs=round(time.time() - t0), at=time.strftime('%Y-%m-%d %H:%M'))) + '\n')
        json.dump(res, open(j['out'] + '.json', 'w')); v = (res.get('video') or {}).get('url')
        if v: urllib.request.urlretrieve(v, j['out'] + '.mp4')
        return f"{j['out']} ${usd:.3f} {round(time.time() - t0)}s"
    except urllib.error.HTTPError as e: return f"{j['out']} FAILED {e.code} {e.read().decode()[:500]}"
    except Exception as e: return f"{j['out']} FAILED {type(e).__name__} {e}"
    finally:
        with lock: held[0] -= usd
if __name__ == '__main__':
    jobs = json.load(open(sys.argv[1]))
    with ThreadPoolExecutor(12) as ex:
        for r in ex.map(run, jobs):
            if len(jobs) < 12 or 'FAILED' in r or 'NOT' in r: print(r, flush=True)
    print(f'spent ${spent():.2f} of $40')
