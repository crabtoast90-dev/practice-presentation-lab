# Adds to each sheet's json where the shadow goes under every frame: [middle from the anchor, half width, down from the ground line], in sheet pixels.  python3 -I shadows.py public/sprites
import glob, json, sys
import numpy as np
from PIL import Image
for p in sorted(glob.glob(sys.argv[1] + '/*.json')):
    m = json.load(open(p)); A = np.asarray(Image.open(p[:-4] + 'webp').convert('RGBA'))[..., 3] > 200; st, out = m['stand'], []
    n = max(a['first'] + len(a['ms']) for a in m['anims'].values())
    for i in range(n):
        lying = i >= m['anims']['defeat']['first'] + 2
        x, y = (i % m['cols']) * m['w'], (i // m['cols']) * m['h']; f = A[y:y + m['h'], x:x + m['w']]
        foot = f[int(max(0, m['groundY'] - st * .22)):].sum(0); air = foot.sum() < st * st * .008
        w = (f.sum(0) if air else foot).astype(float); c = np.cumsum(w) / max(1, w.sum()); q = lambda v: int(np.searchsorted(c, v))
        half = (q(.93) - q(.07)) / 2 * 1.15; half = st * .14 if air else min(max(half, st * .19), st * (.42 if lying else .26))
        mid = (q(.93) + q(.07)) / 2 if lying or air else q(.5)
        out.append([round(mid - m['anchorX'], 1), round(half, 1), round(-st * .07 if lying else 0, 1)])
    m['shadow'] = out; json.dump(m, open(p, 'w'))
