"""Braids that hang down, added to a head whose own hair is all pinned up: from above a pinned-up head reads as a cap. Twisted ropes like those the head already has, in the head file's own space (height 1, facing +Z)."""
import numpy as np
from PIL import Image


def rope(way, R, turns, tip=.45, grain=.03, na=44, nl=170):
    """One rope of two strands along the points of `way`: position, triangles, and how light each place is (0 crease to 1 crest)."""
    from scipy.interpolate import make_interp_spline
    way = np.array(way, float); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(way, axis=0), axis=1))]; t = np.linspace(0, d[-1], nl); f = make_interp_spline(d, way, k=min(3, len(way) - 1)); A = f(t); T = np.gradient(A, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True); X = np.cross(T, [0, 0, 1.]); X /= np.linalg.norm(X, axis=1, keepdims=True); Y = np.cross(T, X)
    s = t / d[-1]; th = np.arange(na) / na * 2 * np.pi; tw = s * turns * 2 * np.pi; ph = th[None] - tw[:, None]; lobe = np.abs(np.cos(ph)); r = R * (.60 + .40 * lobe ** .8) * (1 + grain * np.cos(11 * ph + 9 * s[:, None] * turns))
    k = 1 - (1 - tip) * s ** 1.5; band = np.exp(-((s - .93) / .018) ** 2); k = k * (1 - .42 * band) * np.sqrt(np.clip((1 - s) / .05, 0, 1)) * np.clip(.35 + s / .06, 0, 1); r = r * k[:, None] + 1e-5
    P = A[:, None] + r[..., None] * (np.cos(th)[None, :, None] * X[:, None] + np.sin(th)[None, :, None] * Y[:, None]); i = np.arange(nl - 1)[:, None] * na + np.arange(na)[None]; j = np.arange(nl - 1)[:, None] * na + (np.arange(na)[None] + 1) % na; F = np.concatenate([np.stack([i, i + na, j], -1).reshape(-1, 3), np.stack([j, i + na, j + na], -1).reshape(-1, 3)])
    return P.reshape(-1, 3), F, np.clip((lobe ** 1.3 * (1 - .5 * band[:, None])).ravel(), 0, 1)


def add(h, ropes, dark=(.030, .026, .028), light=(.175, .150, .150)):
    """Joins them to the head's model; their colours go into a strip added under its picture."""
    im = h['color']; w, H = im.size; e = 64; big = Image.new('RGB', (w, H + e)); big.paste(im, (0, 0)); g = np.linspace(0, 1, w)[None, :, None] * np.ones((e, 1, 1)); big.paste(Image.fromarray(((np.array(dark) + (np.array(light) - dark) * g) * 255).astype('u1')), (0, H)); P, N, U, F, n = [h['P']], [h['N']], [h['UV'] % 1.000001 * [1, H / (H + e)]], [h['F']], len(h['P'])
    for q in ropes:
        p, f, c = rope(**q); a = np.cross(p[f[:, 1]] - p[f[:, 0]], p[f[:, 2]] - p[f[:, 0]]); m = np.stack([np.bincount(f.ravel(), np.repeat(a[:, i], 3), len(p)) for i in range(3)], 1); mid = p.reshape(-1, 44, 3).mean(1).repeat(44, 0)
        if (m * (p - mid)).sum() < 0: f = f[:, ::-1]; m = -m
        P.append(p); N.append(m / np.maximum(np.linalg.norm(m, axis=1, keepdims=True), 1e-12)); U.append(np.stack([.01 + .98 * c, np.full(len(c), (H + e / 2) / (H + e))], 1)); F.append(f + n); n += len(p)
    return {**h, 'P': np.concatenate(P), 'N': np.concatenate(N), 'UV': np.concatenate(U), 'F': np.concatenate(F), 'color': big}


def imani():
    """Eleven round the nape down to the collar, each a little longer or shorter than the next, and a thin one before each ear as in her portrait."""
    out = []; r = np.random.default_rng(4)
    for s in (1, -1):
        for a, low in ((8, .125), (27, .085), (46, .060), (64, .035), (81, .050)):
            a += r.uniform(-2, 2); low += r.uniform(-.018, .018); c, z = np.cos(np.radians(a)), np.sin(np.radians(a)); ring = lambda x, d, y: [s * x * c, y, -.045 - d * z]
            out.append(dict(way=[ring(.175, .15, .52), ring(.225, .185, .42), ring(.250, .205, .30), ring(.262, .222, .19), ring(.275, .240, low)], R=.036 + r.uniform(-.002, .002), turns=2.6 * s + r.uniform(-.2, .2)))
        out.append(dict(way=[[s * .165, .755, .150], [s * .212, .69, .160], [s * .232, .56, .150], [s * .226, .43, .135], [s * .218, .315 + .03 * (s > 0), .140]], R=.0165, turns=5 * s, tip=.6, nl=200))
    return out
