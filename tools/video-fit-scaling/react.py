"""The robot hit by a sword, in code: no video. Every joint is a spring with its own speed; a blow is a kick to those springs at the very moment the blade touches, and runs through chest, hips, head and arms one after the other.
Feet stand until they step; a body that loses the floor falls by gravity, lands on what is lowest, and what is left standing in the air drops after it.   python3 tools/video-fit-scaling/react.py [slash combo cuts]"""
from moves import *
from robot import rchain, RO, RR, lowest, floorwise
JX = {n: i for i, n in enumerate(RO)}; rx, ry, rz = (lambda a, v=v: R.from_rotvec(np.array(v) * a).as_matrix() for v in ((1., 0, 0), (0, 1., 0), (0, 0, 1.))); G = 16.
# how fast each part answers (turns a second) and how much it swings on (1: not at all)
SPEED = dict(px=(2.6, .8), py=(3.4, .75), pz=(2.6, .85), pel=(3.2, .7), belly=(3.8, .6), chest=(3.6, .5), neck=(4.2, .5), head=(4.6, .45), sh=(2.7, .52), el=(3., .45), hip=(2.8, .6), kn=(3., .6), ft=(5., .8), ha=(4., .5))
NAMES = ['px', 'py', 'pz'] + [b + a for b in ('pel', 'belly', 'chest', 'neck', 'head') for a in 'xyz'] + [a + s + k for s in 'LR' for a, ks in (('sh', 'xyz'), ('el', 'x'), ('ha', 'xz'), ('hip', 'xz'), ('kn', 'x'), ('ft', 'x')) for k in ks]; NX = {n: i for i, n in enumerate(NAMES)}
kind = lambda n: n if n in ('px', 'py', 'pz') else next(k for k in ('belly', 'chest', 'neck', 'head', 'pel', 'hip', 'sh', 'el', 'kn', 'ft', 'ha') if n.startswith(k))
W = np.array([SPEED[kind(n)][0] * 2 * np.pi for n in NAMES]); Z = np.array([SPEED[kind(n)][1] for n in NAMES])
DEG = np.array([1. if n in ('px', 'py', 'pz') else np.pi / 180 for n in NAMES])
CHANNELS = (NAMES, NX, W, Z, DEG)
TH, SH = np.linalg.norm(RR['shinL'] - RR['thighL']), np.linalg.norm(RR['footL'] - RR['shinL']); FRAME = {}
for s in 'LR':
    for a, b in (('thigh', 'shin'), ('shin', 'foot')): d = nrm(RR[b + s] - RR[a + s]); FRAME[a + s] = frame_(d, np.cross(d, -Zv))
BALL = np.array([0, -.085, .10]); TORSO = ['pelvis', 'belly', 'chest', 'head']; LEG = lambda s: ['shin' + s, 'foot' + s]


def series(frames, keys, kicks, soft_={}, set_=None):
    """keys: (time, {name: where it wants to be}); kicks: (time, {name: speed it gets}), degrees and metres. soft_: {name: (from time, speed, swing)} for a part that goes limp."""
    NAMES, NX, W, Z, DEG = set_ or CHANNELS; y = np.zeros(len(NAMES)); v = y.copy(); goal = y.copy(); out = []; keys = sorted(keys, key=lambda k: k[0]); kicks = sorted(kicks, key=lambda k: k[0]); n = 8; dt = 1 / FPS / n; w, z = W.copy(), Z.copy(); limp = sorted(((t, k, a, b) for k, (t, a, b) in soft_.items()), key=lambda q: q[0])
    for f in range(frames):
        out.append(y.copy())
        for i in range(n):
            t = f / FPS + i * dt
            while keys and keys[0][0] <= t:
                for k, q in keys.pop(0)[1].items(): goal[NX[k]] = q * DEG[NX[k]]
            while kicks and kicks[0][0] <= t:
                for k, q in kicks.pop(0)[1].items(): v[NX[k]] += q * DEG[NX[k]]
            while limp and limp[0][0] <= t:
                _, k, a, b = limp.pop(0)
                for j, m in enumerate(NAMES):
                    if m.startswith(k): w[j], z[j] = a * 2 * np.pi, b
            v += (w * w * (goal - y) - 2 * z * w * v) * dt; y = y + v * dt
    return np.array(out)


def leg(h, an, pole, s, rot):
    kn, n = bend(h, an, TH, SH, pole); rot[JX['thigh' + s]] = frame_(nrm(kn - h), n) @ FRAME['thigh' + s].T; rot[JX['shin' + s]] = frame_(nrm(an - kn), n) @ FRAME['shin' + s].T; return kn


