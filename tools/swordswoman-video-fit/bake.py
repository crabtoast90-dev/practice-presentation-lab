"""Every move as it is played, 60 pictures a second: resting stance, the clip at double speed (held poses shortened), back to the resting stance; the robot beside her.
python3 tools/swordswoman-video-fit/bake.py stance.json out_folder clip.pkl ...      then cloth.mjs adds the cloak."""
from scipy.optimize import brentq
import sys, pickle
from track import *
from robot import robot as readrobot, rchain, RO, floorwise, RR, lowest
OUT = sys.argv[2]; ST = json.load(open(sys.argv[1])); SF = ST['frames']; clipn = lambda p: os.path.basename(p)[:-4]


def mixrot(a, b, w): return Slerp([0, 1], R.from_matrix([a, b]))(w).as_matrix()
def mix(a, b, w):
    L = lambda k: a[k] * (1 - w) + b[k] * w; eb = b['edge'] if a['edge'] @ b['edge'] > 0 else -b['edge']; ba, bb = nrm(a['blade']), nrm(b['blade']); m = aim_(ba, bb, w)
    return dict(pel=L('pel'), rot={k: mixrot(a['rot'][k], b['rot'][k], w) for k in a['rot']}, grip=L('grip'), blade=m, edge=nrm(a['edge'] * (1 - w) + eb * w), **{k: {s: a[k][s] * (1 - w) + b[k][s] * w for s in 'LR'} for k in ('elbow', 'knee', 'ball', 'down')}, foot={s: mixrot(a['foot'][s], b['foot'][s], w) for s in 'LR'})
def aim_(a, b, w): c = np.cross(a, b); l = np.linalg.norm(c); return b if l < 1e-6 else R.from_rotvec(c / l * np.arctan2(l, a @ b) * w).apply(a)


def stand(t, root): return stance_controls(SF[int(round(t * FPS)) % (len(SF) - 1)], root)


JOLT = dict(belly=.6, chest=1., head=.5)
def trunk(c): r = c['rot']; return c['pel'] + r['pelvis'] @ (rest['spine'] - rest['pelvis']) + r['spine'] @ (rest['chest'] - rest['spine']), r['chest']
def carried(c, a, b, w):
    """Hands and sword on the way from a to b as her own chest sees them: they turn with her and stay in front of her, where a straight way through the room would lead through her."""
    L = []
    for q in (a, b): o, M = trunk(q); L.append((M.T @ (q['grip'] - o), M.T @ nrm(q['blade']), M.T @ q['edge']))
    (g0, d0, e0), (g1, d1, e1) = L; o, M = trunk(c); e1 = e1 if e0 @ e1 > 0 else -e1; c['grip'], c['blade'], c['edge'] = o + M @ (g0 * (1 - w) + g1 * w), M @ aim_(d0, d1, w), M @ nrm(e0 * (1 - w) + e1 * w)


def home(live, root, n, steps, lift=.07, dip=.02, via=None, carry=False):
    """From a moving pose back to the resting stance at root: weight first, then one foot after the other. steps: {foot: (from, to) as parts of the whole}"""
    out = []; c0 = live(0)
    for i in range(1, n + 1):
        u = i / n; a = live(i); b = stand(0, root); w = soft(u); c = mix(a, b, w); ws = soft(min(1, u / .8)); m = mix(a, b, ws); c['grip'], c['blade'], c['edge'] = m['grip'], m['blade'], m['edge']; c['pel'] = c['pel'] - Y * (dip * np.sin(np.pi * u) + .022 * np.exp(-((u - .84) / .1) ** 2))
        if via: c['blade'] = nrm(a['blade'] * (1 - ws) ** 2 + np.array(via) * 2.4 * ws * (1 - ws) + b['blade'] * ws ** 2)
        if carry: carried(c, a, b, ws)
        for s in 'LR':
            if s in steps: k = (u - steps[s][0]) / (steps[s][1] - steps[s][0]); k = float(np.clip(k, 0, 1)); q = soft(k); c['ball'][s] = c0['ball'][s] * (1 - q) + b['ball'][s] * q + Y * lift * np.sin(np.pi * k) ** 1; c['foot'][s] = mixrot(c0['foot'][s], b['foot'][s], q) @ R.from_rotvec(X * .35 * np.sin(np.pi * k) * (1 - k)).as_matrix(); c['down'][s] = 1 - np.sin(np.pi * k)
            else: q = soft(min(1, u * 2)); c['ball'][s] = c0['ball'][s] * (1 - q) + b['ball'][s] * q; c['foot'][s] = mixrot(c0['foot'][s], b['foot'][s], q); c['down'][s] = 1.
        out.append(c)
    return out


