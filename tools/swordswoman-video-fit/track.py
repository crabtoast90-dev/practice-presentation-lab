"""The fitted clip as a function of the clip's own frame number: controls(f) gives every control of pose()."""
from fit import *

LEAN = dict(pelvis=.35, spine=.7, chest=1., neck=.6, head=.25, clavL=1., clavR=1.)


def lever(L, f, r, T, g):
    """Strength from the ground up, where a clip swings with the arms alone. Every row is [frame, value ...], followed smoothly, nothing outside the rows:
    hip [up, forward] in metres; turn [pelvis, spine, chest] in degrees, so the hips can lead and the chest follow; lean: the trunk forward in degrees; hands: how much of the way to her chest they are kept."""
    at = lambda k: [float(PchipInterpolator([v[0] for v in L[k]], [v[i] for v in L[k]])(np.clip(f, L[k][0][0], L[k][-1][0]))) for i in range(1, len(L[k][0]))]
    up, on = at('hip'); a, b, c = at('turn'); le, = at('lean'); h, = at('hands'); yaw = dict(pelvis=a, spine=b, chest=c, clavL=c, clavR=c, neck=c * .4, head=0)
    r = {k: R.from_rotvec(Y * np.radians(yaw[k])).as_matrix() @ R.from_rotvec(X * np.radians(le) * LEAN[k]).as_matrix() @ m if k in LEAN else m for k, m in r.items()}; T = T + np.array([0, up, on]); q = T.copy(); last = 'pelvis'
    for k in ('spine', 'chest'): q = q + r[last] @ (rest[k] - rest[last]); last = k
    g = g + np.array([0, up * .6, on]); return r, T, g + (q - g) * h


