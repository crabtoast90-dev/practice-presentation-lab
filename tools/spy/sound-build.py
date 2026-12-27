# Cuts the three beds to seamless loops and levels every sound.   python3 tools/spy/sound-build.py   (writes the loop lengths into src/spy/audio.js)
import glob, os, re, sys, numpy as np
sys.path.insert(0, 'tools'); from audiolib import load, save, lufs, short_term_max, SR
H, O = 'hero/spy/', 'public/spy/sound/'; out = {}
BED = {'hotel': 84, 'bar-bed': 72, 'chase': 132}  # tempo asked for; the real bar length is found by laying the piece over itself
for n, bpm in BED.items():
    if not os.path.exists(H + f'music/{n}.mp3'): print('no', n); continue
    x = load(H + f'music/{n}.mp3'); hop = 441; mono = x.mean(1); fr = np.lib.stride_tricks.sliding_window_view(mono, 2048)[::hop]; sp = np.log1p(30 * np.abs(np.fft.rfft(fr * np.hanning(2048), axis=1))[:, :400])
    m = np.maximum(0, np.diff(sp, axis=0)); m = np.stack([m[:, p:q].mean(1) for p, q in ((1, 6), (6, 20), (20, 80), (80, 400))], 1); m -= m.mean(0); m /= m.std(0) + 1e-9; K = np.ones(3) / 3; m = np.stack([np.convolve(c, K, 'same') for c in m.T], 1)
    ac = lambda k: float((m[:-k] * m[k:]).mean())   # how alike the piece is to itself, k steps later
    bar = 240 / bpm; best = max((sum(ac(int(round(j * b * SR / hop))) for j in range(1, 13)), b) for b in np.arange(bar * .96, bar * 1.04, .0005)); bar = best[1]; start = round(6 / bar) * bar
    bars, c = max(((B, ac(int(round(B * bar * SR / hop))) + .001 * B) for B in (16, 20, 24)), key=lambda z: z[1]); L = bars * bar; s, k = int(start * SR), int(L * SR); f = int(1 * SR); print(n, f'tempo {240 / bar:.2f}', end=' ')
    # fine: line the waves themselves up to within a hop
    A = x[s:s + f].mean(1); r = int(.02 * SR); q = [(float(np.dot(A, x[s + k + o:s + k + o + f].mean(1))), o) for o in range(-r, r, 8)]; k += max(q)[1]; L = k / SR
    y = x[s:s + k].copy(); g = int(.25 * SR); u = np.linspace(0, 1, g)[:, None]; y[:g] = y[:g] * np.sqrt(u) + x[s + k:s + k + g] * np.sqrt(1 - u)
    y = np.concatenate([y, y[:int(.4 * SR)]]); y *= 10 ** ((-19 - lufs(y)['I']) / 20); save(O + f'{n}.mp3', y, args=('-b:a', '96k')); out[n] = round(L, 4); print(n, f'{bars} bars, match {c:.2f}, loop {L:.3f} s, {os.path.getsize(O + n + ".mp3") // 1024} KB')
for f in sorted(glob.glob(H + 'sfx/*.mp3')):
    n = os.path.basename(f)[:-4]; x = load(f); m = np.abs(x).max(1); on = np.argmax(m > .05 * m.max()); x = x[max(0, on - int(.006 * SR)):]; end = min(len(x), int(.25 * SR), len(x) // 2); x[-end:] *= np.linspace(1, 0, end)[:, None]
    x *= 10 ** ((-16 - short_term_max(x)) / 20); p = np.abs(x).max(); x = np.tanh(x / .95) * .95 if p > .95 else x; save(O + f'{n}.mp3', x, args=('-b:a', '96k')); print(n, f'{len(x) / SR:.2f}s starts at {on / SR:.2f}', end=' | ')
a = open('src/spy/audio.js').read(); a = re.sub(r"const LOOP = \{.*?\};", "const LOOP = { " + ', '.join(f"'{k}': {v}" for k, v in out.items()) + " };", a); open('src/spy/audio.js', 'w').write(a)