def evened(Q, n):
    for i in range(1, n): Q[i] = Q[i] if (Q[i] * Q[i - 1]).sum() >= 0 else -Q[i]
    return Q


class Bot:
    def __init__(s, q):
        s.t = q['t'].copy(); s.T = PchipInterpolator(s.t, q['T']); s.r = [Turn(s.t, q['rot'][:, i]) for i in range(len(RO))]
    def __call__(s, f): f = float(np.clip(f, s.t[0], s.t[-1])); T = s.T(f); return T, floorwise(np.array([r(f) for r in s.r]), T)


UPRIGHT = np.array([np.diag([-1., 1, -1])] * len(RO))
def rise(a, b, w): return a[0] * (1 - w) + b[0] * w, np.array([mixrot(x, y, w) for x, y in zip(a[1], b[1])])


SWINGS = np.radians(np.arange(-90, 91, 10)); EASY = 42
def wrists(C, first):
    """No wrist bends further than a real one: where it would, the elbow swings round and the fist slants on the grip, found for the whole move at once so nothing jumps."""
    out = {}; n = len(C)
    for s in 'LR':
        cost = np.zeros((n, len(SWINGS)))
        for i in range(n):
            sh, hold, bl, pole = first[i]['arm'][s]; p = first[i]['trunk']; out_ = first[i]['out'] * (1 if s == 'L' else -1)
            for j, w in enumerate(SWINGS):
                el, *_, b = arm(sh, hold, bl, pole, w); u = np.clip((el - p[0]) @ (p[1] - p[0]) / ((p[1] - p[0]) @ (p[1] - p[0])), 0, 1); near = np.linalg.norm(el - p[0] - u * (p[1] - p[0]))
                cost[i, j] = (max(0, b - EASY) / 10) ** 2 + (max(0, b - 65) / 6) ** 2 + .5 * (w / .7) ** 2 + (max(0, .20 - near) / .03) ** 2 + (max(0, el[1] - sh[1] - .04) / .07) ** 2 + (max(0, .02 - (el - sh) @ out_ - .06) / .05) ** 2
        step = ((SWINGS[:, None] - SWINGS[None]) / .12) ** 2; best = cost[0].copy(); back = []
        for i in range(1, n): q = best[None] + step; k = q.argmin(1); back.append(k); best = q.min(1) + cost[i]
        j = [int(best.argmin())]
        for k in back[::-1]: j.append(int(k[j[-1]]))
        sw = gaussian_filter1d(SWINGS[j[::-1]], 3, mode='nearest')
        for _ in range(2):          # an arm that is nearly straight has no clear side for its elbow: it takes the side of the moments around it, so the forearm never flips
            V = []; U = []
            for i in range(n): sh = first[i]['arm'][s][0]; el, _, wr, *_ = arm(*first[i]['arm'][s], sw[i]); u = nrm(wr - sh); v = el - sh; V.append(v - u * (v @ u)); U.append(u)
            V = np.array(V); w = np.linalg.norm(V, axis=1, keepdims=True); d = nrm(V); m = nrm(gaussian_filter1d(d * np.clip(w / .12, .03, 1) ** 2, 2.6, axis=0, mode='nearest')); k = np.ones(n)
            for i in range(n): q = m[i] - U[i] * (m[i] @ U[i]); sw[i] += k[i] * np.arctan2(np.cross(d[i], q) @ U[i], d[i] @ q)
            sw = gaussian_filter1d(np.unwrap(sw), 1., mode='nearest')
        ti = gaussian_filter1d([arm(*first[i]['arm'][s], sw[i])[4] for i in range(n)], 2.5, mode='nearest'); out[s] = np.stack([sw, ti], 1)
    return out


