"""Strike round 4 (version F): cuts one long song into the blocks the fight skips between. Free, runs here.  python3 tools/strike-long.py
Writes public/strike/audio/f_song.mp3 (blocks end to end, every block whole bars), f_swell.mp3, and their entries in sounds2.json + src/strike/song.json.
Blocks: a waiting groove, four drops that can each loop, the last drop to the song's own ending, and the two-bar build that leads into each drop.
The build treatment is the listening test's (tools/strike-medley.py), which Brian approved: full, a steady kick, each bar louder, a very short breath."""
import json, os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from audiolib import load, save, lufs, SR
OUT = 'public/strike/audio'; BAR = 1.6; BT = .4; FIRST = 1.172; db = lambda d: 10 ** (d / 20); F = lambda n: np.linspace(0, 1, n)[:, None]
DROP, WAIT, BUILD = -14.5, -16.5, -16.0        # loudness of each kind of block (a drop by its first four bars, a build by its last); the fight's energy turns the whole song up from there
#        name, first bar, bars, loops, loudness
PLAN = [('wait', 47, 8, 1, WAIT), ('d1', 11, 8, 1, DROP), ('d2', 31, 8, 1, DROP), ('d3', 43, 8, 1, DROP), ('d4', 55, 8, 1, DROP), ('d5', 87, 16, 0, DROP)] + [(f'b{n}', s, 2, 0, BUILD) for n, s in ((1, 9), (2, 69), (3, 41), (4, 53), (5, 85))]
x = load('audio/strike/long-raw/songB2.mp3').astype(np.float64); p = lambda b: int(round((FIRST + b * BAR) * SR)); B = int(BAR * SR)
def sfx(n): y = load(f'{OUT}/{n}.mp3'); return y[int(.06 * SR):]
def add(y, i, z, g):
    if i < 0: z = z[-i:]; i = 0
    z = z[:max(0, len(y) - i)]; y[i:i + len(z)] += z * g
def level(y, k):                                # bars that sag are lifted, so a groove never dips while the player thinks
    lv = np.array([10 * np.log10((y[j * B:(j + 1) * B] ** 2).mean() + 1e-9) for j in range(k)]); return lv
def build(y, k, n):
    lv = level(y, k); want = [np.clip(lv.max() - .8 * (k - 1 - j) - lv[j], -4, 6) for j in range(k)]; N = k * B
    y = y * db(np.interp(np.arange(N), [(j + .5) * B for j in range(k)], want))[:, None]
    q = int(BT * SR); w = int(.1 * SR); body = np.sqrt((y[:-q] ** 2).mean()); end = np.sqrt((y[-q:-w] ** 2).mean())
    if end < body * db(-9): h = q // 2; st = y[-q - h:-q].copy(); st[-200:] *= F(200)[::-1]; st[:200] *= F(200); y[-q:-h] = st * .9; y[-h:-w] = st[:h - w] * .8; print(f'  build {n}: gap filled')
    add(y, N - int(1.6 * SR), sfx('e_riser')[:int(1.6 * SR)], .3)
    t = np.arange(int(.22 * SR)) / SR; kick = np.sin(2 * np.pi * (48 * t + 110 * .035 * (1 - np.exp(-t / .035)))) * np.exp(-t / .09) * np.minimum(1, t / .002)
    for j in range(k * 4 - 1): add(y, int(j * BT * SR), kick[:, None], .3 * db(BUILD + 14))
    sn = sfx('e_snare')
    for b, g in [(-k * 4 + j, .5) for j in range((k - 1) * 4)] + [(-4 + j / 2, .6) for j in range(4)] + [(-2 + j / 4, .7) for j in range(7)]: add(y, int((k * BAR + b * BT) * SR), sn, g * .3 * (.8 + .06 * n))
    w = int(.09 * SR); y[N - w:] *= np.interp(np.arange(w), [0, .01 * SR, w - .004 * SR, w], [1, .2, .2, 1])[:, None]; return y
out, meta, bar = [], {}, 0
for name, s, k, loop, goal in PLAN:
    N = k * B; y = x[p(s):p(s) + N].copy(); y = np.concatenate([y, np.zeros((max(0, N - len(y)), 2))]); y *= db(goal - lufs(y[:N if name == 'wait' or name[0] == 'b' else 4 * B])['I'])
    if loop:
        lv = level(y, k); lift = np.clip(np.median(lv[:4]) - .3 - lv, 0, 5); y *= db(np.interp(np.arange(N), [(j + .5) * B for j in range(k)], lift))[:, None]
        f = int(.012 * SR); pre = x[p(s) - f:p(s)] * (np.sqrt((y[:B] ** 2).mean()) / np.sqrt((x[p(s):p(s) + B] ** 2).mean())); y[-f:] = y[-f:] * F(f)[::-1] + pre * F(f)      # the loop's end melts into its own start
    if name[0] == 'b':
        y = build(y, k, int(name[1]))
        for j in range(k): y[j * B:(j + 1) * B] *= db(BUILD - .8 * (k - 1 - j) - lufs(y[j * B:(j + 1) * B])['I'])
    out.append(y); meta[name] = {'bar': bar, 'bars': k, **({'loop': True} if loop else {})}; bar += k
y = np.concatenate(out); pk = np.abs(y).max(); print('bars', bar, 'peak', round(float(pk), 2))
y = np.where(np.abs(y) > .8, np.sign(y) * (.8 + .19 * np.tanh((np.abs(y) - .8) / .19)), y)
def write(name, z, br):                         # same start marker as every other Strike file
    pre = np.zeros((int(.06 * SR), 2)); pre[int(.03 * SR)] = .7; save(f'{OUT}/{name}.mp3', np.concatenate([pre, z, np.zeros((int(.03 * SR), 2))]).astype(np.float32), args=['-c:a', 'libmp3lame', '-b:a', br])
write('f_song', y, '160k')
c = sfx('crash')[:int(.8 * SR)]; write('f_swell', c[::-1] * F(len(c)) ** 2, '96k')
J = json.load(open(f'{OUT}/sounds2.json')); J['files'].update({'f_song': {'pack': 'song'}, 'f_swell': {'pack': 'song'}}); json.dump(J, open(f'{OUT}/sounds2.json', 'w'), indent=1)
json.dump(meta, open('src/strike/song.json', 'w'), indent=1)
for n, m in meta.items(): a = m['bar'] * B; print(n, m, 'LUFS by bar', [round(lufs(y[a + j * B:a + (j + 1) * B])['I'], 1) for j in range(m['bars'])])
