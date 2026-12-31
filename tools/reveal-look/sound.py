# The sound of the new reveal sequences (reveal-look.html), made in code at no cost with the instruments of tools/galaxy4/music.py. The opening up to 7.2 s is the game's own and is not made here.
#   python3 tools/reveal-look/sound.py            all of it, about a minute
#   python3 tools/reveal-look/sound.py element-heat rule ...   single jobs
# Bars of 2.4 s, as in the game. Every piece has three parts: b (7.2 to 12.0 s, the second film), r (from 12.0, a rare world ends there), l (from 12.0, a legendary world goes on to its third film).
import os, sys, zlib, numpy as np
from multiprocessing import Pool
sys.path[:0] = ['tools', 'tools/galaxy4']
import music as M
from audiolib import load, save, lufs, SR
from music import pad, harp, bell, drum, crash, riser, hall, shape, tick, env, db, Part, ONE, SCALE, U, BAR
OUT = 'public/reveal-look/sound/'; ELS = ['heat', 'cold', 'water', 'light', 'shadow']
# where the third film breaks through, in seconds after 12.0: the element at 19.2, the descent and the rule a bar later
THIRD = dict(element=7.2, descent=9.6, rule=9.6)
R = lambda: M.rng
N = lambda d: int(d * SR)
T = lambda d: np.arange(N(d)) / SR
noise = lambda n: R().standard_normal(n)
wide = lambda f: np.stack([f(), f()], 1)


class Key:
    def __init__(s, el):
        P = dict(M.TRY['tide'] if el == 'water' else ONE[el]); s.el, s.P, s.root, s.sc = el, P, P['root'], SCALE[P['scale']]; s.dark = el in ('heat', 'shadow', 'cold')
    def deg(s, d): return s.sc[d % 7] + 12 * (d // 7)
    def chord(s, c, key=0, lo=50, n=4): L = sorted(s.root + key + s.deg(c + i) + 12 * o for i in (0, 2, 4) for o in range(-4, 6)); return [m for m in L if m >= lo][:n]
    def low(s, c, key=0): m = s.root + key + s.deg(c); return m - 12 * (m > 48)


def flutter(n, lo=5, hi=16):   # the way a fire breathes
    x = shape(noise(n), lo, hi, 1); return np.clip(1 + .55 * x / (x.std() + 1e-9), .1, 2.4)
def boomless(f0=92, f1=36, dur=1.6, fall=.09):   # a push of air, without the skin of a drum
    t = T(dur); f = f1 + (f0 - f1) * np.exp(-t / fall); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 2.6) * np.minimum(1, t / .012) * .8
def clicks(dur, count, lo, hi, front=1.0, tail=900):   # crackle: many tiny dry breaks
    x = np.zeros((N(dur), 2)); at = np.sort((R().random(count) ** (1 + front)) * dur)
    for a in at:
        n = int(R().integers(60, tail)); c = shape(noise(n), lo, hi) * np.exp(-np.arange(n) / (n * .22)); i = int(a * SR); p = R().random(); c = c[:len(x) - i] * R().random() ** 1.6
        x[i:i + len(c), 0] += c * (1 - p) ** .5; x[i:i + len(c), 1] += c * p ** .5
    return x
def chirp(f0, f1, dur, fall): t = T(dur); f = f1 + (f0 - f1) * np.exp(-t / fall); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * (3 / dur)) * np.minimum(1, t / .002)
def gong(f, dur=6): t = T(dur); return sum(a * np.sin(2 * np.pi * f * q * t * (1 + .0008 * np.sin(t * (2 + q))) + q) * np.exp(-t * d) * (1 - np.exp(-t * r)) for q, a, d, r in [(1, 1, .5, 60), (1.48, .7, .7, 30), (2.09, .6, .9, 14), (2.77, .5, 1.1, 9), (3.42, .4, 1.4, 6), (4.6, .3, 1.8, 5), (5.9, .2, 2.4, 4)]) * .3
def swell(x): return x[::-1]
def sweep(dur, a, b, shape_=1.0, k=7):   # noise that travels from one height to another: something large going by
    n = N(dur); out = np.zeros((n, 2)); w = np.linspace(0, 1, n)
    for i in range(k):
        f = a * (b / a) ** (i / (k - 1)); g = np.exp(-.5 * ((w ** shape_ - i / (k - 1)) / (.75 / (k - 1))) ** 2); out += wide(lambda: shape(noise(n), f * .7, f * 1.5)) * g[:, None] * (300 / f) ** .15
    return out * .5
def chordpad(p, t, notes, dur, kind, g, a=.05, r=.8, wet=.45, swell_=0):
    for m in notes: p.put(t, pad(m, dur, kind, a, r, swell_), g, 0, wet)


# ---- 1. The element takes the picture. Five elements, each with its own event instead of a drum.
def gather(p, t, dur, k, el, size):   # what is heard while the element grows over the picture; it ends just before the landing
    n = N(dur); w = np.linspace(0, 1, n); g = -9 + 5 * size
    if el == 'heat': x = wide(lambda: shape(noise(n), 70, 700) * flutter(n)) * (.15 + w ** 2.2)[:, None] + wide(lambda: shape(noise(n), 900, 5200) * flutter(n, 7, 22)) * (w ** 3.4)[:, None] * .7; p.put(t, x * .55, g, 0, .15); p.put(t, clicks(dur, int(46 * dur * size), 1400, 9000, -.45)[:n] * .5, g + 1, 0, .2)
    if el == 'cold':
        p.put(t, wide(lambda: shape(noise(n), 5200, 13000)) * (w ** 2)[:, None] * .10, g, 0, .5)
        c = 0.0; gap = .42
        while c < dur - .05: p.put(t + c, shape(noise(N(.05)), 1800, 9000) * np.exp(-T(.05) * 90) * (.25 + .7 * c / dur), g + 1, R().uniform(-.8, .8), .5); p.put(t + c, bell(k.chord(0, 0, 84, 6)[int(R().integers(6))], 1.4), g - 9 + 5 * c / dur, R().uniform(-.8, .8), .7); c += gap; gap = max(.035, gap * .86)
        for i in range(int(3 * size) + 1): p.put(t + R().uniform(.1, .8) * dur, chirp(R().uniform(1500, 3800), 140, .5, .035), g - 3, R().uniform(-.7, .7), .9)
    if el == 'water': x = wide(lambda: shape(noise(n), 160, 1500) * (1 + .3 * np.sin(np.linspace(0, dur * 5, n)))) * (.1 + w ** 1.8)[:, None]; p.put(t, x * .5, g, 0, .3); p.put(t, wide(lambda: shape(noise(n), 2200, 9000)) * (w ** 3)[:, None] * .3, g, 0, .3)
    if el == 'light':
        for i, m in enumerate(k.chord(0, 0, 74, 8)): p.put(t + dur * i / 9, pad(m, dur * (1 - i / 9), 'high', .5, .05, 1.2), g - 9, .7 * np.sin(i * 2), .6)
        for i in range(int(dur * 9)): q = i / (dur * 9); p.put(t + dur * q, harp(k.chord(0, 0, 62, 12)[int(q * 11.9)], .9, .9), g - 12 + 8 * q, .7 * (-1) ** i, .6)
    if el == 'shadow': p.put(t, swell(gong(k.low(0) and 55 * 2 ** ((k.low(0) - 33) / 12), min(dur, 5))) * 1.2, g + 1, 0, .4); p.put(t, wide(lambda: shape(noise(n), 200, 1100)) * (w ** 2.5)[:, None] * .22, g, 0, .6); p.put(t, np.sin(2 * np.pi * np.cumsum(np.linspace(62, 34, n)) / SR) * w * .5, g, 0, .1)


