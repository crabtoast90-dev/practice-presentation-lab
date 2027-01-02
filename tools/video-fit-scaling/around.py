"""The smallest shift of hands and blade that takes the Knight's sword round his own body for a moment: rows for ADJUST['round'] in second.py.
python3 tools/video-fit-scaling/around.py k-combo centre width from to        seen from his chest: hands [left, up, forward] metres, blade turned about the same three directions, degrees"""
import sys, os; a = sys.argv; os.environ['OPENBLAS_NUM_THREADS'] = '1'; sys.argv = ['x', '--who=knight']; sys.path.insert(0, 'tools/swordswoman-video-fit')
import numpy as np, through as t; from multiprocessing import Pool; from scipy.spatial.transform import Rotation as Ro
DIR = next((x[6:] for x in a if x.startswith('--dir=')), 'public/video-fit-scaling/'); name = a[1]; C, W, A, B = map(float, a[2:6]); m, rows, _ = t.load(name, DIR); NB = t.NB; P, F, si, sw = t.MESH['body']; X = []
for f in np.arange(A * 60, B * 60, 1 / 2):
    i = int(f); r = rows[i] * (1 - f + i) + rows[i + 1] * (f - i); o = NB * 7; R = t.mat(r[NB * 3:o].reshape(-1, 4)); V = t.skin(P, np.minimum(si, NB - 1), sw, R, r[:NB * 3].reshape(-1, 3), t.rest); g, S = r[o:o + 3], t.mat(r[o + 3:o + 7][None])[0]; near = np.linalg.norm(V[F[:, 0]] - g, axis=1) < 1.6
    own = np.minimum(si[F[:, 0], sw[F[:, 0]].argmax(1)], NB - 1); arm = np.array([b[:4] in ('farm', 'hand') or b[:3] == 'elH' for b in t.B])[own]; X.append((np.exp(-.5 * ((f / 60 - C) / W) ** 2), V, F[near & ~arm], g, S, R[t.ix['chest']]))          # the lower arms follow the sword, so they are left to through.py
Z = []
for e, V, G, g, S, M in X: u, k = np.unique(G, return_inverse=True); Z.append((e, V[u].astype(np.float32), k.reshape(-1, 3), g, S, M))
def hits(v, first=False):
    """How many of the looks find the blade (a little thicker than it is) in him."""
    n = 0
    for e, V, G, g, S, M in Z:
        q = g + M @ (v[:3] * e); T = M @ Ro.from_rotvec(np.radians(v[3:]) * e).as_matrix() @ M.T @ S; L = (V - q.astype(np.float32)) @ T.astype(np.float32)          # him as the sword sees him
        side = ((L[:, 0] > .03) * 1 | (L[:, 0] < -.03) * 2 | (L[:, 2] > .015) * 4 | (L[:, 2] < -.015) * 8 | (L[:, 1] < t.FROM) * 16 | (L[:, 1] > t.TIP) * 32); c = G[(side[G[:, 0]] & side[G[:, 1]] & side[G[:, 2]]) == 0]
        if len(c) and any(len(t.cross(L, c, np.array([x, t.FROM, z]), np.array([x * .5, t.TIP, z]))[0]) for x in (-.03, 0, .03) for z in (-.015, .015)):
            n += 1
            if first: return 1
    return n
size = lambda v: np.linalg.norm(v[:3]) / .05 + np.linalg.norm(v[3:]) / 10
def walk(seed):
    """Out along a random way until it is clear, then ever closer in."""
    r = np.random.default_rng(seed); best = None
    for _ in range(4):
        d = r.normal(size=6) * [.05, .05, .05, 10, 10, 10]; d /= size(d); ok = next((u for u in (1.5, 3, 5) if hits(d * u, True) == 0), None)
        if ok and (best is None or ok < size(best)): best = d * ok
    if best is None: return None
    for k in range(22):
        c = best * r.uniform(.8, 1) + r.normal(size=6) * [.008, .008, .008, 2, 2, 2]
        if size(c) < size(best) and hits(c, True) == 0: best = c
    return best
if __name__ == '__main__':
    print('touching now', hits(np.zeros(6)), 'of', len(X))
    with Pool(4) as p: L = sorted([v for v in p.imap_unordered(walk, range(28)) if v is not None], key=size)
    for v in L[:6]: print(round(size(v), 2), [C, W], 'hands', v[:3].round(3).tolist(), 'turn', v[3:].round(1).tolist())
