# Strike test: measure each music try. Tempo and how far beats stray from a perfect grid, key, chord per bar.
#   python3 -I tools/strike-music-check.py audio/strike/music-raw/*.mp3
import sys, os, warnings; warnings.filterwarnings('ignore')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, librosa
from audiolib import load, lufs
N = 'C C# D Eb E F F# G Ab A Bb B'.split()
maj = np.array([6.35,2.23,3.48,2.33,4.38,4.09,2.52,5.19,2.39,3.66,2.29,2.88]); mnr = np.array([6.33,2.68,3.52,5.38,2.60,3.53,2.54,4.75,3.98,2.69,3.34,3.17])
def grid(y, sr, lo=140, hi=160):
    """best constant tempo + phase for the onset envelope, then the drift of local phase along the track"""
    hop = 128; env = librosa.onset.onset_strength(y=y, sr=sr, hop_length=hop); env = env - env.mean(); t = np.arange(len(env)) * hop / sr
    best = max(((abs(np.sum(env * np.exp(-2j*np.pi*t*b/60))), b) for b in np.arange(lo, hi, .01)))[1]
    P = 60 / best; ph = np.angle(np.sum(env * np.exp(2j*np.pi*t/P))) / (2*np.pi) * P
    loc = []
    for s in np.arange(0, t[-1] - 6, 3):
        m = (t >= s) & (t < s + 6); a = np.angle(np.sum(env[m] * np.exp(2j*np.pi*t[m]/P))) / (2*np.pi) * P; loc.append(((a - ph + P/2) % P - P/2) * 1000)
    return best, ph % P, np.array(loc)
if __name__ == '__main__':
    for f in sys.argv[1:]:
        y = load(f, 22050, True); bpm, ph, loc = grid(y, 22050)
        c = librosa.feature.chroma_cqt(y=y, sr=22050).mean(1)
        ks = sorted([(np.corrcoef(np.roll(maj, k), c)[0,1], N[k]) for k in range(12)] + [(np.corrcoef(np.roll(mnr, k), c)[0,1], N[k]+'m') for k in range(12)])[::-1][:3]
        l = lufs(np.stack([y, y], 1), 22050)
        print(f"{os.path.basename(f):16s} {len(y)/22050:6.1f}s bpm {bpm:.2f} phase {ph*1000:4.0f}ms drift ms {np.round(loc).astype(int).tolist()} | {[(k, round(float(r),2)) for r,k in ks]} LUFS {l['I']} LRA {l['LRA']}")