def strike(p, t, k, el, size, c, key):   # the landing. size: 1 the second film, 1.5 the third
    big = size > 1; g = -3 if big else -6.5; ch = k.chord(c, key, 50, 7 if big else 5); low = k.low(c, key)
    if el == 'heat':
        n = N(4.5); tt = T(4.5); f = flutter(n); body = wide(lambda: shape(noise(n), 60, 1100) * f) * (np.exp(-tt * 1.15) * np.minimum(1, tt / .03))[:, None]; hiss = wide(lambda: shape(noise(n), 1500, 7500) * flutter(n, 8, 24)) * np.exp(-tt * 2.6)[:, None] * .7
        p.put(t, (body + hiss) * .8, g, 0, .2); p.put(t, boomless(105, 34, 2.2, .12), g + 3, 0, .1); p.put(t + .04, clicks(4.2, int(150 * size), 1200, 9500, .9), g, 0, .25)
        chordpad(p, t, [low - 12, low], BAR, 'brass', g - 2, .03, 1); chordpad(p, t, ch, BAR * 1.1, 'brass', g - 8, .04, 1.2)
    if el == 'cold':
        p.put(t, shape(noise(N(.35)), 700, 11000) * np.exp(-T(.35) * 26) * 1.5, g + 1, 0, .4); p.put(t + .012, sum(chirp(f, f * .93, .7, .3) * a for f, a in ((610, .5), (1430, .5), (2310, .4), (3870, .3))), g - 3, 0, .5); p.put(t, chirp(2600, 60, 1.6, .06), g, 0, .8); p.put(t, boomless(70, 40, 1.2, .05), g - 2, 0, .1)
        for i in range(int(46 * size)): a = R().random() ** 1.7 * 2.4; p.put(t + a, bell(k.chord(c, key, 82, 9)[int(R().integers(9))], 1.6), g - 12 - 4 * a, R().uniform(-.9, .9), .7)
        chordpad(p, t, k.chord(c, key, 74, 4), BAR, 'high', g - 8, .02, 1.6, .7); chordpad(p, t, ch, BAR, 'strings', g - 8, .08, 1.4); chordpad(p, t, [low - 12, low], BAR, 'warm', g - 1, .04, 1.2, .1)
    if el == 'water':
        n = N(5); tt = T(5); x = wide(lambda: shape(noise(n), 90, 900)) * np.exp(-tt * .9)[:, None] + wide(lambda: shape(noise(n), 900, 9000)) * (np.exp(-tt * 1.7) * .8)[:, None]; p.put(t, x * np.minimum(1, tt / .05)[:, None] * .75, g, 0, .25); p.put(t, boomless(84, 41, 2, .16), g + 1, 0, .15)
        for i in range(int(26 * size)): a = .5 + R().random() * 2.4; f = R().uniform(260, 900); p.put(t + a, chirp(f, f * 2.3, .09, .05), g - 15, R().uniform(-.9, .9), .7)
        for i, m in enumerate(k.chord(c, key, 45, 14)): p.put(t + .03 + i * .05, harp(m, 2.6, .55), g - 8, i / 14 - .5, .6)
        chordpad(p, t, ch, BAR * 1.2, 'strings', g - 7, .12, 1.4, .5); chordpad(p, t, [low - 12, low], BAR, 'warm', g - 1, .05, 1.2, .1)
    if el == 'light':
        chordpad(p, t, k.chord(c, key, 58, 6), BAR * 1.3, 'ah', g - 5, .05, 1.8, .7); chordpad(p, t, k.chord(c, key, 74, 5), BAR * 1.2, 'high', g - 9, .1, 1.8, .7); chordpad(p, t, [low - 12, low], BAR, 'warm', g - 1, .05, 1.4, .1); chordpad(p, t, ch, BAR, 'strings', g - 8, .06, 1.4)
        for i, m in enumerate(k.chord(c, key, 55, 16)): p.put(t + i * .038, harp(m, 1.8, .95), g - 9, .8 * np.sin(i), .6)
        for i, m in enumerate(k.chord(c, key, 78, 9)): p.put(t + .1 + i * .11, bell(m, 4), g - 12 - i * .5, .7 * np.cos(i * 2), .8)
        p.put(t, wide(lambda: shape(noise(N(2.5)), 6500, 15000)) * np.exp(-T(2.5) * 2)[:, None] * .12, g, 0, .6)
    if el == 'shadow':
        p.put(t, gong(55 * 2 ** ((low - 33) / 12) * (1 if low < 40 else .5), 7) * 1.5, g + 2, 0, .4); p.put(t, boomless(74, 29, 3, .5), g + 3, 0, .1); chordpad(p, t, k.chord(c, key, 43, 5), BAR * 1.3, 'oh', g - 4, .08, 2, .7); chordpad(p, t, [low - 12], BAR * 1.2, 'warm', g, .04, 1.6, .1)
        for s in (-.9, .9): p.put(t + .1 + .2 * (s > 0), sweep(1.8, 2600, 500) * np.exp(-T(1.8) * 1.2)[:, None] * .5, g - 8, s, .8)
    if big:   # the third film: everybody plays
        chordpad(p, t, k.chord(c, key, 53, 5), BAR * 1.2, 'ah', g - 7, .05, 1.6, .7); chordpad(p, t, [low, low + 7], BAR, 'brass', g - 6, .03, 1.2); p.put(t, crash(5), g - 8, 0, .4); p.put(t, boomless(98, 33, 2.4, .12), g + 1, 0, .1)


