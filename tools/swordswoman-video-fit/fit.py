"""A clip onto her skeleton: reads what the pose reader saw, corrects it by frame one, finds the sword from the picture, holds both hands on the grip and pins each foot while she stands on it.
python3 tools/swordswoman-video-fit/fit.py clip stance.json blade.json out.npz      what only an eye can tell is in hero/swordswoman-video-fit/hand-<clip>.json"""
import sys
from read import *
from scipy.optimize import least_squares
from scipy.ndimage import gaussian_filter1d
from scipy.interpolate import PchipInterpolator, CubicSpline
FPS = 60; nrm = lambda v: v / np.maximum(1e-9, np.linalg.norm(v, axis=-1, keepdims=True)); ix = {n: i for i, n in enumerate(ORDER)}
rest = {b: REST[IX[b]] for b in BONES}; LEN = lambda a, b: np.linalg.norm(rest[a] - rest[b]); UP_, LO_, TH_, SH_ = LEN('uarmL', 'farmL'), LEN('farmL', 'handL'), LEN('thighL', 'shinL'), LEN('shinL', 'footL')
FIST, HOLD = np.array([.090, -.028, 0]), dict(R=.062, L=-.062); X, Y, Zv = np.eye(3); TIP = 1.10
ax = lambda a, t: R.from_rotvec(np.asarray(a) * t)
def frame_(d, n): z = nrm(n - d * (n @ d)); return np.stack([d, z, np.cross(d, z)], 1)
def soft(x): x = np.clip(x, 0, 1); return x * x * (3 - 2 * x)
RF = {}
for s in 'LR':
    for a, b, f in (('uarm', 'farm', Zv), ('farm', 'hand', Zv), ('thigh', 'shin', -Zv), ('shin', 'foot', -Zv)): d = nrm(rest[b + s] - rest[a + s]); RF[a + s] = frame_(d, np.cross(d, f))


def bend(a, c, l1, l2, pole):
    u = c - a; d = np.clip(np.linalg.norm(u), abs(l1 - l2) + 1e-4, l1 + l2 - 1e-5); u = nrm(u); x = (l1 * l1 - l2 * l2 + d * d) / (2 * d); v = nrm(pole - u * (pole @ u)); return a + u * x + v * np.sqrt(max(0, l1 * l1 - x * x)), -np.cross(u, v)


TILT = .32
def arm(sh, hold, bl, pole, swing=0., tilt=None):
    """One arm to its place on the grip. swing: the elbow turned round the line from shoulder to wrist; tilt: the fist slanted on the grip (None: as much as helps the wrist)."""
    back = -nrm((lambda q: q - bl * (q @ bl))(hold - sh)); cuff = back; el = None; g = 0. if tilt is None else tilt
    for i in range(5):
        if el is not None:
            w = el - hold; w = w - bl * (w @ bl); a = np.arctan2(np.cross(back, w) @ bl, back @ w); a = np.clip(a, -1.25, 1.25) * soft(np.linalg.norm(w) / .08); cuff = R.from_rotvec(bl * a).apply(back)
            if tilt is None: v = nrm(el - hold); g = float(np.clip(np.arctan2(v @ bl, max(.15, v @ cuff)) - np.arctan2(FIST[1], FIST[0]), -TILT, TILT))
        side = np.cross(cuff, bl); hr = R.from_rotvec(side * g).as_matrix() @ np.stack([cuff, bl, side], 1); wr = hold + hr @ FIST; u = nrm(wr - sh); el, n = bend(sh, wr, UP_, LO_, R.from_rotvec(u * swing).apply(pole) if swing else pole)
    return el, n, wr, hr, g, float(np.degrees(np.arccos(np.clip(nrm(wr - el) @ hr @ nrm(-FIST), -1, 1))))


