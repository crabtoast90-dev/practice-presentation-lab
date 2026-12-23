"""Strike version H: its own small sounds.  python3 tools/strike-polish-kit.py  ->  public/strike/audio/h_*.mp3 and their entries in sounds2.json.
h_scratch1-2 (record skip) and h_break1-3 (a health bar shatters) are cut from takes made on fal (audio/strike/polish-prompts.json); the hats are made here in code."""
import json, os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from scipy.signal import butter, sosfilt
from audiolib import load, save, short_term_max, SR
OUT = 'public/strike/audio'; RAW = 'audio/strike/polish-raw'; rng = np.random.default_rng(3); db = lambda d: 10 ** (d / 20)
def cut(n, secs, fade=.02, hp=None):  # from the first loud moment, `secs` long
    x = load(f'{RAW}/{n}.mp3').astype(np.float64); a = max(0, int(np.argmax(np.abs(x).max(1) > .25 * np.abs(x).max())) - 40); x = x[a:a + int(secs * SR)].copy(); f = int(fade * SR); x[-f:] *= np.linspace(1, 0, f)[:, None]
    return sosfilt(butter(2, hp, 'high', fs=SR, output='sos'), x, axis=0) if hp else x
def hat(s, tau): t = np.arange(int(s * SR)) / SR; return sosfilt(butter(4, 7000, 'high', fs=SR, output='sos'), rng.normal(0, .5, (len(t), 2)), axis=0) * (np.exp(-t / tau) * np.minimum(1, t / .0005))[:, None]
KIT = {'h_scratch1': (cut('scratch-1', .46), -16), 'h_scratch2': (cut('scratch-3', .42), -16),
       'h_break1': (cut('break-1', .9, .3, 300), -17), 'h_break2': (cut('break-2', .9, .3, 300), -17), 'h_break3': (cut('break-3', .9, .3, 300), -17),
       'h_hat': (hat(.12, .022), -26), 'h_ohat': (hat(.3, .075), -23)}
J = json.load(open(f'{OUT}/sounds2.json'))
for n, (x, l) in KIT.items():
    x *= db(l - short_term_max(x)); x = np.tanh(x / .9) * .9; pre = np.zeros((int(.06 * SR), 2)); pre[int(.03 * SR)] = .7
    save(f'{OUT}/{n}.mp3', np.concatenate([pre, x, np.zeros((int(.03 * SR), 2))]).astype(np.float32), args=['-c:a', 'libmp3lame', '-b:a', '128k']); J['files'][n] = {'pack': 'polish'}; print(n, round(len(x) / SR, 2), 's peak', round(float(np.abs(x).max()), 2))
json.dump(J, open(f'{OUT}/sounds2.json', 'w'), indent=1)
