"""Raw sounds of the squad night to what the page plays: the silence before a sound cut off, one loudness, mono; the two pieces of music as one minute that meets itself.   python3 tools/registry-squad/sound-build.py"""
import glob, os, subprocess
import numpy as np
R, O, SR = 'hero/registry-squad/sound/', 'public/registry-squad/sound/', 44100
def rd(f, ch): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ac', str(ch), '-ar', str(SR), '-'], capture_output=True, check=True).stdout, 'f4').reshape(-1, ch).copy()
def wr(a, f, ch, k): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', str(ch), '-ar', str(SR), '-i', '-', '-b:a', k, f], input=a.astype('f4').tobytes(), check=True)
for f in sorted(glob.glob(R + '*.mp3')):
    n = os.path.basename(f)
    if n[:-6] in ('calm', 'tense'):
        a = rd(f, 2); print(n, 'length', round(len(a) / SR, 1), 'loudness each 10 s', [round(20 * np.log10(np.sqrt((a[i:i + 10 * SR] ** 2).mean()) + 1e-6), 1) for i in range(0, len(a) - 10 * SR, 10 * SR)])
        t0, L, X = int(24 * SR), 60 * SR, 2 * SR; s = a[t0:t0 + L].copy(); w = np.linspace(0, 1, X)[:, None]; s[-X:] = s[-X:] * np.cos(w * np.pi / 2) + a[t0 - X:t0] * np.sin(w * np.pi / 2); s *= .10 / np.sqrt((s ** 2).mean()); wr(np.clip(s, -.98, .98), O + n, 2, '96k'); continue
    a = rd(f, 1); e = np.abs(a[:, 0]); p = e.max(); i = max(0, int(np.argmax(e > p * .06)) - 200); a = a[i:] * (.8 / p); m = min(len(a), 2000); a[-m:] *= np.linspace(1, 0, m)[:, None]; wr(a, O + n, 1, '96k'); print(n, 'cut', round(i / SR, 2), 's', 'peak at', round(int(np.argmax(np.abs(a))) / SR, 2), 'length', round(len(a) / SR, 2))
