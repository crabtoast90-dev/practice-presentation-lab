"""Strike version K: the quiet twin of the long song, and the extra part its big twin gets. Free, runs here, no calls.
Both are made from the song's own drums, bass and melody, split apart with Demucs on this machine:
  python3 -m venv v; v/bin/pip install torch==2.6.0 torchaudio==2.6.0 --index-url https://download.pytorch.org/whl/cpu; v/bin/pip install demucs soundfile
  ffmpeg -i public/strike/audio/f_long.mp3 f_long.wav; v/bin/python -m demucs -n htdemucs --shifts 1 -o out f_long.wav
Then: python3 tools/strike-song-k.py out/htdemucs/f_long  ->  public/strike/audio/k_low.mp3 (quiet song), k_lift.mp3 (laid over the full song after a landed drop)
Same length and start marker as f_long.mp3, so the three can run side by side and be faded into each other at any moment."""
import json, os, subprocess, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from scipy.signal import butter, sosfiltfilt, fftconvolve
from audiolib import load, save, lufs, SR
OUT = 'public/strike/audio'; src = sys.argv[1]; db = lambda d: 10 ** (d / 20); full = load(f'{OUT}/f_long.mp3').astype(np.float64); n = len(full)
i0 = int(np.argmax(abs(full[:int(.12 * SR), 0]))) - int(.03 * SR) + int(.06 * SR)        # where the song itself starts, after the marker
def part(k): y = load(f'{src}/{k}.wav').astype(np.float64)[:n]; y = np.concatenate([y, np.zeros((n - len(y), 2))]); y[:i0] = 0; return y
drums, bass, tune = part('drums'), part('bass'), part('other') + part('vocals')
f = lambda y, hz, kind, o=2: sosfiltfilt(butter(o, hz, kind, fs=SR, output='sos'), y, axis=0)
def hall(y, sec, seed=5): t = np.arange(int(sec * SR)) / SR; ir = np.random.default_rng(seed).standard_normal((len(t), 2)) * np.exp(-5.5 * t / sec)[:, None] * np.minimum(1, t / .012)[:, None]; ir = f(ir, 3200, 'low'); ir /= np.sqrt((ir ** 2).sum(0)); return np.stack([fftconvolve(y[:, c], ir[:, c])[:n] for c in (0, 1)], 1)
# quiet: no drums but a ghost of the kick, the bass held far back, the melody as if heard from the next room
low = f(tune, 1100, 'low') * .75; low = low + .5 * hall(low, 1.8) + f(bass, 160, 'low') * .38 + f(drums, 110, 'low') * .22
# lift: the melody again an octave up, wide and bright, and the drums' snap once more. It is the song's own notes, so it cannot clash
up = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f64le', '-ac', '2', '-ar', str(SR), '-i', '-', '-af', 'rubberband=pitch=2:pitchq=quality:channels=together', '-f', 'f64le', '-'], input=np.ascontiguousarray(f(tune, 250, 'high')).tobytes(), capture_output=True, check=True).stdout).reshape(-1, 2)
up = np.concatenate([up, np.zeros((max(0, n - len(up)), 2))])[:n]
a, b = [f(np.abs(z[i0:i0 + 60 * SR]).mean(1)[:, None], 40, 'low')[::88, 0] for z in (f(tune, 250, 'high'), up)]; c = fftconvolve(b - b.mean(), (a - a.mean())[::-1]); lag = (int(np.argmax(c)) - len(a) + 1) * 88; print('octave part late by', lag, 'samples')
if abs(lag) < 8820: up = np.roll(up, -lag, 0)
up = f(up, 7500, 'low'); lift = up * 1.0 + .35 * hall(up, 1.2, 7) + f(drums, 1800, 'high') * .5
BAR = 1.6; B = int(BAR * SR); N = (n - i0) // B; bars = lambda y: np.array([lufs(y[i0 + j * B:i0 + (j + 1) * B])['I'] for j in range(N)])
Lf = bars(full); drop = np.isfinite(Lf)
def fit(y, under): # every bar sits `under` dB below the full song, smoothly
    g = np.clip(Lf - under - bars(y), -14, 14); g = np.convolve(np.pad(g, 1, 'edge'), [.25, .5, .25], 'valid'); return y * db(np.interp(np.arange(n), i0 + (np.arange(N) + .5) * B, g))[:, None]
low, lift = fit(low, 7.5), fit(lift, 7)
for name, y, br in (('k_low', low, '80k'), ('k_lift', lift, '96k')):
    m = y.mean(1); pk = np.abs(m).max(); m = np.where(np.abs(m) > .8, np.sign(m) * (.8 + .19 * np.tanh((np.abs(m) - .8) / .19)), m); m[:i0] = 0; k = i0 - int(.03 * SR); m[k] = .7
    save(f'{OUT}/{name}.mp3', m.astype(np.float32), args=['-c:a', 'libmp3lame', '-b:a', br]); print(name, 'peak', round(float(pk), 2), 'bars', np.round(bars(np.stack([m, m], 1))[[2, 10, 20, 30, 45, 60, 80]], 1))
J = json.load(open(f'{OUT}/sounds2.json')); J['files'].update({'k_low': {'pack': 'two'}, 'k_lift': {'pack': 'two'}}); json.dump(J, open(f'{OUT}/sounds2.json', 'w'), indent=1); print('full', np.round(Lf[[2, 10, 20, 30, 45, 60, 80]], 1))
