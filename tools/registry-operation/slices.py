"""Level slices through a raw body at the neck, coloured by its own paint, to see where collar ends and hair begins (for `cut` in fit.py).   python3 tools/registry-operation/slices.py kaya out.png [from to]"""
import os, sys
import numpy as np
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from glb import load, tint
c, out = sys.argv[1:3]; a, b = (float(sys.argv[3]), float(sys.argv[4])) if len(sys.argv) > 4 else (.80, .91); m = load(f'hero/registry-operation/raw-{c}-body.glb'); P = m['P']; P[:, 1] -= P[:, 1].min(); P /= P[:, 1].max(); C = tint(m); n = 460; W = Image.new('RGB', (n * 4, n * 3), '#fff')
for i, y in enumerate(np.linspace(a, b, 12)):
    k = np.abs(P[:, 1] - y) < .0015; im = np.full((n, n, 3), 255, np.uint8); x = ((P[k, 0] + .12) / .24 * n).astype(int).clip(0, n - 2); z = ((P[k, 2] + .12) / .24 * n).astype(int).clip(0, n - 2); q = np.clip(C[k] * 1.6 * 255, 0, 255)
    for dx in (0, 1):
        for dz in (0, 1): im[z + dz, x + dx] = q
    im = Image.fromarray(im); d = ImageDraw.Draw(im); d.text((4, 4), f'y {y:.3f}  front is down; lines every .05', fill='#000')
    for g in (-.1, -.05, 0, .05, .1): p = (g + .12) / .24 * n; d.line((p, 0, p, n), fill='#9cf'); d.line((0, p, n, p), fill='#9cf')
    W.paste(im, (i % 4 * n, i // 4 * n))
W.save(out)