def under(p, t, bars, c, key, k, g, x=.5, soft=False):   # the harmony under it all
    d = bars * BAR; low = k.low(c, key); p.put(t, pad(low - 12, d, 'warm', .3, .5), g - 6, 0, .1); chordpad(p, t, k.chord(c, key, 52, 4), d, 'strings', g - 14 + 5 * x, .3, .6)
    if k.el in ('shadow', 'cold') or soft: chordpad(p, t, k.chord(c, key, 50, 3), d, 'oh', g - 16 + 4 * x, .4, .8, .7)
    if k.el == 'light': chordpad(p, t, k.chord(c, key, 62, 3), d, 'ah', g - 18 + 5 * x, .4, .8, .7)
def moving(p, t, c, key, k, g, x):   # what keeps time: each element's own small movement
    C = k.chord(c, key, 60, 6); e = k.el
    if e == 'heat': [p.put(t + i * BAR / 16, pad(k.root + key + k.deg(c) - 12, .1, 'brass', .01, .1), g - 16 + 5 * x - (3 if i % 4 else 0), 0, .2) for i in range(16)]
    if e == 'cold': [p.put(t + i * BAR / 6, bell(C[(i * 2 + c) % 5] + 12, 2.4), g - 18 + 5 * x, .6 * np.cos(i * 2.2), .7) for i in range(6)]
    if e == 'water': A = C + C[4:0:-1] + [C[1], C[3]]; [p.put(t + i * U, harp(A[i % len(A)], 1.5, .4), g - 14 + 5 * x, .5 * np.sin(i * .9), .5) for i in range(12)]
    if e == 'light': [p.put(t + i * BAR / 16, harp(C[[0, 2, 1, 3, 2, 4, 3, 5][i % 8]] + 12 * (i % 4 == 3), .7, .9), g - 17 + 6 * x, .6 * (-1) ** i, .45) for i in range(16)]
    if e == 'shadow': [p.put(t + i * U, tick(.07, 3000), g - 24 + 5 * x, .7 * (-1) ** i, .5) for i in range(0, 12, 2)]
VOICE = {'heat': ('brass', 0, -8), 'cold': ('glass', 12, -8), 'water': ('strings', 12, -7), 'light': ('ah', 0, -8), 'shadow': ('oh', -12, -5)}
def sing(p, t, bar, c, key, k, g, up=0, kind=None):
    v, o, vg = kind or VOICE[k.el]; tones = [(c + i) % 7 for i in (0, 2, 4)]
    for d, s, l in k.P['tune'][bar % 2]:
        if l >= 3 and s in (0, 4, 6): d = min((x for x in range(d - 2, d + 3) if x % 7 in tones), key=lambda x: (abs(x - d), x))
        m = k.root + key + k.deg(d) + 12 + o + up; p.put(t + s * U, pad(m, l * U, v, .07, .35), g + vg, 0, .5); p.put(t + s * U, pad(m + 12, l * U, 'high', .08, .3), g + vg - 7, .2, .5)
def home(p, t, key, k, size, kind=None, bars=4):   # the ending: four bars home, the last one held
    E = [0, k.P['end'][1], k.P['end'][2], 0][:bars] if bars == 4 else [0, 0]
    for b, c in enumerate(E):
        z = b == len(E) - 1; g = -4 + 2 * size - 1.3 * b
        if b or size > 1: under(p, t + b * BAR, 1.7 if z else 1, c, key, k, g, .7 * size * (.6 if z else 1))
        if not z: moving(p, t + b * BAR, c, key, k, g - 2, .6 * size); sing(p, t + b * BAR, b, c, key, k, g, 0, kind)
        else: [p.put(t + b * BAR + i * .13, (bell if k.el in ('cold', 'light') else harp)(k.root + key + k.deg(d) + 12, 4), g - 9, .3 * (-1) ** i, .7) for i, d in enumerate((0, 2, 4, 7))]


def element(el):
    k = Key(el); I, H, E = k.P['intro'], k.P['hits'], k.P['end']; parts = {}; pre = dict(heat=1.5, cold=1.3, water=1.5, light=1.3, shadow=1.6)[el]
    p = Part(2 * BAR, 3); strike(p, 0, k, el, .55, I[3], 0); p.dry *= .6; p.wet *= .6; under(p, 0, 1, I[3], 0, k, -4, .4); moving(p, 0, I[3], 0, k, -5, .4); under(p, BAR, 1, H[0], 0, k, -3, .7); moving(p, BAR, H[0], 0, k, -3, .8); sing(p, BAR, 1, H[0], 0, k, -4); gather(p, 2 * BAR - pre, pre - .06, k, el, .8); cut(p, 2 * BAR - .06, 2 * BAR); parts['b'] = p
    key = {'heat': 2, 'cold': 3, 'water': 2, 'light': 5, 'shadow': 3}[el]
    p = Part(4 * BAR, 5); strike(p, 0, k, el, 1, 0, 0); home(p, 0, 0, k, 1); parts['r'] = p
    p = Part(7 * BAR, 5); strike(p, 0, k, el, 1, H[1], 0); under(p, BAR * .5, .5, H[1], 0, k, -9, .3); W = THIRD['element']
    # the takeover: the harmony climbs a step a bar, the element breathes on every beat, faster at the end, and grows over everything
    under(p, BAR, 1, E[1], key, k, -5, .5, True); under(p, 2 * BAR, 1, I[3], key, k, -3, .9, True); moving(p, 2 * BAR, I[3], key, k, -4, .8); gather(p, BAR, 2 * BAR - .42, k, el, 1.35)
    for i, a in enumerate([0, 1, 2, 3, 4, 5, 5.5, 6, 6.5, 7, 7.25]): p.put(BAR + a * BAR / 4, boomless(66 + 3 * i, 36, .5, .05), -13 + .9 * i, 0, .2)
    chordpad(p, 2 * BAR, k.chord(I[3], key, 60, 5), BAR - .4, 'strings', -13, .1, .05, .4, 1.4); lean(p, BAR, W); cut(p, W - .4, W); strike(p, W, k, el, 1.5, 0, key); home(p, W, key, k, 1.6); parts['l'] = p
    return write(f'element-{el}', parts)


def lean(p, a, b, k=.62):   # what comes before the third film steps back, so that the landing is the loudest thing in the piece
    i, j = N(a), N(b); w = np.linspace(1, k, N(.4))[:, None]
    for x in (p.dry, p.wet): x[i:i + len(w)] *= w; x[i + len(w):j] *= k


def cut(p, a, b):   # nothing at all for a moment, then on
    if b * SR >= p.n: return
    p.hush(max(0, a), b)


