"""Rhythm fight: the jobs' own sounds, made in code. Free, runs here.  python3 tools/rhythm-kit.py  ->  public/rhythm/{crit,block,charge,spit}.mp3
crit: a sharp crack and a glassy ping. block: a ringing shield. charge: a tiny rising chirp. spit: a hiss and a wet tick (the serpent's venom)."""
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from scipy.signal import butter, sosfilt
from audiolib import save, short_term_max, SR
rng = np.random.default_rng(11); T = lambda s: np.arange(int(s * SR)) / SR; nz = lambda s: rng.normal(0, .5, int(s * SR)); flt = lambda x, f, k: sosfilt(butter(2, f, k, fs=SR, output='sos'), x); at = lambda t, a=.0008: np.minimum(1, t / a)
def ring(s, parts): t = T(s); return sum(g * np.sin(2 * np.pi * f * t) * np.exp(-t / d) for f, g, d in parts) * at(t)
t = T(.5); crit = flt(nz(.5), 2500, 'high') * np.exp(-t / .007) * 1.6 + np.sin(2 * np.pi * (2100 * t + 60 * (1 - np.exp(-t / .012)))) * np.exp(-t / .05) * .5 * at(t) + ring(.5, [(3729.3, .5, .12), (5587.7, .3, .08), (7458.6, .15, .05)])
t = T(.7); block = flt(nz(.7), [500, 5000], 'band') * np.exp(-t / .02) + ring(.7, [(311.1, .7, .09), (622.3, .6, .2), (1043, .45, .16), (1567, .35, .12), (2410, .2, .07)])
t = T(.16); charge = np.sin(2 * np.pi * (700 * t + 4200 * t * t)) * np.exp(-t / .05) * at(t, .002) + .3 * np.sin(4 * np.pi * (700 * t + 4200 * t * t)) * np.exp(-t / .03) * at(t, .002)
t = T(.42); spit = flt(nz(.42), 3200, 'high') * (np.minimum(1, t / .06) * np.exp(-np.maximum(0, t - .06) / .09)) + flt(nz(.42), [400, 1400], 'band') * np.exp(-np.maximum(0, t - .05) / .03) * (t > .05) * .8
for n, x, l in (('crit', crit, -17), ('block', block, -15), ('charge', charge, -20), ('spit', spit, -18)):
    f = int(.02 * SR); x = x.copy(); x[-f:] *= np.linspace(1, 0, f); x *= 10 ** ((l - short_term_max(x)) / 20); x = np.tanh(x / .9) * .9
    save(f'public/rhythm/{n}.mp3', np.stack([x, x], 1).astype(np.float32), args=['-c:a', 'libmp3lame', '-b:a', '128k']); print(n, round(float(np.abs(x).max()), 2))
