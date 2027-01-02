"""Her mesh and skeleton as the scored page has them, in numbers: parts, weights, and every part moved by a pose. Nothing here changes a file."""
import json
import numpy as np
from scipy.spatial.transform import Rotation as R
D = 'public/swordswoman/'
INFO = json.load(open(D + 'her.json')); BLOB = open(D + 'her.bin', 'rb').read(); KIND = dict(u1='u1', i1='i1', u2='<u2', u4='<u4')
arr = lambda d: np.frombuffer(BLOB, KIND[d[2]], d[1], d[0])
BONES = INFO['bones']; IX = {n: i for i, n in enumerate(BONES)}; REST = np.array(INFO['rest'], float)
NET = np.array(INFO['cloth']['points'], float); PIN = np.array(INFO['cloth']['pin'], bool)
# the locked side cameras of the clips: from her right, a little to her front. combo: wide, with room for the robot to be thrown back; near: for the two single moves. fov is top to bottom
CAMS = dict(combo=dict(at=(-9.6, 1.42, 3.55), to=(0, 1.42, 2.02), fov=21.2), near=dict(at=(-7.3, 1.30, 1.95), to=(0, 1.30, .72), fov=23.5))
ROBOT = dict(combo=2.05, near=1.80)                                # how far in front of her the robot stands


def part(n):
    d = INFO['parts'][n]; o = dict(P=np.array(d['lo']) + arr(d['pos']).reshape(-1, 3) / 65535 * np.array(d['size']), N=arr(d['nor']).reshape(-1, 3) / 127, UV=arr(d['uv']).reshape(-1, 2) / 65535, F=arr(d['idx']).reshape(-1, 3))
    if 'si' in d: o['si'] = arr(d['si']).reshape(-1, 4).astype(int); w = arr(d['sw']).reshape(-1, 4).astype(float); o['sw'] = w / w.sum(1, keepdims=True)
    return o


PARTS = {n: part(n) for n in ('body', 'head', 'sword', 'fist', 'cloak')}


def skin(p, rest, pos, rot):
    """rot: quaternions x y z w"""
    M = R.from_quat(rot).as_matrix(); off = pos - np.einsum('bij,bj->bi', M, rest)
    out = np.zeros_like(p['P'])
    for k in range(4): b = p['si'][:, k]; out += p['sw'][:, k:k + 1] * (np.einsum('vij,vj->vi', M[b], p['P']) + off[b])
    return out


def stiff(p, pos, rot, mirror=False):
    P = p['P'] * ((1, 1, -1) if mirror else (1, 1, 1)); return R.from_quat(rot).apply(P) + pos


def look(cam):
    """World to picture: rows are right, up, towards the viewer."""
    a, b = np.array(cam['at'], float), np.array(cam['to'], float); z = a - b; z /= np.linalg.norm(z); x = np.cross((0, 1, 0), z); x /= np.linalg.norm(x); return np.array([x, np.cross(z, x), z]), a


def project(P, cam, w=1920, h=1080):
    M, a = look(cam); q = (np.asarray(P) - a) @ M.T; f = h / 2 / np.tan(np.radians(cam['fov']) / 2); return np.stack([w / 2 + f * q[..., 0] / -q[..., 2], h / 2 - f * q[..., 1] / -q[..., 2]], -1)
