# After packing: (1) the elephant is drawn on the same pixel grid as a cheetah but shown much larger, so its pixels are split 2x2 with rounded steps (scale2x);
# (2) shadows span the whole body, not just the front paws.   python3 -I tools/animals/finish.py <dir>
import glob, json, sys
import numpy as np
from PIL import Image
for p in glob.glob(sys.argv[1] + '/*.json'):
    m = json.load(open(p)); f = p[:-4] + 'webp'; im = np.asarray(Image.open(f).convert('RGBA'))
    if 'elephant' in p:
        v = im.astype(np.uint32); v = v[..., 0] << 24 | v[..., 1] << 16 | v[..., 2] << 8 | v[..., 3]; P = np.pad(v, 1, 'edge'); A, B, C, D = P[:-2, 1:-1], P[1:-1, 2:], P[1:-1, :-2], P[2:, 1:-1]
        o = np.zeros((v.shape[0] * 2, v.shape[1] * 2), np.uint32); o[::2, ::2] = np.where((C == A) & (C != D) & (A != B), A, v); o[::2, 1::2] = np.where((A == B) & (A != C) & (B != D), B, v); o[1::2, ::2] = np.where((D == C) & (D != B) & (C != A), C, v); o[1::2, 1::2] = np.where((B == D) & (B != A) & (D != C), D, v)
        im = np.stack([o >> 24, o >> 16 & 255, o >> 8 & 255, o & 255], -1).astype(np.uint8); Image.fromarray(im).save(f, lossless=True, method=6)
        for k in ('w', 'h', 'anchorX', 'groundY', 'stand'): m[k] *= 2
    if 'eagle' not in p:
        out = []
        for i, old in enumerate(m['shadow']) if 'shadow' in m else []:
            x, y = i % m['cols'] * m['w'], i // m['cols'] * m['h']; a = im[y:y + m['h'], x:x + m['w'], 3] > 120; w = a.sum(0).astype(float); c = np.cumsum(w) / w.sum(); l, r = np.searchsorted(c, .04), np.searchsorted(c, .92)
            up = m['groundY'] - np.nonzero(a.sum(1) > 2)[0].max(); half = (r - l) / 2 * (1 if up < m['stand'] * .08 else .7); out.append([round(float((l + r) / 2 - m['anchorX']), 1), round(float(half), 1), round(-m['stand'] * .035, 1)])
        m['shadow'] = out
    else: m['shadow'] = [[x, max(h, m['stand'] * .28), y] for x, h, y in m['shadow']]
    json.dump(m, open(p, 'w'))
