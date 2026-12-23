"""Packs a drawn rhythm-fight boss: its sheets (512 px cells, two picture pixels to one drawn pixel) into one atlas the page can play. No paid calls.
python3 tools/rhythm-boss.py <name>  ->  public/rhythm/<name>.webp, .json      its settings are in hero/rhythm/words.json under pack"""
import json, sys
import numpy as np
from PIL import Image
n = sys.argv[1]; P = json.load(open('hero/rhythm/words.json'))['bosses'][n]['pack']; F, anims, first = [], {}, 0
def cut(f):
    a = np.asarray(Image.open(f).convert('RGBA')); out = []
    # the drawing's own pixel grid may start on an odd pixel: take the phase whose 2x2 blocks are the flattest
    def rough(y, x): b = a[y:, x:].astype(int); b = b[:b.shape[0] // 2 * 2, :b.shape[1] // 2 * 2]; return np.abs(b[::2, ::2] - b[1::2, 1::2]).sum()
    y, x = min(((y, x) for y in (0, 1) for x in (0, 1)), key=lambda p: rough(*p)); s = a[y::2, x::2]; s = s[:, :1024]
    for r in range(a.shape[0] // 512):
        for c in range(4): t = s[r * 256:(r + 1) * 256, c * 256:(c + 1) * 256]; t = np.pad(t, ((0, 256 - t.shape[0]), (0, 256 - t.shape[1]), (0, 0))); out.append(t)
    return out
for k, A in P['anims'].items():
    fr = cut(f"hero/rhythm/sheets/{n}-{k}-{A.get('t', 1)}.webp"); fr = [fr[i] for i in A.get('cells', range(len(fr)))]; F += fr
    anims[k] = dict(loop=k == 'idle', hit=A.get('hit'), first=first, ms=A['ms']); first += len(fr)
F = np.stack(F).copy(); F[..., 3] = np.where(F[..., 3] > 127, 255, 0); F[F[..., 3] == 0] = 0
if 'tint' in P:   # lift the dark hide so it reads against a night backdrop: [brighter, red, green, blue]
    k, r, g, b = P['tint']; c = F[..., :3].astype(float); L = c @ [.3, .55, .15]; cold = (c[..., 0] < c[..., 2] * 1.25) & (L > 14) & (L < 190); F[..., :3][cold] = np.clip((c * k * np.array([r, g, b]) + 6)[cold], 0, 255)
on = F[..., 3] > 0; ground = [int(np.nonzero(f.sum(1) > 3)[0].max()) + 1 for f in on]
for i, gy in enumerate(ground): F[i] = np.roll(F[i], 250 - gy, 0)      # every frame stands on the same line
on = F[..., 3] > 0; ys, xs = np.nonzero(on.any(0)); x0, x1, y0, y1 = xs.min() - 1, xs.max() + 2, ys.min() - 1, ys.max() + 2; F = F[:, max(0, y0):y1, max(0, x0):x1]; h, w = F.shape[1:3]; cols = 6
S = np.zeros((-(-len(F) // cols) * h, cols * w, 4), np.uint8); sh = []; idle = np.nonzero((F[0, ..., 3] > 0).any(0))[0]; ax = float(P.get('anchor', (idle.min() + idle.max()) / 2 - 0))
for i, f in enumerate(F):
    S[i // cols * h:(i // cols + 1) * h, i % cols * w:(i % cols + 1) * w] = f; low = np.nonzero((f[int(h * .72):, :, 3] > 0).any(0))[0]; sh.append([round(float((low.min() + low.max()) / 2 - ax), 1), round(float((low.max() - low.min()) / 2), 1), 0])
im = Image.fromarray(S); im.save(f'public/rhythm/{n}.webp', lossless=True, method=6); stand = int(h - np.nonzero((F[0, ..., 3] > 0).any(1))[0].min())
json.dump(dict(w=w, h=h, cols=cols, anchorX=ax, groundY=h - 1, stand=stand, pixel=True, anims=anims, shadow=sh), open(f'public/rhythm/{n}.json', 'w')); print(n, len(F), 'frames', w, h, 'stand', stand)