def pose(c, roll=None, hand=None):
    """Every bone from the controls of one moment: pel, rot{pelvis spine chest neck head clavL clavR}, grip, blade, edge, elbow{}, ball{}, foot{} (matrix), down{} (1 while it stands), knee{}."""
    r = dict(c['rot']); pos = {}; note = dict(short=0., sink=0.); base = c['pel'].copy(); feet = {}
    for s in 'LR':
        f = c['foot'][s]; feet[s] = c['ball'][s] + f @ (rest['foot' + s] - rest['toe' + s])
    for _ in range(4):
        for s in 'LR':
            h = base + r['pelvis'] @ (rest['thigh' + s] - rest['pelvis']); v = feet[s] - h; o = np.linalg.norm(v) - (TH_ + SH_) * .995
            if o > 0: base = base + nrm(v) * o; note['sink'] = max(note['sink'], o)
    pos['pelvis'] = base
    for b, p in (('spine', 'pelvis'), ('chest', 'spine'), ('neck', 'chest'), ('head', 'neck'), ('clavL', 'chest'), ('clavR', 'chest')): pos[b] = pos[p] + r[p] @ (rest[b] - rest[p])
    grip, bl = c['grip'].copy(), nrm(c['blade']); e = nrm(c['edge'] - bl * (c['edge'] @ bl)); sword = np.stack([e, bl, np.cross(e, bl)], 1); arms = {}
    for rnd in range(8):
        for s in 'LR':
            on = c['hold'][s] if 'hold' in c else 1.; hold = grip + bl * HOLD[s]; sh = pos['clav' + s] + r['clav' + s] @ (rest['uarm' + s] - rest['clav' + s]); pole = c['elbow'][s] - (sh + hold) / 2; el, n, wr, hr, g, _ = arm(sh, hold, bl, pole, *(hand[s] if hand else (0., 0.)))
            arms[s] = (sh, el, wr, hr, n, np.linalg.norm(wr - sh) - (UP_ + LO_) * .992)
        o = [max(0, arms[s][5]) for s in 'LR']
        note['arm'] = {s: (arms[s][0], grip + bl * HOLD[s], bl, c['elbow'][s] - (arms[s][0] + grip + bl * HOLD[s]) / 2) for s in 'LR'}
        if max(o) < 1e-4: break
        for k, s in enumerate('LR'):
            if o[k] > 0: grip = grip + nrm(arms[s][0] - arms[s][2]) * o[k] * 1.04; note['short'] = max(note['short'], o[k])
    hands = {}
    for s in 'LR':
        sh, el, wr, hr, n, _ = arms[s]; u, f = nrm(el - sh), nrm(wr - el); pos['uarm' + s], pos['farm' + s], pos['hand' + s] = sh, el, wr; r['uarm' + s] = frame_(u, n) @ RF['uarm' + s].T
        b = bl - f * (bl @ f); ip = np.cross(n, f); tw = np.arctan2(np.cross(ip, b) @ f, ip @ b); note['roll' + s] = tw; note['sure' + s] = soft(np.linalg.norm(b) / .3); tw = tw * note['sure' + s] if roll is None else roll[s]; r['farm' + s] = R.from_rotvec(f * np.clip(tw, -1.7, 1.7) * .55).as_matrix() @ frame_(f, n) @ RF['farm' + s].T; r['hand' + s] = r['farm' + s]; hands[s] = (grip + bl * HOLD[s], hr); note['wrist' + s] = np.degrees(np.arccos(np.clip(f @ hr @ nrm(-FIST), -1, 1)))
        h = base + r['pelvis'] @ (rest['thigh' + s] - rest['pelvis']); a = feet[s]; kn, n = bend(h, a, TH_, SH_, c['knee'][s] - (h + a) / 2); pos['thigh' + s], pos['shin' + s], pos['foot' + s], pos['toe' + s] = h, kn, a, c['ball'][s]
        r['thigh' + s] = frame_(nrm(kn - h), n) @ RF['thigh' + s].T; r['shin' + s] = frame_(nrm(a - kn), n) @ RF['shin' + s].T; r['foot' + s] = c['foot'][s]; yaw = np.arctan2(*(c['foot'][s] @ Zv)[[0, 2]]); flat = R.from_rotvec(Y * yaw); r['toe' + s] = Slerp([0, 1], R.concatenate([R.from_matrix(c['foot'][s]), flat]))(float(np.clip(c['down'][s], 0, 1))).as_matrix()
        for h_, a1, b1 in (('shH', 'clav' + s, 'uarm'), ('elH', 'uarm' + s, 'farm'), ('hiH', 'pelvis', 'thigh'), ('knH', 'thigh' + s, 'shin')): pos[h_ + s] = pos[b1 + s]; r[h_ + s] = Slerp([0, 1], R.from_matrix([r[a1], r[b1 + s]]))(.5).as_matrix()
    return np.array([pos[b] for b in BONES]), np.array([R.from_matrix(r[b]).as_quat() for b in BONES]), (grip, R.from_matrix(sword).as_quat()), {s: (p, R.from_matrix(m).as_quat()) for s, (p, m) in hands.items()}, note