def knees(C):
    """A knee bends the way its foot points, never more than some 50 degrees to the side, and changes side smoothly."""
    n = len(C); P = [pose(c)[0] for c in C]
    for s in 'LR':
        D = []; ax_ = []; mid = []
        for c, p in zip(C, P): h, k, a = (p[IX[b + s]] for b in ('thigh', 'shin', 'foot')); u = nrm(a - h); d = k - h; d = nrm(d - u * (d @ u)); f = c['foot'][s] @ Zv; f = nrm(f - u * (f @ u)); g = np.arctan2(np.cross(f, d) @ u, f @ d); lim = np.radians(38); g = np.sign(g) * (min(abs(g), lim) + .3 * np.tanh(max(0, abs(g) - lim) / .5)); D.append(R.from_rotvec(u * g).apply(f)); ax_.append(u); mid.append((h + a) / 2)
        D = nrm(gaussian_filter1d(np.array(D), 2., axis=0, mode='nearest'))
        for c, d, m in zip(C, D, mid): c['knee'] = dict(c['knee'], **{s: m + d * .4})


# What happens at the moment of a blow. Today: her whole body slows to a fifth for 0.07 s and jumps back to full speed (Brian: "stuttering"). The three tries, of which Brian chose a (2027-01-02, "the clear winner", 4.8 for the combo and the slash): early stops are baked in the chosen way too.
# a: she never slows, the robot alone answers. b: as a, but sword, arms and a part of her trunk drag through the robot and catch up, hips and legs go on. c: as a, and the robot answers faster and harder.
DRAG = dict(most=.030, rise=.07, fall=.17, spine=.15, chest=.35)
def unheld(k, hits, hard, flow=()):
    """Her clock without the holds, and the robot's own clock beside it: for the blow itself it runs as it always did, and gives back the saved time before the next one."""
    if flow:          # stretches of the clip where the blade itself sticks or jumps: [from, to, how fast]
        x = np.unique(np.r_[k[:, 1], [f for a, b, _ in flow for f in (a, b)]]); k = np.stack([np.interp(x, k[:, 1], k[:, 0]), x], 1)
    t = [0.]
    for (a, fa), (b, fb) in zip(k, k[1:]): r = (fb - fa) / (b - a) / 48; q = [v for x, y, v in flow if x <= (fa + fb) / 2 <= y]; t.append(t[-1] + ((fb - fa) / 48 / q[0] if q else (fb - fa) / 48 if r < .5 else b - a))
    new = np.array(t); to = lambda x: float(np.interp(x, k[:, 0], new)) if x < k[-1, 0] else x - k[-1, 0] + new[-1]
    blows = [h['t'] for h in hits if h['kind'] != 'land']; P = [(0., 0.)]
    for h in blows: P += [(to(h), h)] + ([(to(h) + .09, h + .15), (to(h) + .28, h + .30)] if hard else [(to(h) + .05, h + .10), (to(h) + .25, h + .26)])
    P += [(P[-1][0] + .5, P[-1][1] + .5), (P[-1][0] + 9, P[-1][1] + 9)]; P = np.array(P); return np.stack([new, k[:, 1]], 1), to, PchipInterpolator(P[:, 0], P[:, 1]), [(to(h['t']), h['kind']) for h in hits if h['kind'] in ('cut', 'thrust')]


