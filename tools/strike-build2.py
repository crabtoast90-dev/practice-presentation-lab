# Strike round 2: the sound files for version D (her own track, and the same song played by a band).
#   python3 -I tools/strike-build2.py <stems-dir of lyria35-1>
# Loops: e_* = the electronic track (dub.mp3), r_* = a band playing the same chords on the same beat (tools/strike-guide.py wrote it,
# a restyler polished it: guide-50-s4b.mp3) with a little of the battle track's real drum kit. All start together and any one can take over.
# Hits: made here in code, so they are exactly in tune. No paid calls. Files carry the same start marker as strike-build.py's.
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from scipy.signal import butter, sosfilt, resample_poly
from audiolib import load, save, short_term_max, lufs, SR
OUT, STEMS = 'public/strike/audio', sys.argv[1]
BEAT, BAR = .4, 1.6; db = lambda d: 10 ** (d / 20); rng = np.random.default_rng(5)
def write(name, x, br='128k'):
    pre = np.zeros((int(.06 * SR), 2), np.float32); pre[int(.03 * SR)] = .7
    save(f'{OUT}/{name}.mp3', np.concatenate([pre, x.astype(np.float32), np.zeros((int(.03 * SR), 2), np.float32)]), args=['-c:a', 'libmp3lame', '-b:a', br])
F = int(.010 * SR); W = np.linspace(0, 1, F)[:, None]
def cut(x, first, spans):
    """bars [a,b) one after another as a loop; each splice melts over 10 ms, ending exactly on the bar line"""
    p = lambda b: int(round((first + b * BAR) * SR)) - int(.003 * SR)
    segs = [x[p(a):p(a) + int(round((b - a) * BAR * SR))].copy() for a, b in spans]
    for i, s in enumerate(segs):
        a = spans[(i + 1) % len(spans)][0]; s[-F:] = s[-F:] * (1 - W) + x[max(0, p(a) - F):max(0, p(a) - F) + F] * W
    return np.concatenate(segs)
raw = 'audio/strike/'
e, r = load(raw + 'edm-raw/dub.mp3'), load(raw + 'cover-raw/guide-50-s4b.mp3'); r = np.concatenate([np.zeros((int(.02 * SR), 2), np.float32), r])
kit = load(f'{STEMS}/htdemucs_6s-drums.wav')
L = {'e_verse': cut(e, .103, [(20, 23), (19, 20), (20, 21), (5, 7), (3, 4)]), 'e_drop': cut(e, .103, [(8, 16)]), 'r_verse': cut(r, .02, [(0, 8)]), 'r_drop': cut(r, .02, [(8, 16)])}
# her verse has beats where only air is left: the drop's own bass and drums, muffled, run underneath so the song never seems to stop
bed = cut(e, .103, [(8, 16)]); L['e_verse'] = L['e_verse'] * .85 + sosfilt(butter(2, 1100, 'low', fs=SR, output='sos'), bed, axis=0) * .75
lv = {'e_verse': -18.5, 'e_drop': -14.5, 'r_verse': -18, 'r_drop': -14.5}
for k, x in L.items():
    x = x * db(-18 - lufs(x)['I'])
    if k[0] == 'r':
        a = 8 if 'verse' in k else 16; d = cut(kit, .0831, [(a, a + 8)]); d *= db(-25 - lufs(d)['I']); x = x + d
    x = x * db(lv[k] - lufs(x)['I']); x = np.tanh(x * 1.05) / 1.05; write(k, x, '128k'); print(k, len(x) / SR / BAR, 'bars', round(lufs(x)['I'], 1), 'LUFS peak', round(float(np.abs(x).max()), 2))
# ---- synth hits
T = lambda s: np.arange(int(s * SR)) / SR
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def saw(f, n, ph):  # band-limited
    t = np.arange(n) / SR; y = np.zeros(n)
    for k in range(1, int(min(60, 15000 / f)) + 1): y += np.sin(2 * np.pi * k * (f * t + ph)) / k
    return y * .6
