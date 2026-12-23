"""Rhythm fight: what a new song really does, before anything is built on it. Free, runs here.
usage: rhythm-measure.py <song.mp3> [lowest bpm] [highest bpm]
Prints the real tempo and how far it drifts, the key, and one line per bar: loudness, low end, brightness, how busy the drums are, how new the bar is. Builds and drops are read off that."""
import os, sys, warnings; warnings.filterwarnings('ignore'); sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, librosa, importlib.util
from audiolib import load, lufs
sp = importlib.util.spec_from_file_location('m', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'strike-music-check.py')); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
SR = 22050
def tempo(y, lo, hi):   # the steady tempo that fits best; the beat, not the half beat, is the one the kick and snare sit on
    bpm, ph, loc = m.grid(y, SR, lo, hi); return bpm, ph, loc
def key(y):
    c = librosa.feature.chroma_cqt(y=y, sr=SR).mean(1); return sorted([(float(np.corrcoef(np.roll(p, k), c)[0, 1]), m.N[k] + s) for k in range(12) for p, s in ((m.maj, ''), (m.mnr, 'm'))])[::-1][:3]
def bars(y, bpm, first):
    beat = 60 / bpm; out = []; env = librosa.onset.onset_strength(y=y, sr=SR, hop_length=128); k = 0
    mel = librosa.power_to_db(librosa.feature.melspectrogram(y=y, sr=SR, n_mels=40, hop_length=512))
    while first + (k + 1) * 4 * beat < len(y) / SR:
        a, b = first + k * 4 * beat, first + (k + 1) * 4 * beat; w = y[int(max(0, a) * SR):int(b * SR)]; F = np.abs(np.fft.rfft(w)) ** 2; f = np.fft.rfftfreq(len(w), 1 / SR); e = env[int(max(0, a) * SR / 128):int(b * SR / 128)]
        out.append(dict(bar=k, t=a, level=10 * np.log10((w ** 2).mean() + 1e-9), low=10 * np.log10(F[(f > 30) & (f < 120)].sum() / len(w) ** 2 + 1e-12), bright=10 * np.log10(F[f > 3000].sum() / len(w) ** 2 + 1e-12), busy=float((e > np.percentile(env, 85)).mean()), v=mel[:, int(max(0, a) * SR / 512):int(b * SR / 512)].mean(1))); k += 1
    return out
if __name__ == '__main__':
    f = sys.argv[1]; lo, hi = (float(v) for v in (sys.argv[2:4] if len(sys.argv) > 3 else (100, 120))); y = load(f, SR, True); bpm, ph, loc = tempo(y, lo, hi); beat = 60 / bpm
    env = librosa.onset.onset_strength(y=librosa.effects.percussive(y), sr=SR, hop_length=128); lead = np.argmax(np.abs(y) > .05 * np.abs(y).max()) / SR
    print(f'{os.path.basename(f)}  {len(y)/SR:.1f} s  bpm {bpm:.2f}  beat phase {ph*1000:.0f} ms  first sound {lead*1000:.0f} ms  drift ms {np.round(loc).astype(int).tolist()}\nkey {[(k, round(c, 2)) for c, k in key(y)]}')
    # which of the four beats is the downbeat: kicks and chord changes gather there
    lowy = librosa.onset.onset_strength(y=y, sr=SR, hop_length=128, fmax=150); at = lambda e, t: e[max(0, int(t * SR / 128) - 4):int(t * SR / 128) + 5].max(initial=0); C = librosa.feature.chroma_cqt(y=y, sr=SR, hop_length=512); n = int((len(y) / SR - ph) / beat) - 4; ch = lambda i: C[:, int((ph + i * beat) * SR / 512):int((ph + (i + 2) * beat) * SR / 512)].mean(1)
    for d in range(4): print('  downbeat', d, 'kick', round(float(np.mean([at(lowy, ph + i * beat) for i in range(d, n, 4)])), 2), 'chord change', round(float(np.mean([np.linalg.norm(ch(i) - ch(i - 2)) for i in range(d if d > 1 else d + 4, n, 4)])), 3))
    off = int(os.environ.get('DOWN', 0)); B = bars(y, bpm, ph + off * beat - (4 * beat if ph + off * beat > 4 * beat - .1 else 0)); print(' bar   time  level   low bright  busy  new')
    for i, b in enumerate(B): print(f"{b['bar']:4d} {b['t']:6.1f} {b['level']:6.1f} {b['low']:5.1f} {b['bright']:6.1f} {b['busy']:5.2f} {np.abs(b['v'] - B[i-1]['v']).mean() if i else 0:4.1f} " + '#' * int(max(0, b['level'] + 30)))
