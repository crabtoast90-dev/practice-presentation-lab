"""The training robot, the same way: what the reader saw of it, corrected by its first frame (standing straight), placed through the camera, never under the floor."""
from fit import *
RJ = json.load(open(H + 'robot-joints.json')); RO = ['pelvis', 'belly', 'chest', 'neck', 'head'] + [a + s for s in 'LR' for a in ('uarm', 'farm', 'hand', 'thigh', 'shin', 'foot')]
RR = {}
for b in RO:
    s = b[-1] if b[-1] in 'LR' else ''; v = np.array(RJ[b[:-1] if s else b], float); RR[b] = v * ([-1, 1, 1] if s == 'R' else [1, 1, 1])
RP = dict(belly='pelvis', chest='belly', neck='chest', head='neck', **{a + s: (b if b in ('chest', 'pelvis') else b + s) for s in 'LR' for a, b in dict(uarm='chest', farm='uarm', hand='farm', thigh='pelvis', shin='thigh', foot='shin').items()}); RM = dict(MAP, belly=35)
# points of its body that may not go under the floor: bone, offset from the joint, thickness
SKIN = [('head', (0, .14, 0), .11), ('chest', (0, .15, 0), .12), ('chest', (0, 0, 0), .11), ('pelvis', (0, 0, 0), .12)] + [(a + s, (0, 0, 0), r) for s in 'LR' for a, r in (('uarm', .07), ('shin', .06), ('foot', .084))]


def mesh():
    """The points of each of its parts, from the very file the page draws, so nothing floats or sinks."""
    import struct; b = open('public/swordswoman-video-fit/robot.glb', 'rb').read(); n = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20 + n]); raw = b[28 + n:]; out = {}
    def acc(i): a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]; return np.frombuffer(raw, '<f4', a['count'] * 3, v.get('byteOffset', 0) + a.get('byteOffset', 0)).reshape(-1, 3)
    def walk(i, joint, T):
        o = j['nodes'][i]; t = np.array(o.get('translation', [0, 0, 0]), float); q = R.from_quat(o.get('rotation', [0, 0, 0, 1])); s = np.array(o.get('scale', [1, 1, 1]), float)
        if o.get('name') in RO: joint, T = o['name'], (np.eye(3), np.zeros(3))
        elif joint: T = (T[0] @ q.as_matrix() * s, T[1] + T[0] @ t)
        if joint and 'mesh' in o:
            for p in j['meshes'][o['mesh']]['primitives']: out.setdefault(joint, []).append(acc(p['attributes']['POSITION'])[::3] @ T[0].T + T[1])
        for c in o.get('children', []): walk(c, joint, T)
    for i in j['scenes'][0]['nodes']: walk(i, None, None)
    return {k: np.concatenate(v) for k, v in out.items()}
SHAPE = {}
def lowest(T, rot, parts=None):
    if not SHAPE: SHAPE.update(mesh())
    p = T + rchain(rot); return min((p[RO.index(b)][1] + (SHAPE[b] @ rot[RO.index(b)][1])).min() for b in (parts or SHAPE))


def aim(d0, d1):
    c = np.cross(d0, d1); l = np.linalg.norm(c); return np.eye(3) if l < 1e-8 else R.from_rotvec(c / l * np.arctan2(l, d0 @ d1)).as_matrix()


def floorwise(rot, T):
    """One moment: arms lie on the floor instead of reaching into it, and a foot near the floor lies flat or rests on its toe or heel."""
    jx = {n: i for i, n in enumerate(RO)}; rot = rot.copy(); p = T + rchain(rot)
    for s in 'LR':
        at = p[jx['uarm' + s]]
        for a, b, r in (('uarm', 'farm', .05), ('farm', 'hand', .04), ('hand', None, .03)):
            v = (RR[b + s] - RR[a + s]) if b else np.array([0, -.16, 0.]); L = np.linalg.norm(v); d = rot[jx[a + s]] @ v; y = at[1] + d[1]
            if y < r: h = np.clip(r - at[1], -L, L); q = d * [1, 0, 1]; q = q / max(1e-6, np.linalg.norm(q)) * np.sqrt(max(0, L * L - h * h)); q[1] = h; rot[jx[a + s]] = aim(d / L, q / np.linalg.norm(q)) @ rot[jx[a + s]]; d = q
            at = at + d
        f = jx['foot' + s]; an = p[f]; m = rot[f]
        if an[1] < .30:
            for o in ((0, -.085, .2), (0, -.085, -.08)):
                w = m @ np.array(o); y = an[1] + w[1]
                if y < 0: l = np.linalg.norm(w); h = np.clip(-an[1], -l, l); q = w * [1, 0, 1]; q = q / max(1e-6, np.linalg.norm(q)) * np.sqrt(max(0, l * l - h * h)); q[1] = h; m = aim(w / l, q / np.linalg.norm(q)) @ m
            if an[1] < .2: z = m @ Zv; fl = R.from_rotvec(Y * np.arctan2(z[0], z[2])).as_matrix(); m = Slerp([0, 1], R.from_matrix([m, fl]))(soft((.2 - an[1]) / .1) * (1. if m[1, 1] > .5 else 0.)).as_matrix()
            rot[f] = m
    return rot


def rchain(rot):
    jx = {n: i for i, n in enumerate(RO)}; out = np.zeros(rot.shape[:-3] + (len(RO), 3))
    for b in RO[1:]: p = RP[b]; out[..., jx[b], :] = out[..., jx[p], :] + np.einsum('...ij,j->...i', rot[..., jx[p], :, :], RR[b] - RR[p])
    return out


