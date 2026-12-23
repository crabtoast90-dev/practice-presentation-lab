"""What a long song really does, section by section: loudness, low end, brightness, drums, and how alike the melodies are.
usage: strike-sections.py <song.mp3> <plan.json> [first beat in ms]"""
import sys, json, warnings; warnings.filterwarnings('ignore'); sys.path.insert(0, __file__.rsplit('/', 1)[0])
import numpy as np, librosa
from audiolib import load
SR = 22050; y = load(sys.argv[1], SR, True); plan = json.load(open(sys.argv[2])); t0 = (float(sys.argv[3]) if len(sys.argv) > 3 else 50) / 1000
C = np.abs(librosa.cqt(y, sr=SR, hop_length=256, fmin=librosa.note_to_hz('C4'), n_bins=36)); h, p = librosa.effects.hpss(y)
o = librosa.onset.onset_strength(y=p, sr=SR, hop_length=256); fps = SR / 256; b = 0; rows = []
at = lambda bar: t0 + bar * 1.6
def bar_vec(k):   # the notes on each eighth of one bar (melody), and the onsets on each sixteenth (rhythm)
    m = [C[:, int((at(k) + i * .2) * fps):int((at(k) + (i + 1) * .2) * fps)].mean(1) for i in range(8)]; m = np.array(m); m = np.maximum(0, m - m.mean(1, keepdims=True)).ravel()
    r = np.array([o[int((at(k) + i * .1) * fps):int((at(k) + (i + 1) * .1) * fps)].max(initial=0) for i in range(16)]); r = r - r.mean()
    return m / (np.linalg.norm(m) + 1e-9), r / (np.linalg.norm(r) + 1e-9)
for lab, bars, *_ in plan['sections']:
    s = y[int(at(b) * SR):int(at(b + bars) * SR)]; F = np.abs(np.fft.rfft(s)) ** 2; f = np.fft.rfftfreq(len(s), 1 / SR); d = lambda q: 10 * np.log10(q + 1e-9)
    lv = [round(d((y[int(at(k) * SR):int(at(k + 1) * SR)] ** 2).mean()), 0) for k in range(b, b + bars)]
    print(f'{lab:10s} bar {b:3d}  {at(b):6.1f}s  low {d(F[f < 120].sum() / F.sum()):5.1f}  bright {d(F[f > 3000].sum() / F.sum()):5.1f}  level per bar', *map(int, lv)); rows.append((lab, b, [bar_vec(k) for k in range(b, b + bars)])); b += bars
print('\nlikeness 0 to 1, best match over four-bar turns: melody / rhythm'); L = [r for r in rows if len(r[2]) >= 4]
print(' ' * 10, *(f'{r[0][:9]:>9s}' for r in L))
for a in L:
    c = []
    for z in L: q = [(np.mean([a[2][i][0] @ z[2][(i + s) % len(z[2])][0] for i in range(len(a[2]))]), np.mean([a[2][i][1] @ z[2][(i + s) % len(z[2])][1] for i in range(len(a[2]))])) for s in range(len(z[2]))]; m = max(q); c.append(f'{m[0]:.2f}/{m[1]:.2f}')
    print(f'{a[0][:10]:10s}', *(f'{x:>9s}' for x in c))