# ---- 2. The descent. One long breath: leaving a place, falling towards the next. The same instruments for every world, only the key is the element's; how deep it goes is the rarity.
def leave(p, t, k, c, key, g=-8): p.put(t, sweep(1.5, 2400, 160, .8) * (1 - np.linspace(0, 1, N(1.5)) ** 2)[:, None], g, 0, .4); p.put(t, boomless(60, 38, 1.4, .3), g + 1, 0, .2)
def fall(p, t, dur, g=-8): n = N(dur); p.put(t, sweep(dur, 140, 5200, 1.8, 9) * (np.linspace(.08, 1, n) ** 2)[:, None], g, 0, .25)
def arrive(p, t, k, c, key, size):
    big = size > 1; g = -3 if big else -6; low = k.low(c, key); p.put(t, wide(lambda: shape(noise(N(3)), 200, 6000)) * np.exp(-T(3) * (2.2 if big else 3.4))[:, None] * .5, g - 2, 0, .4); p.put(t, boomless(88, 33, 2.4, .1), g + (3 if big else 0), 0, .1)
    chordpad(p, t, k.chord(c, key, 50, 6), BAR * 1.2, 'organ', g - 10, .02, 1.4, .5); chordpad(p, t, k.chord(c, key, 50, 5), BAR * 1.1, 'strings', g - 7, .04, 1.4); chordpad(p, t, [low - 12, low], BAR, 'warm', g - 1, .02, 1.2, .1)
    for i, m in enumerate(k.chord(c, key, 74, 4)): p.put(t + i * .06, bell(m, 4), g - 12, .6 * np.sin(i * 2), .8)
    if big: chordpad(p, t, k.chord(c, key, 58, 7), BAR * 1.6, 'ah', g - 5, .04, 2, .7); chordpad(p, t, [low, low + 7, low + 12], BAR * 1.2, 'brass', g - 4, .03, 1.4); p.put(t, crash(6), g - 9, 0, .4); [p.put(t + .02 * i, drum(f, 2.4, .5), g - 3, 0, .4) for i, f in enumerate((38, 52))]
def weightless(p, t, dur, k, c, key, g): chordpad(p, t, [k.low(c, key), k.low(c, key) + 7], dur, 'warm', g - 6, .6, 1, .4); chordpad(p, t, k.chord(c, key, 64, 3), dur, 'high', g - 15, .8, 1.2, .8); [p.put(t + .3 + i * .6, bell(k.chord(c, key, 78, 5)[(i * 3) % 5], 3), g - 17, .8 * np.sin(i * 2.3), .9) for i in range(int(dur / .6))]
def descent(el):
    k = Key(el); I, H, E = k.P['intro'], k.P['hits'], k.P['end']; key = {'heat': 2, 'cold': 3, 'water': 2, 'light': 5, 'shadow': 3}[el]; V = ('ah', 0, -7); parts = {}
    p = Part(2 * BAR, 3); leave(p, 0, k, I[3], 0); weightless(p, 0, 1.8, k, I[3], 0, -3); fall(p, .55, 1.25, -9); arrive(p, 1.8, k, I[3], 0, .5); under(p, 1.8, 1.25, H[0], 0, k, -3, .7); sing(p, BAR, 1, H[0], 0, k, -4, 0, V); chordpad(p, 3.4, k.chord(H[0], 0, 62, 4), 1.3, 'strings', -12, .3, .1, .4, 1.3); parts['b'] = p
    p = Part(4 * BAR, 5); arrive(p, 0, k, 0, 0, 1); leave(p, BAR, k, 0, 0, -12); home(p, 0, 0, k, 1, V); parts['r'] = p
    p = Part(8 * BAR, 5); W = THIRD['descent']; arrive(p, 0, k, H[1], 0, 1); chordpad(p, .6, k.chord(H[1], 0, 62, 3), 1.8, 'ah', -14, .5, .4, .7)
    leave(p, BAR, k, 0, 0, -5); weightless(p, BAR, 2.6, k, E[1], key, -4); chordpad(p, BAR + .4, [k.root + key + 36], 4.2, 'high', -17, 1, 1.4, .9)   # one thin line is left
    for t, g in ((5.0, -5), (5.42, -9), (6.2, -4), (6.62, -8)): p.put(t, drum(44, .8, .05), g, 0, .35)   # a heart, in the dark
    D = W - 6.9; fall(p, 6.9, D - .32, 0); x = 6.9; gap = .6   # and the long fall
    while x < W - .4: q = (x - 6.9) / D; p.put(x, boomless(58 + 40 * q, 38, .35, .05), -12 + 7 * q, 0, .2); p.put(x, pad(k.low(I[3], key) + 12, .1, 'strings', .01, .1), -13 + 6 * q, 0, .3); x += gap; gap = max(.1, gap * .84)
    for i, m in enumerate(k.chord(I[3], key, 48, 9)): p.put(6.9 + D * i / 11, pad(m, D * (1 - i / 11) - .35, 'strings', .2, .05, 1), -14, 0, .4)
    lean(p, BAR, W, .75); cut(p, W - .34, W); arrive(p, W, k, 0, key, 1.5); home(p, W, key, k, 1.6, V); parts['l'] = p
    return write(f'descent-{el}', parts)


# ---- 2b. The slow descent. Music under a film about nature: slow chords, a harp, one voice. No drums, no crash, nothing that lands; a trait's words get a few quiet notes.
def bed(p, t, dur, c, key, k, g, a=1.0, r=1.4):
    low = k.low(c, key); chordpad(p, t, [low - 12, low], dur, 'warm', g - 5, a, r, .15); chordpad(p, t, k.chord(c, key, 52, 4), dur, 'strings', g - 11, a * 1.2, r, .6); chordpad(p, t, k.chord(c, key, 64, 3), dur, 'high', g - 19, a * 1.5, r, .8)
def ripple(p, t, dur, c, key, k, g, gap=.6):   # a harp that never hurries
    C = k.chord(c, key, 57, 7); [p.put(t + i * gap, harp(C[[0, 2, 4, 3, 5, 4, 2, 1][i % 8]], 2.6, .45), g - 13 - 2 * (i % 2), .5 * np.sin(i * 1.3), .65) for i in range(int(dur / gap))]
def quietly(p, t, c, key, k, g):   # the words of a trait
    for i, m in enumerate(k.chord(c, key, 69, 4)): p.put(t + i * .16, bell(m, 4), g - 13 - i, .5 * np.sin(i * 2), .85); p.put(t + i * .16, harp(m - 12, 3, .5), g - 10, -.4 * np.sin(i * 2), .7)
