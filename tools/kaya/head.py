"""Step 2c: eyes, and layered wavy hair over a solid hair-coloured cap (no see-through sheets).
   python3 tools/kaya/head.py <work>      writes <work>/part-hair.npz (with u along and v across each lock) and part-eyes.npz"""
import os, sys
import numpy as np
from scipy.spatial import ConvexHull
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from body import *


def lock(P, out, w, th, sides=8):
    """A closed strand: wide and shallow, curved like a leaf, thin at both ends."""
    d = unit(np.gradient(P, axis=0)); s = unit(np.cross(d, out)); o = np.cross(s, d); n = len(P); a = np.linspace(0, 2 * np.pi, sides, endpoint=False); x, y = np.cos(a), np.sin(a); V = P[:, None] + s[:, None] * (x[None, :, None] * w[:, None, None] / 2) + o[:, None] * ((y[None] * th[:, None] / 2 - (x[None] ** 2) * w[:, None] * .10)[..., None]); T = []
    for i in range(n - 1):
        for j in range(sides): p, q = i * sides + j, i * sides + (j + 1) % sides; T += [[p, q + sides, q], [p, p + sides, q + sides]]
    m = (n - 1) * sides; T += [[0, j, j + 1] for j in range(1, sides - 1)] + [[m, m + j + 1, m + j] for j in range(1, sides - 1)]
    return V.reshape(-1, 3), np.array(T), np.repeat(np.linspace(0, 1, n), sides), np.tile(np.c_[(x + 1) / 2, y], (n, 1))


def hair(b, seed=4, rows=36, sides=8):
    R = np.random.default_rng(seed); body = b.V[b.g('body') > 0]; h = body[body[:, 2] > 1.55]; ear = np.zeros(len(b.V), bool); ear[b.g('ears') > 0] = True; sk = b.V[(b.g('body') > 0) & ~ear & (b.V[:, 2] > 1.655)]; top = sk[:, 2].max(); c = np.array([0, -.030, 1.665]); H = ConvexHull(sk); e = H.equations; low = e[:, 2] < -.6; e = e[~low]
    surf = lambda d: c + d * np.min(np.where((q := d @ e[:, :3].T) > 1e-6, -(e[:, 3] + e[:, :3] @ c)[None] / np.maximum(q, 1e-6), 9), 1)[:, None]
    Vs, Ts, uvs, ids, off, k = [], [], [], [], 0, 0; PART = .020; END = 1.462
    def one(root, az, ex, end, w, th, wave, phase, tuck=0., curl=1.):
        """root: 0 at the front of the parting to 1 at the crown. az: 0 her face, 1 her left ear, 2 the back of her head (minus: her right)."""
        nonlocal off, k; a = az * np.pi / 2; dn = np.array([np.sin(a), -np.cos(a), 0]); t0 = -.90 + root * 1.22; r0 = unit(np.array([PART * 8 * (1 - root * .8) , t0, 1.0 - .10 * abs(t0)])); eq = unit(dn + [0, 0, -.12]); n1 = 14; s1 = np.linspace(0, 1, n1); d = unit(r0[None] * np.sin((1 - s1) * 1.35)[:, None] + eq[None] * np.sin(s1 * 1.35)[:, None]); lift = ex + .010 * np.sin(np.pi * np.clip(s1 * 1.3, 0, 1)); P = surf(d) + unit(d) * lift[:, None] + [0, 0, 0]
        P[:, 2] += .006 * np.sin(np.pi * s1); q = P[-1]; L = q[2] - end; s2 = np.linspace(0, 1, 20)[1:]; o = unit(dn); D = q + np.outer(s2 * L, [0, 0, -1]) + np.outer(.020 * np.sin(s2 * np.pi * .62) + .004 * s2 - tuck * s2 ** 2, o); P = np.vstack([P, D]); g = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; tot = g[-1]; u = np.linspace(0, 1, rows); P = np.stack([np.interp(u * tot, g, P[:, i]) for i in range(3)], 1); out = unit(P - (c + np.outer(np.minimum(P[:, 2] - c[2], 0), [0, 0, 1]))); d = unit(np.gradient(P, axis=0)); sd = unit(np.cross(d, out)); amp = wave * (smooth((u - .22) / .6) * (.5 + .9 * u)); ph = (u * tot + .05 * u ** 3) / .118 * 2 * np.pi + phase; P = P + sd * (amp * np.sin(ph))[:, None] + out * (amp * .55 * np.cos(ph))[:, None]; P[:, 2] += curl * .013 * smooth((u - .80) / .2) ** 2; P += np.outer(curl * .018 * smooth((u - .82) / .18) * np.cos(ph[-1]), o)
        # never into the face, never into neck and shoulders
        W = w * np.minimum(np.interp(u, [0, .08, .30, .72, .90, 1], [.45, .85, 1, 1.05, .75, .10]), 1); TH = th * np.interp(u, [0, .1, .4, .8, 1], [.5, .9, 1, .9, .15]); V, T, uu, vv = lock(P, out, W, TH, sides); Vs.append(V); Ts.append(T + off); uvs.append(np.c_[uu, vv]); ids.append(np.full(len(V), k)); off += len(V); k += 1
    J = lambda x: R.normal() * x
    # inside to outside: a full under layer, then wide locks, then the loose ones that give the outline
    for ex, n, w, th, wv, dz in ((.003, 24, .056, .009, .006, .000), (.009, 28, .052, .009, .011, .004), (.015, 30, .044, .009, .014, .002), (.020, 24, .030, .008, .017, .004), (.023, 14, .016, .006, .020, .000)):
        for i in range(n):
            az = -3.40 + 6.80 * (i + .5) / n * 1.0 + J(.03) if False else (-1 if i < n / 2 else 1) * (.50 + 1.50 * ((i % (n / 2)) + .5) / (n / 2)) + J(.03); root = np.clip((abs(az) - .50) / 1.35, 0, 1) * .92 + J(.03); side = abs(az) < .85; one(root, az, ex + J(.0015), END + dz + J(.012) + (.0 if not side else -.004), w * (1 + J(.12)), th, wv * (1 + J(.2)), az * 1.5 + J(.9), tuck=.006)
    # the front: swept off the parting, past the brow and down beside the cheek
    for sg, ns in ((1, 5), (-1, 6)):
        for i in range(ns): one(.0 + .05 * i, sg * (.47 + .075 * i), .013 + .003 * (i % 3), END + .010 + J(.010), .036 - .003 * i, .008, .013, .5 * i + J(.5) + (0 if sg > 0 else 2), tuck=.002)
    V, T, uv, ids = np.vstack(Vs), np.vstack(Ts), np.vstack(uvs), np.concatenate(ids)
    m = V[:, 2] < 1.56; r = V[m] - [0, .0, 0]; return V, T, uv, ids


