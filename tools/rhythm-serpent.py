"""Rhythm fight two's boss: the drawn spitting cobra with every pixel split 2x2 and its steps rounded (scale2x, as the elephant was), so it can stand boss-sized. No new art.
python3 tools/rhythm-serpent.py  ->  public/animals/serpent.webp, -map.webp, .json"""
import json
import numpy as np
from PIL import Image
D = 'public/animals/'; im = np.asarray(Image.open(D + 'cobra.webp').convert('RGBA')).astype(np.uint32); mp = np.asarray(Image.open(D + 'cobra-map.webp').convert('RGB')); m = json.load(open(D + 'cobra.json'))
v = im[..., 0] << 24 | im[..., 1] << 16 | im[..., 2] << 8 | im[..., 3]; H, W = v.shape; idx = np.arange(H * W).reshape(H, W)
def up(v, i):   # the picture and the map split the same way, by carrying each new pixel's source
    P, I = np.pad(v, 1, 'edge'), np.pad(i, 1, 'edge'); A, B, C, E = [(Q[:-2, 1:-1], Q[1:-1, 2:], Q[1:-1, :-2], Q[2:, 1:-1]) for Q in (P,)][0]; a, b, c, e = I[:-2, 1:-1], I[1:-1, 2:], I[1:-1, :-2], I[2:, 1:-1]; o = np.zeros((H * 2, W * 2), int)
    o[::2, ::2] = np.where((C == A) & (C != E) & (A != B), a, i); o[::2, 1::2] = np.where((A == B) & (A != C) & (B != E), b, i); o[1::2, ::2] = np.where((E == C) & (E != B) & (C != A), c, i); o[1::2, 1::2] = np.where((B == E) & (B != A) & (E != C), e, i); return o
o = up(v, idx); Image.fromarray(im.reshape(-1, 4)[o].astype(np.uint8)).save(D + 'serpent.webp', lossless=True, method=6); q = mp.reshape(-1, 3)[o].copy(); q[..., 1] = np.minimum(250, q[..., 1].astype(int) * 2); Image.fromarray(q).save(D + 'serpent-map.webp', lossless=True, method=6)
for k in ('w', 'h', 'anchorX', 'groundY', 'stand'): m[k] *= 2
m['shadow'] = [[round(a * 2, 1) for a in s] for s in m['shadow']]; json.dump(m, open(D + 'serpent.json', 'w')); print(m['w'], m['h'], 'saved')
