"""Dressed pictures only (Kelly's rule).  python3 tools/kaya/look.py <work> <out.png> [parts,comma] [view ...]   views: front side back boots waist chest hand"""
import os, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pic
from body import *
C = {'trousers': (.06, .065, .08), 'top': (.045, .05, .065), 'gloves': (.035, .033, .035), 'boots': (.025, .025, .028), 'belt': (.05, .04, .035)}
VIEWS = {'face': ((0, -.05, 1.63), 2, 18, 4, (640, 640), 170), 'profile': ((0, -.03, 1.62), 2, 90, 4, (640, 640), 170), 'hairback': ((0, -.03, 1.62), 2, 200, 20, (640, 640), 170), 'over': ((0, -.03, 1.55), 3, 38, 45, (640, 640), 150), 'front': ((0, 0, .90), 4, 0, 4, (480, 1000), 72), 'side': ((0, 0, .90), 4, 90, 4, (480, 1000), 72), 'back': ((0, 0, .90), 4, 180, 4, (480, 1000), 72), 'boots': ((.12, 0, .16), 2, 35, 14, (640, 640), 130), 'waist': ((0, 0, 1.03), 2, 25, 5, (640, 640), 110), 'chest': ((0, 0, 1.36), 2, 20, 5, (640, 640), 110), 'hand': ((.44, -.15, 1.14), 2, 50, 10, (640, 640), 130)}


def shown(b, P):
    """Which skin is left: whatever has cloth just above it goes, except a little under every edge."""
    from trimesh import Trimesh; m = b.g('body') > 0; N = normals(b.V, tris(b.F[m[b.F].all(1)])); z = b.V[:, 2]; keep = np.ones(len(b.V), bool); i = np.where(m)[0]
    V, T, o = [], [], 0
    for n in ('trousers', 'top', 'gloves', 'boots'): d = P[n]; V.append(d['V']); T.append(d['T'] + o); o += len(d['V'])
    M = Trimesh(np.vstack(V), np.vstack(T), process=False); hit = M.ray.intersects_any(b.V[i] - N[i] * .002, N[i]); r, _, _ = [None] * 3; loc, ri, _ = M.ray.intersects_location(b.V[i] - N[i] * .002, N[i], multiple_hits=False); cov = np.zeros(len(b.V), bool); far = np.linalg.norm(loc - b.V[i][ri], axis=1); cov[i[ri[far < .06]]] = True; cov |= z < .95 * (np.abs(b.V[:, 0]) < .30); g = graph(tris(b.F), len(b.V)) if False else None
    F = b.F[m[b.F].all(1)]; edge = cov.copy()
    for _ in range(2): bad = ~edge[F].all(1); edge[np.unique(F[bad])] = False
    cov |= m & (z < 1.28) & (np.abs(b.V[:, 0]) < .17); return ~(edge | ((z < 1.28) & (np.abs(b.V[:, 0]) < .17)) | (cov & (z < 1.0) & (np.abs(b.V[:, 0]) < .30)))


def scene(work, light=5.):
    b = load(work); pic.fresh(); P = {n: np.load(f'{work}/part-{n}.npz') for n in C}; f = b.g('body')[b.F].all(1); F = b.F[f]; c = F.shape[0]; z = b.V[:, 2]; x = np.abs(b.V[:, 0]); keep = shown(b, P); F = F[keep[F].all(1)]; pic.add('skin', b.V, tris(F), (.52, .33, .24), .5)
    for n, d in P.items(): k = light; pic.add(n, d['V'], d['T'], tuple(min(.6, q * k) for q in C[n]), .8)
    if os.path.exists(work + '/part-hair.npz'):
        d = np.load(work + '/part-hair.npz'); pic.add('hair', d['V'], d['T'], vcol=haircol(d), rough=.6); d = np.load(work + '/part-eyes.npz'); a = d['angle'][:, None]; pic.add('eyes', d['V'], d['T'], vcol=np.where(a < 13, .01, np.where(a < 33, np.array([[.07, .25, .10]]), .75)) * np.ones(3), rough=.2)
    return b


def haircol(d):
    k = d['piece']; t = np.random.default_rng(1).uniform(.75, 1.25, max(k.max() + 2, 1)); u, v = d['uv'][:, 0], d['uv'][:, 1]; c = np.array([.060, .028, .016]) * (t[k] * (.75 + .5 * u))[:, None]; c[k < 0] = [.022, .011, .007]; return c


if __name__ == '__main__':
    from PIL import Image
    scene(sys.argv[1]); out = []
    for v in sys.argv[3:] or ('front', 'side', 'back'): at, dist, yaw, pitch, size, lens = VIEWS[v]; p = f'{sys.argv[1]}/_v{os.getpid()}.png'; pic.shot(p, at, dist, yaw, pitch, size, lens, 20); out.append(Image.open(p).convert('RGB'))
    W = Image.new('RGB', (sum(i.width for i in out), max(i.height for i in out))); x = 0
    for i in out: W.paste(i, (x, 0)); x += i.width
    W.save(sys.argv[2])
