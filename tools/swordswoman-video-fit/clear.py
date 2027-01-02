"""Takes the sword out of her own legs with the smallest change a side camera can see: turns the blade away from the camera, keeps its tip where the clip's camera and the close camera had it, and keeps its speed even.
python3 tools/swordswoman-video-fit/clear.py baked.npz from to cam=combo|near side=1|-1      prints the rows for 'depth' in hand-<move>.json (track.py). from, to: seconds of the baked move. Afterwards check with through.py"""
import sys, json, numpy as np
from scipy.optimize import least_squares
from scipy.spatial.transform import Rotation as R
B = json.load(open('public/swordswoman/her.json'))['bones']; ix = {n: i for i, n in enumerate(B)}; path, t0, t1 = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]); o = dict(a.split('=') for a in sys.argv[4:]); side = float(o.get('side', 1)); CLIP = dict(combo=((-9.6, 1.42, 3.55), (0, 1.42, 2.02), 21.2), near=((-7.3, 1.30, 1.95), (0, 1.30, .72), 23.5))[o.get('cam', 'combo')]; CLOSE = ((-4.1, 1.0, -.35), (0, .78, 1.0), 39)
z = np.load(path); m = json.load(open(path[:-4] + '.json')); P, g, d = z['pos'], z['sword'][:, :3].astype(float), R.from_quat(z['sword'][:, 3:]).as_matrix()[:, :, 1]; a, b = round(t0 * 60), round(t1 * 60); F = np.arange(a, b + 1); n = len(F); LEN = 1.1
def cam(c):
    at, to, fov = map(np.array, c); f = (to - at) / np.linalg.norm(to - at); r = np.cross(f, [0, 1, 0]); r /= np.linalg.norm(r); u = np.cross(r, f); k = 450 / np.tan(np.radians(fov / 2)); return lambda p: np.stack([(p - at) @ r, (p - at) @ u], -1) / ((p - at) @ f)[:, None] * k
SIDE, NEAR = cam(CLIP), cam(CLOSE); old = g[F] + d[F] * LEN; S0, N0 = SIDE(old), NEAR(old); LEGS = [(p + s, q + s, r) for s in 'LR' for p, q, r in (('thigh', 'shin', .10), ('shin', 'foot', .085))]; u = np.linspace(.12, 1.1, 40)[:, None]; w = np.linspace(0, 1, 12)[:, None]
V0 = np.linalg.norm(np.diff(g[a - 2:b + 3] + d[a - 2:b + 3] * LEN, axis=0), axis=1) * 60
def new(v):
    v = v.reshape(n, 3); e = np.clip(np.minimum(np.arange(n), np.arange(n)[::-1]) / 2, 0, 1)[:, None]; v = v * e; x = np.arcsin(d[F, 0]) + v[:, 0]; h = np.arctan2(d[F, 1], d[F, 2]) + v[:, 1]; return v, g[F] + np.c_[v[:, 2], 0 * x, 0 * x], np.c_[np.sin(x), np.sin(h) * np.cos(x), np.cos(h) * np.cos(x)]
def res(v):
    v, G, D = new(v); tip = G + D * LEN; out = [(SIDE(tip) - S0).ravel() / float(o.get('like', 25)), (NEAR(tip) - N0).ravel() / float(o.get('like', 25)) / 1.8, v[:, 2] / float(o.get('hands', .025)), np.diff(v[:, 2], 2) / .004]; full = np.r_[g[a - 2:a] + d[a - 2:a] * LEN, tip, g[b + 1:b + 3] + d[b + 1:b + 3] * LEN]; out += [(np.diff(full, 3, axis=0) * 60 / 1.2).ravel()]
    sp = np.linalg.norm(np.diff(full, axis=0), axis=1) * 60; out.append(np.maximum(0, sp - V0 - 2) / float(o.get('even', 2.5)))
    for i in np.arange(0, n - 1, .5):          # also half-way between two pictures
        j = int(i); k = i - j; f = a + j; x = G[j] * (1 - k) + G[j + 1] * k + (D[j] * (1 - k) + D[j + 1] * k) * u
        for p, q, r in LEGS: A, E = (P[f, ix[y]] * (1 - k) + P[f + 1, ix[y]] * k for y in (p, q)); gap = np.linalg.norm(x[:, None] - (A + (E - A) * w)[None], axis=-1).min(); out.append([max(0, r + float(o.get('gap', .04)) - gap) / .006])
    return np.concatenate([np.ravel(q) for q in out])
start = np.zeros((n, 3)); c = np.sin(np.pi * np.clip(np.arange(n) / (n - 1), 0, 1)) ** 1.5; start[:, 0] = side * .9 * c; start[:, 2] = side * .05 * c; best = least_squares(res, start.ravel(), loss='soft_l1', max_nfev=120); v, G, D = new(best.x); tip = G + D * LEN
print('side right/up', (SIDE(tip) - S0).round().astype(int).tolist()); print('side camera px', np.hypot(*(SIDE(tip) - S0).T).round().astype(int).tolist()); print('close camera px', np.hypot(*(NEAR(tip) - N0).T).round().astype(int).tolist()); print('tip speed', (np.linalg.norm(np.diff(tip, axis=0), axis=1) * 60).round(1).tolist())
print('depth:', json.dumps([[m['map'][f], round(float(np.degrees(q[0])), 1), round(float(q[2]), 3), round(float(np.degrees(q[1])), 1)] for f, q in zip(F, v)]))