def lp(x, fc, o=2): return sosfilt(butter(o, fc, 'low', fs=SR, output='sos'), x, axis=0)
def hp(x, fc, o=2): return sosfilt(butter(o, fc, 'high', fs=SR, output='sos'), x, axis=0)
def supersaw(m, s, dec):
    n = int(s * SR); out = np.zeros((n, 2)); t = T(s)
    for i, c in enumerate([-14, -9, -4, 0, 4, 9, 14]):
        y = saw(hz(m + c / 100), n, rng.random()); p = .5 + (i - 3) / 7; out += y[:, None] * [np.cos(p * np.pi / 2), np.sin(p * np.pi / 2)]
    br, dk = out, lp(out, 1500); w = np.exp(-t / .12)[:, None]; return (br * w + dk * (1 - w)) * (np.minimum(1, t / .002) * np.exp(-t / dec))[:, None]
def pluck(m, s):
    t = T(s); f = hz(m); y = sum(np.sin(2 * np.pi * f * k * t) * a * np.exp(-t * (6 + 5 * k)) for k, a in ((1, 1), (2, .6), (3, .35), (4, .3), (6, .15))); d = int(.15 * SR)
    st = np.stack([y, y], 1); e1 = np.zeros_like(st); e1[d:, 0] = y[:-d] * .35; e1[2 * d:, 1] = y[:-2 * d] * .22; return (st + e1) * np.minimum(1, t / .001)[:, None]
nz = lambda s: rng.standard_normal((int(s * SR), 2))
def snare():
    t = T(.22); return hp(nz(.22), 1200) * np.exp(-t / .05)[:, None] + (np.sin(2 * np.pi * (185 * t + 6 * (1 - np.exp(-t / .02)) / 6)) * np.exp(-t / .06))[:, None] * 1.4
def riser():  # four beats, rising noise and tone, ends dead on the downbeat
    s = 4 * BEAT; t = T(s); u = t / s; x = nz(s); o = np.zeros_like(x); st = 1024
    for i in range(0, len(x), st): fc = 300 * 2 ** (5 * u[i]); o[i:i + st] = x[i:i + st] * 1.0
    lo, hi = lp(x, 900), hp(x, 3000); o = lo * (1 - u)[:, None] + hi * u[:, None]
    ph = np.cumsum(hz(61 + 12 * u ** 1.5)) / SR; tone = sum(np.sin(2 * np.pi * k * ph) / k for k in range(1, 9)); return (o * .8 + tone[:, None] * .35) * (u ** 1.6)[:, None]
def boom():
    s = 1.5; t = T(s); y = np.tanh(2 * np.sin(2 * np.pi * (34.6 * t + 9 * (1 - np.exp(-t / .045))))) * np.exp(-t / .42); return y[:, None] + hp(nz(s), 5000) * np.exp(-t / .5)[:, None] * .28 + hp(nz(s), 2000) * np.exp(-t / .02)[:, None] * .6
def zap(f1):
    s = .3; t = T(s); y = np.tanh(2.5 * np.sin(2 * np.pi * (90 * t + f1 * .022 * (1 - np.exp(-t / .022))))) * np.exp(-t / .07); return y[:, None] + hp(nz(s), 2500) * np.exp(-t / .025)[:, None] * .7
E = {'e_saw_lo': (supersaw(57, .9, .28), 57, -19), 'e_saw_hi': (supersaw(69, .9, .28), 69, -19), 'e_pluck': (pluck(76, 1.0), 76, -21), 'e_snare': (snare(), None, -19), 'e_riser': (riser(), None, -20), 'e_boom': (boom(), None, -14), 'e_zap1': (zap(1500), None, -17), 'e_zap2': (zap(2100), None, -17), 'e_zap3': (zap(2900), None, -17)}
man = {k: {'loop': len(x) / SR} for k, x in L.items()}
for k, (x, m, l) in E.items():
    x = x.copy(); fo = int(.012 * SR); x[-fo:] *= np.linspace(1, 0, fo)[:, None]; x *= db(l - short_term_max(x)); pk = np.abs(x).max()
    if pk > .85: x = np.tanh(x / .85) * .85
    write(k, x, '96k'); man[k] = {'midi': m} if m else {}; print(k, round(len(x) / SR, 2), 's peak', round(float(np.abs(x).max()), 2))
json.dump({'files': man}, open(f'{OUT}/sounds2.json', 'w'), indent=1)