def stance_controls(f, root=np.zeros(3)):
    """The resting stance as controls, moved to where she ends."""
    p, q = np.array(f['pos']), R.from_quat(f['rot']).as_matrix(); g = lambda b: p[IX[b]] + root; sq = R.from_quat(f['sword'][3:]).as_matrix()
    return dict(pel=g('pelvis'), rot={b: q[IX[b]] for b in ('pelvis', 'spine', 'chest', 'neck', 'head', 'clavL', 'clavR')}, grip=np.array(f['sword'][:3]) + root, blade=sq[:, 1], edge=sq[:, 0], elbow={s: g('farm' + s) for s in 'LR'}, knee={s: g('shin' + s) for s in 'LR'}, ball={s: g('toe' + s) for s in 'LR'}, foot={s: q[IX['foot' + s]] for s in 'LR'}, down=dict(L=1., R=1.))


def smoothrot(M, sg):
    """Even out a run of turns a little: a weighted mean of neighbours."""
    n = len(M); out = []
    for i in range(n): k = np.arange(max(0, i - 3), min(n, i + 4)); out.append(R.from_matrix(M[k]).mean(np.exp(-.5 * ((k - i) / sg) ** 2)).as_matrix())
    return np.array(out)


class Turn:
    """Turns between read frames: a smooth curve through the steps from one to the next."""
    def __init__(s, t, M):
        from scipy.spatial.transform import RotationSpline; s.f = RotationSpline(t, R.from_matrix(M))
    def __call__(s, t): return s.f(t).as_matrix()


