# The reveal music of the fourth open galaxy, composed and played in code: one piece per element, one per pair of elements, one for the Heart. No outside sounds but our own booms and ambiences in public/planets/sound.
# A piece is cut in parts that fit end to end, so nobody hears how many traits a world has: a = the opening up to the first landing, b c d = one more landing each, e1..e4 = the ending after that many landings. One bar is 2.4 s everywhere.
#   python3 tools/galaxy4/music.py [heat cold heat-water ...]   (all: about two minutes)
import os, sys, zlib, json, numpy as np
from multiprocessing import Pool
sys.path.insert(0, 'tools')
from audiolib import load, save, lufs, SR
OUT, BAR = 'public/planets/sound/g4/', 2.4; U = BAR / 12   # a twelfth of a bar: 3 make a beat of four, 4 a beat of three
KEYS = ['heat', 'cold', 'water', 'light', 'shadow']
SCALE = dict(phryd=[0, 1, 4, 5, 7, 8, 10], aeol=[0, 2, 3, 5, 7, 8, 10], lyd=[0, 2, 4, 6, 7, 9, 11], ion=[0, 2, 4, 5, 7, 9, 11], harm=[0, 2, 3, 5, 7, 8, 11], dor=[0, 2, 3, 5, 7, 9, 10], mix=[0, 2, 4, 5, 7, 9, 10], hmaj=[0, 2, 4, 5, 7, 8, 11])
# root (midi), scale, chords of the opening, of each landing, of the ending; the tune (degree, start, length) in two bars
ONE = {
 'heat': dict(root=50, scale='phryd', intro=[0, 0, 0, 1], hits=[1, 3, 0], end=[0, 1, 6, 0, 3, 1, 1, 0], tune=[[(0, 0, 3), (4, 3, 4.5), (5, 7.5, 1.5), (4, 9, 3)], [(3, 0, 3), (4, 3, 1.5), (3, 4.5, 1.5), (1, 6, 3), (0, 9, 3)]], amb='fire'),
 'cold': dict(root=52, scale='aeol', intro=[0, 0, 5, 6], hits=[5, 2, 0], end=[0, 5, 2, 6, 0, 5, 6, 0], tune=[[(4, 0, 4), (2, 4, 4), (6, 8, 4)], [(5, 0, 4), (4, 4, 8)]], amb='ice'),
 'water': dict(root=49, scale='ion', intro=[0, 3, 0, 4], hits=[3, 5, 0], end=[0, 5, 3, 4, 0, 5, 1, 0], tune=[[(0, 0, 3), (2, 3, 2), (4, 5, 1), (7, 6, 6)], [(6, 0, 3), (4, 3, 3), (5, 6, 6)]], amb='temperate'),
 'light': dict(root=57, scale='ion', intro=[0, 0, 3, 4], hits=[3, 4, 0], end=[0, 4, 5, 3, 0, 4, 3, 0], tune=[[(0, 0, 1.5), (4, 1.5, 1.5), (7, 3, 3), (8, 6, 3), (9, 9, 3)], [(11, 0, 6), (9, 6, 3), (8, 9, 3)]], amb='crystal'),
 'shadow': dict(root=48, scale='harm', intro=[0, 0, 5, 4], hits=[5, 3, 0], end=[0, 5, 3, 4, 0, 5, 4, 0], tune=[[(0, 0, 6), (-1, 6, 3), (0, 9, 3)], [(3, 0, 6), (2, 6, 6)]], amb='haze'),
}
# Three other pieces for Water, made to choose from (2026-12-26). The tide was picked and is what 'water' makes now; ONE['water'] above still gives Water's voice in the pieces for two elements. The others go beside the game's own, into g4-water/, only if asked for:  python3 tools/galaxy4/music.py deep storm
PICK = {'water': 'tide'}
TRY = {
 'deep': dict(root=50, scale='dor', intro=[0, 0, 5, 3], hits=[5, 3, 0], end=[0, 5, 3, 4, 0, 2, 3, 0], tune=[[(0, 0, 6), (2, 6, 3), (1, 9, 3)], [(4, 0, 6), (3, 6, 6)]], amb='temperate', voice=('oh', -12, -4)),   # far down: a low choir, slow swells, single drops
 'tide': dict(root=45, scale='lyd', intro=[0, 1, 5, 4], hits=[5, 1, 0], end=[0, 1, 5, 4, 0, 5, 1, 0], tune=[[(4, 0, 4), (6, 4, 2), (8, 6, 6)], [(7, 0, 4), (4, 4, 2), (5, 6, 6)]], amb='temperate', voice=('strings', 12, -6)),   # broad strings that rise and break like waves, three to a bar
 'storm': dict(root=47, scale='harm', intro=[0, 0, 5, 4], hits=[5, 3, 0], end=[0, 5, 3, 4, 0, 5, 4, 0], tune=[[(0, 0, 3), (4, 3, 3), (3, 6, 1.5), (2, 7.5, 1.5), (1, 9, 3)], [(2, 0, 3), (3, 3, 3), (4, 6, 6)]], amb='temperate', voice=('brass', 0, -7)),   # open sea in bad weather: running low strings, drums, brass
}
PAIR = {'heat-cold': (50, 'aeol'), 'heat-water': (53, 'dor'), 'heat-light': (52, 'mix'), 'heat-shadow': (49, 'phryd'), 'cold-water': (54, 'lyd'), 'cold-light': (56, 'lyd'), 'cold-shadow': (47, 'harm'), 'water-light': (51, 'ion'), 'water-shadow': (48, 'dor'), 'light-shadow': (53, 'hmaj')}
rng = None
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
db = lambda d: 10 ** (d / 20)


