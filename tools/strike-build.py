# Strike test: build the page's sound files.
#   python3 -I tools/strike-build.py <stems-dir>
# 1. The band: bars 8-39 of lyria35-1 (32 bars at exactly 150 BPM, 51.2 s), separated by Demucs into drums, bass, guitar and
#    melody (strings + brass, everything else). Added together they are the original track.
# 2. Single notes and hits: trimmed to their first sound, evened out, measured pitch written down so the page can correct it.
# Every file starts with a one-sample click 30 ms in and its real content 60 ms in, so the page can find the exact start
# whatever padding the browser's decoder adds. The page never plays the click.
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from audiolib import load, save, short_term_max, lufs, SR
OUT, STEMS = 'public/strike/audio', sys.argv[1]
BEAT, FIRST, BAR0, BARS = .4, .0831, 8, 32     # FIRST = where beat 1 of the track sits in the file (measured from the snare)
db = lambda d: 10 ** (d / 20)
def write(name, x, br='128k'):
    pre = np.zeros((int(.06 * SR), 2), np.float32); pre[int(.03 * SR)] = .7
    save(f'{OUT}/{name}.mp3', np.concatenate([pre, x, np.zeros((int(.03 * SR), 2), np.float32)]), args=['-c:a', 'libmp3lame', '-b:a', br])
s0 = int((FIRST + BAR0 * 4 * BEAT) * SR) - int(.004 * SR); n = int(BARS * 4 * BEAT * SR); f = int(.012 * SR)
get = lambda k: load(f'{STEMS}/htdemucs_6s-{k}.wav')
parts = {'drums': get('drums'), 'bass': get('bass'), 'guitar': get('guitar'), 'melody': get('other') + get('vocals') + get('piano')}
g = db(-16 - lufs(sum(parts.values())[s0:s0 + n])['I'])      # the whole band at -16 LUFS
for k, x in parts.items():
    y = x[s0:s0 + n].copy(); w = np.linspace(0, 1, f)[:, None]
    y[-f:] = y[-f:] * (1 - w) + x[s0 - f:s0] * w              # the loop's end melts into its own start
    write(k, y * g, {'drums': '112k', 'bass': '64k'}.get(k, '80k')); print(k, round(lufs(y * g)['I'], 1), 'LUFS')
# name: (raw take, measured MIDI pitch or None, length s, loudness of the loudest 400 ms)
NOTES = {'horn_e': ('horn-1', 64 - .01, 2.0, -17), 'horn_b': ('horn_hi-1', 59, 2.0, -17), 'brass_e': ('brass-1', 64 + .10, 1.0, -17), 'brass_a': ('brass_hi-1', 69 + .05, 1.0, -17),
         'str_e': ('strings-2', 76 + .10, .7, -20), 'str_b': ('strings_hi-2', 71 - .05, .7, -20), 'bell_e': ('bell-3', 88 + .09, 1.9, -21), 'bell_b': ('bell_lo-1', 83, 1.9, -21),
         'choir_e': ('choir-2', 64 - .03, 2.4, -17), 'taiko1': ('taiko-1', None, 1.1, -18), 'taiko2': ('taiko-2', None, 1.1, -18), 'crash': ('crash-1', None, 2.9, -17),
         'riser': ('riser-1', None, 1.55, -22), 'finisher1': ('finisher-1', None, 1.9, -14), 'finisher2': ('finisher-3', None, 1.9, -14),
         'impact1': ('impact-1', None, .7, -15), 'impact2': ('impact-2', None, .7, -15), 'impact3': ('impact-3', None, .7, -15), 'stop': ('stop-1', None, 1.1, -19)}
man = {k: {} for k in parts}
for name, (raw, midi, dur, lv) in NOTES.items():
    x = load(f'audio/strike/notes-raw/{raw}.mp3'); a = np.abs(x).max(1)
    if name != 'riser':
        i = int(np.argmax(a > a.max() * .06)); x = x[max(0, i - int(.001 * SR)):]     # attack starts at once: no soft lead-in before a hit
    x = x[:int(dur * SR)].copy(); k = int(.0008 * SR); x[:k] *= np.linspace(0, 1, k)[:, None]
    fo = int(min(.25, dur * .3) * SR); x[-fo:] *= (0.5 + 0.5 * np.cos(np.linspace(0, np.pi, fo)))[:, None]
    if name == 'riser': fo = int(.01 * SR)
    x *= db(lv - short_term_max(x)); t = db(-4); o = np.abs(x) > t; x[o] = np.sign(x[o]) * (t + (db(-1) - t) * np.tanh((np.abs(x[o]) - t) / (db(-1) - t)))
    write(name, x); man[name] = {'midi': midi} if midi else {}
    e = np.abs(x).max(1); print(name, f'{len(x)/SR:.2f}s attack to 70% in {np.argmax(e > e.max() * .7)/SR*1000:.0f} ms')
json.dump({'loopSeconds': BARS * 4 * BEAT, 'content': .06, 'click': .03, 'files': man}, open(f'{OUT}/sounds.json', 'w'), indent=1)
