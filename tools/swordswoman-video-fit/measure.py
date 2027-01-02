"""Only to catch faults, never to score: a blade through her head or body, a standing foot that slides, jumps from one picture to the next.    measure.py baked_folder name ..."""
import sys, json, numpy as np
from scipy.spatial.transform import Rotation as R
_a = sys.argv; sys.argv = _a[:1]; sys.path.insert(0, 'tools/swordswoman-video-fit'); from robot import rchain, RO; sys.argv = _a
B = json.load(open('public/swordswoman/her.json'))['bones']; ix = {n: i for i, n in enumerate(B)}
def seg(p, q, a, b):
    u = np.linspace(.12, 1.1, 30)[:, None]; v = np.linspace(0, 1, 9)[:, None]; x = p + (q - p) * u / 1.1; y = a + (b - a) * v; return np.linalg.norm(x[:, None] - y[None], axis=-1).min()
bad = 0
for name in sys.argv[2:]:
    d = np.load(f'{sys.argv[1]}/{name}.npz'); P, Q = d['pos'], d['rot']; n = len(P); g = d['sword'][:, :3]; t = g + R.from_quat(d['sword'][:, 3:]).apply(np.tile([0, 1.1, 0], (n, 1))); out = {}
    parts = dict(head=('head', [0, .0, 0], 'head', [0, .14, 0], .085), chest=('spine', [0, 0, 0], 'neck', [0, -.04, 0], .10), hips=('pelvis', [0, -.06, 0], 'pelvis', [0, .08, 0], .11), thighL=('thighL', [0, 0, 0], 'shinL', [0, 0, 0], .065), thighR=('thighR', [0, 0, 0], 'shinR', [0, 0, 0], .065))
    for k, (a, o, b, q, r) in parts.items():
        A = P[:, ix[a]] + R.from_quat(Q[:, ix[a]]).apply(np.tile(o, (n, 1)).astype(float)); E = P[:, ix[b]] + R.from_quat(Q[:, ix[b]]).apply(np.tile(q, (n, 1)).astype(float)); h = [i for i in range(n) if seg(g[i], t[i], A[i], E[i]) < r]
        if h: out['blade in ' + k] = [round(h[0] / 60, 2), round(h[-1] / 60, 2), len(h)]
    hit = [h['t'] for h in json.load(open(f'{sys.argv[1]}/{name}.json')).get('hits', [])]; bq = R.from_quat(d['rrot'].reshape(-1, 4)).as_matrix().reshape(n, -1, 3, 3); J = d['rpos'][:, None] + rchain(bq); body = [RO.index(b) for b in ('pelvis', 'belly', 'chest', 'neck', 'head')]        # the blade inside the robot when no blow is landing
    w = [i for i in range(n) if min([abs(i / 60 - h - .1) for h in hit] + [9]) > .22 and min(seg(g[i], t[i], J[i, a], J[i, b] + (bq[i, b] @ np.array([0, .12, 0]) if b == body[-1] else 0)) for a, b in zip(body, body[1:])) < .10]
    if w: out['blade in robot'] = [round(w[0] / 60, 2), round(w[-1] / 60, 2), len(w)]
    for s in 'LR':
        p = P[:, ix['toe' + s]]; low = p[:, 1] < .024; v = np.linalg.norm(np.diff(p, axis=0), axis=1) * 60; w = [i for i in range(n - 1) if low[i] and low[i + 1] and v[i] > .15]
        if w: out['foot ' + s + ' slides'] = [round(w[0] / 60, 2), round(w[-1] / 60, 2), len(w), round(float(v[w].max()), 2)]
    w = R.from_quat(Q.reshape(-1, 4)); rel = (R.from_quat(Q[1:].reshape(-1, 4)) * R.from_quat(Q[:-1].reshape(-1, 4)).inv()).as_rotvec().reshape(n - 1, len(B), 3) * 60; a = np.linalg.norm(np.diff(rel, axis=0), axis=-1); top = np.argsort(-a.max(1))[:6]; out['jolts'] = [(round((i + 1) / 60, 2), B[int(a[i].argmax())], round(float(a[i].max()), 1)) for i in top]; print(name, out)