def env(n, a, r, hold=None):   # attack, then level, then release over the last r seconds
    e = np.ones(n); A, R = min(n, int(a * SR)), min(n, int(r * SR)); e[:A] = np.sin(np.linspace(0, np.pi / 2, A)) ** 2 if A else 1; e[n - R:] *= np.cos(np.linspace(0, np.pi / 2, R)) ** 2; return e


def shape(x, lo=None, hi=None, order=2):   # a gentle filter, done on the whole sound at once
    X = np.fft.rfft(x, axis=0); f = np.fft.rfftfreq(len(x), 1 / SR) + 1e-6; g = np.ones_like(f)
    if lo: g *= 1 / np.sqrt(1 + (lo / f) ** (2 * order))
    if hi: g *= 1 / np.sqrt(1 + (f / hi) ** (2 * order))
    return np.fft.irfft(X * (g[:, None] if x.ndim > 1 else g), len(x), axis=0)


# Many players on one note: every partial is a small cloud of frequencies, not a line. kind sets the instrument's colour.
FORM = {'ah': [(700, 130, 1), (1150, 160, .6), (2800, 300, .25)], 'oh': [(430, 110, 1), (820, 130, .45), (2500, 300, .12)]}
TABLE = {}


def table(m, kind):
    k = (m, kind)
    if k in TABLE: return TABLE[k]
    N = 2 ** 18; f0 = hz(m); F = np.fft.rfftfreq(N, 1 / SR); A = np.zeros(len(F)); K = int(min(60, 9000 / f0)); wide = dict(strings=22, high=14, brass=9, ah=30, oh=34, warm=18, glass=5, organ=4).get(kind.split('+')[0], 18)
    for h in range(1, K + 1):
        f = f0 * h * (1 + (3e-4 * h * h if kind == 'glass' else 0)); a = {'strings': h ** -1.15 * (1.35 if h % 2 == 0 else 1), 'high': h ** -1.6, 'brass': h ** -.85 * np.exp(-((f / 2600) ** 1.4)), 'warm': h ** -1.9, 'glass': (1 if h in (1, 3, 6, 10) else .06) / h, 'organ': 1 / h if h in (1, 2, 3, 4, 6, 8) else 0}.get(kind, h ** -.9)
        if kind in FORM: a *= sum(g * np.exp(-.5 * ((f - c) / w) ** 2) for c, w, g in FORM[kind]) + .015 + (.5 if h == 1 else 0)
        bw = max(1.0, (2 ** (wide / 1200) - 1) * f) ; i0, i1 = np.searchsorted(F, [f - 4 * bw, f + 4 * bw]); s = F[i0:i1]; A[i0:i1] += a * np.exp(-.5 * ((s - f) / bw) ** 2) / np.sqrt(bw)
    out = []
    for _ in range(2): x = np.fft.irfft(A * np.exp(2j * np.pi * rng.random(len(F))), N); out.append(x / np.sqrt(np.mean(x ** 2)) * .1)
    TABLE[k] = np.stack(out, 1); return TABLE[k]


