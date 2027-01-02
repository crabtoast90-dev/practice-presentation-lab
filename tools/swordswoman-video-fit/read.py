"""What the pose reader saw, put onto her own skeleton (or the robot's), corrected by frame one, and placed in the room through the known camera."""
import json, os
from her import *
from scipy.spatial.transform import Slerp
from scipy.sparse import lil_matrix
from scipy.sparse.linalg import lsqr
H = 'hero/swordswoman-video-fit/'; FL = np.diag([1., -1, -1])
# our bone: the reader's joint
MAP = dict(pelvis=1, spine=35, chest=37, neck=110, head=113, clavL=74, uarmL=75, farmL=76, handL=78, clavR=38, uarmR=39, farmR=40, handR=42, thighL=2, shinL=3, footL=5, toeL=8, thighR=18, shinR=19, footR=21, toeR=24)
PAR = dict(spine='pelvis', chest='spine', neck='chest', head='neck', **{a + s: (b if b in ('chest', 'pelvis') else b + s) for s in 'LR' for a, b in dict(clav='chest', uarm='clav', farm='uarm', hand='farm', thigh='pelvis', shin='thigh', foot='shin', toe='foot').items()})
ORDER = ['pelvis', 'spine', 'chest', 'neck', 'head'] + [n + s for s in 'LR' for n in ('clav', 'uarm', 'farm', 'hand', 'thigh', 'shin', 'foot', 'toe')]
KP = {'left-shoulder': 'uarmL', 'right-shoulder': 'uarmR', 'left-elbow': 'farmL', 'right-elbow': 'farmR', 'left-hip': 'thighL', 'right-hip': 'thighR', 'left-knee': 'shinL', 'right-knee': 'shinR', 'left-ankle': 'footL', 'right-ankle': 'footR', 'left-wrist': 'handL', 'right-wrist': 'handR'}


def person(path, near=None):
    d = json.load(open(path))['metadata']; P = d['people']; names = d['keypoint_names']
    if near is not None and len(P) > 1: P = sorted(P, key=lambda q: abs((q['bbox'][0] + q['bbox'][2]) / 2 - near))
    p = P[0]; return dict(G=np.array(p['pred_global_rots']), J=np.array(p['pred_joint_coords']) @ FL, K=np.array(p['keypoints_3d']) @ FL, k2=np.array(p['keypoints_2d']), cx=(p['bbox'][0] + p['bbox'][2]) / 2, names=names)


def series(name, frames, cam, first, rest, true_rot, bones=ORDER):
    """Calibrated world turns of every bone at every read frame, and the picture points."""
    M, eye = look(cam); ix = {n: i for i, n in enumerate(bones)}; F = []; near = None
    for f in frames: q = person(f'{H}poses/{name}-{f:03d}.json', near); near = q['cx']; F.append(q)
    W = lambda q: np.array([M.T @ q['G'][MAP[b]] for b in bones]); a = W(first); off = np.einsum('bji,bjk->bik', a, np.array([R.from_quat(true_rot[b]).as_matrix() for b in bones]))
    rot = np.array([np.einsum('bij,bjk->bik', W(q), off) for q in F]); k2 = np.array([[q['k2'][q['names'].index(n)] for n in KP] for q in F]); J3 = np.array([q['J'] @ M for q in F])
    return rot, k2, J3, off


def chain(rot, rest, bones=ORDER):
    """Joint places about the pelvis, her own bone lengths."""
    ix = {n: i for i, n in enumerate(bones)}; out = np.zeros(rot.shape[:2] + (3,))
    for b in bones[1:]: p = PAR[b]; out[:, ix[b]] = out[:, ix[p]] + np.einsum('tij,j->ti', rot[:, ix[p]], rest[b] - rest[p])
    return out


def settle(rel, k2, cam, plants, bones=ORDER, ankle=.022, px=6., pin=.012, acc=.02, side=.05, x0=0.):
    """Where the pelvis is: the points must lie on their rays through the known camera, and a planted ball of the foot stays where it is on the floor. plants: {side: [(from, to), ...]} in read frames."""
    M, eye = look(cam); ix = {n: i for i, n in enumerate(bones)}; n = len(rel); f = 540 / np.tan(np.radians(cam['fov']) / 2); P = [(s, a, b) for s in 'LR' for a, b in plants[s]]; N = 3 * n + 2 * len(P); rows, rhs = [], []
    def row(c, v, w): rows.append([(k, q * w) for k, q in c if q]); rhs.append(v * w)
    for t in range(n):
        for j, b in enumerate(KP.values()):
            if b.startswith('hand'): continue
            u, v = k2[t, j]; d = np.array([(u - 960) / f, (540 - v) / f, -1.]); w = 1 / (px / f * 9.7) * (1. if b[:-1] in ('thigh', 'uarm', 'foot') else .6)
            for nrm in (np.array([1, 0, d[0]]), np.array([0, 1, d[1]])):       # planes through the eye that hold the ray, in the camera's own axes
                nw = nrm @ M; row([(3 * t + k, nw[k]) for k in range(3)], nw @ (eye - rel[t, ix[b]]), w)
        row([(3 * t, 1)], x0, side)
    for t in range(1, n - 1):
        for k in range(3): row([(3 * (t - 1) + k, 1), (3 * t + k, -2), (3 * (t + 1) + k, 1)], 0, 1 / (acc * (.25 if k == 0 else 1)))
    for q, (s, a, b) in enumerate(P):
        for t in range(a, b + 1):
            r = rel[t, ix['toe' + s]]; row([(3 * t, 1), (3 * n + 2 * q, -1)], -r[0], 1 / pin); row([(3 * t + 2, 1), (3 * n + 2 * q + 1, -1)], -r[2], 1 / pin); row([(3 * t + 1, 1)], ankle - r[1], .5 / pin)
    A = lil_matrix((len(rows), N))
    for i, r in enumerate(rows):
        for k, v in r: A[i, k] += v
    x = lsqr(A.tocsr(), np.array(rhs), iter_lim=8000, atol=1e-10, btol=1e-10)[0]; return x[:3 * n].reshape(-1, 3), [(s, a, b, *x[3 * n + 2 * q:3 * n + 2 * q + 2]) for q, (s, a, b) in enumerate(P)]
