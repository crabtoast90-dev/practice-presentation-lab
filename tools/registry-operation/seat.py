"""Lays the separate head over the head the body was drawn with, and prints the size and place to write into fit.py (`seat`): scale, x, y, z, and turn about y and x in degrees.
   python3 tools/registry-operation/seat.py kaya [from-height-on-body .875] [flip-head]
Both came from the same drawing, so the best overlap is also the right head size: nothing here is a matter of taste."""
import os, sys
import numpy as np
from scipy.optimize import minimize
from scipy.spatial import cKDTree
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from glb import load
from fit import FIT
def unit(m): P = m['P']; P[:, 1] -= P[:, 1].min(); return P / P[:, 1].max()
def turned(H, ry, rx): a, b = np.radians(ry), np.radians(rx); X = H[:, 0] * np.cos(a) + H[:, 2] * np.sin(a); Z = H[:, 2] * np.cos(a) - H[:, 0] * np.sin(a); return np.stack([X, H[:, 1] * np.cos(b) - Z * np.sin(b), H[:, 1] * np.sin(b) + Z * np.cos(b)], 1)
if __name__ == '__main__':
    c = sys.argv[1]; y0 = float(sys.argv[2]) if len(sys.argv) > 2 else .875; r = np.random.default_rng(0); B = unit(load(f'hero/registry-operation/raw-{c}-body.glb')); H = unit(load(f'hero/registry-operation/raw-{c}-head.glb'))
    if FIT[c].get('flip'): B = B * [-1, 1, -1]
    if 'flip-head' in sys.argv: H = H * [-1, 1, -1]
    B = B[B[:, 1] > y0]; B = B[r.choice(len(B), min(len(B), 40000), False)]; H = H[H[:, 1] > .25]; H = H[r.choice(len(H), 40000, False)]; TB = cKDTree(B); b = B[::10]
    def cost(q):
        s, x, y, z, ry, rx = q[0], q[1], q[2], q[3], q[4] * 100, q[5] * 100; P = turned(H, ry, rx) * s + [x, y, z]; k = P[:, 1] > y0 + .004; d = np.minimum(TB.query(P[k][::3])[0], .012); e = np.minimum(cKDTree(P).query(b)[0], .012); return d.mean() + e.mean()
    best = None
    for s in (.17, .20, .23): q = minimize(cost, [s, 0, 1 - s, 0, 0, 0], method='Nelder-Mead', options=dict(maxiter=500, initial_simplex=[[s + (i == 0) * .015, (i == 1) * .01, 1 - s + (i == 2) * .015, (i == 3) * .015, (i == 4) * .05, (i == 5) * .05] for i in range(7)])); best = q if best is None or q.fun < best.fun else best; print(s, '->', q.x.round(4), 'mean miss', round(q.fun / 2, 5))
    q = best.x; print(f'seat=({q[0]:.4f}, {q[1]:.4f}, {q[2]:.4f}, {q[3]:.4f}, {q[4] * 100:.1f}, {q[5] * 100:.1f})')