def pad(m, dur, kind='strings', a=.3, r=.5, swell=0):
    n = int((dur + r) * SR); T = table(m, kind); o = rng.integers(len(T)); x = T[(np.arange(n) + o) % len(T)] * env(n, a, r)[:, None]
    if swell: x *= (np.linspace(0, 1, n) ** swell)[:, None]
    return x


def harp(m, dur=1.6, bright=.5):   # a plucked string
    n = int(dur * SR); f = hz(m); t = np.arange(n) / SR; x = np.zeros(n)
    for h in range(1, int(min(22, 9000 / f)) + 1): x += np.sin(2 * np.pi * f * h * np.sqrt(1 + 1.2e-4 * h * h) * t + h) * abs(np.sin(np.pi * h * .23)) / h ** (1.5 - bright * .5) * np.exp(-t * (1.6 + .55 * h))
    return x * np.minimum(1, t / .002) * .32


def bell(m, dur=3.2, glass=True):
    n = int(dur * SR); f = hz(m); t = np.arange(n) / SR; P = [(1, 1, 1.1), (2.756, .5, 1.9), (5.404, .25, 3.2), (8.93, .1, 5)] if glass else [(.5, .35, .7), (1, 1, .9), (1.19, .3, 1.3), (2, .55, 1.5), (3, .3, 2.2), (4.2, .18, 3)]
    return sum(a * np.sin(2 * np.pi * f * p * t + p) * np.exp(-t * d) for p, a, d in P if f * p < 15000) * np.minimum(1, t / .0015) * .2


def drum(f=62, dur=1.3, hard=.5, seed=0):   # a big skin
    n = int(dur * SR); t = np.arange(n) / SR; p = 2 * np.pi * np.cumsum(f * (1 + 1.1 * np.exp(-t * 34))) / SR; x = np.sin(p) * np.exp(-t * 4.2) + .45 * np.sin(p * 1.59 + 1) * np.exp(-t * 8) + .25 * np.sin(p * 2.14) * np.exp(-t * 12); z = shape(rng.standard_normal(n), 300, 2600) * np.exp(-t * 42) * hard * 3; return np.tanh((x + z) * 1.3) * .5


def tick(dur=.09, lo=5000): n = int(dur * SR); return shape(rng.standard_normal(n), lo, 14000) * np.exp(-np.arange(n) / SR * 60) * .5
def crash(dur=4): n = int(dur * SR); t = np.arange(n) / SR; return np.stack([shape(rng.standard_normal(n), 2500, 12000) for _ in (0, 1)], 1) * (np.exp(-t * 1.5) * .8 + np.exp(-t * 9))[:, None] * .22
def riser(dur, lo=700): n = int(dur * SR); t = np.linspace(0, 1, n); a, b = (np.stack([shape(rng.standard_normal(n), l, h) for _ in (0, 1)], 1) for l, h in ((lo * .4, lo * 2), (lo * 3, 11000))); return (a * (1 - t)[:, None] + b * t[:, None]) * (t ** 2.6)[:, None] * .3


