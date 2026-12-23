"""Strike version G polish: hit sounds that belong to the song. Free, runs here.  python3 tools/strike-kit.py
g_punch, g_clap, g_slam: electronic drums made in code, their low notes tuned to the song's F. song-notes.json: for every half bar of the
song (from bar 3) the strongest notes it really holds, measured, so a hit can only double what is already sounding."""
import json, os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from scipy.signal import butter, sosfilt
from audiolib import load, save, short_term_max, SR
OUT = 'public/strike/audio'; rng = np.random.default_rng(7); db = lambda d: 10 ** (d / 20); F1 = 43.65
T = lambda s: np.arange(int(s * SR)) / SR; nz = lambda s: rng.normal(0, .5, (int(s * SR), 2)); flt = lambda x, f, k: sosfilt(butter(2, f, k, fs=SR, output='sos'), x, axis=0)
def low(s, f, sweep, tau, decay): t = T(s); return np.tanh(1.8 * np.sin(2 * np.pi * (f * t + sweep * tau * (1 - np.exp(-t / tau)))) * np.exp(-t / decay) * np.minimum(1, t / .001))[:, None]
def clap(s): t = T(s); e = sum(np.exp(-np.maximum(0, t - d) / .008) * (t >= d) for d in (0, .010, .019)) * .6 + np.exp(-t / .085); return flt(nz(s), [900, 9000], 'band') * e[:, None]
KIT = {'g_punch': (low(.3, F1 * 2, 260, .018, .075) + flt(nz(.3), 3000, 'high') * np.exp(-T(.3) / .006)[:, None] * .8, -13),
       'g_clap': (clap(.35), -17),
       'g_slam': (low(1.6, F1, 190, .03, .45) + np.pad(clap(.6), ((0, int(1.6 * SR) - int(.6 * SR)), (0, 0))) * 1.1 + flt(nz(1.6), 4500, 'high') * np.exp(-T(1.6) / .35)[:, None] * .3, -11)}
J = json.load(open(f'{OUT}/sounds2.json'))
for n, (x, l) in KIT.items():
    x = x * np.ones((1, 2)); f = int(.012 * SR); x[-f:] *= np.linspace(1, 0, f)[:, None]; x *= db(l - short_term_max(x)); x = np.tanh(x / .9) * .9
    pre = np.zeros((int(.06 * SR), 2)); pre[int(.03 * SR)] = .7; save(f'{OUT}/{n}.mp3', np.concatenate([pre, x, np.zeros((int(.03 * SR), 2))]).astype(np.float32), args=['-c:a', 'libmp3lame', '-b:a', '128k']); J['files'][n] = {'pack': 'long'}
json.dump(J, open(f'{OUT}/sounds2.json', 'w'), indent=1)
y = load('audio/strike/long-raw/songB2.mp3').mean(1); KEY = [5, 7, 8, 10, 0, 1, 3]; notes = []          # F minor
for h in range(200):
    a = 1.172 + (3 + h / 2) * 1.6; s = y[int(a * SR):int((a + .8) * SR)]; c = np.zeros(12); n = 1 << 17; P = np.abs(np.fft.rfft(s * np.hanning(len(s)), n)); f = np.fft.rfftfreq(n, 1 / SR)
    for m in range(45, 90): f0 = 440 * 2 ** ((m - 69) / 12); k = (f > f0 * 2 ** (-.35 / 12)) & (f < f0 * 2 ** (.35 / 12)); c[m % 12] += P[k].max() / (1 + .02 * (m - 45))
    r = sorted(KEY, key=lambda q: -c[q]); two = [q for q in r[1:] if c[q] > .6 * c[r[0]] and min((q - r[0]) % 12, (r[0] - q) % 12) > 2][:1]; notes.append([r[0]] + two)
json.dump(notes, open('src/strike/song-notes.json', 'w')); print('roots', [n[0] for n in notes][:24])
