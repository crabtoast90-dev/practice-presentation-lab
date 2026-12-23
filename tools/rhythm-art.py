# The rhythm fight's own drawings, by the drawn-frames recipe: a reference picture, then one picture per animation, and painted backdrops.
#   python3 tools/rhythm-art.py ref <boss> <tries> | anim <boss> <idle,attack,...> [try] | scene <name> <tries>      one COSTS.md line per paid call
import base64, json, re, sys, time, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor
from threading import Lock
EP, D, lock = 'google/nano-banana-3/edit', 'hero/rhythm/', Lock(); B = json.load(open(D + 'words.json'))
def inline(f): return 'data:image/webp;base64,' + base64.b64encode(open(f, 'rb').read()).decode() if f.endswith('webp') else 'data:image/png;base64,' + base64.b64encode(open(f, 'rb').read()).decode()
def call(url, body=None):
    r = urllib.request.Request(url, data=json.dumps(body).encode() if body else None, headers={'Content-Type': 'application/json'}, method='POST' if body else 'GET')
    with urllib.request.urlopen(r, timeout=180) as x: return json.load(x), dict(x.headers)
def log(what, usd):
    with lock:
        s = open('COSTS.md').read(); L = s.split('\n'); i = max(k for k, l in enumerate(L) if l.startswith('2026-')); t, f = map(float, re.search(r'this test \$([\d.]+) · fal ~\$([\d.]+)', L[i]).groups())
        L.insert(i + 1, f"{time.strftime('%Y-%m-%d')} | fal | {what} | ${usd:.3f} | this test ${t + usd:.2f} · fal ~${f + usd:.2f}"); open('COSTS.md', 'w').write('\n'.join(L))
def run(j):
    out, note, body = j; t0 = time.time()
    try:
        sub, _ = call('https://queue.fal.run/' + EP, body)
        while call(sub['status_url'])[0]['status'] != 'COMPLETED':
            if time.time() - t0 > 600: return out + ' TIMEOUT'
            time.sleep(3)
        res, h = call(sub['response_url'])
    except urllib.error.HTTPError as e: return f'{out} FAILED {e.code} {e.read().decode()[:300]}'
    urllib.request.urlretrieve(res['images'][0]['url'], out + '.png'); u = next((v for k, v in h.items() if k.lower() == 'x-fal-billable-units'), None); usd = float(u) if u else 0.1; log(f'Rhythm fight, {note} (Nano Banana 3)', usd); return f'{out} ${usd:.3f} {time.time() - t0:.0f}s'
what, name = sys.argv[1:3]; jobs = []
if what == 'ref':
    w = B['bosses'][name]
    for n in range(1, int(sys.argv[3]) + 1): jobs.append((f'{D}refs/{name}-{n}', f'{name} reference {n}', dict(prompt=f"Use the image only as the ART STYLE reference: same finish, same pixel size, same outline, same shading, same viewing angle from the side, facing RIGHT. Draw a different creature: {w['who']}. {B['look']} Whole body, {w['pose']}, filling most of the canvas, centred with a little clear space around. Transparent background. No text, no ground, no shadow." + (w.get('vary', [''] * 9)[n - 1]), image_urls=[inline(w['style'])], background='transparent', output_format='png', image_size=dict(width=1024, height=1024))))
elif what == 'anim':
    w = B['bosses'][name]; t = sys.argv[4] if len(sys.argv) > 4 else '1'
    for a in sys.argv[3].split(','):
        n, d = w['anims'][a]; rows = n // 4; extra = w.get('retry', {}).get(f'{a}:{t}', '')
        jobs.append((f'{D}sheets/{name}-{a}-{t}', f'{name} {a} (try {t})', dict(prompt=f"Make a sprite sheet of the creature in the reference image: exactly {n} frames on an even grid of 4 columns and {rows} row{'s' if rows > 1 else ''}, read left to right, top to bottom. The frames are {d} It is the very same creature in every frame: {w['who']}; same colours, same markings, same proportions and the same size in every cell. Facing RIGHT in every frame. Every grounded frame stands on the same ground line, each figure complete inside its own cell with clear empty space around it, nothing overlapping or cut off. {extra} {B['line']} Transparent background. No grid lines, no numbers, no text, no ground, no shadows.", image_urls=[inline(w['ref'])], background='transparent', output_format='png', image_size=dict(width=2048, height=512 * rows))))
else:
    w = B['scenes'][name]
    for n in range(1, int(sys.argv[3]) + 1): jobs.append((f'{D}{name}-{n}', f'{name} backdrop {n}', dict(prompt=w['words'], image_urls=[inline(w['style'])], resolution='2K', aspect_ratio='16:9', output_format='png')))
with ThreadPoolExecutor(6) as ex:
    for r in ex.map(run, jobs): print(r, flush=True)
