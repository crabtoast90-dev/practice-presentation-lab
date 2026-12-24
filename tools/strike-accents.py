"""How hard the long song hits on every eighth note in the eight bars after each of its drops, for the streak moves of version I.
python3 tools/strike-accents.py   writes src/strike/song-accents.json: {drop bar: 65 numbers from 0 to 9 (8 bars of 8 eighths, and the next bar line)}. Also song-accents-all.json, the same for every bar of the song (version K). Free, no calls."""
import json, subprocess, numpy as np
from scipy.signal import butter, sosfilt
sr = 44100; raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', 'public/strike/audio/f_long.mp3', '-ac', '1', '-ar', str(sr), '-f', 's16le', '-'], capture_output=True, check=True).stdout
x = np.frombuffer(raw, np.int16) / 32768; m = json.load(open('public/strike/audio/sounds.json')); t0 = np.argmax(abs(x[:int(.12 * sr)])) / sr + m['content'] - m['click']; BAR = 1.6; FROM = 3; H = 220
def band(a, b): y = sosfilt(butter(3, [a, b], 'band', fs=sr, output='sos'), x); return np.log(np.sqrt(np.convolve(y ** 2, np.ones(H * 2) / (H * 2), 'same'))[::H] + 1e-3)
E = [(band(30, 140), 1), (band(300, 2500), 1.2), (band(5000, 14000), .35)]
def hard(t): i = int(t * sr / H); return sum(w * max(0, e[i + 1:i + 7].max() - e[i - 8:i - 1].mean()) for e, w in E)
out = {}
def row(d):
    v = np.array([hard(t0 + (d - FROM + s / 8) * BAR) if t0 + (d - FROM + s / 8) * BAR < len(x) / sr - .3 else 0 for s in range(65)]); return [int(n) for n in np.round(9 * np.minimum(1, v / max(1e-6, np.percentile(v, 97))))]
json.dump({b: row(b) for b in range(4, 100)}, open('src/strike/song-accents-all.json', 'w'))   # version K: a finisher can start on any bar
for d in (11, 31, 43, 55, 71, 87):
    v = np.array([hard(t0 + (d - FROM + s / 8) * BAR) for s in range(65)]); out[d] = [int(n) for n in np.round(9 * np.minimum(1, v / np.percentile(v, 97)))]
json.dump(out, open('src/strike/song-accents.json', 'w')); print(*(f'{d}: ' + ' '.join(''.join(map(str, v[i:i + 8])) for i in range(0, 65, 8)) for d, v in out.items()), sep='\n')