def travel(p, t, dur, c, key, k, g):   # between two places: high air and one low note
    n = N(dur); w = np.sin(np.pi * np.linspace(0, 1, n)) ** 2; p.put(t, wide(lambda: shape(noise(n), 180, 1300)) * w[:, None] * .16, g - 8, 0, .5); chordpad(p, t, [k.low(c, key)], dur, 'warm', g - 5, 1, 1.6, .3); chordpad(p, t, k.chord(c, key, 66, 3), dur, 'high', g - 15, 1, 1.6, .85); [p.put(t + .8 + i * 1.2, bell(k.chord(c, key, 78, 5)[(i * 3) % 5], 4), g - 17, .7 * np.sin(i * 2.3), .9) for i in range(int((dur - .8) / 1.2))]
def bloom(p, t, dur, c, key, k, g, big=False):   # a place opens
    bed(p, t, dur, c, key, k, g, .7); chordpad(p, t, k.chord(c, key, 55, 5), dur, 'ah', g - (10 if big else 14), 1.1, 1.8, .75); [p.put(t + .1 + i * .11, harp(m, 3, .5), g - 11, i / 12 - .5, .65) for i, m in enumerate(k.chord(c, key, 45, 11 if big else 8))]
    if big: chordpad(p, t, k.chord(c, key, 48, 4), dur, 'organ', g - 15, 1.2, 1.8, .6); chordpad(p, t, [k.low(c, key), k.low(c, key) + 7], dur, 'brass', g - 13, 1.4, 1.8, .6); chordpad(p, t, k.chord(c, key, 74, 3), dur, 'strings', g - 13, 1.2, 1.8, .7)
def calm(el):
    k = Key(el); I, H, E = k.P['intro'], k.P['hits'], k.P['end']; key = {'heat': 2, 'cold': 3, 'water': 2, 'light': 5, 'shadow': 3}[el]; V, W = ('strings', 12, -12), ('ah', 0, -9); parts = {}
    # b: 7.2 to 22.8. Words at 2.4, away at 7.2, the second place fills the screen at 10.8.
    p = Part(15.6, 3); bed(p, 0, 2.6, I[3], 0, k, -3, .25); ripple(p, 0, 2.4, I[3], 0, k, -3); bed(p, 2.4, 2.6, 0, 0, k, -2, .5); quietly(p, 2.4, 0, 0, k, -2); bed(p, 4.8, 2.6, H[0], 0, k, -3, .6); ripple(p, 4.8, 2.4, H[0], 0, k, -4)
    travel(p, 7.2, 3.4, I[3], 0, k, -4); bloom(p, 9.6, 3.8, 0, 0, k, -2); sing(p, 10.8, 0, 0, 0, k, -2, 0, V); bed(p, 13.2, 2.6, I[3], 0, k, -3, .6); ripple(p, 13.2, 2.4, I[3], 0, k, -3); sing(p, 13.2, 1, I[3], 0, k, -4, 0, V); parts['b'] = p
    two = lambda p: (bed(p, 0, 2.6, 0, 0, k, -2, .4), quietly(p, 0, 0, 0, k, -1), bed(p, 2.4, 2.6, E[1], 0, k, -3, .6), ripple(p, 2.4, 2.4, E[1], 0, k, -4))   # the same for a rare and a legendary world, until the camera leaves again
    p = Part(12, 5); two(p); bed(p, 4.8, 2.6, E[2], 0, k, -4, .6); ripple(p, 4.8, 2.4, E[2], 0, k, -5); bed(p, 7.2, 4, 0, 0, k, -5, .6, 2.6); quietly(p, 7.2, 0, 0, k, -5); parts['r'] = p
    # l: 22.8 on. Away at 4.8, night, the third place fills the screen at 9.6, words at 15.6.
    p = Part(27.6, 5); two(p); travel(p, 4.8, 4.2, E[1], key, k, -4); chordpad(p, 6.4, k.chord(I[3], key, 55, 4), 1.9, 'strings', -15, .9, .8, .6, .6)
    bloom(p, 8.1, 4.2, 0, key, k, 1, True); sing(p, 9.6, 0, 0, key, k, 0, 0, W); sing(p, 9.6, 0, 0, key, k, -1, 0, V); bed(p, 12, 3.8, I[3], key, k, -1, .7); ripple(p, 12, 3.6, I[3], key, k, -2); sing(p, 12, 1, I[3], key, k, -2, 0, V)
    bloom(p, 15.6, 2.8, 0, key, k, -1); quietly(p, 15.6, 0, key, k, 1); bed(p, 18, 2.6, E[1], key, k, -2, .6); ripple(p, 18, 2.4, E[1], key, k, -3); sing(p, 18, 1, E[1], key, k, -3, 0, V); bed(p, 20.4, 2.6, E[2], key, k, -3, .6); ripple(p, 20.4, 2.4, E[2], key, k, -4); bed(p, 22.8, 4.4, 0, key, k, -4, .6, 3); quietly(p, 22.8, 0, key, k, -4); parts['l'] = p
    return write(f'calm-{el}', parts, -17.5)


# ---- 2c. The grand descent. The slow one's calm while the art stands alone, but everything leads somewhere: before a rare or unique trait the music climbs, holds its breath, and lands with the world's own element.
def climb(p, t, dur, c, key, k, g, size):   # ends in a short silence just before the landing
    n = N(dur - .3); w = np.linspace(0, 1, n); D = dur - .3; low = k.low(c, key)
    p.put(t, pad(low - 12, D, 'warm', .4, .05, 1), g - 5, 0, .1); x = 0; gap = .6
    while x < D - .05: q = x / D; p.put(t + x, pad(low + (12 if int(x / .3) % 4 == 2 else 0), .16, 'strings', .008, .1), g - 15 + 10 * q, .3 * np.sin(x * 9), .3); x += .3 if q < .6 else .15
    x = 0
    while x < D - .08: q = x / D; p.put(t + x, boomless(56 + 40 * q, 37, .5, .05), g - 16 + (10 + 3 * size) * q, 0, .3); x += gap; gap = max(.12, gap * (.86 if size > 1 else .8))
    for i, m in enumerate(k.chord(c, key, 48, 10 if size > 1 else 7)): a = D * i / (13 if size > 1 else 10); p.put(t + a, pad(m, D - a, 'strings', .25, .05, 1), g - 13, .5 * np.sin(i * 2), .45); p.put(t + a, harp(m + 12, 1.6, .6), g - 13 + 4 * i / 10, -.5 * np.sin(i * 2), .6)
    chordpad(p, t + D * .35, k.chord(c, key, 58, 4), D * .65, 'ah', g - 13 + 2 * size, .5, .05, .6, 1.4); p.put(t + D * .3, wide(lambda: shape(noise(N(D * .7)), 900, 6500)) * (np.linspace(0, 1, N(D * .7)) ** 2.6)[:, None] * .3, g - 7 + 2 * size, 0, .35)
    if size > 1: chordpad(p, t + D * .5, [low, low + 7], D * .5, 'brass', g - 11, .5, .05, .4, 1.6); p.put(t + D - min(D, 2.4), riser(min(D, 2.4), 500), g - 8, 0, .3)
