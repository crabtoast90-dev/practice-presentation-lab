"""Rhythm fight: the jobs' own sounds, made in code. Free, runs here.  python3 tools/rhythm-kit.py  ->  public/rhythm/{crit,block,charge,spit,boom}.mp3
crit: a soft crack and a bell on E6, which the page tunes to the song. boom: the low end of a payoff, falling to a low F. block: a ringing shield. charge: a small round note on E5 sliding up into place. spit: a hiss and a wet tick (the serpent's venom)."""
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from scipy.signal import butter, sosfilt
from audiolib import save, short_term_max, SR
rng = np.random.default_rng(11); T = lambda s: np.arange(int(s * SR)) / SR; nz = lambda s: rng.normal(0, .5, int(s * SR)); flt = lambda x, f, k: sosfilt(butter(2, f, k, fs=SR, output='sos'), x); at = lambda t, a=.0008: np.minimum(1, t / a)
def ring(s, parts): t = T(s); return sum(g * np.sin(2 * np.pi * f * t) * np.exp(-t / d) for f, g, d in parts) * at(t)
E6 = 1318.51; t = T(.6); crit = flt(flt(nz(.6), 1500, 'high'), 6500, 'low') * np.exp(-t / .006) * .9 + ring(.6, [(E6, .8, .16), (2 * E6, .28, .09), (3 * E6, .08, .05), (E6 / 2, .25, .07)])
t = T(.7); block = flt(nz(.7), [500, 5000], 'band') * np.exp(-t / .02) + ring(.7, [(311.1, .7, .09), (622.3, .6, .2), (1043, .45, .16), (1567, .35, .12), (2410, .2, .07)])
E5 = 659.26; t = T(.3); ph = 2 * np.pi * np.cumsum(E5 * (1 - .22 * np.exp(-t / .018))) / SR; charge = (np.sin(ph) + .22 * np.sin(2 * ph)) * np.exp(-t / .075) * at(t, .004)
t = T(1.2); ph = 2 * np.pi * np.cumsum(43.65 * (1 + 1.5 * np.exp(-t / .045))) / SR; boom = np.tanh(1.8 * np.sin(ph) * np.exp(-t / .38)) * at(t, .003) + flt(nz(1.2), 180, 'low') * np.exp(-t / .1) * .7
t = T(.42); spit = flt(nz(.42), 3200, 'high') * (np.minimum(1, t / .06) * np.exp(-np.maximum(0, t - .06) / .09)) + flt(nz(.42), [400, 1400], 'band') * np.exp(-np.maximum(0, t - .05) / .03) * (t > .05) * .8
for n, x, l in (('crit', crit, -17), ('block', block, -15), ('charge', charge, -20), ('spit', spit, -18), ('boom', boom, -8)):
    f = int(.02 * SR); x = x.copy(); x[-f:] *= np.linspace(1, 0, f); x *= 10 ** ((l - short_term_max(x)) / 20); x = np.tanh(x / .9) * .9
    save(f'public/rhythm/{n}.mp3', np.stack([x, x], 1).astype(np.float32), args=['-c:a', 'libmp3lame', '-b:a', '128k']); print(n, round(float(np.abs(x).max()), 2))
