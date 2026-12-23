"""Strike round 5 (version G): the long song in its own order, evened out so it climbs through the fight and never sags. Free, runs here.
python3 tools/strike-straight.py  ->  public/strike/audio/f_long.mp3 (song bars 3 to 102) and its entry in sounds2.json.
Only levels change, plus the approved build treatment (kick, snare roll, riser) under the last two bars of each build. No cuts."""
import json, os, re, subprocess, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from audiolib import load, save, lufs, SR
OUT = 'public/strike/audio'; BAR = 1.6; BT = .4; FIRST = 1.172; db = lambda d: 10 ** (d / 20)
G = json.loads(subprocess.run(['node', '-e', "import('./src/strike/data.js').then(m=>console.log(JSON.stringify(m.STRIKE.flow2.G)))"], capture_output=True, text=True, check=True).stdout)
ST, A, Z = G['stages'], G['fromBar'], G['toBar']; CLIMB = [-.6, 0, .9, 1.7, 2.3, 2.9, 3.8]; B = int(BAR * SR)
x = load('audio/strike/long-raw/songB2.mp3').astype(np.float64); p = lambda b: int(round((FIRST + b * BAR) * SR)); N = Z - A; y = x[p(A):p(A) + N * B].copy()
def sfx(n): z = load(f'{OUT}/{n}.mp3'); return z[int(.06 * SR):]
def add(i, z, g): z = z[:max(0, len(y) - i)]; y[i:i + len(z)] += z * g
want = np.zeros(N); edge = {0}                 # wanted loudness of every bar; edges = bars where a new part starts, so the level may step there
for s, st in enumerate(ST):
    start = ST[s - 1]['drop'] if s else A
    for b in range(start, st['drop']):
        want[b - A] = (-18.6 if not s else -17.4 if b < start + 8 else -18.6) + CLIMB[s] if b < st['build'] else -18.8 + 1.6 * (b - st['build']) / max(1, st['drop'] - st['build'] - 1) + CLIMB[s + 1] - (2 if b >= st['drop'] - 2 else .3)   # the added drums make up most of this; the drop must open up
    edge |= {start - A, st['build'] - A, st['drop'] - A}
want[ST[-1]['drop'] - A:] = -17.4 + CLIMB[-1]
lv = np.array([lufs(y[j * B:(j + 1) * B])['I'] for j in range(N)]); g = np.clip(want - lv, -12, 3)
g[-3:] = g[-4]                                 # the song's own ending fades by itself
t = np.arange(N) + .5; curve = np.empty(N * B); E = sorted(edge | {N})
for a, z in zip(E, E[1:]): curve[a * B:z * B] = np.interp(np.arange(a * B, z * B) / B, t[a:z], g[a:z])
y *= db(curve)[:, None]
tk = np.arange(int(.22 * SR)) / SR; kick = (np.sin(2 * np.pi * (48 * tk + 110 * .035 * (1 - np.exp(-tk / .035)))) * np.exp(-tk / .09) * np.minimum(1, tk / .002))[:, None]
for s, st in enumerate(ST):
    T = (st['drop'] - A) * B; k = db(CLIMB[s + 1])
    add(T - int(1.6 * SR), sfx('e_riser')[:int(1.6 * SR)], .22 * k)
    for j in range(7): add(T - 2 * B + int(j * BT * SR), kick, .19 * k)
    for b, v in [(-8 + j, .5) for j in range(4)] + [(-4 + j / 2, .6) for j in range(4)] + [(-2 + j / 4, .7) for j in range(7)]: add(T + int(b * BT * SR), sfx('e_snare'), v * .2 * k)
pk = np.abs(y).max(); y = np.where(np.abs(y) > .8, np.sign(y) * (.8 + .19 * np.tanh((np.abs(y) - .8) / .19)), y)
pre = np.zeros((int(.06 * SR), 2)); pre[int(.03 * SR)] = .7
save(f'{OUT}/f_long.mp3', np.concatenate([pre, y, np.zeros((int(.03 * SR), 2))]).astype(np.float32), args=['-c:a', 'libmp3lame', '-b:a', '160k'])
J = json.load(open(f'{OUT}/sounds2.json')); J['files']['f_long'] = {'pack': 'long'}; json.dump(J, open(f'{OUT}/sounds2.json', 'w'), indent=1)
print('peak', round(float(pk), 2)); L = [lufs(y[j * B:(j + 1) * B])['I'] for j in range(N)]
for a, z in zip(E, E[1:]): print(f'bars {a + A}-{z + A - 1}', [round(v, 1) for v in L[a:z]])