def cap(b, s):
    """The scalp itself, lifted off the skin and hair-coloured, so nothing pale can show between two locks."""
    V, T = s; g = b.g('scalp'); c = np.array([0, -.03, 1.665]); f = np.interp(V[:, 1], [-.15, -.12, -.07, -.03, .02, .06], [1.735, 1.722, 1.690, 1.655, 1.59, 1.555]); f = V[:, 2] - f; f[V[:, 2] < 1.50] = -1; N = normals(relax(V, T, 6), T); P, T2, A = clip(V, T, relax(f, T, 2), dict(n=N, f=f[:, None])); return P + A['n'] * (.0015 + .006 * smooth(A['f'][:, 0] / .03))[:, None], T2


def head_skin(b, n=1):
    m = b.g('body') > 0; ear = b.g('ears') > 0; f = (m & ~ear)[b.F].all(1) & (b.V[b.F][:, :, 2].min(1) > 1.45); F = b.F[f]; u, i = np.unique(F, return_inverse=True); V, q, _ = subdivide(b.V[u], i.reshape(-1, 4), n); return V, tris(q)


def eyes(b):
    Vs, Ts, col, off = [], [], [], 0
    for s in 'lr':
        m = b.g(f'helper-{s}-eye') > 0; F = b.F[m[b.F].all(1)]; u, i = np.unique(F, return_inverse=True); V, q, _ = subdivide(b.V[u], i.reshape(-1, 4), 2); c = V.mean(0); r = np.linalg.norm(V - c, axis=1); d = unit(V - c); f = unit(np.array([0, -1, -.02])); a = np.degrees(np.arccos(np.clip(d @ f, -1, 1))); Vs.append(V); Ts.append(tris(q) + off); off += len(V); col.append(a)
    return np.vstack(Vs), np.vstack(Ts), np.concatenate(col)


if __name__ == '__main__':
    w = sys.argv[1]; b = load(w); V, T, uv, ids = hair(b); C, CT = cap(b, head_skin(b)); n = len(V); W = np.zeros((n + len(C), len(BONES))); W[:, ix['head']] = 1; np.savez_compressed(w + '/part-hair.npz', V=np.vstack([V, C]), T=np.vstack([T, CT + n]), W=W, piece=np.r_[ids, np.full(len(C), -1)], uv=np.vstack([uv, np.zeros((len(C), 3))])); print('hair', n, 'points', len(T), 'triangles,', ids.max() + 1, 'locks; cap', len(CT))
    V, T, a = eyes(b); W = np.zeros((len(V), len(BONES))); W[:, ix['head']] = 1; np.savez_compressed(w + '/part-eyes.npz', V=V, T=T, W=W, piece=np.zeros(len(V), int), angle=a)
