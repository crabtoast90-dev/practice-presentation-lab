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


def add(h, ropes, dark=(.030, .026, .028), light=(.23, .195, .185)):
    """Joins them to the head's model; their colours go into a strip added under its picture."""
    im = h['color']; w, H = im.size; e = 64; big = Image.new('RGB', (w, H + e)); big.paste(im, (0, 0)); g = np.linspace(0, 1, w)[None, :, None] * np.ones((e, 1, 1)); big.paste(Image.fromarray(((np.array(dark) + (np.array(light) - dark) * g) * 255).astype('u1')), (0, H)); P, N, U, F, n = [h['P']], [h['N']], [h['UV'] % 1.000001 * [1, H / (H + e)]], [h['F']], len(h['P'])
    for q in ropes:
        p, f, c = rope(**q); a = np.cross(p[f[:, 1]] - p[f[:, 0]], p[f[:, 2]] - p[f[:, 0]]); m = np.stack([np.bincount(f.ravel(), np.repeat(a[:, i], 3), len(p)) for i in range(3)], 1); mid = p.reshape(-1, 44, 3).mean(1).repeat(44, 0)
        if (m * (p - mid)).sum() < 0: f = f[:, ::-1]; m = -m
        P.append(p); N.append(m / np.maximum(np.linalg.norm(m, axis=1, keepdims=True), 1e-12)); U.append(np.stack([.01 + .98 * c, np.full(len(c), (H + e / 2) / (H + e))], 1)); F.append(f + n); n += len(p)
    return {**h, 'P': np.concatenate(P), 'N': np.concatenate(N), 'UV': np.concatenate(U), 'F': np.concatenate(F), 'color': big}


def ring(mid, normal, size, n=14, start=0., turn=1.04):
    """The points of a loop round `mid`, lying across `normal`."""
    n0 = np.array(normal, float); n0 /= np.linalg.norm(n0); a = np.cross(n0, [0, 1, .01]); a /= np.linalg.norm(a); b = np.cross(n0, a); t = np.linspace(0, turn, n) * 2 * np.pi + start; return (np.array(mid) + size * (np.cos(t)[:, None] * a + np.sin(t)[:, None] * b)).tolist()


def imani():
    """As in her portrait: the braids gathered in a big loose knot low at the back, over to her left so that it shows from the front, short ends sticking out of it, and loose braids before the ears."""
    k = np.array([.195, .375, -.185]); out = [dict(way=ring(k, (.62, .10, -.78), .088), R=.050, turns=4, tip=1), dict(way=ring(k + [.035, .01, -.045], (.62, .10, -.78), .040, start=1.), R=.044, turns=2, tip=1), dict(way=ring(k + [-.03, -.01, .0], (.15, .85, .50), .098, start=2.), R=.044, turns=4, tip=1)]
    for a, b, c, R in (((.05, -.05, .02), (.125, -.09, .04), (.150, -.175, .055), .030), ((.03, -.06, -.02), (.085, -.13, -.03), (.095, -.215, -.02), .031), ((-.02, -.06, -.03), (.015, -.14, -.075), (.020, -.225, -.085), .031), ((.06, .02, -.02), (.155, .0, -.045), (.180, -.075, -.05), .027), ((-.06, -.05, -.02), (-.065, -.13, -.06), (-.075, -.200, -.085), .029)):
        out.append(dict(way=[k + a, k + b, k + c], R=R, turns=2, tip=.6, nl=110))
    for s, low in ((1, .30), (-1, .22)):
        out.append(dict(way=[[s * .165, .755, .150], [s * .222, .69, .160], [s * .250, .56, .150], [s * .246, .43, .135], [s * .236, low, .140]], R=.0225, turns=4.5 * s, tip=.6, nl=200))
        out.append(dict(way=[[s * .20, .70, .06], [s * .272, .62, .075], [s * .292, .50, .070], [s * .284, low + .13, .065]], R=.021, turns=3.5 * s, tip=.6))
    return out
