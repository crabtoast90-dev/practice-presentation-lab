"""Blind listening test of 2026-12-28 (suno-listen.html): cut the loops listed in audio/suno/loops.json, even out the loudness, shuffle, hide the key. Free, runs here.
python3 tools/suno-blind.py [shuffle]   Without "shuffle" it keeps the order in audio/suno/blind-key.txt and prints nothing that tells which letter is which.
The places to cut come from tools/music-loop.py, moved by a few hundredths of a second so that the beat carries on exactly across the seam."""
import base64, json, os, random, secrets, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from concurrent.futures import ThreadPoolExecutor
from audiolib import load, save, lufs, SR
LOOPS, KEY, OUT = json.load(open('audio/suno/loops.json')), 'audio/suno/blind-key.txt', 'public/audio/suno/'; os.makedirs(OUT, exist_ok=True)
if 'shuffle' in sys.argv:
    key = {b: dict(zip('ABCDEFG', random.SystemRandom().sample([t['src'] for t in v], len(v)))) for b, v in LOOPS.items()}
    open(KEY, 'w').write('Blind music key, base64 so it is not readable at a glance. Do not decode until Brian has scored every track.\n' + base64.b64encode((secrets.token_hex(8) + '\n' + json.dumps(key)).encode()).decode() + '\n')
key = json.loads(base64.b64decode(open(KEY).read().split('\n')[1]).decode().split('\n', 1)[1])
def make(j):
    brief, label, src = j; t = next(t for t in LOOPS[brief] if t['src'] == src); x = load(src); env = np.abs(x).max(1); x = x[np.nonzero(env > .001)[0][0]:]   # the same start music-loop.py counts from
    a, b, n = int(t['from'] * SR), int(t['to'] * SR), int(.35 * SR); y = x[a:b].copy(); w = np.linspace(0, np.pi / 2, n)[:, None]; y[-n:] = x[b - n:b] * np.cos(w) + x[a - n:a] * np.sin(w)
    for _ in range(3):   # to -16 LUFS, peaks held under -1.5 dBFS
        y = y * 10 ** ((-16 - lufs(y)['I']) / 20); lo, hi = 10 ** (-4.5 / 20), 10 ** (-1.5 / 20); m = np.abs(y); o = m > lo; y[o] = np.sign(y[o]) * (lo + (hi - lo) * np.tanh((m[o] - lo) / (hi - lo)))
    f = f'{OUT}{brief}-{label}.mp3'; save(f, y, args=['-map_metadata', '-1', '-c:a', 'libmp3lame', '-b:a', '192k']); return brief, dict(label=label, file=f[7:], samples=len(y)), lufs(load(f))
with ThreadPoolExecutor(4) as ex: R = list(ex.map(make, [(b, l, s) for b, v in key.items() for l, s in v.items()]))
json.dump({b: [t for q, t, _ in R if q == b] for b in key}, open(OUT + 'blind.json', 'w'))
L = [r[2]['I'] for r in R]; print(len(R), 'tracks; loudness from', min(L), 'to', max(L), 'LUFS; highest peak', max(r[2]['TP'] for r in R))