def hall(x, s=3.4):   # a large room, darker as it fades
    n = int(s * SR); t = np.arange(n) / SR; N = 2 ** int(np.ceil(np.log2(len(x) + n))); out = np.zeros((len(x) + n, 2))
    for c in (0, 1):
        ir = shape(rng.standard_normal(n), 180, 7000) * np.exp(-t * 6.9 / s * 1.6) * .6 + shape(rng.standard_normal(n), 120, 1800) * np.exp(-t * 6.9 / s) ; ir[:int(.018 * SR)] = 0; ir /= np.sqrt((ir ** 2).sum()); out[:, c] = np.fft.irfft(np.fft.rfft(x[:, c], N) * np.fft.rfft(ir, N), N)[:len(x) + n]
    return out


class Part:
    def __init__(s, length, tail=3.6): s.n = int((length + tail) * SR); s.dry = np.zeros((s.n, 2)); s.wet = np.zeros((s.n, 2))
    def put(s, t, x, g=0, pan=0, wet=.35):
        if x.ndim == 1: x = np.stack([x * np.cos((pan + 1) * np.pi / 4), x * np.sin((pan + 1) * np.pi / 4)], 1) * 1.2
        i = int(t * SR); a = max(0, -i); x = x[a:a + s.n - max(0, i)]; i = max(0, i); v = db(g); s.dry[i:i + len(x)] += x * v; s.wet[i:i + len(x)] += x * v * wet
    def hush(s, t0, t1):   # everything stops for a moment before a landing
        i, j, k = int(t0 * SR), int((t0 + .07) * SR), int(t1 * SR); s.dry[i:j] *= np.linspace(1, 0, j - i)[:, None]; s.dry[j:k] = 0; s.wet[i:j] *= np.linspace(1, 0, j - i)[:, None]; s.wet[j:k] = 0
    def mix(s): return s.dry + hall(s.wet)[:s.n]


STING = None