def grand(el):
    k = Key(el); I, H, E = k.P['intro'], k.P['hits'], k.P['end']; key = {'heat': 2, 'cold': 3, 'water': 2, 'light': 5, 'shadow': 3}[el]; V = ('strings', 12, -12); parts = {}
    # b: 7.2 to 18. The first trait's words at 1.2, away at 4.8, the second place at 7.2, and from there the climb.
    p = Part(10.8, .5); bed(p, 0, 1.4, I[3], 0, k, -4, .2, .8); bed(p, 1.2, 2.6, 0, 0, k, -3, .4); quietly(p, 1.2, 0, 0, k, -2); bed(p, 3.6, 1.6, H[0], 0, k, -4, .5); ripple(p, 2.4, 2.4, 0, 0, k, -5)
    travel(p, 4.8, 2.6, I[3], 0, k, -4); bloom(p, 6.6, 1.8, H[0], 0, k, -4); sing(p, 7.2, 0, H[0], 0, k, -5, 0, V); climb(p, 7.8, 3.0, I[3], 0, k, -1.5, 1); cut(p, 10.5, 11.3); parts['b'] = p
    def rare(p): strike(p, 0, k, el, 1, 0, 0); p.put(0, drum(46, 2.2, .4), -5, 0, .35); p.put(0, boomless(92, 35, 2, .11), -4, 0, .1); chordpad(p, 0, k.chord(0, 0, 55, 5), BAR, 'ah', -10, .04, 1.4, .7); under(p, .3, 1.1, 0, 0, k, -6, .6); sing(p, 1.2, 0, 0, 0, k, -5)   # the same for a rare and a legendary world until the camera leaves again
    p = Part(12, 4); rare(p); [(under(p, 2.4 * b, 1.7 if b == 3 else 1, c, 0, k, -5 - b, .6), moving(p, 2.4 * b, c, 0, k, -7 - b, .5)) for b, c in ((2, E[2]), (3, 0))]; sing(p, 4.8, 1, E[2], 0, k, -6); quietly(p, 7.2, 0, 0, k, -5); parts['r'] = p
    # l: 18 on. Away at 3.6, night, the third place at 7.2, the great climb, the landing at 12.
    p = Part(24, 5); rare(p); travel(p, 3.6, 3.6, E[1], key, k, -5); bloom(p, 6.0, 2.4, E[1], key, k, -4); [p.put(6.0 + a, drum(44, 1, .05), -13, 0, .4) for a in (0, .3)]; climb(p, 7.2, 4.8, I[3], key, k, -3, 1.6); lean(p, 7.2, 12, .8); cut(p, 11.66, 12)
    strike(p, 12, k, el, 1.6, 0, key); [p.put(12 + a, drum(f, 2.6, .4), -5 + z, 0, .4) for a, f, z in ((0, 40, 3), (.02, 55, 1), (1.2, 48, -5), (1.8, 48, -4), (2.4, 42, -1))]; home(p, 12, key, k, 1.7)
    if el == 'light': chordpad(p, 12, k.chord(0, key, 50, 6), BAR, 'brass', -4, .02, 1.2); p.put(12, boomless(100, 34, 2.4, .12), 3, 0, .1); p.put(12, crash(5), -6, 0, .4)   # light alone lands softly; it needs the push
    sing(p, 12, 0, 0, key, k, -3, 0, ('ah', 0, -8)); sing(p, 14.4, 1, E[1], key, k, -4, 0, ('brass', 0, -11)); parts['l'] = p
    return write(f'grand-{el}', parts, -15.5)


# ---- 2d. Drum roll, swell, hush. One timetable, three ways to come to a name. Nothing strikes, nothing sounds like an effect: what happens at a name is music, and the name is only a little louder than the way to it.
def rolling(p, t, dur, c, key, k, g, size):   # soft mallets on one low drum, from almost nothing
    f = M.hz(k.low(c, key)); f *= 2 ** np.ceil(np.log2(50 / f)); x = 0; i = 0
    while x < dur - .03: q = x / dur; p.put(t + x, drum(f * (1 + .012 * (i % 2)), .55, .1), g - 27 + (15 + 2 * size) * q ** 1.25, .16 * (-1) ** i, .45); x += .085 + .006 * np.sin(i * 1.7); i += 1
def rise(p, t, dur, c, key, k, g, size, a=1.3):   # strings and voices that open towards the name and hold a little past it
    low = k.low(c, key); chordpad(p, t, [low - 12, low], dur + .1, 'warm', g - 6, 1, .5, .15, a * .7); chordpad(p, t, k.chord(c, key, 50, 5), dur + .1, 'strings', g - 10, .8, .5, .6, a); chordpad(p, t + dur * .25, k.chord(c, key, 58, 4), dur * .75 + .1, 'ah', g - 14 + size, .8, .6, .75, a); chordpad(p, t + dur * .4, k.chord(c, key, 70, 3), dur * .6 + .1, 'high', g - 17, .8, .6, .8, a)
def opened(p, t, c, key, k, g, size, a, dur=3.2):   # the chord a name stands in: a is how slowly it comes
    low = k.low(c, key); chordpad(p, t, [low - 12, low], dur, 'warm', g - 4, a, 1.8, .15); chordpad(p, t, k.chord(c, key, 50, 5), dur, 'strings', g - 9, a, 1.8, .6); chordpad(p, t, k.chord(c, key, 62, 3), dur, 'ah', g - 14 + 2 * size, a * 1.3, 1.8, .75); chordpad(p, t, k.chord(c, key, 72, 3), dur, 'high', g - 18, a * 1.5, 1.8, .8)
    if size > 1: chordpad(p, t, k.chord(c, key, 45, 4), dur + .8, 'organ', g - 15, a * 1.5, 2, .6); chordpad(p, t, [low, low + 7], dur + .4, 'brass', g - 15, a * 2 + .2, 2, .6)
    [p.put(t + a * .5 + i * (.11 if size > 1 else .14), harp(m, 3, .45), g - 13, i / 9 - .5, .7) for i, m in enumerate(k.chord(c, key, 50, 9 if size > 1 else 6))]
