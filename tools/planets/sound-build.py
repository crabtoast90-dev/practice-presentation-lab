# Builds the planet page's sounds from the raw takes in hero/planets (not in git): levels, seamless loops, the music's drops.   python3 tools/planets/sound-build.py
import os, sys, json, glob, numpy as np
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, 'tools')
from audiolib import load, save, lufs, short_term_max, SR
S, M, OUT = 'hero/planets/sound/', 'hero/planets/music/', 'public/planets/sound/'
os.makedirs(OUT, exist_ok=True); [os.remove(f) for f in glob.glob(OUT + '*.mp3')]
db = lambda d: 10 ** (d / 20)


def fade(x, a=0, b=0):
    x = x.copy(); n = int(a * SR); m = int(b * SR)
    if n: x[:n] *= np.linspace(0, 1, n)[:, None] ** 2
    if m: x[-m:] *= np.linspace(1, 0, m)[:, None] ** 2
    return x


def even(x, depth):  # pulls loud and quiet stretches toward the middle, slowly, so a loop never swells or drops out
    n = int(SR * .8); c = np.concatenate([[0], np.cumsum((x.astype(np.float64) ** 2).mean(1))]); i = np.arange(len(x)); lo, hi = np.maximum(0, i - n // 2), np.minimum(len(x), i + n // 2); p = (c[hi] - c[lo]) / (hi - lo); e = 10 * np.log10(p + 1e-10); g = np.clip((np.median(e) - e) * depth, -20, 14)
    return x * db(g)[:, None]


def level(x, target, win=.4):
    x = x - x.mean(0); x = x * db(target - short_term_max(x, win=win)); pk = np.abs(x).max(); lim = .8
    return np.where(np.abs(x) > lim, np.sign(x) * (lim + .19 * np.tanh((np.abs(x) - lim) / .19)), x) if pk > lim else x


def join(a, b, s):  # equal-power crossfade
    n = int(s * SR); t = np.linspace(0, np.pi / 2, n)[:, None]; return np.concatenate([a[:-n], a[-n:] * np.cos(t) + b[:n] * np.sin(t), b[n:]])


def loop(x, s):  # the end is folded into the start
    n = int(s * SR); t = np.linspace(0, np.pi / 2, n)[:, None]; y = x[:-n].copy(); y[:n] = x[:n] * np.sin(t) + x[-n:] * np.cos(t); return y


def put(name, x, rate='128k'): save(f'{OUT}{name}.mp3', x, args=('-b:a', rate)); return name, round(os.path.getsize(f'{OUT}{name}.mp3') / 1024)


jobs = []
for k in sorted({f.split('/')[-1][4:-6] for f in glob.glob(S + 'amb-*_1.mp3')}):
    def amb(k=k):
        a, b = (level(even(load(f'{S}amb-{k}_{i}.mp3')[int(.1 * SR):int(13.6 * SR)], .7), -22) for i in (1, 2)); return put(f'amb-{k}', loop(join(a, b, 2.5), 2.5), '96k')
    jobs.append(amb)
CLIP = {'boreas-2': None}
for k in sorted({f.split('/')[-1][5:-6] for f in glob.glob(S + 'clip-*_1.mp3')}):
    def clip(k=k):
        if k == 'boreas-2':  # the aurora takes came out all but silent, so it is built from the ice shimmer and a thin wind
            x = level(load(S + 'amb-crystal_2.mp3')[int(4 * SR):int(10.5 * SR)], -21); w = level(load(S + 'amb-ice_2.mp3')[:len(x)], -30); x = x + w[:len(x)]
        else:
            x = even(load(f'{S}clip-{k}_1.mp3'), .35)
        return put('clip-' + k, fade(level(x, -17), .05, .7))
    jobs.append(clip)
for k, t in dict(signal=-20, survey=-17, arrive=-13, stamp=-13, tick=-22, breath=-18, sting=-9, name=-20).items():
    for i in (1, 2, 3):
        def one(k=k, i=i, t=t):
            x = load(f'{S}{k}_{i}.mp3'); e = np.abs(x).max(1); on = np.argmax(e > e.max() * .02)
            if k in ('stamp', 'tick', 'sting', 'name', 'signal'): x = x[max(0, on - 60):]  # no gap before the hit
            return put(f'{k}-{i}', fade(level(x, t), .002, .25 if k != 'breath' else .04))
        jobs.append(one)


def music(): 
    leg = load(M + 'leg_3.mp3'); leg = leg * db(-14 - lufs(leg)['I'])
    rare = load(M + 'rare_3.mp3'); c = [int(t * SR) for t in (29.3, 30.7)]; rare = join(rare[:c[0]], rare[c[1]:], .3); rare = rare[int(10 * SR):]; rare = rare * db(-14 - lufs(rare)['I'])  # the hush before the drop was 3 s long: cut to about 1.3
    m = load(M + 'map_1.mp3')[int(13 * SR):int(80 * SR)]; m = loop(even(m, .4), 5); m = m * db(-17 - lufs(m)['I'])
    out = {}
    for n, x, a, b in (('leg', leg, 21, 25), ('rare', rare, 18, 22)):
        x = np.clip(x, -.98, .98); h = int(SR * .02); e = np.array([np.sqrt(np.mean(x[i:i + h] ** 2)) for i in range(int(a * SR), int(b * SR), h)]); d = 20 * np.log10(e + 1e-6); s = [max(d[i:i + 8]) - np.mean(d[max(0, i - 15):i]) for i in range(15, len(d) - 8)]; j = int(np.argmax(s)) + 15; top = max(d[j:j + 8]); j += next(i for i in range(8) if d[j + i] > top - 5); out[n] = round(a + j * .02, 2)
        print(n, 'drop', out[n], 'jump', round(max(s), 1), 'dB; around it', [int(v) for v in d[j - 20:j + 20:2]]); put(n, fade(x, 0, 2), '160k')
    put('map', np.clip(m, -.98, .98), '112k'); return out


with ThreadPoolExecutor(4) as ex:
    f = ex.submit(music)
    for r in ex.map(lambda j: j(), jobs): print(*r, 'KB', end='; ')
    drops = f.result()
takes = {k: 3 for k in ('signal', 'survey', 'arrive', 'stamp', 'tick', 'breath', 'sting', 'name')}
open('src/planets/sounds.js', 'w').write('// Written by tools/planets/sound-build.py: how many takes each sound has, and where each track drops (seconds).\nexport const SOUND = ' + json.dumps(dict(takes=takes, drops=drops)) + ';\n')
print('\n', drops)