def compose(name):
    global rng, STING
    file = name; name = PICK.get(name, name); rng = np.random.default_rng(zlib.crc32(name.encode())); TABLE.clear(); style = name if name in TRY else None; els = KEYS if name == 'heart' else ['water'] if style else name.split('-'); dual = len(els) > 1; heart = name == 'heart'
    P = dict(TRY[style] if style else ONE[els[0]]); lift = [0, 3, 5, 8] if dual else [0, 2, 4, 5]
    if heart: P.update(root=50, scale='lyd', intro=[0, 0, 5, 4], hits=[5, 1, 4, 0], end=[0, 1, 5, 4, 0, 1, 4, 0], amb='legend')
    elif dual: P.update(root=PAIR[name][0], scale=PAIR[name][1]); P['intro'], P['hits'], P['end'] = {'phryd': ([0, 0, 0, 1], [1, 3, 0], [0, 1, 6, 0, 3, 1, 1, 0]), 'lyd': ([0, 0, 5, 1], [5, 1, 0], [0, 1, 5, 4, 0, 1, 4, 0]), 'mix': ([0, 6, 3, 4], [3, 6, 0], [0, 6, 3, 0, 0, 6, 3, 0])}.get(P['scale'], ([0, 0, 5, 4], [5, 3, 0], [0, 5, 3, 4, 0, 5, 4, 0]))
    sc, last = SCALE[P['scale']], len(P['hits'])
    deg = lambda d: sc[d % 7] + 12 * (d // 7)
    has = lambda k: k in els
    def chord(c, key, lo, n=4, ninth=False): L = sorted(P['root'] + key + deg(c + i) + 12 * o for i in ((0, 2, 4, 8) if ninth else (0, 2, 4)) for o in range(-4, 5)); return [m for m in L if m >= lo][:n]
    def tune(i, who): T = (P if style else ONE[who])['tune']; return T[i % 2]
    VOICE = {'heat': ('brass', 0, -7), 'cold': ('glass', 12, -8), 'water': ('high', 12, -8), 'light': ('ah', 0, -8), 'shadow': ('oh', -12, -5)}
    if style: VOICE['water'] = P['voice']
    def sing(p, t, bar, c, key, g=0, up=0, only=None):   # one bar of the tune, each element's half on its own instrument, long notes pulled onto the chord
        who = only or els[bar % len(els)] if dual else els[0]; tn = tune(bar if not dual else bar // len(els) + (bar % 2 if len(els) == 2 else 0), who); k, o, v = VOICE[who]; tones = [(c + i) % 7 for i in (0, 2, 4)]
        for d, s, l in tn:
            if l >= 3 and s in (0, 4, 6): d = min((x for x in range(d - 2, d + 3) if x % 7 in tones), key=lambda x: (abs(x - d), x))
            m = P['root'] + key + deg(d) + 12 + o + up
            p.put(t + s * U, pad(m, l * U, k, .05 if k in ('brass', 'glass') else .12, .35), g + v, 0, .5); p.put(t + s * U, pad(m + (12 if k != 'glass' else -12), l * U, 'high', .08, .3), g + v - 7, .2, .5)
            if who in ('cold', 'light'): p.put(t + s * U, bell(m + 12), g - 11, .3, .6)
            if who == 'water' and style != 'storm': p.put(t + s * U, harp(m + 12, 2), g - 8, -.3, .5)
    def drive(p, t, c, key, x, g=0):   # the moving part under a bar; x: how far along the build is, 0 to 1
        C = chord(c, key, 60, 6)
        if style == 'deep':   # a slow heart, and drops that fall into a large dark room
            for i in (0, 7): p.put(t + i * U, drum(41, 1.4, .12), g - 11 + 6 * x, 0, .35)
            for i, q in ((1, 3), (5, 5), (8, 2), (10, 4)) if x > .4 else ((2, 3), (8, 5)): p.put(t + i * U, harp(C[q], 2.6, .2), g - 16 + 5 * x, .7 * np.sin(i * 2.3), .95)
            L = P['root'] + key + deg(c) - 12
            for i in range(0, 12, 3): p.put(t + i * U, pad(L, 2.6 * U, 'warm', .12, .25), g - 13 + 6 * x, 0, .25)
            return
        if style == 'tide':   # one wave a bar: it gathers, crests on the third beat and runs back
            A = [C[0], C[1], C[2], C[3], C[4], C[5], C[4], C[3], C[2]]
            for m in chord(c, key, 52, 4): p.put(t, pad(m, 8 * U, 'strings', .5, .8, 1.6), g - 12 + 6 * x, 0, .5)
            p.put(t, riser(8 * U, 300)[:, :], g - 21 + 5 * x, 0, .5); p.put(t + 8 * U, crash(1.8), g - 25 + 6 * x, .3, .6)
            for i, m in enumerate(A): p.put(t + (3 + i * .75) * U, harp(m, 1.8, .35), g - 18 + 5 * x, i / 5 - .8, .6)
            for i in (0, 8): p.put(t + i * U, drum(50, 1.3, .3), g - (12 if i else 15) + 6 * x, 0, .3)
            return
        if style == 'storm':   # low strings that never stop, and drums under them
            L = P['root'] + key + deg(c); L -= 12 * (L > 52); S = [0, 0, 7, 0, 12, 0, 7, 0, 0, 0, 7, 12]
            for i in range(12): p.put(t + i * U, pad(L + S[i], .12, 'strings', .008, .09), g - (8 if i % 3 == 0 else 12) + 5 * x, .25 * (-1) ** i, .25)
            for i in ((0, 3, 6, 9, 10, 11) if x > .5 else (0, 6, 9)): p.put(t + i * U, drum(50 if i % 6 == 0 else 74, 1, .5), g - 12 + 6 * x - 2 * (i % 6 != 0), .3 * np.sin(i), .35)
            p.put(t + 6 * U, shape(crash(1.2), 1200, 7000), g - 21 + 5 * x, -.3, .5)
            return
        if has('heat'):
            for i, a in enumerate([1, 0, .45, .3, .8, 0, .5, .35, 1, 0, .45, .3, .7, .5, .8, .6]):
                if a and (a > .75 - x or x > .55): p.put(t + i * BAR / 16, drum(58 if a == 1 else 92 + 14 * (i % 3), .8, .5 + .3 * a), g - 13 + 7 * x + 5 * (a - 1), .35 * np.sin(i * 1.7), .3)
            for i in range(0, 16, 2): p.put(t + i * BAR / 16, pad(P['root'] + key + deg(c) - 12, .1, 'brass', .01, .1), g - 19 + 7 * x, 0, .2)
        if has('water'):
            A = C[:4] + C[3:0:-1] + C[1:5] + [C[5]]
            for i in range(12): p.put(t + i * U, harp(A[i % len(A)], 1.5, .3 + .5 * x), g - 15 + 5 * x, .5 * np.sin(i * .9), .5)
        if has('light'):
            for i in range(16): p.put(t + i * BAR / 16, harp(C[[0, 2, 1, 3, 2, 4, 3, 5][i % 8]] + 12 * (x > .6 and i % 4 == 3), .7, .9), g - 19 + 7 * x, .6 * (-1) ** i, .45)
        if has('cold'):
            for i in range(3 if x < .5 else 6): p.put(t + i * BAR / (3 if x < .5 else 6), bell(C[(i * 2 + c) % 5] + 12, 2.4), g - 21 + 6 * x, .6 * np.cos(i * 2.2), .7)
        if has('shadow'):
            for i in (0, 5, 6, 11): p.put(t + i * U, drum(44, .9, .15), g - 13 + 6 * x, 0, .25)
            for i in range(0, 12, 2 if x > .5 else 3): p.put(t + i * U, tick(.07, 3000), g - 27 + 6 * x, .7 * (-1) ** i, .5)
    def bed(p, t, bars, c, key, x, g=0, a=.5):
        d = bars * BAR; low = P['root'] + key + deg(c); low -= 12 * (low > 48)
        p.put(t, pad(low - 12, d, 'warm', a, .4), g - 6 + 2 * x, 0, .1); p.put(t, pad(low, d, 'strings', a, .4), g - 13 + 4 * x, 0, .25)
        for i, m in enumerate(chord(c, key, 53, 4, dual or has('cold') or has('water'))): p.put(t, pad(m, d, 'strings', a, .5), g - 17 + 6 * x, 0, .45)
        if has('shadow') or dual or style == 'deep':
            for m in chord(c, key, 48, 3): p.put(t, pad(m, d, 'oh', a, .5), g - 17 + 5 * x, 0, .6)
        if has('light') or (dual and x > .4):
            for m in chord(c, key, 62, 3): p.put(t, pad(m, d, 'ah', a, .5), g - 20 + 6 * x, 0, .6)
        if has('cold'): p.put(t, pad(chord(c, key, 76, 3)[1], d, 'high', a * 2, .8), g - 20 + 3 * x, .4, .6)
    def land(p, t, c, key, k):   # a landing: k = 1, 2, 3 (4 for the Heart), each larger than the one before
        g = -2.5 + 2.2 * min(k, 3); root = P['root'] + key + deg(c); low = root - 12 * (root > 46) - 12
        s, note = STING[k % 3]; want = min(range(-6, 7), key=lambda q: ((note + q - root) % 12 != 0, abs(q))); r = 2 ** (want / 12); i = np.arange(int(len(s) / r) - 1) * r; j = i.astype(int); p.put(t, s[j] * (1 - (i - j))[:, None] + s[j + 1] * (i - j)[:, None], g - 9, 0, .15)
        for q, f in enumerate((40, 55, 70)[:1 + min(k, 2)]): p.put(t + .012 * q, drum(f, 2.2, .7), g - 1 - 2 * q, (-.3, .3, 0)[q], .4)
        p.put(t, crash(3 + k), g - 13 - (3 if has('shadow') and not dual else 0), 0, .3); p.put(t, pad(low, BAR, 'brass', .02, .9), g - 5, 0, .3); p.put(t, pad(low - 12 if low > 40 else low, BAR, 'warm', .02, .9), g - 1, 0, .1)
        for m in chord(c, key, 50, 4 + k): p.put(t, pad(m, BAR, 'brass' if has('heat') or k > 2 else 'strings', .03, .9), g - 13, 0, .45); p.put(t, pad(m, BAR, 'strings', .05, 1), g - 14, 0, .45)
        if dual or has('light') or has('shadow') or k > 2 or style == 'deep':
            for m in chord(c, key, 58, 4): p.put(t, pad(m, BAR, 'ah', .06, 1.2), g - 14, 0, .6)
        if has('cold') or has('light') or dual:
            for i, m in enumerate(chord(c, key, 72, 4 + k)): p.put(t + i * .055, bell(m + 12 * (i > 3), 4), g - 16, .7 * np.sin(i * 2), .8)
        if has('water') or heart:
            for i, m in enumerate(chord(c, key, 48, 12)): p.put(t + i * .05, harp(m, 2.4, .6), g - 12, i / 12 - .5, .6)
    def ask(p, t, c, key, k):   # the held bar after a landing: the tune's first bar, left open
        sing(p, t + .0, k - 1, c, key, 1 + .8 * k); drive(p, t, c, key, .15, -4)
        for i in range(6): p.put(t + BAR * (.5 + i / 12), tick(.05, 6500), -26 + 1.6 * i, .5 * (-1) ** i, .5)
        p.put(t + BAR * .5, riser(BAR * .5, 500), -21, 0, .3)
    parts = {}
    # a: four bars of opening, a landing, the held bar
    p = Part(5 * BAR); a = load(f"public/planets/sound/amb-{P['amb']}.mp3")[:int(5 * BAR * SR)]; p.put(0, a * env(len(a), 2, 3)[:, None], -7, 0, .1)
    I = P['intro']; p.put(0, pad(P['root'] - 12 - 12 * (P['root'] > 52), 4 * BAR, 'warm', 1.5, .3), -8, 0, .2)
    for b in range(4):
        x = [0, .2, .55, .9][b]; bed(p, b * BAR, 1, I[b], 0, x, -4 + b, 1.2 if b == 0 else .35)
        if b: drive(p, b * BAR, I[b], 0, x, -2)
        if b in (1, 2): sing(p, b * BAR, b - 1, I[b], 0, -5 + b)
    if heart: [sing(p, 0, 0, I[0], 0, -6, only='shadow'), sing(p, 3 * BAR, 0, I[3], 0, -3, only='water')]
    p.put(1.5 * BAR, riser(2.5 * BAR - .4), -13, 0, .3); [p.put(3 * BAR + BAR * (i / 16), drum(70 + 3 * i, .5, .6), -19 + .75 * i, 0, .35) for i in range(14)]
    p.hush(4 * BAR - .38, 4 * BAR); land(p, 4 * BAR, P['hits'][0], 0, 1); ask(p, 4 * BAR, P['hits'][0], 0, 1); parts['a'] = p
    # b, c, d: two bars of build in a higher key, a landing, the held bar
    for k in range(2, last + 1):
        p = Part(3 * BAR); key = lift[k - 1]; h = P['hits'][k - 1]; p.put(0, drum(46, 1.6, .4), -5, 0, .4); p.put(0, crash(2), -20, 0, .3)
        for b, c in enumerate((P['end'][1], P['intro'][3])): x = .5 + .2 * b + .12 * k; bed(p, b * BAR, 1, c, key, min(1, x), 0, .12); drive(p, b * BAR, c, key, min(1, x), .8 * k - 2); sing(p, b * BAR, b + k, c, key, k - 3, 0 if b == 0 else (12 if els[0] in ('water', 'heat') and not dual else 0))
        p.put(0, riser(2 * BAR - .4), -10 + k, 0, .3); [p.put(BAR + BAR * i / 16, drum(66 + 4 * i, .5, .6), -18 + .8 * i + k, 0, .35) for i in range(14)]
        p.hush(2 * BAR - .38, 2 * BAR); land(p, 2 * BAR, h, key, k); ask(p, 2 * BAR, h, key, k); parts['abcd'[k - 1]] = p
    # The endings: home at last. One landing gets two bars, two get four, three the whole tune.
    for k in ([4, 3] if heart else range(2 if dual else 1, last + 1)):   # the Heart: four landings until 2026-12-31, three since it lost its speed; the older one first, so that it comes out as it was
        key = lift[k - 1]; E = {1: [0, 0], 2: [0, P['end'][1], P['end'][2], 0]}.get(k, P['end']); L = len(E); p = Part(L * BAR, 5.5); big = min(1, .35 * k)
        for b, c in enumerate(E):
            z = b >= L - 1; soft = -2.5 * max(0, b - (L - 3)) if k > 2 else -1.6 * b; c = 0 if z else c; bed(p, b * BAR, 1 if not z else 1.6, c, key, big * (.6 if z else 1), soft - (3 - min(k, 3)), .12 if b == 0 else .3)
            if not z: drive(p, b * BAR, c, key, big * .8, soft - 3 + min(k, 3)); sing(p, b * BAR, b, c, key, soft + min(k, 3) - 1, 12 if k > 2 and 4 <= b and not dual and els[0] != 'light' else 0)
            else: m = P['root'] + key; [p.put(b * BAR + i * .13, bell(m + deg(d) + 12, 5) if has('cold') or has('light') else harp(m + deg(d) + 12, 3, .5), -13 + soft * .4, .3 * (-1) ** i, .7) for i, d in enumerate((0, 2, 4, 7))]
            if k > 2 and b in (0, 4): land(p, b * BAR, c, key, 2)
        if k < 3: p.put(0, drum(48, 2, .4), -7, 0, .4)
        parts[f'e{k}'] = p
    A = {n: p.mix() for n, p in parts.items()}; ref = np.concatenate([A[n] for n in A if n[0] != 'e']); g = db(-15.5 - lufs(ref)['I']); os.makedirs(OUT, exist_ok=True); size = {}
    for n, x in A.items():
        x = shape(x, 28, None); x = (x + .6 * shape(x, 2600, None, 1)) * g; x = np.tanh(x * 1.05) * .94; out = OUT.replace('g4/', 'g4-water/') if style and file == name else OUT; os.makedirs(out, exist_ok=True); m = min(len(x), int(1.4 * SR)); x[-m:] *= (np.linspace(1, 0, m) ** 1.5)[:, None]; save(f'{out}{file}-{n}.mp3', x, args=('-b:a', '112k')); size[n] = round(len(x) / SR, 1)
    return file, size


def setup():
    global STING
    def pitch(x): m = x.mean(1)[:SR * 2]; Y = np.abs(np.fft.rfft(m * np.hanning(len(m)))) ** 2; f = np.fft.rfftfreq(len(m), 1 / SR); c = np.zeros(12); sel = np.where((f > 55) & (f < 1200))[0]; np.add.at(c, np.round(12 * np.log2(f[sel] / 261.626)).astype(int) % 12, Y[sel]); return int(np.argmax(c))
    STING = [(x, pitch(x)) for x in (load(f'public/planets/sound/sting-{i}.mp3').astype(float) for i in (1, 2, 3))]


if __name__ == '__main__':
    todo = sys.argv[1:] or KEYS + list(PAIR) + ['heart']
    with Pool(4, setup) as p:
        for r in p.imap_unordered(compose, todo): print(*r, flush=True)