def solve(clip, stance, blade):
    HND = json.load(open(f'{H}hand-{clip}.json')); cam = CAMS[HND['cam']]; st = json.load(open(stance))['frames'][0]; fr = list(range(*HND['frames'])); tr = {b: np.array(st['rot'][IX[b]]) for b in ORDER}
    first = person(H + f'poses/first-{HND["cam"]}.json'); rot, k2, J3, off = series(clip, fr, cam, first, rest, tr); n = len(fr); t = np.array(fr, float)
    # how far off the reader was where the truth is known
    M, eye = look(cam); tp = np.array([st['pos'][IX[b]] for b in ORDER]); rp = np.array([(first['J'] @ M)[MAP[b]] for b in ORDER]); h = [ix['thighL'], ix['thighR']]; rp += tp[h].mean(0) - rp[h].mean(0); err = np.linalg.norm(rp - tp, axis=1) * 100; raw = np.array([M.T @ first['G'][MAP[b]] for b in ORDER])
    report = dict(joint_cm={b: round(float(err[ix[b]]), 1) for b in ORDER if b[:-1] in ('uarm', 'farm', 'hand', 'shin', 'foot')}, mean_cm=round(float(np.mean([err[ix[b]] for b in ORDER if b[:-1] in ('uarm', 'farm', 'hand', 'shin', 'foot')])), 1))
    dx = np.zeros(n); gl = HND.get('glide')          # she slides over the floor in the clip though she stands: taken out by the foot that should not move
    if gl: P_ = [person(f'{H}poses/{clip}-{f:03d}.json') for f in fr]; j = P_[0]['names'].index(gl['foot'] + '-big-toe-tip'); x_ = np.array([q['k2'][j, 0] for q in P_]); dx = np.where(t >= gl['from'], x_[fr.index(gl['from'])] - x_, 0.); dx[t >= gl['from']] = gaussian_filter1d(dx[t >= gl['from']], 1., mode='nearest'); k2[:, :, 0] += dx[:, None]
    for b, bad in HND.get('bridge', {}).items():             # frames where the reader mixed something up: carried over from the good ones around
        good = [i for i, f in enumerate(fr) if f not in bad]; S_ = Turn(t[good], rot[good][:, ix[b]])
        for f in bad: rot[fr.index(f), ix[b]] = S_(float(f))
    for b in ORDER: rot[:, ix[b]] = smoothrot(rot[:, ix[b]], .75 if b in ('pelvis', 'spine', 'chest', 'neck', 'head', 'clavL', 'clavR') else .55)
    rel = chain(rot, rest); near = lambda f: int(np.argmin(np.abs(t - f))); plants = {s: [(near(a), near(b)) for a, b in HND['plants'][s]] for s in 'LR'}; T, P = settle(rel, k2, cam, plants, x0=HND.get('x0', 0.)); sb = {s: np.array(st['pos'][IX['toe' + s]]) for s in 'LR'}; P = [(s, a, b, *((sb[s][0], sb[s][2]) if a == 0 else (x, z))) for s, a, b, x, z in P]; sx = {s: iter(HND.get('sideways', {}).get(s, [])) for s in 'LR'}; P = [(s, a, b, next(sx[s], x), z) for s, a, b, x, z in P]; print('planted', [(s, fr[a], fr[b], round(float(x), 2), round(float(z), 2)) for s, a, b, x, z in P])
    w = T[:, None] + rel; ball = {s: w[:, ix['toe' + s]].copy() for s in 'LR'}; down = {s: np.zeros(n) for s in 'LR'}
    for s in 'LR':
        fix = [(a, b, np.array([x, .022, z])) for q, a, b, x, z in P if q == s]; o = np.full((n, 3), np.nan)
        for a, b, p in fix: o[a:b + 1] = p - ball[s][a:b + 1]; down[s][a:b + 1] = 1
        k = np.where(~np.isnan(o[:, 0]))[0]; o = np.stack([np.interp(np.arange(n), k, o[k, j]) for j in range(3)], 1); ball[s] = ball[s] + o; ball[s][:, 1] = np.maximum(ball[s][:, 1], .022)
        for (_, b0, p0), (a1, _, p1) in zip(fix, fix[1:]):          # a stepping foot clears the floor
            for i in range(b0 + 1, a1): ball[s][i, 1] = max(ball[s][i, 1], .022 + min(.06, .25 * np.linalg.norm(p1 - p0)) * np.sin(np.pi * (t[i] - t[b0]) / (t[a1] - t[b0])))
    # ---- the sword: its tip and line in the picture, a known length, the reader's hands
    B = {int(k): v for k, v in json.load(open(blade)).items()}; fix = {int(k): v for k, v in HND.get('sword', {}).items()}; F = 540 / np.tan(np.radians(cam['fov']) / 2); sg, sq = np.array(st['sword'][:3]), R.from_quat(st['sword'][3:]).as_matrix(); g0, d0, hint = [], [], []
    for i, f in enumerate(fr):
        if f in B: B[f] = [B[f][0], B[f][1] + dx[i], *B[f][2:]]
        if f in fix and 'tip' in fix[f]: fix[f] = dict(fix[f], tip=[fix[f]['tip'][0] + dx[i], fix[f]['tip'][1]])
    for s in 'RL':
        q0 = R.from_quat(tr['hand' + s]).as_matrix(); oh = q0.T @ (sg - np.array(st['pos'][IX['hand' + s]])); g0.append(w[:, ix['hand' + s]] + np.einsum('tij,j->ti', rot[:, ix['hand' + s]], oh)); d0.append(np.einsum('tij,j->ti', rot[:, ix['hand' + s]], q0.T @ sq[:, 1]))
    hid = np.array([.05 if f not in HND.get('hidden', []) else .30 for f in fr]); G0 = .5 * (g0[0] + g0[1]); D0 = np.array([.8 * a + .2 * b for a, b in zip(*d0)]); tip, ang = np.full((n, 2), np.nan), np.full(n, np.nan); sign = np.zeros(n)
    for i, f in enumerate(fr):
        v = B.get(f)
        if f in fix:
            v = None; q = fix[f]
            if 'tip' in q: tip[i] = q['tip']
            if 'ang' in q: ang[i] = np.radians(q['ang'])
            if 'dir' in q: D0[i] = nrm(np.array(q['dir'], float)); hint.append((i, D0[i]))
            if 'grip' in q: pass
        if v: a = np.radians(v[3]); ang[i] = a; tip[i] = (v[1] + v[4] * np.cos(a), v[2] + v[4] * np.sin(a))
        for a, b, sgn in HND.get('side', []):
            if a <= f <= b: sign[i] = sgn
    def proj(P_): q = (P_ - eye) @ M.T; return np.stack([960 + F * q[:, 0] / -q[:, 2], 540 - F * q[:, 1] / -q[:, 2]], -1)
    for i in range(n):        # a start: the drawn line gives two parts of the direction, the length the third, the side says which way
        if not np.isnan(ang[i]):
            L = np.linalg.norm(tip[i] - proj(G0[i:i + 1])[0]) / (F / 9.7 * TIP) if not np.isnan(tip[i, 0]) else 1.; L = min(L, 1); d = np.array([(sign[i] or np.sign(D0[i, 0])) * np.sqrt(1 - L * L), -np.sin(ang[i]) * L, np.cos(ang[i]) * L]); D0[i] = nrm(d + 1e-6)
    gp = {i: np.array(fix[f]['grip'], float) for i, f in enumerate(fr) if f in fix and 'grip' in fix[f]}
    lean = {i: HND['lean'][str(f)] for i, f in enumerate(fr) if str(f) in HND.get('lean', {})}
    okt = ~np.isnan(tip[:, 0]); oka = ~np.isnan(ang)
    def res(v):
        G, D = v[:3 * n].reshape(n, 3), v[3 * n:].reshape(n, 3); l = np.linalg.norm(D, axis=1); D = D / l[:, None]; o = [(G - G0) / hid[:, None], (l - 1)[:, None] * 10]; a, b = proj(G), proj(G + D * TIP); o.append(np.where(okt[:, None], (b - np.nan_to_num(tip)) / 7, 0)); u = b - a; o.append(np.where(oka, (u[:, 0] * np.sin(np.nan_to_num(ang)) - u[:, 1] * np.cos(np.nan_to_num(ang))) / 14, 0)[:, None])
        o.append((np.abs(sign) * np.minimum(0, sign * D[:, 0]) * 6)[:, None]); o.append((G[2:] - 2 * G[1:-1] + G[:-2]) / .045); o.append((D[2:] - 2 * D[1:-1] + D[:-2]) / .45)
        for i, d in hint: o.append(((D[i] - d) / .12)[None])
        for i, x in lean.items(): o.append(np.array([(D[i, 0] - x) / .07]))
        for i, q in gp.items(): o.append(((a[i] - q) / 7)[None])
        return np.concatenate([np.ravel(q) for q in o])
    from scipy.sparse import lil_matrix as LM
    v0 = np.r_[G0.ravel(), D0.ravel()]; m0 = len(res(v0)); S_ = LM((m0, 6 * n), dtype=int); rng = np.random.default_rng(0)        # which numbers touch which: found by trying
    for c in range(6):
        for r_ in range(5):
            dv = np.zeros(6 * n); idx = (np.arange(r_, n, 5) * 3 + c % 3) + (3 * n if c >= 3 else 0); dv[idx] = 1e-4; ch = np.where(np.abs(res(v0 + dv) - res(v0)) > 0)[0]
            for j in ch: S_[j, idx] = 1
    sol = least_squares(res, v0, jac_sparsity=S_.tocsr(), loss='soft_l1', max_nfev=60).x; G, D = sol[:3 * n].reshape(n, 3), nrm(sol[3 * n:].reshape(n, 3)); e = proj(G + D * TIP) - tip; print('tip off by pixels', {f: int(np.hypot(*e[i])) for i, f in enumerate(fr) if okt[i] and np.hypot(*e[i]) > 12})
    return dict(HND=HND, cam=cam, t=t, rot=rot, T=T, w=w, ball=ball, down=down, G=G, D=D, report=report, st=st, P=P)


if __name__ == '__main__':
    import pickle; clip, stance, blade, out = sys.argv[1:5]; q = solve(clip, stance, blade); pickle.dump(q, open(out, 'wb')); print(q['report'])