class Feet:
    """Where each foot stands; steps: (foot, from, to, sideways, along, turn) in metres from where it stood at first, with the height of the step."""
    def __init__(s, steps, z0): s.q = steps; s.z = z0
    def __call__(s, f, t):
        p = np.array([-(RR['foot' + f][0]), 0, s.z - BALL[2] + .0]); yaw = 0.; up = 0.; tip = 0.
        for (g, a, b, x, z, tu, *h) in s.q:
            if g != f or t < a: continue
            u = min(1, (t - a) / (b - a)); w = u * u * (3 - 2 * u); new = np.array([-(RR['foot' + f][0]) + x, 0, s.z - BALL[2] + z]); p = p * (1 - w) + new * w; yaw = yaw * (1 - w) + tu * w; up = (h[0] if h else .08) * np.sin(np.pi * u) if u < 1 else 0; tip = .5 * np.sin(np.pi * u) * (1 - u) if u < 1 else 0
        return p + Y * up, np.radians(yaw), tip


def robot_pose(c, t, home, feet, air=0., T=None):
    """One moment: joints from the springs, legs from where the feet stand (air 0) or hanging from the hips (air 1)."""
    g = lambda n: c[NX[n]]; rot = np.array([np.eye(3)] * len(RO)); turn = lambda b: ry(g(b + 'y')) @ rx(g(b + 'x')) @ rz(g(b + 'z'))
    rot[0] = ry(np.pi) @ turn('pel')
    for a, b in (('belly', 'pelvis'), ('chest', 'belly'), ('neck', 'chest'), ('head', 'neck')): rot[JX[a]] = rot[JX[b]] @ turn(a)
    for s, k in (('L', 1), ('R', -1)):
        rot[JX['uarm' + s]] = rot[JX['chest']] @ rz(k * g('sh' + s + 'z')) @ rx(g('sh' + s + 'x')) @ ry(k * g('sh' + s + 'y')); rot[JX['farm' + s]] = rot[JX['uarm' + s]] @ rx(-g('el' + s + 'x')); rot[JX['hand' + s]] = rot[JX['farm' + s]] @ rx(g('ha' + s + 'x')) @ rz(k * g('ha' + s + 'z'))
    T = np.array([g('px'), .97 + g('py'), home + g('pz')]) if T is None else T.copy(); stand_ = {}
    if air < 1:
        for _ in range(3):
            for s in 'LR':
                b, yaw, tip = feet(s, t); h = T + rot[0] @ (RR['thigh' + s] - RR['pelvis']); F = ry(np.pi + yaw); L = (TH + SH) * .997; a = max(0., tip, g('ft' + s + 'x'))
                for _ in range(30):
                    m = F @ rx(a); an = b - m @ BALL
                    if np.linalg.norm(an - h) <= L or a > 1.25: break
                    a += .04
                d = an - h; o = np.linalg.norm(d) - L
                if o > 0 and air < .02: T = T + nrm(d) * o
                stand_[s] = (an, m, F)
    for s, k in (('L', 1), ('R', -1)):
        h = T + rot[0] @ (RR['thigh' + s] - RR['pelvis']); q = rot[0] @ rz(k * g('hip' + s + 'z')) @ rx(-g('hip' + s + 'x')); q2 = q @ rx(g('kn' + s + 'x')); kn = h + q @ (RR['shin' + s] - RR['thigh' + s]); an = kn + q2 @ (RR['foot' + s] - RR['shin' + s]); mf = q2 @ rx(g('ft' + s + 'x'))
        if air < 1:
            a0, m, F = stand_[s]; fwd = nrm(F @ Zv + .5 * (rot[0] @ Zv) + F @ X * k * .12); w = soft(air); an = a0 * (1 - w) + an * w; pole = fwd * (1 - w) + nrm(kn - (h + an) / 2 + 1e-4) * w; mf = mixrot(m, mf, w); leg(h, an, pole, s, rot); rot[JX['foot' + s]] = mf
        else: rot[JX['thigh' + s]], rot[JX['shin' + s]], rot[JX['foot' + s]] = q, q2, mf
    return T, rot


