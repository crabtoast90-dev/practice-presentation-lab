# Cuts the four music pieces so that their hit sits at a known time and levels every sound.   python3 tools/movie/sound-build.py     (prints DROP for src/movie/data.js)
import glob, os, sys, numpy as np
sys.path.insert(0, 'tools'); from audiolib import load, save, lufs, short_term_max, SR
H, O = 'hero/movie/', 'public/movie/'
M = {  # file, bpm, first beat, beat of the hit, beats of build to repeat in front (from, count)
 'grim': ('grim', 80.0, .058, 68, None), 'camp': ('camp-2', 120.0, .091, 60, (8, 32)), 'heartfelt': ('heartfelt-2', 90.0, .044, 68, None), 'nasty': ('nasty-4', 143.09, .224, 88, None)}
for t, (f, bpm, ph, hit, rep) in M.items():
    x = load(H + f'music/{f}.mp3'); b = 60 / bpm; at = lambda n: int((ph + n * b) * SR)
    # the hit itself: the steepest rise of loudness close to the counted beat
    c = at(hit); w = int(.004 * SR); m = np.abs(x.mean(1)); e = np.array([m[c - int(.12 * SR) + i * w:c - int(.12 * SR) + (i + 4) * w].mean() for i in range(int(.24 / .004))]); k = np.argmax(e[6:] - e[:-6]) + 5; real = c - int(.12 * SR) + k * w
    if rep:
        a, n = rep; s, e2 = at(a), at(a + n); fade = int(.03 * SR); loop = x[s:e2 + fade].copy(); r = np.linspace(0, 1, fade)[:, None]; loop[:fade] *= r; loop[-fade:] *= 1 - r
        y = np.zeros((len(x) + e2 - s, 2), np.float32); y[:e2] += x[:e2]; y[e2:e2 + 0] += 0; tail = x[s:].copy(); tail[:fade] *= r; y[e2:e2 + fade] += x[e2:e2 + fade] * (1 - r); y[e2:e2 + len(tail)] += tail; x = y; real += e2 - s
    x = x[:real + int(42 * SR)]; x[-int(1.5 * SR):] *= np.linspace(1, 0, int(1.5 * SR))[:, None]
    x *= 10 ** ((-14 - lufs(x)['I']) / 20); p = np.abs(x).max(); x = np.tanh(x / .97) * .97 if p > .97 else x
    save(O + f'music/{t}.mp3', x, args=('-b:a', '128k')); print(f"{t}: bpm {bpm}, drop {real / SR:.3f}  (counted beat {c / SR:.3f}), length {len(x) / SR:.1f}")
for f in sorted(glob.glob(H + 'sfx/*.mp3')):
    n = os.path.basename(f)[:-4]; x = load(f); m = np.abs(x).max(1); on = np.argmax(m > .03 * m.max())
    x = x[max(0, on - int(.01 * SR)):] if not n.startswith('x-') else x
    end = min(len(x), int(.35 * SR)); x[-end:] *= np.linspace(1, 0, end)[:, None] if n != 'projector' else 1
    x *= 10 ** ((-16 - short_term_max(x)) / 20); p = np.abs(x).max(); x = np.tanh(x / .95) * .95 if p > .95 else x
    save(O + f'sfx/{n}.mp3', x, args=('-b:a', '96k'))