class Track:
    def __init__(s, q):
        s.q = q; t = q['t']; s.t = t; s.rot = {b: Turn(t, q['rot'][:, ix[b]]) for b in ORDER}; H_ = q['HND']
        T = q['T'].copy(); s.T = CubicSpline(t, gaussian_filter1d(T, .6, axis=0, mode='nearest')); s.P = [(a, b, l, x, z) for l, a, b, x, z in [(p[0], p[1], p[2], p[3], p[4]) for p in q['P']]]
        s.ball = {k: PchipInterpolator(t, q['ball'][k]) for k in 'LR'}; s.down = {}
        for k in 'LR':
            s.down[k] = [(t[a], t[b], np.array([x, .022, z])) for l, a, b, x, z in q['P'] if l == k]
        s.G = CubicSpline(t, q['G']); s.D = CubicSpline(t, q['D'])
        if (W := H_.get('depth')):          # a side camera cannot tell toward from away: rows of [frame, blade turned away from the camera in degrees, hands moved away in metres, blade tilted in the picture in degrees], found by clear.py
            f = np.arange(t[0], t[-1] + .01, .5); W = np.array(W, float); on = lambda i: PchipInterpolator(W[:, 0], W[:, i])(np.clip(f, W[0, 0], W[-1, 0])); d = nrm(s.D(f)); x = np.arcsin(np.clip(d[:, 0], -1, 1)) + np.radians(on(1)); h = np.arctan2(d[:, 1], d[:, 2]) + np.radians(on(3)); yz = np.stack([np.sin(h), np.cos(h)], 1); d = np.c_[np.sin(x), yz * np.cos(x)[:, None]]; g = s.G(f); g[:, 0] += on(2); i = (f >= W[0, 0]) & (f <= W[-1, 0]); D_ = np.where(i[:, None], d, s.D(f)); s.D = CubicSpline(f, D_); s.G = CubicSpline(f, g)
        e0 = R.from_quat(q['st']['sword'][3:]).as_matrix()[:, 0]
        # the edge leads where the blade moves fast, and lies in the plane of the picture in between, as the guard shows in the clips
        f = np.arange(t[0], t[-1] + .01, .5); d = nrm(s.D(f)); v = s.D(f, 1); v = v - d * (v * d).sum(1, keepdims=True); sp = np.linalg.norm(v, axis=1); E = [e0 - d[0] * (e0 @ d[0])]
        for i in range(1, len(f)):
            r, _ = R.align_vectors(d[i:i + 1], d[i - 1:i]); c = np.cross(d[i - 1], d[i]); a = np.arctan2(np.linalg.norm(c), d[i - 1] @ d[i]); p = R.from_rotvec(nrm(c) * a if a > 1e-6 else c * 0).apply(E[-1]); w = nrm(v[i]); w = w if w @ p > 0 else -w; k = float(np.clip((sp[i] - .05) / .12, 0, 1)) * .22; p = p * (1 - k) + w * k; g = np.cross(X, d[i]); g = g * np.sign(g @ p) * np.clip((.75 - abs(d[i][0])) / .3, 0, 1); k2 = .16 * (1 - k / .22); p = p * (1 - k2) + g * k2; E.append(nrm(p - d[i] * (p @ d[i])))
        s.E = CubicSpline(f, gaussian_filter1d(np.array(E), 1.5, axis=0, mode='nearest'))

    def standing(s, k, f):
        for a, b, p in s.down[k]:
            if a <= f <= b: return p
        return None

    def controls(s, f):
        f = float(np.clip(f, s.t[0], s.t[-1])); r = {b: s.rot[b](f) for b in ORDER}; T = s.T(f).copy()
        for a, b, c, d, *v in s.q['HND'].get('weight', []): T = T + np.array(v) * soft((f - a) / (b - a)) * soft((d - f) / (d - c))
        g = s.G(f)
        for a, b, c, d, *v in s.q['HND'].get('drive', []): w = soft((f - a) / (b - a)) * soft((d - f) / (d - c)); T = T + np.array(v[:3]) * w; g = g + np.array(v[:3]) * w * .7; r = {k: (R.from_rotvec(X * np.radians(v[3]) * w * LEAN[k]).as_matrix() @ m if k in LEAN else m) for k, m in r.items()}        # the body behind the blow: hips by so much, the trunk tips forward by so many degrees
        if (L := s.q['HND'].get('lever')): r, T, g = lever(L, f, r, T, g)
        V = s.q['HND'].get('travel'); far = lambda k: sum(z * soft((f - a) / (b - a)) for a, b, z in V[k]) if V else 0.; T = T + Zv * far('body'); g = g + Zv * far('body')        # a longer step than the clip's
        pos = {'pelvis': T}
        for b in ORDER[1:]: pos[b] = pos[PAR[b]] + r[PAR[b]] @ (rest[b] - rest[PAR[b]])
        ball, foot, down = {}, {}, {}
        for k in 'LR':
            p = s.standing(k, f); ball[k] = s.ball[k](f) if p is None else p
            for a, b, c, e, *v in s.q['HND'].get('place', {}).get(k, []): ball[k] = ball[k] + np.array(v) * soft((f - a) / (b - a)) * soft((e - f) / (e - c))
            if V: ball[k] = ball[k] + Zv * far(k) + Y * .035 * sum(np.sin(np.pi * np.clip((f - a) / (b - a), 0, 1)) for a, b, _ in V[k])
            near = min([0 if a <= f <= b else min(abs(f - a), abs(f - b)) for a, b, _ in s.down[k]]); down[k] = float(np.clip(1 - near / 4, 0, 1)); foot[k] = s.foot(k, r['foot' + k], f, down[k])
        d = nrm(s.D(f)); return dict(pel=T, rot={b: r[b] for b in ('pelvis', 'spine', 'chest', 'neck', 'head', 'clavL', 'clavR')}, grip=g, blade=d, edge=s.E(f), elbow={k: pos['farm' + k] for k in 'LR'}, knee={k: pos['shin' + k] for k in 'LR'}, ball=ball, foot=foot, down=down)

    def foot(s, k, M, f, down):
        """On a standing foot the sole never tips sideways or below the floor: only the heel may lift."""
        v = M @ Zv; yaw = np.arctan2(v[0], v[2]); pitch = np.arcsin(np.clip(v[1], -1, 1)); G = (R.from_rotvec(Y * yaw) * R.from_rotvec(X * max(-pitch, -.02))).as_matrix(); return Slerp([0, 1], R.from_matrix([M, G]))(down).as_matrix()
