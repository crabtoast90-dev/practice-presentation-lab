"""The raw body from the front and her left with the joints of fit.py drawn on it, and the head with its lines, to correct them by eye.   python3 tools/registry-operation/check.py out.png sayo,mikage"""
import os, sys
import numpy as np
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from glb import load, tint
from fit import FIT
D = 'hero/registry-operation/'; out, names = sys.argv[1], sys.argv[2].split(','); H = 900; W = []
unit = lambda P: (P - [0, P[:, 1].min(), 0]) / np.ptp(P[:, 1])
def plot(P, C, dep, ax, w, h, x0, y0, k):
    im = np.full((h, w, 3), 215, 'u1'); x = ((P[:, ax] * (1 if ax == 0 else -1) - x0) * k).astype(int); y = (h - (P[:, 1] - y0) * k).astype(int); ok = (x > 0) & (x < w - 2) & (y > 1) & (y < h - 1); o = np.where(ok)[0]; o = o[np.argsort(P[o, dep] * (1 if dep == 2 else 1))]
    for a in (0, 1):
        for b in (0, 1): im[y[o] - b, x[o] + a] = (C[o] * 255).astype('u1')
    return Image.fromarray(im)
def grid(im, x0, y0, k, st, sx=1):
    d = ImageDraw.Draw(im); h = im.height
    for v in np.arange(np.ceil(y0 / st) * st, y0 + h / k, st): d.line((0, h - (v - y0) * k, im.width, h - (v - y0) * k), fill=(150, 190, 230)); d.text((2, h - (v - y0) * k - 11), f'{v:.2f}', fill=(0, 0, 160))
    for v in np.arange(np.ceil(x0 / st) * st, x0 + im.width / k, st): d.line(((v - x0) * k, 0, (v - x0) * k, h), fill=(150, 190, 230)); d.text(((v - x0) * k + 1, h - 12), f'{v * sx:.2f}', fill=(0, 0, 160))
    return d
for n in names:
    J = FIT.get(n, {}); row = []
    if os.path.exists(D + f'raw-{FIT[n].get('body', n)}-body.glb'):
        m = load(D + f'raw-{FIT[n].get('body', n)}-body.glb'); P, C = unit(m['P']), tint(m); k = H / 1.02; a = plot(P, C, 2, 0, 480, H, -.27, -.01, k); d = grid(a, -.27, -.01, k, .05); s = plot(P, C, 0, 2, 320, H, -.18, -.01, k); e = grid(s, -.18, -.01, k, .05, -1)
        for q in ('shoulder', 'elbow', 'wrist', 'fist', 'hip', 'knee', 'ankle'):
            if q in J:
                x, y, z = J[q]
                for sg in (1, -1): X, Y = (sg * x + .27) * k, H - (y + .01) * k; d.ellipse((X - 4, Y - 4, X + 4, Y + 4), outline=(255, 0, 0), width=2)
                X = (-z + .18) * k; e.ellipse((X - 4, Y - 4, X + 4, Y + 4), outline=(255, 0, 0), width=2)
        row += [a, s]; g = P[:, 1] > .74; k = H / .27; row += [(lambda i: (grid(i, -.13, .74, k, .02), i)[1])(plot(P[g], C[g], 2, 0, 880, H, -.13, .74, k)), (lambda i: (grid(i, -.12, .74, k, .02, -1), i)[1])(plot(P[g], C[g], 0, 2, 800, H, -.12, .74, k))]
    if os.path.exists(D + f'raw-{n}-head.glb'):
        m = load(D + f'raw-{n}-head.glb'); P, C = unit(m['P']), tint(m); k = H / 1.02; row += [(lambda i: (grid(i, -.5, -.01, k, .05), i)[1])(plot(P, C, 2, 0, 880, H, -.5, -.01, k)), (lambda i: (grid(i, -.5, -.01, k, .05, -1), i)[1])(plot(P, C, 0, 2, 880, H, -.5, -.01, k))]
    R = Image.new('RGB', (sum(i.width for i in row), H)); x = 0
    for i in row: R.paste(i, (x, 0)); x += i.width
    ImageDraw.Draw(R).text((60, 4), n, fill=(255, 0, 0)); R.save(out.replace('.png', f'-{n}.png')); print(n, R.size)
