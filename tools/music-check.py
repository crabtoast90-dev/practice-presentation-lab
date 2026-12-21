# Check the shipped music loops: decode each file, confirm its length matches the loop length the page uses,
# play it twice end to end and look for a click, a jump in the sound, a loudness step or a skipped beat at the seam,
# and measure loudness and peaks.   python3 -I tools/music-check.py   -> audio/music-check.txt
import json, os, sys
import numpy as np
sys.path.insert(0, os.path.dirname(__file__))
from audiolib import load, lufs, SR

blind = json.load(open('public/audio/music/blind.json'))
lines = ['Music loop check: each loop decoded and played twice end to end (seam = where the end wraps to the start)',
         'click = biggest sample jump at the seam / the music\'s own biggest jumps nearby (under 1 = no click);',
         'change = how the sound change at the seam ranks among every moment of the track (a seam on a downbeat ranks high, which is fine);',
         'step = loudness 1 s after the seam minus 1 s before; beat = beat regularity across the seam vs elsewhere (near or above = beat kept).', '']
ok = True
for brief, tracks in blind.items():
    for t in tracks:
        y = load('public/' + t['file']); n = t['samples']
        drift = len(y) - n
        y = y[:n]; yy = np.concatenate([y, y]); m = yy.mean(1); s = n
        jumps = np.abs(np.diff(m)); click = jumps[s - 132:s + 132].max() / (np.percentile(jumps[s - SR:s + SR], 99.9) + 1e-9)
        fr = np.log(np.array([np.abs(np.fft.rfft(m[i:i + 2048] * np.hanning(2048))) for i in range(0, len(m) - 2048, 512)]) + 1e-6)
        fl = np.maximum(0, np.diff(fr, axis=0)).sum(1); k = s // 512; sf = fl[k - 3:k + 3].max(); pct = (fl < sf).mean() * 100
        step = 20 * np.log10(np.sqrt(np.mean(m[s:s + SR] ** 2)) / np.sqrt(np.mean(m[s - SR:s] ** 2)))
        f0 = fl - fl.mean(); ac = np.correlate(f0[:len(f0) // 2], f0[:len(f0) // 2], 'full')[len(f0) // 2 - 1:]
        lag = 20 + int(np.argmax(ac[20:120]))   # main beat lag, 0.23-1.4 s
        def bc(c):
            seg = fl[c - 260:c + 260]; seg = seg - seg.mean(); a = np.correlate(seg, seg, 'full')[len(seg) - 1:]; return a[lag] / (a[0] + 1e-9)
        beat, usual = bc(k), np.median([bc(int(k * f)) for f in np.linspace(.3, 1.7, 15)])
        L = lufs(y)
        good = abs(drift) < 2000 and click < 1.2 and abs(step) < 1.5 and L['TP'] < -1    # the hard checks: no click, no jump in loudness, no clipping
        listen = beat < usual - .25 or pct > 99.5                                   # worth an ear: the beat looks weaker across the seam, or the sound change is the biggest in the track
        ok &= good
        lines.append(f"{brief}-{t['label']}: {n / SR:5.1f} s loop  file length off by {drift:+d} samples  click {click:.2f}  change {pct:4.1f}  step {step:+.2f} dB  "
                     f"beat {beat:.2f} vs {usual:.2f}  loudness {L['I']} LUFS  peak {L['TP']} dBFS  {('OK' if good else 'FAIL') + (', listen at the seam' if listen else '')}")
open('audio/music-check.txt', 'w').write('\n'.join(lines) + '\n')
print('\n'.join(lines)); sys.exit(0 if ok else 1)
