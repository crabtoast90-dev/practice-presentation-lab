# Strike round 2: a guide for the band version of version D's song. Real rock drums (battle track), brass and strings from single
# notes, and guitar and bass made in code, playing the song's own chords on its own beat. A restyler then turns it into a band.
#   python3 -I tools/strike-guide.py <stems-dir> <out.wav>
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from scipy.signal import butter, sosfilt
from audiolib import load, save, short_term_max, lufs, SR
B = .4; db = lambda d: 10 ** (d / 20); rng = np.random.default_rng(3); hz = lambda m: 440 * 2 ** ((m - 69) / 12)
CH = {'E': (40, [64, 68, 71]), 'B': (35, [63, 66, 71]), 'G#m': (44, [63, 68, 71]), 'C#m': (37, [64, 68, 73]), 'A': (45, [64, 69, 73])}
SEQ = ['E', 'B', 'B', 'G#m', 'C#m', 'A', 'A', 'B']; BARS = 16; N = int(BARS * 4 * B * SR); out = {k: np.zeros((N + 3 * SR, 2)) for k in 'gtr bass brass str'.split()}
f = lambda x, a, t, o=2: sosfilt(butter(o, a, t, fs=SR, output='sos'), x, axis=0)
def saw(m, n): t = np.arange(n) / SR + rng.random(); h = hz(m); return sum(np.sin(2 * np.pi * h * k * t) / k for k in range(1, int(min(40, 9000 / h)) + 1))
def chug(root, s, mute):
    n = int(s * SR); t = np.arange(n) / SR; r = root if root >= 40 else root + 12; ch = []
    for det in (-.06, .06): y = np.tanh(5 * (saw(r + det, n) + saw(r + 7 + det, n) + (0 if mute else saw(r + 12, n))) * (np.exp(-t / (.07 if mute else 1.2)) * np.minimum(1, t / .003))); ch.append(f(f(y, 4200, 'low', 4), 95, 'high'))
    y = np.stack(ch, 1); fo = int(.01 * SR); y[-fo:] *= np.linspace(1, 0, fo)[:, None]; return y
def smp(fn, base, m, s):
    x = load(f'audio/strike/notes-raw/{fn}.mp3'); a = np.abs(x).max(1); x = x[max(0, int(np.argmax(a > a.max() * .06)) - 40):]; k = 2 ** ((m - base) / 12); i = np.arange(0, min(len(x) - 1, int(s * SR * k)), k)
    y = np.stack([np.interp(i, np.arange(len(x)), x[:, c]) for c in (0, 1)], 1); fo = min(len(y) // 2, int(.06 * SR)); y[-fo:] *= np.linspace(1, 0, fo)[:, None]; return y * db(-20 - short_term_max(y))
def put(k, b, y, g=1): i = int(b * B * SR); out[k][i:i + len(y)] += y * g
MEL = [[(0, 71, 1.5), (1.5, 73, .5)], [(0, 75, 1.5), (1.5, 71, .5)], [(0, 75, 1), (1, 78, 1)], [(0, 80, 1.5), (1.5, 78, .5)], [(0, 76, 1.5), (1.5, 75, .5)], [(0, 73, 2)], [(0, 76, 1), (1, 73, 1)], [(0, 75, 1), (1, 78, 1)]]
for h in range(BARS * 2):
    root, tr = CH[SEQ[h % 8]]; big = h >= 16; b = h * 2
    if big: put('gtr', b, chug(root, 2 * B * .98, False), .5)
    else:
        for i in range(8): put('gtr', b + i / 4, chug(root, .095, i % 4 != 0), .5 if i % 4 else .7)
    for i in range(4): n = int(.19 * SR); t = np.arange(n) / SR; y = f(np.tanh(2 * saw(root if root < 41 else root - 12, n)) * np.exp(-t / .25) * np.minimum(1, t / .003) * np.minimum(1, (n - np.arange(n)) / 300), 900, 'low'); put('bass', b + i / 2, np.stack([y, y], 1), .5)
    for m in tr: put('brass', b, smp('brass-1', 64.1, m, .3)); put('brass', b, smp('horn-1', 64, m - 12 if m > 66 else m, .78), .8)
    if big:
        for o, m, s in MEL[h % 8]: put('brass', b + o, smp('horn-1', 64, m, s * B + .05), 2); put('brass', b + o, smp('brass_hi-1', 69, m, min(.8, s * B)), 1.5)
    for i in range(8): put('str', b + i / 4, smp('strings-2', 76.1, [tr[2], tr[0], tr[1], tr[0]][i % 4] + 12, .12), .8 if big else 1)
kit = load(f'{sys.argv[1]}/htdemucs_6s-drums.wav'); s0 = int((.0831 + 8 * 1.6) * SR); K = kit[s0:s0 + N]
mix = K * db(-17 - lufs(K)['I'])
for k, l in (('gtr', -20), ('bass', -22), ('brass', -19), ('str', -26)): y = out[k][:N]; mix = mix + y * db(l - lufs(y)['I'])
mix = np.tanh(mix * db(-13 - lufs(mix)['I'])); save(sys.argv[2], mix, args=[]) ; print(lufs(mix))
