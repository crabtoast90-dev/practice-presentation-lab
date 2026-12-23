# Strike test: per bar of a 150 BPM track, its chord and how loud / bright it is, plus how steady the grid is.
#   python3 -I tools/strike-bars.py track.mp3 [...]
import os, sys, warnings; warnings.filterwarnings('ignore')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import importlib.util
import numpy as np, librosa
from audiolib import load
sp = importlib.util.spec_from_file_location('m', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'strike-music-check.py')); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
N = m.N; T = []
for r in range(12):
    for q, iv in (('', (0, 4, 7)), ('m', (0, 3, 7))):
        v = np.zeros(12); v[[(r + i) % 12 for i in iv]] = (1, .8, .9); T.append((N[r] + q, v / np.linalg.norm(v)))
OK = {'Em', 'C', 'G', 'D', 'Am', 'Bm', 'B'}      # the chords of E minor
def bars(f, first=None):
    y = load(f, 22050, True); bpm, ph, loc = m.grid(y, 22050)
    lead = np.argmax(np.abs(y) > .05 * np.abs(y).max()) / 22050; beat = 60 / bpm
    b0 = first if first is not None else ph + round((lead - ph) / beat) * beat
    h = librosa.effects.harmonic(y, margin=3); c = librosa.feature.chroma_cqt(y=h, sr=22050, hop_length=512, fmin=librosa.note_to_hz('E2'), n_octaves=5)
    out = []; k = 0
    while (e := b0 + (k + 1) * 4 * beat) < len(y) / 22050 - .05:
        s = b0 + k * 4 * beat; v = c[:, int(max(0, s) * 22050 / 512):int(e * 22050 / 512)].mean(1); v = v / (np.linalg.norm(v) + 1e-9)
        w = y[int(max(0, s) * 22050):int(e * 22050)]; S = np.abs(np.fft.rfft(w)) ** 2; fr = np.fft.rfftfreq(len(w), 1 / 22050)
        out.append((max(((float(v @ t), n) for n, t in T if n in OK or os.environ.get('ANY')))[1], 10 * np.log10((w ** 2).mean() + 1e-9), 10 * np.log10(S[fr > 2000].sum() / S.sum() + 1e-9))); k += 1
    return bpm, b0, loc, out
if __name__ == '__main__':
    for f in sys.argv[1:]:
        bpm, b0, loc, out = bars(f); print(f'{os.path.basename(f)}  bpm {bpm:.2f}  first beat {b0*1000:.0f} ms  drift {np.round(loc).astype(int).tolist()}')
        for i in range(0, len(out), 8): print('   bars', f'{i:2d}', ' '.join(f'{c:>2s}{l:4.0f}/{b:3.0f}' for c, l, b in out[i:i + 8]))
