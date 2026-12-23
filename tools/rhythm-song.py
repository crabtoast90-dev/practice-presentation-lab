"""Rhythm fight: the stretch of a song that a fight plays (bars from data.js), in its own order, uncut. Free, runs here.  python3 tools/rhythm-song.py [one|two|three]
Same treatment Brian scored 4.7 in the strike test (tools/strike-straight.py): levels evened so it climbs drop by drop, and the approved kick, snare roll and riser
under the last two bars of each build. Writes public/rhythm/song.mp3 with a marker click, so the page can find the exact first beat after decoding."""
import json, os, subprocess, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from audiolib import load, save, lufs, SR
WHO = sys.argv[1] if len(sys.argv) > 1 else 'one'
D = json.loads(subprocess.run(['node', '--input-type=module', '-e', "import('./src/rhythm/data.js').then(m=>console.log(JSON.stringify(m.FIGHTS)))"], capture_output=True, text=True, check=True).stdout)[WHO]
S = D['song']; ST, A, Z = S['stages'], S['fromBar'], S['toBar']; BAR, BT = D['barMs'] / 1000, D['beatMs'] / 1000; B = int(BAR * SR); N = Z - A; db = lambda d: 10 ** (d / 20); CLIMB = [-.6, .4, 1.4, 2.2, 2.9, 3.8] if len(ST) == 5 else [-.6, .6, 1.8, 2.7, 3.8] if len(ST) == 4 else [-.6, .3, 1.1, 1.8, 2.4, 3, 3.8]
x = load(S['raw']).astype(np.float64); i0 = int(round((S['firstBeat'] + A * BAR) * SR)); y = x[i0:i0 + N * B].copy(); y = np.concatenate([y, np.zeros((N * B - len(y), 2))])
sfx = lambda n: load(f'public/strike/audio/{n}.mp3')[int(.06 * SR):]
def add(i, z, g): z = z[:max(0, len(y) - i)]; y[i:i + len(z)] += z * g
want = np.zeros(N); edge = {0}
for s, st in enumerate(ST):
    start = ST[s - 1]['drop'] if s else A
    for b in range(start, st['drop']): want[b - A] = (-18.6 if not s else -17.4 if b < start + 8 else -18.6) + CLIMB[s] if b < st['build'] else -18.8 + 1.6 * (b - st['build']) / (st['drop'] - st['build'] - 1) + CLIMB[s + 1] - (2 if b >= st['drop'] - 2 else .3)
    edge |= {start - A, st['build'] - A, st['drop'] - A}
want[ST[-1]['drop'] - A:] = -17.4 + CLIMB[-1]
lv = np.array([lufs(y[j * B:(j + 1) * B])['I'] or -70 for j in range(N)]); g = np.clip(want - lv, -12, 4); g[-3:] = g[-4]
t = np.arange(N) + .5; curve = np.empty(N * B); E = sorted(edge | {N})
for a, z in zip(E, E[1:]): curve[a * B:z * B] = np.interp(np.arange(a * B, z * B) / B, t[a:z], g[a:z])
y *= db(curve)[:, None]
tk = np.arange(int(.22 * SR)) / SR; kick = (np.sin(2 * np.pi * (S['kickHz'] * tk + 110 * .035 * (1 - np.exp(-tk / .035)))) * np.exp(-tk / .09) * np.minimum(1, tk / .002))[:, None]
for s, st in enumerate(ST):
    T = (st['drop'] - A) * B; k = db(CLIMB[s + 1]); add(T - int(1.6 * SR), sfx('e_riser')[:int(1.6 * SR)], .22 * k)
    for j in range(7): add(T - 2 * B + int(j * BT * SR), kick, .19 * k)
    for b, v in [(-8 + j, .5) for j in range(4)] + [(-4 + j / 2, .6) for j in range(4)] + [(-2 + j / 4, .7) for j in range(7)]: add(T + int(b * BT * SR), sfx('e_snare'), v * .2 * k)
y[:int(.004 * SR)] *= np.linspace(0, 1, int(.004 * SR))[:, None]
pk = np.abs(y).max(); y = np.where(np.abs(y) > .8, np.sign(y) * (.8 + .19 * np.tanh((np.abs(y) - .8) / .19)), y)
pre = np.zeros((int(.06 * SR), 2)); pre[int(.03 * SR)] = .7   # the click sits 30 ms in, bar 19 starts 60 ms in
save(S['file'].replace('rhythm/', 'public/rhythm/'), np.concatenate([pre, y]).astype(np.float32), args=['-c:a', 'libmp3lame', '-b:a', '128k'])
L = [lufs(y[j * B:(j + 1) * B])['I'] for j in range(N)]; print('peak before limiting', round(float(pk), 2), 'seconds', round(len(y) / SR, 1))
for a, z in zip(E, E[1:]): print(f'bars {a + A}-{z + A - 1}', [round(v, 1) if v else v for v in L[a:z]])

# which notes the song is really holding, for every half bar, so a hit can only double what is already sounding (fight one's file comes from tools/strike-kit.py)
if S.get('key'):
    m1 = x.mean(1); notes = []
    for h in range(int((len(m1) / SR - S['firstBeat']) / BAR * 2) - 1):
        a = S['firstBeat'] + h / 2 * BAR; w = m1[int(a * SR):int((a + BAR / 2) * SR)]; c = np.zeros(12); n = 1 << 17; P = np.abs(np.fft.rfft(w * np.hanning(len(w)), n)); f = np.fft.rfftfreq(n, 1 / SR)
        for m in range(45, 90): f0 = 440 * 2 ** ((m - 69) / 12); k = (f > f0 * 2 ** (-.35 / 12)) & (f < f0 * 2 ** (.35 / 12)); c[m % 12] += P[k].max() / (1 + .02 * (m - 45))
        r = sorted(S['key'], key=lambda q: -c[q]); notes.append([r[0]] + [q for q in r[1:] if c[q] > .6 * c[r[0]] and min((q - r[0]) % 12, (r[0] - q) % 12) > 2][:1])
    json.dump(notes, open(S['notes'], 'w'), separators=(',', ':')); print('held notes, bars 10 to 18:', notes[20:36])