def write(name, C, B, info):
    if name != 'stance': knees(C)
    n = len(C); pos = np.zeros((n, len(BONES), 3), np.float32); rot = np.zeros((n, len(BONES), 4), np.float32); sw = np.zeros((n, 7), np.float32); hd = np.zeros((n, 2, 7), np.float32); rp = np.zeros((n, 3), np.float32); rr = np.zeros((n, len(RO), 4), np.float32); worst = dict(short=0, sink=0, wristL=0, wristR=0)
    first = []
    for c in C: p, r_, _, _, note = pose(c); note['trunk'] = (p[IX['spine']], p[IX['neck']]); note['out'] = nrm(p[IX['uarmL']] - p[IX['uarmR']]); first.append(note)
    HA = wrists(C, first) if name != 'stance' else {k: np.zeros((n, 2)) for k in 'LR'}
    if name != 'stance':
        for k in 'LR': e = np.array([soft(min(i, 99 if info.get('lies') else n - 1 - i) / 9) for i in range(n)])[:, None]; HA[k] = HA[k] * e
    first = [pose(c, None, {k: HA[k][i] for k in 'LR'})[4] for i, c in enumerate(C)]; roll = {}         # how far each forearm is rolled: followed through the whole move, so it never jumps round the other way
    for k in 'LR':
        a = [first[0]['roll' + k]]
        for q in first[1:]: d = (q['roll' + k] - a[-1] + np.pi) % (2 * np.pi) - np.pi; a.append(a[-1] + d * q['sure' + k])
        a = np.array(a); a -= np.round(np.median(a) / (2 * np.pi)) * 2 * np.pi; w = np.array([q['sure' + k] for q in first]); roll[k] = gaussian_filter1d(np.clip(a, -1.9, 1.9), 2.2, mode='nearest')
    for i in range(n):
        p, q, s, h, note = pose(C[i], {k: roll[k][i] for k in 'LR'}, {k: HA[k][i] for k in 'LR'}); pos[i], rot[i] = p, q; sw[i] = np.r_[s[0], s[1]]
        for k, x in enumerate('LR'): hd[i, k] = np.r_[h[x][0], h[x][1]]
        worst = {k: round(max(worst[k], float(note[k])), 3) for k in worst}; rp[i] = B[i][0]; rr[i] = R.from_matrix(B[i][1]).as_quat()
    for i in range(1, n):
        for A in (rot, rr, sw[:, None, 3:], hd[..., 3:]): f = (A[i] * A[i - 1]).sum(-1) < 0; A[i][f] *= -1
    np.savez(f'{OUT}/{name}.npz', pos=pos, rot=rot, sword=sw, hands=hd, rpos=rp, rrot=rr)
    with open(f'{OUT}/{name}.raw', 'wb') as f: f.write(np.concatenate([pos.reshape(n, -1), rot.reshape(n, -1), sw, hd.reshape(n, -1), rp, rr.reshape(n, -1)], 1).astype('<f4').tobytes())
    json.dump(dict(frames=n, bones=len(BONES), robot=RO, **info), open(f'{OUT}/{name}.json', 'w')); print(name, n, 'frames', round(n / FPS, 2), 's', worst)


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True); n = len(SF) - 1; zero = (np.array([0, RJ0 := .97, 2.05]), UPRIGHT); write('stance', [stand(i / FPS, np.zeros(3)) for i in range(n + 1)], [zero] * (n + 1), dict(root=[0, 0, 0], loop=True))
    for path in sys.argv[3:]:
        path, _, ver = path.partition('@'); q = pickle.load(open(path, 'rb')); clip = clipn(path); H_ = q['HND']; tr = Track(q); bot = Bot(readrobot(clip)) if 'robot' in H_ else None; k = np.array(H_['time'], float); k0 = k; F0 = PchipInterpolator(k[:, 0], k[:, 1]); to = robot_at = lambda x: x; blows = []
        if ver: k, to, robot_at, blows = unheld(k, H_['hits'], ver == 'c', H_.get('flow', ()))
        F = PchipInterpolator(k[:, 0], k[:, 1]); rz = H_['robot']['stand']; still = (np.array([0, .97, rz]), UPRIGHT); base = {s: np.array(SF[0]['pos'][IX['toe' + s]]) for s in 'LR'}
        def her(t):
            c = tr.controls(float(F(min(t, k[-1, 0]))))
            if ver == 'b' and (lag := max([DRAG['most'] * soft((t - h + .012) / DRAG['rise']) * (1 - soft((t - h + .012 - DRAG['rise']) / DRAG['fall'])) for h, _ in blows])) > 1e-5:
                at = lambda w: tr.controls(float(F(min(t - lag * w, k[-1, 0])))); z = at(1); c['grip'] = z['grip'] - z['pel'] + c['pel']; c['blade'], c['edge'] = z['blade'], z['edge']
                for w, names in ((DRAG['spine'], ('spine',)), (DRAG['chest'], ('chest', 'clavL', 'clavR'))): y = at(w); c['rot'] = dict(c['rot'], **{b: y['rot'][b] for b in names})
            if t < .15: b = stand(0, np.zeros(3)); w = soft(t / .15); d = mix(b, c, w); d['ball'], d['foot'], d['down'] = c['ball'], {s: mixrot(b['foot'][s], c['foot'][s], w) for s in 'LR'}, c['down']; c = d
            return c
        A = H_['robot'].get('answer'); A = PchipInterpolator(*np.array(A, float).T) if A else (lambda f: f); first = H_['robot'].get('start', H_['robot']['frames'][0]); th = H_['robot'].get('thrown')
        far = Zv * H_['robot'].get('shift', 0); moved = lambda q_: (q_[0] + far, q_[1])
        if ver == 'c':
            H_['robot']['jolt'] = [[a, b * 2.2, c * 2.2] for a, b, c in H_['robot'].get('jolt', [])] + [[h['t'], *{'kick': (18, 0), 'thrust': (-16, 0)}[h['kind']]] for h in H_['hits'] if h['kind'] in ('kick', 'thrust')]
            if th: th.update(back=th['back'] * 1.3, up=th['up'] * 1.3)
        def its(t):
            t = float(robot_at(t)); f = float(F0(min(t, k0[-1, 0])))
            if f < first: return still
            T, r = rise(still, moved(bot(float(A(f)))), min(1, (f - first) / .8)); T = T.copy(); body = [b for b in RO if b[:-1] not in ('uarm', 'farm', 'hand')]; low = lowest(T, r, body if th and t > th['t'] else None); fly = 0
            if th and t > th['t']:          # lying, its body rests on the floor and an arm that would hang through is laid on it
                for s_ in 'LR':
                    arm = [RO.index(a + s_) for a in ('uarm', 'farm', 'hand')]; names = [RO[i] for i in arm]; d = r[arm[0]] @ np.array([0, -1., 0]); ax = np.cross(d, Y); ax = ax / max(1e-6, np.linalg.norm(ax)); turn = lambda g: np.array([R.from_rotvec(ax * g).as_matrix() @ m if i in arm else m for i, m in enumerate(r)])
                    if lowest(T, r, names) < low:
                        a_, b_ = 0., 1.4
                        for _ in range(9): g_ = (a_ + b_) / 2; a_, b_ = (g_, b_) if lowest(T, turn(g_), names) < low else (a_, g_)
                        r = turn(b_)
            if th and t > th['t']: u = (t - th['t']) / th['air']; T[2] += th['back'] * (1 - (1 - min(1, u / 1.25)) ** 2); v = (t - th['t'] - th['air']) / .16; fly = th['up'] * 4 * u * (1 - u) if u < 1 else th['bounce'] * 4 * v * (1 - v) if v < 1 else 0
            if low < 0 or (th and t > th['t'] - .02): T[1] += fly - low          # its lowest point is on the floor, unless it flies
            if FL_ and t > FL_: T, r = flat(t, T, r)
            for h, a, yaw in H_['robot'].get('jolt', []):         # the blow itself: the trunk snaps away and comes back within a fifth of a second
                u = (t - h) / .04
                if u > 0: w = u * np.exp(1 - u); r = [(R.from_rotvec(X * np.radians(a) * w * q_ + Y * np.radians(yaw) * w * q_).as_matrix() @ m if (q_ := JOLT.get(b)) else m) for b, m in zip(RO, r)]
            return T, r
        FL_ = H_['robot'].get('lies')         # from here on it lies: flat on the floor, and an arm left standing in the air sinks down
        def flat(t, T, r):
            w = soft((t - FL_) / .1); r = np.array(r)
            for i, b in enumerate(RO):          # trunk, head and legs level out: a fallen machine lies along the floor, it does not hover in an arch
                if b[:-1] in ('uarm', 'farm', 'hand', 'foot'): continue
                d = r[i] @ np.array([0, -1. if b[:-1] in ('thigh', 'shin') else 1., 0]); g = nrm(d * np.array([1, .12, 1])); ax_ = np.cross(d, g); v = np.linalg.norm(ax_)
                if v > 1e-4: r[i] = R.from_rotvec(ax_ / v * np.arcsin(min(1, v)) * w).as_matrix() @ r[i]
            body = [b for b in RO if b[:-1] not in ('uarm', 'farm', 'hand')]; low = lowest(T, r, body); T = T.copy(); T[1] -= low * w; low *= 1 - w
            for s_ in 'LR':
                arm_ = [RO.index(a + s_) for a in ('uarm', 'farm', 'hand')]; names = [RO[i] for i in arm_]; d = r[arm_[1]] @ np.array([0, -1., 0]) + r[arm_[0]] @ np.array([0, -1., 0]); up = lowest(T, r, names) < low; ax_ = np.cross(d, Y); ax_ = ax_ / max(1e-6, np.linalg.norm(ax_)) * (1 if up else -1); turn = lambda g: np.array([R.from_rotvec(ax_ * g).as_matrix() @ m if i in arm_ else m for i, m in enumerate(r)]); a_, b_ = 0., 1.9
                for _ in range(9): g_ = (a_ + b_) / 2; hit = lowest(T, turn(g_), names) < low; a_, b_ = (g_, b_) if hit == up else (a_, g_)
                r = turn(b_ * w if up else a_ * soft((t - FL_ - .05) / .4))
            return T, r
        for name, e in H_['play'].items():
            if ver: e = dict(e, until=to(e['until']))
            N0 = int(round(e.get('from', 0) * FPS)); N = int(round(e['until'] * FPS)); root = np.array([0, 0, e['root']]); C = [her(i / FPS) for i in range(N + 1)]; B = [its(i / FPS) for i in range(N + 1)]; m = int(round(e['home'] * FPS)); bk = e.get('brake'); brake = lambda i: N / FPS + (bk * (1 - np.exp(-i / FPS / bk)) if bk else i / FPS); C += home(lambda i: her(brake(i)) if brake(i) < k[-1, 0] else tr.controls(k[-1, 1]),        # 'brake': what she was doing runs on for that moment only
                root, m, e['steps'], e.get('lift', .07), via=e.get('via'), carry=e.get('carry', False)); hold = e.get('follow', .35); end = its(N / FPS + hold)
            for i in range(1, m + 1):
                t = i / FPS
                if e.get('lies'): B.append(its(N / FPS + t))
                else: u = soft((t - hold * .5) / (m / FPS - hold * .5)); a = its(N / FPS + min(t, hold)); g = np.array([0, .97, a[0][2]]); B.append(rise(a, (g, UPRIGHT), u * .96))
            info = dict(root=[0, 0, e['root']], clip=clip, hits=[dict(h, t=to(h['t']) if h['kind'] != 'land' else float(brentq(lambda x: robot_at(x) - h['t'], 0, 9)) if ver else h['t']) for h in H_['hits'] if h['t'] <= N / FPS + (.3 if ver and name == clip else .02)], map=[round(float(F(min(i / FPS, k[-1, 0]))), 3) for i in range(len(C))], stops={s: round(to(t), 3) for s, t in H_.get('stops', {}).items()}, stand=rz, cam=H_['cam']); write((ver + '-' if ver else '') + name, C[N0:], B[N0:], dict(info, start=N0))
