# Trims, levels and fades the orbit toy's sound effects: small actions quiet, big ones loud, the heavy ones with a low body added underneath.   python3 tools/orbit/sound-build.py
import os, sys, numpy as np
sys.path.insert(0, 'tools')
from audiolib import load, save, short_term_max, SR
RAW, OUT = 'hero/orbit/sound/', 'public/orbit/sound/'; os.makedirs(OUT, exist_ok=True)
LEVEL = dict(beam=-21, forge=-20, cannon=-13, pulse=-18, shield=-22, repair=-23, hit=-24, bighit=-12, block=-17, dark=-10, win=-14, lose=-15, start=-15)
db = lambda d: 10 ** (d / 20)
for name, target in LEVEL.items():
    for i in (1, 2, 3):
        x = load(f'{RAW}{name}_{i}.mp3'); e = np.abs(x).max(1); on = int(np.argmax(e > e.max() * .03)); x = x[max(0, on - 80):]
        x = x - x.mean(0)
        if name in ('cannon', 'bighit', 'dark'):  # the low body: a falling sine thump
            t = np.arange(int(SR * .7)) / SR; f = 34 + 46 * np.exp(-t * 9); b = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 5.5) * np.minimum(1, t * 400); n = min(len(b), len(x)); x[:n] += (b[:n] * np.abs(x).max() * .5)[:, None]
        n = int(SR * .25); n = min(n, len(x) // 3); x[-n:] *= (np.linspace(1, 0, n) ** 2)[:, None]; x[:60] *= np.linspace(0, 1, 60)[:, None]
        g = db(target - short_term_max(x, win=.3)); quiet = short_term_max(x, win=.3); x = x * g; pk = np.abs(x).max()
        if pk > .85: x = np.tanh(x / .85) * .85
        save(f'{OUT}{name}-{i}.mp3', x.astype(np.float32), args=('-b:a', '112k')); print(f'{name}-{i} raw {quiet:.0f} dB, peak {pk:.2f}, {len(x) / SR:.1f} s', end='; ')