def grounded(T, rot):
    """Lying: legs and arms rest on the floor instead of going through it."""
    for s in 'LR':
        names = ['thigh' + s, 'shin' + s, 'foot' + s]; idx = [JX[n] for n in names]
        if lowest(T, rot, LEG(s)) < 0:
            side = nrm(np.cross(rot[idx[0]] @ -Y, Y) + 1e-9); a, b = 0., 1.2; lift = lambda g: np.array([R.from_rotvec(side * g).as_matrix() @ m if i in idx else m for i, m in enumerate(rot)])
            for _ in range(8): g = (a + b) / 2; a, b = (g, b) if lowest(T, lift(g), LEG(s)) < 0 else (a, g)
            rot = lift(b)
    for s in 'LR':
        names = ['uarm' + s, 'farm' + s, 'hand' + s]; idx = [JX[n] for n in names]
        if lowest(T, rot, names) < 0:
            side = nrm(np.cross(rot[idx[0]] @ -Y + .6 * (rot[idx[1]] @ -Y), Y) + 1e-9); a, b = 0., 1.5; lift = lambda g: np.array([R.from_rotvec(side * g).as_matrix() @ m if i in idx else m for i, m in enumerate(rot)])
            for _ in range(8): g = (a + b) / 2; a, b = (g, b) if lowest(T, lift(g), names) < 0 else (a, g)
            rot = lift(b)
    return rot


def sunk(T, rot, w):
    """Once it lies still, an arm that is left standing in the air sinks to the floor (w: how far)."""
    for s in 'LR':
        names = ['uarm' + s, 'farm' + s, 'hand' + s]; idx = [JX[n] for n in names]; gap = lambda r: lowest(T, r, ['hand' + s]); d = rot[idx[0]] @ -Y + .6 * (rot[idx[1]] @ -Y); out_ = nrm(d * [1, 0, 1] + 1e-9)
        if gap(rot) < .01: continue
        side = nrm(np.cross(d, out_ - Y * .3) + 1e-9); a, b = 0., 1.9; turn = lambda g: np.array([R.from_rotvec(side * g).as_matrix() @ m if i in idx else m for i, m in enumerate(rot)])
        for _ in range(9): g = (a + b) / 2; a, b = (a, g) if gap(turn(g)) < .0 else (g, b)
        rot = grounded(T, turn(a * w))
    return rot


def play_robot(n, home, keys, kicks, steps=(), fall=None, limp={}, set_=None):
    """All frames. fall: dict(t, vy, vz, vx: speed when it leaves the floor; slide: metres a second lost each second on the floor; bounce)."""
    C = series(n, keys, kicks, limp, set_); NX_ = (set_ or CHANNELS)[1]; t0 = min([k[0] for k in kicks], default=9.)          # between two blows it never stands quite still
    for f in range(n):
        t = f / FPS; w = soft((t - t0 - .15) / .25) * (1 - soft((t - fall['t'] + .1) / .15) if fall else 1.) if set_ is None else 0.
        for k, a, hz, o in (('chestx', 2.6, 1.3, 0.), ('bellyx', 1.8, .9, 1.), ('chesty', 3.4, .8, 2.), ('headx', 3.5, 1.1, 1.5), ('shLx', 5., 1.0, .4), ('shRx', 5., 1.2, 2.2), ('elLx', 6., .9, 1.1), ('elRx', 6., 1.1, 3.)): C[f][NX_[k]] += w * np.radians(a) * np.sin(2 * np.pi * hz * (t - t0) + o)
    feet = Feet(steps, home); out = []; land = None; T = v = None
    for f in range(n):
        t = f / FPS
        if not fall or t < fall['t']: T, r = robot_pose(C[f], t, home, feet); out.append((T, r)); continue
        if v is None: v = np.array([fall.get('vx', 0), fall['vy'], fall['vz']], float)
        v[1] -= G / FPS; T = T + v / FPS; air = min(1., (t - fall['t']) / fall.get('let', .1)) if not fall.get('kneel') else 0.
        T1, r = robot_pose(C[f], t, home, feet, max(air, .03), T); low = lowest(T, r, fall.get('on', TORSO))
        if low < 0:
            T = T - Y * low
            if land is None: land = t; v[1] = fall.get('bounce', .18) * abs(v[1])
            elif v[1] < 0: v[1] = 0.
            s = np.hypot(v[0], v[2]); k = max(0., s - fall.get('slide', 9.) / FPS) / max(s, 1e-6); v[0] *= k; v[2] *= k
        r = grounded(T, r) if air >= .5 else r
        if land and t > land + .12: r = sunk(T, r, float(soft((t - land - .12) / .32)))
        out.append((T.copy(), r))
    return out, land


# ---------------------------------------------------------------- what each of her moves does to it
def push(t, late=.035, **parts):          # one blow: chest first, then hips, head and arms, each a little later
    order = dict(chest=0, belly=.3, pel=.9, px=.6, py=.9, pz=.6, neck=1.3, head=1.5, sh=1.1, el=1.7, ha=2.2, hip=1., kn=1., ft=1.); d = {}
    for k, q in parts.items(): d.setdefault(round(t + late * order[kind(k)], 4), {})[k] = q
    return list(d.items())
def both(**p): return {k.replace('_', s): q for k, q in p.items() for s in 'LR'}