def soft(kind):
    def make(el):
        k = Key(el); I, H, E = k.P['intro'], k.P['hits'], k.P['end']; key = {'heat': 2, 'cold': 3, 'water': 2, 'light': 5, 'shadow': 3}[el]; V, W = ('strings', 12, -12), ('ah', 0, -9); parts = {}
        def towards(p, t, dur, c, ky, size, g):   # t + dur is the moment of the name
            if kind == 'roll': rolling(p, t + dur * .12, dur * .88, 0, ky, k, g, size); rise(p, t, dur, c, ky, k, g - 5, size)
            if kind == 'swell': rise(p, t, dur, c, ky, k, g - .5, size); [p.put(t + dur * (.45 + .55 * i / 12), harp(m, 2.4, .4), g - 20 + 6 * i / 12, i / 12 - .5, .7) for i, m in enumerate(k.chord(c, ky, 45, 12))]
            if kind == 'hush': chordpad(p, t, [k.low(c, ky)], dur * .5, 'warm', g - 9, .6, 1.2, .3); chordpad(p, t, k.chord(c, ky, 72, 2), dur * .55, 'high', g - 16, .8, 1.1, .85); [p.put(t + dur - x, drum(50, 1.6, .08), g - 9 - y, 0, .6) for x, y in ((2.1, 0), (1.2, 3))]
        def named(p, t, ky, size):
            g = -1 + 1.5 * (size > 1)
            if kind == 'roll': p.put(t, drum(48, 2.4, .1), g - 9, 0, .5); opened(p, t, 0, ky, k, g, size, .22)
            if kind == 'swell': opened(p, t - .1, 0, ky, k, g, size, .35)
            if kind == 'hush': p.put(t, bell(k.chord(0, ky, 69, 1)[0], 5), g - 15, 0, .9); opened(p, t + .9, 0, ky, k, g - .5, size, 1.3)
        # b: 7.2 to 16.8. The first name at once, away at 2.4, the second place fills the screen at 6.0.
        p = Part(9.6, .8); bed(p, 0, 2.6, 0, 0, k, -3, .25); quietly(p, 0, 0, 0, k, -3); travel(p, 2.4, 3.6, I[3], 0, k, -4); bloom(p, 4.6, 2.4 if kind != 'hush' else 3, H[0], 0, k, -4); sing(p, 6.0, 0, H[0], 0, k, -6, 0, V); towards(p, 6.2, 3.4, I[3], 0, 1, -1 if kind == 'hush' else 4.5); parts['b'] = p
        def rare(p): named(p, 0, 0, 1); bed(p, 2.4, 2.2, E[1], 0, k, -5, .8)   # the same for a rare and a legendary world until the camera leaves again
        p = Part(12, 5); rare(p); ripple(p, 2.4, 2.4, E[1], 0, k, -5); bed(p, 4.8, 2.6, E[2], 0, k, -5, .6); ripple(p, 4.8, 2.4, E[2], 0, k, -6); bed(p, 7.2, 4, 0, 0, k, -5, .6, 2.6); quietly(p, 7.2, 0, 0, k, -6); parts['r'] = p
        # l: 16.8 on. Away at 3.6, night, the third place at 7.2, its name at 12.
        p = Part(24, 5); rare(p); travel(p, 3.6, 3.8, E[1], key, k, -4); bloom(p, 5.6, 3.2, 0, key, k, -3, True); sing(p, 7.2, 0, 0, key, k, -5, 0, V); towards(p, 7.7, 4.3, I[3], key, 2, .5 if kind == 'hush' else 4); named(p, 12, key, 2)
        sing(p, 14.4, 1, E[1], key, k, -2, 0, W); bed(p, 14.4, 2.6, E[1], key, k, -2, .7); ripple(p, 14.4, 2.4, E[1], key, k, -3); bed(p, 16.8, 2.6, E[2], key, k, -3, .6); ripple(p, 16.8, 2.4, E[2], key, k, -4); bed(p, 19.2, 4.4, 0, key, k, -4, .6, 3); quietly(p, 19.2, 0, key, k, -4); parts['l'] = p
        return write(f'{kind}-{el}', parts, -17.5)
    return make


# ---- 3. The rule speaks. Here only the harmony; the landings are single sounds (below), chosen by what a trait does and tuned to the world's key by the page.
def rule(el):
    k = Key(el); I, H, E = k.P['intro'], k.P['hits'], k.P['end']; key = {'heat': 2, 'cold': 3, 'water': 2, 'light': 5, 'shadow': 3}[el]; parts = {}
    def pulse(p, t, c, ky, x): L = k.low(c, ky) + 12; [p.put(t + i * BAR / 8, pad(L + (12 if i in (3, 6) else 0), .16, 'strings', .008, .12), -12 + 5 * x - 3 * (i % 2), .3 * (-1) ** i, .3) for i in range(8)]
    p = Part(2 * BAR, 3); under(p, 0, 1, I[3], 0, k, -4, .4); pulse(p, 0, I[3], 0, .3); under(p, BAR, 1, H[0], 0, k, -3, .8); pulse(p, BAR, H[0], 0, .8); sing(p, BAR, 1, H[0], 0, k, -4); parts['b'] = p
    p = Part(4 * BAR, 5); under(p, 0, 1, 0, 0, k, -2, .8); home(p, 0, 0, k, 1); parts['r'] = p
    p = Part(8 * BAR, 5); W = THIRD['rule']; under(p, 0, .9, H[1], 0, k, -4, .6); cut(p, BAR - .1, BAR + .02)
    low = k.low(0, key); p.put(BAR + .2, pad(low - 12, W - BAR - .7, 'warm', 1.2, .1), -7, 0, .2); p.put(BAR + .2, pad(low, W - BAR - .7, 'oh', 2, .1, .8), -13, 0, .6)   # one low note under the words
    chordpad(p, W - BAR, k.chord(I[3], key, 55, 6), BAR - .4, 'strings', -8, .2, .05, .4, 2.2); chordpad(p, W - BAR, k.chord(I[3], key, 62, 4), BAR - .4, 'ah', -11, .2, .05, .6, 2); p.put(W - BAR, riser(BAR - .36, 500), -4, 0, .3); cut(p, W - .34, W)
    under(p, W, 1, 0, key, k, 0, 1); chordpad(p, W, k.chord(0, key, 55, 7), BAR * 1.5, 'ah', -7, .03, 1.8, .7); chordpad(p, W, [low, low + 7, low + 12], BAR * 1.2, 'brass', -6, .03, 1.4); chordpad(p, W, k.chord(0, key, 60, 5), BAR * 1.2, 'strings', -9, .03, 1.4); p.put(W, crash(6), -12, 0, .4); p.put(W, boomless(96, 33, 2.6, .12), 1, 0, .1); home(p, W, key, k, 1.6); parts['l'] = p
    return write(f'rule-{el}', parts)
