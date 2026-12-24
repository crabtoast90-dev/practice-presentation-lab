# Trims, levels and fades the roguelike's new sounds. The three wind-up whooshes also get their loudest moment measured, so the page can land it on the press.   python3 tools/roguelike/sound-build.py
import json, os, sys, numpy as np
sys.path.insert(0, 'tools')
from audiolib import load, save, short_term_max, SR
RAW, OUT = 'hero/roguelike/sound/', 'public/roguelike/sound/'; os.makedirs(OUT, exist_ok=True)
LEVEL = {'wind-hunter': -18, 'wind-paladin': -17, 'wind-priest': -18, 'bow': -17, 'arrow': -15, 'hammer': -13, 'light': -15, 'ice': -15, 'smoke': -18, 'bolt': -14, 'drink': -19, 'rage': -15, 'charge': -20, 'sting-hunter': -12, 'sting-paladin': -12, 'sting-priest': -12}
db = lambda d: 10 ** (d / 20); peaks = {}
for name, target in LEVEL.items():
    for i in (1, 2, 3):
        x = load(f'{RAW}{name}_{i}.mp3'); x = x - x.mean(0); wind = name.startswith('wind'); e = np.convolve(np.abs(x).max(1), np.ones(int(SR * .03)) / int(SR * .03), 'same'); on = int(np.argmax(e > e.max() * .04)); x, e = x[max(0, on - 80):], e[max(0, on - 80):]
        if wind: k = int(np.argmax(e)); end = min(len(x), k + int(SR * .1)); x = x[:end]; tail = end - k; x[k:end] *= (np.linspace(1, 0, tail) ** 1.5)[:, None]; peaks[f'{name}-{i}'] = round(k / SR * 1000)
        else: n = min(int(SR * .25), len(x) // 3); x[-n:] *= (np.linspace(1, 0, n) ** 2)[:, None]
        x[:60] *= np.linspace(0, 1, 60)[:, None]; w = min(.3, len(x) / SR * .8); x = x * db(target - short_term_max(x, win=w)); pk = np.abs(x).max()
        if pk > .85: x = np.tanh(x / .85) * .85
        save(f'{OUT}{name}-{i}.mp3', x.astype(np.float32), args=('-b:a', '112k'))
json.dump(peaks, open(OUT + 'peaks.json', 'w')); print(peaks)
