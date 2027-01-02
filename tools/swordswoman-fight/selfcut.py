"""Where a blade passes through its own owner: trunk, head, legs, feet, and the cloak. Only to catch faults, never to score.   python3 tools/swordswoman-fight/selfcut.py file ...      (without .bin)"""
import sys, json, numpy as np
from scipy.spatial.transform import Rotation as R
HER = json.load(open('public/swordswoman/her.json')); KN = json.load(open('public/video-fit-scaling/knight.json')); B = HER['bones']; ix = {n: i for i, n in enumerate(B)}; NB = len(B)
def segs(p, q, a, b, n=40):
    """Nearest distance of two lines, and how far along the first."""
    u = np.linspace(0, 1, n)[:, None]; v = np.linspace(0, 1, 12)[:, None]; x = p + (q - p) * u; y = a + (b - a) * v; d = np.linalg.norm(x[:, None] - y[None], axis=-1); i = np.unravel_index(d.argmin(), d.shape); return d[i], u[i[0], 0]
def parts(P, Q, k=1.):
    g = lambda n, o=(0, 0, 0): P[ix[n]] + R.from_quat(Q[ix[n]]).apply(o); out = dict(head=(g('head'), g('head', (0, .12, 0)), .085), chest=(g('spine'), g('neck', (0, -.05, 0)), .105), hips=(g('pelvis', (0, -.06, 0)), g('pelvis', (0, .08, 0)), .11))
    for s in 'LR': out['thigh' + s] = (g('thigh' + s), g('shin' + s), .065); out['shin' + s] = (g('shin' + s), g('foot' + s), .05); out['foot' + s] = (g('foot' + s), g('toe' + s), .045)
    return {n: (a, b, r * k) for n, (a, b, r) in out.items()}
def load(f): m = json.load(open(f + '.json')); n = m['frames']; raw = open(f + '.bin', 'rb').read(); a = np.frombuffer(raw, '<f4', n * m['width']).reshape(n, -1).astype(float); c = np.frombuffer(raw, '<i2', n * m['cloth'] * 7, n * m['width'] * 4).reshape(n, m['cloth'], 7) if m.get('cloth') else None; return m, a, c
def runs(w):
    o = []
    for i in sorted(w):
        if o and i - o[-1][1] <= 2: o[-1][1] = i; o[-1][2] = max(o[-1][2], w[i])
        else: o.append([i, i, w[i]])
    return [f'{a / 60:.2f}-{b / 60:.2f}s {d * 100:.0f}cm' for a, b, d in o]
def look(f, tip=1.10, k=1., cloak=True):
    m, a, c = load(f); n = len(a); hit = {}; tip = m.get('tip', tip)
    for i in range(n):
        P, Q = a[i, :NB * 3].reshape(-1, 3), a[i, NB * 3:NB * 7].reshape(-1, 4); g = a[i, NB * 7:NB * 7 + 3]; d = R.from_quat(a[i, NB * 7 + 3:NB * 7 + 7]).apply([0, 1, 0])
        for n_, (x, y, r) in parts(P, Q, k).items():
            e, _ = segs(g + d * .14, g + d * tip, x, y)
            if e < r: hit.setdefault(n_, {})[i] = r - e
    if c is not None and cloak and 'knight' not in f and '/k-' not in f:          # the cloak: a blade crosses one of its small faces
        L = np.array(HER['cloth']['links']); nb = {}
        for x, y in L: nb.setdefault(x, set()).add(y); nb.setdefault(y, set()).add(x)
        T = np.array([(x, y, z) for x, y in L for z in nb[x] & nb[y] if z > y]);
        for i in range(n):
            X = c[i, :, :3] / 5000.; g = a[i, NB * 7:NB * 7 + 3]; d = R.from_quat(a[i, NB * 7 + 3:NB * 7 + 7]).apply([0, 1, 0]); o = g + d * .14; D = d * (tip - .14); A, e1, e2 = X[T[:, 0]], X[T[:, 1]] - X[T[:, 0]], X[T[:, 2]] - X[T[:, 0]]; h = np.cross(D, e2); q = (e1 * h).sum(1); q = np.where(np.abs(q) < 1e-12, 1e-12, q); s = o - A; u = (s * h).sum(1) / q; w = np.cross(s, e1); v = (w @ D) / q; t = (e2 * w).sum(1) / q
            if ((u > 0) & (v > 0) & (u + v < 1) & (t > 0) & (t < 1)).any(): hit.setdefault('cloak', {})[i] = 0.
    return {k_: runs(w) for k_, w in hit.items()}
if __name__ == '__main__':
    for f in sys.argv[1:]: print(f.split('/')[-1], look(f))