def robot(clip, name='robot-'):
    HND = json.load(open(f'{H}hand-{clip}.json')); cam = CAMS[HND['cam']]; c = HND['robot']; M, eye = look(cam); fr = [c['first']] + [f for f in range(*c['frames']) if f not in c.get('skip', []) and os.path.exists(f'{H}poses/{name}{clip}-{f:03d}.json')]; jx = {n: i for i, n in enumerate(RO)}
    Q = [person(f'{H}poses/{name}{clip}-{f:03d}.json') for f in fr]; W = np.array([[M.T @ q['G'][RM[b]] for b in RO] for q in Q]); turn = np.diag([-1., 1, -1]); off = np.einsum('bji,jk->bik', W[0], turn); rot = np.einsum('tbij,bjk->tbik', W, off)
    for i, q in enumerate(Q):       # round limbs: only where they point matters, so the arms go by the reader's joints and not by its turns (one arm was hidden in the first frame)
        P3 = q['J'] @ M
        for s in 'LR':
            for a, b in (('uarm', 'farm'), ('farm', 'hand')): v = P3[MAP[b + s]] - P3[MAP[a + s]]; par = rot[i, jx['chest' if a == 'uarm' else 'uarm' + s]]; rot[i, jx[a + s]] = aim(par @ nrm(RR[b + s] - RR[a + s]), nrm(v)) @ par
            rot[i, jx['hand' + s]] = rot[i, jx['farm' + s]]
    for b in RO: rot[1:, jx[b]] = smoothrot(rot[1:, jx[b]], .6)
    rel = rchain(rot); F = 540 / np.tan(np.radians(cam['fov']) / 2); n = len(fr); kp = {k: v for k, v in KP.items()}; k2 = np.array([[q['k2'][q['names'].index(a)] for a in kp] for q in Q]); t = np.array(fr, float)
    near = lambda f: int(np.argmin(np.abs(t - f))); N = 3 * n; rows, rhs = [], []
    def row(q, v, w): rows.append([(k, x * w) for k, x in q if x]); rhs.append(v * w)
    for i in range(n):
        for j, b in enumerate(kp.values()):
            d = np.array([(k2[i, j, 0] - 960) / F, (540 - k2[i, j, 1]) / F, -1.]); w = 1 / .03 * (1. if b[:-1] in ('thigh', 'uarm', 'foot') else .4)
            for nr in (np.array([1, 0, d[0]]), np.array([0, 1, d[1]])): nw = nr @ M; row([(3 * i + k, nw[k]) for k in range(3)], nw @ (eye - rel[i, jx[b]]), w)
        row([(3 * i, 1)], 0, 1 / .05)
    for i in range(2, n - 1):
        for k in range(3): row([(3 * (i - 1) + k, 1), (3 * i + k, -2), (3 * (i + 1) + k, 1)], 0, 1 / (.02 * (.25 if k == 0 else 1)))
    nP = 0; P = [(s, near(a), near(b)) for s in 'LR' for a, b in c.get('plants', {}).get(s, [])]
    for q, (s, a, b) in enumerate(P):
        for i in range(a, b + 1): r = rel[i, jx['foot' + s]]; row([(3 * i, 1), (N + 2 * q, -1)], -r[0], 1 / .008); row([(3 * i + 2, 1), (N + 2 * q + 1, -1)], -r[2], 1 / .008)
    A = lil_matrix((len(rows), N + 2 * len(P)))
    for i, r in enumerate(rows):
        for k, v in r: A[i, k] += v
    T = lsqr(A.tocsr(), np.array(rhs), iter_lim=8000)[0][:N].reshape(n, 3); low = []
    for i in range(n): y = min((T[i] + rel[i, jx[b]] + rot[i, jx[b]] @ np.array(o))[1] - r for b, o, r in SKIN); low.append(y); 
    low = np.array(low); T[:, 1] -= np.minimum(low, 0)
    for a, b in c.get('ground', []): k = (t >= a) & (t <= b); T[k, 1] -= np.maximum(low[k], 0)
    rot = np.array([floorwise(rot[i], T[i]) for i in range(n)])
    return dict(t=t, rot=rot, T=T, low=low, cam=cam)


if __name__ == '__main__':
    import cv2; clip, folder, out, a, b, st = *sys.argv[1:4], *map(int, sys.argv[4:7]); q = robot(clip); o = []; jx = {n: i for i, n in enumerate(RO)}; rel = rchain(q['rot'])
    for i, f in enumerate(q['t'].astype(int)):
        if f < a or f > b or (f - a) % st: continue
        im = cv2.imread(f'{folder}/{f:03d}.jpg'); p = project(q['T'][i] + rel[i], q['cam'])
        for n in RO[1:]: cv2.line(im, tuple(p[jx[RP[n]]].astype(int)), tuple(p[jx[n]].astype(int)), (60, 60, 255) if n[-1] == 'L' else (255, 130, 0) if n[-1] == 'R' else (0, 200, 0), 2, cv2.LINE_AA)
        x0 = int(np.clip(p[0, 0] - 330, 0, 1260)); im = im[380:1040, x0:x0 + 660]; cv2.putText(im, f"{f} low {q['low'][i] * 100:.0f} x {q['T'][i][0]:.2f}", (5, 30), 0, .9, (255, 255, 255), 2); o.append(im)
    c = 8; o += [o[0] * 0] * (-len(o) % c); cv2.imwrite(out, cv2.resize(np.vstack([np.hstack(o[k:k + c]) for k in range(0, len(o), c)]), None, fx=.45, fy=.45, interpolation=3))
