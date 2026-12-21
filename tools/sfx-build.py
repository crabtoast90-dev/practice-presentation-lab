# Set 2 sound effects: trim, fade, layer a body and a tail under the hits, even out loudness, cap peaks, encode.
#   python3 -I tools/sfx-build.py            -> public/audio/sfx/<event>-<n>.mp3, public/audio/sfx.json, audio/sfx-sheet.png
import json, os, sys
import numpy as np
sys.path.insert(0, os.path.dirname(__file__))
from audiolib import load, save, short_term_max, SR

RAW, OUT = 'audio/sfx-raw', 'public/audio/sfx'
os.makedirs(OUT, exist_ok=True)
db = lambda d: 10 ** (d / 20)

# loudest-400ms target per event (dB RMS), before the engine's own mix gains
TARGET = {'sword_strike': -14, 'palm_strike': -15, 'guard_block': -17, 'spell_windup': -19, 'spell_cast': -18, 'spell_hit': -16,
          'flinch': -21, 'knockout': -15, 'win': -16, 'loss': -16, 'button': -24, 'swing': -19, 'shield_up': -19, 'beam': -16}
# layers: (layer name, which take, gain dB, offset s)
LAYERS = {'sword_strike': [('body_heavy', 0, -3, 0.0), ('tail_shimmer', 0, -6, 0.04)],
          'palm_strike': [('body_punch', 0, -2, 0.0)],
          'spell_hit': [('body_punch', 1, -7, 0.0)],
          'knockout': [('body_heavy', 1, -5, 0.0)]}
# which raw takes ship (re-rolled takes replace ones that swelled or ran on instead of hitting and fading)
TAKES = {'spell_hit': [3, 4, 5], 'spell_cast': [2, 4, 5]}


def onset(x, thr=-45):
    env = np.abs(x).max(1)
    i = int(np.argmax(env > db(thr)))
    return max(0, i - int(.004 * SR))


def peak_at(x):
    return int(np.argmax(np.abs(x).max(1)))


def clean(x):
    x = x[onset(x):]
    env = np.abs(x).max(1)
    above = np.nonzero(env > db(-60))[0]
    x = x[:above[-1] + int(.01 * SR)] if len(above) else x
    x = x.copy()
    fi = int(.002 * SR); x[:fi] *= np.linspace(0, 1, fi)[:, None]
    fo = int(min(.06, len(x) / SR * .15) * SR)   # every take ends on a fade, even the ones the model cut off mid-sound
    x[-fo:] *= (0.5 + 0.5 * np.cos(np.linspace(0, np.pi, fo)))[:, None]
    return x


def mix(a, b, at):
    n = max(len(a), at + len(b)); y = np.zeros((n, 2), np.float32); y[:len(a)] += a; y[at:at + len(b)] += b; return y


ev = json.load(open('audio/sfx-prompts.json'))['events']
manifest, rows = {}, []
for name in ev:
    takes = []
    for i, src in enumerate(TAKES.get(name, [1, 2, 3]), 1):
        x = clean(load(f'{RAW}/{name}-{src}.mp3'))
        for (ln, k, g, off) in LAYERS.get(name, []):
            l = clean(load(f'{RAW}/{ln}-{(i - 1 + k) % 3 + 1}.mp3'))
            # line the layer's punch up with the main take's punch
            at = max(0, peak_at(x[:int(.25 * SR)]) - peak_at(l[:int(.25 * SR)]) + int(off * SR))
            x = mix(x, l * db(g), at)
        g = TARGET[name] - short_term_max(x)
        x = x * db(g)
        pk = np.abs(x).max()
        if pk > db(-1):              # cap peaks at -1 dBFS: soft-knee limit the few samples above -4 dB instead of turning the whole take down
            t = db(-4); a = np.abs(x); over = a > t
            x[over] = np.sign(x[over]) * (t + (db(-1) - t) * np.tanh((a[over] - t) / (db(-1) - t)))
        save(f'{OUT}/{name}-{i}.mp3', x, args=['-c:a', 'libmp3lame', '-b:a', '160k'])
        takes.append({'file': f'audio/sfx/{name}-{i}.mp3', 'dur': round(len(x) / SR, 3)})
        rows.append((f'{name}-{i}', x))
        print(f'{name}-{i}: {len(x) / SR:.2f} s, gain {g:+.1f} dB, peak {20 * np.log10(np.abs(x).max()):.1f} dBFS')
    manifest[name] = takes
json.dump(manifest, open('public/audio/sfx.json', 'w'), indent=1)

# contact sheet: one spectrogram per take, so a take that is mostly silence, cut off or noise shows at a glance
from PIL import Image, ImageDraw
W, H = 300, 110
sheet = Image.new('RGB', (W * 3, H * len(rows) // 3), (10, 10, 20)); d = ImageDraw.Draw(sheet)
for idx, (label, x) in enumerate(rows):
    m = x.mean(1); n = 1024; hop = max(64, (len(m) - n) // W) if len(m) > n else 64
    frames = [np.abs(np.fft.rfft(m[j:j + n] * np.hanning(n)))[:400] for j in range(0, max(1, len(m) - n), hop)][:W]
    s = 20 * np.log10(np.array(frames).T + 1e-6); s = np.clip((s + 60) / 60, 0, 1)[::-1]
    img = Image.fromarray((np.stack([s * 255, s ** 2 * 200, (1 - s) * s * 255], -1)).astype(np.uint8)).resize((W - 4, H - 18))
    cx, cy = (idx % 3) * W, (idx // 3) * H
    sheet.paste(img, (cx + 2, cy + 16)); d.text((cx + 4, cy + 2), f'{label}  {len(m) / SR:.2f}s', fill=(255, 230, 120))
sheet.save('audio/sfx-sheet.png')