# Single sounds in C, one for each thing a trait can earn, one strike for each element, and the note a word of the rule falls on.
def single(name):
    M.rng = np.random.default_rng(zlib.crc32(name.encode())); M.TABLE.clear(); p = Part(2.2, 1.6); C = [48, 55, 60, 64, 67, 72, 76, 79, 84, 88]
    if name == 'earn-energy': [p.put(i * .055, (lambda t, f: np.sign(np.sin(2 * np.pi * f * t)) * np.exp(-t * 16) * .1 + np.sin(2 * np.pi * f * 2 * t) * np.exp(-t * 9) * .2)(T(.5), M.hz(m)), -4, .6 * (-1) ** i, .5) for i, m in enumerate([60, 67, 72, 79, 84, 79, 84, 91, 96])]; p.put(.5, sweep(.5, 6000, 900) * .6, -12, 0, .5); p.put(0, boomless(120, 60, .9, .05), -5, 0, .2); chordpad(p, .02, [48, 60, 67, 72], 1.4, 'strings', -9, .03, .8)
    if name == 'earn-food': [p.put(i * .08, sum(a * np.sin(2 * np.pi * M.hz(m) * q * T(.7)) * np.exp(-T(.7) * d) for q, a, d in ((1, .5, 8), (3.9, .18, 22), (9.2, .06, 50))), -2, .5 * np.sin(i), .4) for i, m in enumerate([60, 64, 67, 72, 76, 79, 84])]; p.put(0, boomless(98, 65, .9, .05), -5, 0, .2); chordpad(p, 0, [48, 55, 64, 67], 1.5, 'warm', -6, .05, .9)
    if name == 'earn-science': [p.put(i * .07, bell(m, 2.4), -4 - .4 * i, .8 * np.sin(i * 2.1), .7) for i, m in enumerate([84, 79, 88, 91, 86, 95, 96])]; chordpad(p, 0, [60, 67, 74, 79], 1.6, 'glass', -8, .03, 1.2, .7); p.put(0, boomless(90, 60, .7, .05), -8, 0, .2)
    if name == 'earn-prestige': [p.put(a, pad(m, l, 'brass', .02, .25), -4, 0, .5) for a, l, ms in ((0, .15, (60, 67)), (.2, .15, (64, 72)), (.4, 1.2, (67, 72, 76, 84))) for m in ms]; [p.put(.4 + i * .05, bell(m, 3), -9, .5 * np.sin(i), .7) for i, m in enumerate([84, 88, 91, 96])]; p.put(.4, boomless(110, 55, 1, .06), -4, 0, .2)
    if name.startswith('strike-'):
        el = name[7:]; p.put(0, sweep(.16, 900, 7000, 1, 5) * np.linspace(0, 1, N(.16))[:, None], -2, 0, .1); a = .16; n = N(1.6); tt = T(1.6)
        p.put(a, sum(g * np.sin(2 * np.pi * f * tt + f) * np.exp(-tt * d) for f, g, d in ((523, .3, 5), (1307, .3, 6), (2093, .28, 7), (3271, .22, 9), (5190, .16, 12))), -5, .1, .5); p.put(a, shape(noise(N(.12)), 1200, 12000) * np.exp(-T(.12) * 50), 1, 0, .4); p.put(a, boomless(150, 42, 1.3, .045), 3, 0, .15); chordpad(p, a, [36, 48, 55, 60], .55, 'brass', -4, .01, .5)
        lo, hi, d = dict(heat=(90, 1400, 2.4), cold=(3500, 12000, 6), water=(250, 3200, 2.2), light=(7000, 15000, 3), shadow=(60, 500, 1.6))[el]; p.put(a, wide(lambda: shape(noise(n), lo, hi) * (flutter(n) if el == 'heat' else 1)) * np.exp(-tt * d)[:, None] * .5, -3, 0, .4)
        if el == 'cold': [p.put(a + .02 + R().random() ** 2 * .9, bell(84 + int(R().choice([0, 3, 7, 10, 12])), 1.2), -13, R().uniform(-.8, .8), .7) for _ in range(16)]
        if el == 'light': [p.put(a + i * .03, bell(m, 2), -11, .5, .7) for i, m in enumerate([84, 91, 96])]
    if name == 'word': p.put(0, bell(60, 3.5), -5, 0, .8); p.put(0, bell(72, 3), -9, 0, .8); p.put(0, pad(48, .7, 'oh', .02, 1.2), -7, 0, .7); p.put(0, boomless(70, 48, .5, .04), -9, 0, .3)
    return write(name, {'': p}, -17 if name == 'word' else -15)
SINGLES = [f'earn-{r}' for r in ('energy', 'food', 'science', 'prestige')] + [f'strike-{e}' for e in ELS] + ['word']


def write(name, parts, level=-15.5):
    A = {n: p.mix() for n, p in parts.items()}; ref = np.concatenate([x for x in A.values()]); g = db(level - lufs(ref)['I']); os.makedirs(OUT, exist_ok=True); size = {}
    for n, x in A.items(): x = shape(x, 28, None); x = (x + .45 * shape(x, 2600, None, 1)) * g; x = np.tanh(x * 1.05) * .94; m = min(len(x), N(1.4)); x[-m:] *= (np.linspace(1, 0, m) ** 1.5)[:, None]; f = f'{OUT}{name}{"-" + n if n else ""}.mp3'; save(f, x, args=('-b:a', '112k')); size[n] = round(os.path.getsize(f) / 1024)
    return name, size


def job(name):
    if name in SINGLES: return single(name)
    kind, el = name.split('-'); M.rng = np.random.default_rng(zlib.crc32(name.encode())); M.TABLE.clear(); return dict(roll=soft('roll'), swell=soft('swell'), hush=soft('hush'), grand=grand, calm=calm, element=element, descent=descent, rule=rule)[kind](el)


if __name__ == '__main__':
    A = sys.argv[1:]; todo = [j for j in [f'{k}-{e}' for e in ELS for k in ('roll', 'swell', 'hush', 'grand', 'calm', 'element', 'descent', 'rule')] + SINGLES if not A or any(a in j for a in A)]
    with Pool(4) as p:
        for r in p.imap_unordered(job, todo): print(*r, flush=True)
