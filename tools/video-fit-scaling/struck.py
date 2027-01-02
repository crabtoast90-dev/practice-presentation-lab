"""She is hit, in code, on her own skeleton: a light hit, a heavy one that drives her back a step, and one that throws her on her back. The robot swings; where and when its blade touches her is measured, and everything starts there.
python3 tools/video-fit-scaling/struck.py [light heavy fall]        then cloth.mjs for cloak and hair"""
import inspect
from react import *
# ---- her pose, with a left hand that may let go of the sword
def held(c, s, grip, bl):
    p = grip + bl * fit.HOLD[s]
    if s == 'L' and c.get('free', 0) > 1e-4: w = soft(c['free']); return p * (1 - w) + c['bar'][0] * w, aim_(bl, nrm(c['bar'][1]), w)
    return p, bl
src = inspect.getsource(fit.pose)
for a, b in (("hold = grip + bl * HOLD[s]; sh =", "hold, bs = held(c, s, grip, bl); sh ="), ("arm(sh, hold, bl, pole,", "arm(sh, hold, bs, pole,"), ("(arms[s][0], grip + bl * HOLD[s], bl, c['elbow'][s] - (arms[s][0] + grip + bl * HOLD[s]) / 2)", "(arms[s][0], *held(c, s, grip, bl), c['elbow'][s] - (arms[s][0] + held(c, s, grip, bl)[0]) / 2)"), ("o = [max(0, arms[s][5]) for s in 'LR']", "o = [0 if s == 'L' and c.get('free', 0) > .02 else max(0, arms[s][5]) for s in 'LR']"), ("b = bl - f * (bl @ f)", "bs = held(c, s, grip, bl)[1]; b = bs - f * (bs @ f)"), ("hands[s] = (grip + bl * HOLD[s], hr)", "hands[s] = (held(c, s, grip, bl)[0], hr)")):
    assert src.count(a) == 1, a; src = src.replace(a, b)
fit.held, fit.aim_ = held, aim_; exec(src, fit.__dict__); bake.pose = pose = fit.pose
# ---- her springs: what is added to her resting stance
HS = dict(px=(2.2, .8), py=(3., .7), pz=(2.2, .85), pel=(2.6, .7), spine=(3.2, .6), chest=(3.2, .5), neck=(3.8, .5), head=(4., .45), g=(3., .5), b=(2.7, .42), l=(3., .6), free=(4., 1.), hip=(2.6, .65), kn=(2.8, .65), ft=(4., .8), lay=(3.4, .95))
HN = ['px', 'py', 'pz'] + [b + a for b in ('pel', 'spine', 'chest', 'neck', 'head') for a in 'xyz'] + ['gx', 'gy', 'gz', 'bx', 'by', 'bz', 'lx', 'ly', 'lz', 'free', 'lay'] + [a + s + k for s in 'LR' for a, ks in (('hip', 'xz'), ('kn', 'x'), ('ft', 'x')) for k in ks]; HX = {n: i for i, n in enumerate(HN)}
METRE = {'px', 'py', 'pz', 'gx', 'gy', 'gz', 'lx', 'ly', 'lz', 'free', 'lay'}; hk = lambda n: n if n in HS else next(k for k in sorted(HS, key=len, reverse=True) if n.startswith(k))
HER = (HN, HX, np.array([HS[hk(n)][0] * 2 * np.pi for n in HN]), np.array([HS[hk(n)][1] for n in HN]), np.array([1. if n in METRE else np.pi / 180 for n in HN]))
REL = ('spine', 'pelvis'), ('chest', 'spine'), ('neck', 'chest'), ('head', 'neck'), ('clavL', 'chest'), ('clavR', 'chest'); HR = fit.rest
# what of her may not go under the floor: bone, offset, thickness
TRUNK = [('pelvis', (0, -.02, -.02), .115), ('chest', (0, .08, -.02), .125), ('head', (0, .08, -.02), .10)]


def flat(sh, lay):
    """Where her arms come to rest, seen from her shoulders, so they travel with her as she slides: out to the sides and a little towards her feet, elbows down, thumbs outward as a limp arm lies."""
    o = dict(lay, elbow={})
    for s, k in (('L', 'left'), ('R', 'grip')):
        d = nrm(np.array(lay['out'][s], float)); wy = max(.06, sh[s][1] - .34); sag = lay['sag'][s]; far = np.sqrt(fit.UP_ ** 2 - sag ** 2) + np.sqrt(fit.LO_ ** 2 - sag ** 2)          # as straight as it takes for the elbow to touch the floor, and always the same: once down, an arm keeps its shape
        h = sh[s] + d * np.sqrt(max(.01, far ** 2 - (sh[s][1] - wy) ** 2)); h[1] = wy; o['elbow'][s] = (sh[s] + h) / 2 - Y * .3; o[k] = h + d * float(np.linalg.norm(fit.FIST)) * .95
    return o


def her_pose(c, t, base, steps, air=0., T=None, lay=None):
    g = lambda n: c[HX[n]]; tr = lambda b: ry(g(b + 'y')) @ rx(g(b + 'x')) @ rz(g(b + 'z')); r0 = base['rot']; r = {'pelvis': tr('pel') @ r0['pelvis']}; pel = (base['pel'] + [g('px'), g('py'), g('pz')]) if T is None else T; p = {'pelvis': pel}
    for b, q in REL: r[b] = r[q] @ ((tr(b) if b[:4] != 'clav' else np.eye(3)) @ (r0[q].T @ r0[b])); p[b] = p[q] + r[q] @ (HR[b] - HR[q])
    ch0 = base['chest']; loc = lambda x: r['chest'] @ (r0['chest'].T @ (x - ch0)) + p['chest']; way = lambda d: r['chest'] @ tr('b') @ (r0['chest'].T @ d); off = r['chest'] @ np.array([g('gx'), g('gy'), g('gz')]); q = dict(base, pel=pel, rot=r, grip=loc(base['grip']) + off, blade=way(base['blade']), edge=way(base['edge']), elbow={s: loc(base['elbow'][s]) + off * .5 for s in 'LR'})
    sh = p['clavL'] + r['clavL'] @ (HR['uarmL'] - HR['clavL']); bar = sh + r['chest'] @ np.array([.16 + g('lx'), -.30 + g('ly'), .20 + g('lz')]); q['free'] = float(np.clip(g('free'), 0, 1)); bd = r['chest'] @ nrm(np.array([-.25, .55, .8]))
    if lay is not None and g('lay') > 1e-3:          # lying: both hands drop to the floor beside her, the sword still in the right one
        lay = flat({s: p['clav' + s] + r['clav' + s] @ (HR['uarm' + s] - HR['clav' + s]) for s in 'LR'}, lay); w = float(np.clip(g('lay'), 0, 1)); q['grip'] = q['grip'] * (1 - w) + lay['grip'] * w; q['blade'] = aim_(nrm(q['blade']), nrm(lay['blade']), w); q['edge'] = nrm(q['edge'] * (1 - w) + np.array(lay['edge']) * w); bar = bar * (1 - w) + lay['left'] * w; bd = aim_(bd, nrm(lay['bar']), w); q['elbow'] = {s: q['elbow'][s] * (1 - w) + np.array(lay['elbow'][s]) * w for s in 'LR'}
    d = bar - sh; l = np.linalg.norm(d); bar = sh + d * min(1, (.50 + .14 * float(np.clip(g('lay'), 0, 1))) / max(l, 1e-6)); q['bar'] = (bar, bd)
    if q['grip'][1] < .05: q['grip'] = q['grip'] * [1, 0, 1] + Y * .05
    ty = q['grip'][1] + nrm(q['blade'])[1] * 1.1
    if ty < .03: b = nrm(q['blade']); b = b * [1, 0, 1]; b = nrm(b) * np.sqrt(max(0, 1 - ((.03 - q['grip'][1]) / 1.1) ** 2)); b[1] = (.03 - q['grip'][1]) / 1.1; q['blade'] = b
    ball, foot, down = {}, {}, {}
    for s in 'LR':
        b = base['ball'][s].copy(); f = base['foot'][s]; dn = 1.; yaw = 0.
        for (k_, a, e, dx, dz, tu, h) in steps:
            if k_ != s or t < a: continue
            u = min(1, (t - a) / (e - a)); w = soft(u); b = b * (1 - w) + (base['ball'][s] + [dx, 0, dz]) * w; yaw = yaw * (1 - w) + tu * w
            if u < 1: b = b + Y * h * np.sin(np.pi * u); dn = 1 - np.sin(np.pi * u)
        f = ry(np.radians(yaw)) @ f @ rx(g('ft' + s + 'x') if air < 1 else 0.); ball[s], foot[s], down[s] = b, f, dn
    q['knee'] = {s: base['knee'][s] + (pel - base['pel']) * .5 + (ball[s] - base['ball'][s]) * .5 + r['pelvis'] @ Zv * .1 for s in 'LR'}
    if air > 0:
        w = soft(air); kn_ = {}
        for s, k in (('L', 1), ('R', -1)):
            h = pel + r['pelvis'] @ (HR['thigh' + s] - HR['pelvis']); m = r['pelvis'] @ rz(k * g('hip' + s + 'z')) @ rx(-g('hip' + s + 'x')); kn = h + m @ (HR['shin' + s] - HR['thigh' + s]); m2 = m @ rx(g('kn' + s + 'x')); an = kn + m2 @ (HR['foot' + s] - HR['shin' + s]); mf = m2 @ rx(g('ft' + s + 'x')); bl_ = an + mf @ (HR['toe' + s] - HR['foot' + s])
            for _ in range(20):          # a leg that would go through the floor is lifted from the hip
                lo = min(kn[1] - .055, an[1] - .05, bl_[1] - .02)
                if lo >= 0: break
                side = nrm(np.cross(an - h, Y) + 1e-9); z = R.from_rotvec(side * max(.01, -lo / .8)).as_matrix(); kn, an, bl_ = h + z @ (kn - h), h + z @ (an - h), h + z @ (bl_ - h); mf = z @ mf
            ball[s] = ball[s] * (1 - w) + bl_ * w; foot[s] = mixrot(foot[s], mf, w); kn_[s] = kn + (kn - (h + an) / 2) * 1.; q['knee'][s] = q['knee'][s] * (1 - w) + kn_[s] * w; down[s] *= 1 - w
    q['ball'], q['foot'], q['down'] = ball, foot, down
    q['low'] = min((p[b] + r[b] @ np.array(o))[1] - th for b, o, th in TRUNK); return q


def play_her(n, base, keys, kicks, steps, fall=None, lay=None, limp={}):
    C = series(n, keys, kicks, limp, HER); out = []; T = v = land = None
    for f in range(n):
        t = f / FPS
        if not fall or t < fall['t']: q = her_pose(C[f], t, base, steps); out.append(q); T = q['pel']; continue
        if v is None: v = np.array([fall.get('vx', 0), fall['vy'], fall['vz']], float)
        v[1] -= G / FPS; T = T + v / FPS; air = min(1., (t - fall['t']) / fall.get('let', .14)); q = her_pose(C[f], t, base, steps, max(air, .02), T, lay)
        if q['low'] < 0:
            T = T - Y * q['low']
            if land is None: land = t; v[1] = fall.get('bounce', .15) * abs(v[1])
            elif v[1] < 0: v[1] = 0.
            s = abs(v[2]); v[2] *= max(0., s - fall.get('slide', 9.) / FPS) / max(s, 1e-6); v[0] *= .8; q = her_pose(C[f], t, base, steps, max(air, .02), T, lay)
        out.append(q)
    if lay:          # an elbow that would go into the floor is turned out of it, beginning a few pictures early so that it never jumps
        up = {s: np.zeros(n) for s in 'LR'}; turned = lambda q, u: dict(q, elbow={s: q['elbow'][s] + np.array([.25 * (1 if s == 'L' else -1), .5, -.5]) * u[s] for s in 'LR'})
        for f, q in enumerate(out):
            for s in 'LR':
                while up[s][f] < 1.2 and pose(turned(q, {k: up[k][f] for k in 'LR'}))[0][IX['farm' + s]][1] < .058: up[s][f] += .05
        k = 7; hill = np.hanning(2 * k + 3)[1:-1]; hill /= hill.sum()
        for s in 'LR': u = np.pad(up[s], 2 * k, mode='edge'); u = np.array([u[i - k:i + k + 1].max() for i in range(k, len(u) - k)]); up[s] = np.convolve(u, hill, 'valid')
        out = [turned(q, {s: up[s][f] for s in 'LR'}) for f, q in enumerate(out)]
    return out, land


# ---- the robot's sword: in its right hand, a metre from the fist
SWORD = 1.0; GRIP_ = np.array([0, -.085, .012]); TILT_ = np.radians(38)
def rblade(T, r):
    i = JX['handR']; p = T + rchain(r)[i]; m = r[i] @ rx(TILT_); return p + r[i] @ GRIP_, np.stack([-m[:, 1], m[:, 2], np.cross(-m[:, 1], m[:, 2])], 1)
def quick(f=1.): return (NAMES, NX, np.array([{'sh': 3.9, 'el': 4.4, 'ha': 4.2, 'chest': 4.6, 'belly': 4.6, 'pel': 4., 'neck': 4., 'head': 4.}.get(kind(n), SPEED[kind(n)][0]) * f * 2 * np.pi for n in NAMES]), np.array([.78 if kind(n) in ('sh', 'el', 'ha', 'chest', 'belly') else .8 for n in NAMES]), DEG)
def between(a, b, c, d):
    u, v = np.meshgrid(np.linspace(.15, 1, 24), np.linspace(0, 1, 12)); x = a + (b - a) * u[..., None]; y = c + (d - c) * v[..., None]; e = np.linalg.norm(x - y, axis=-1); i = np.unravel_index(e.argmin(), e.shape); return float(e[i]), x[i]
def touch(B, base, after):
    """First moment the robot's blade is at her body (trunk, or the left upper arm), with the place and the way it was going."""
    P = pose(base)[0]; g = lambda n: P[IX[n]]; parts = [(g('spine'), g('neck'), .145), (g('uarmL'), g('farmL'), .07), (g('uarmL'), g('uarmR'), .085), (g('neck'), g('head') + Y * .12, .09)]; S = [rblade(*b) for b in B]
    for f in range(int(after * FPS), len(B)):
        k, m = S[f]
        for a, b, rad in parts:
            d, at = between(k, k + m[:, 1] * SWORD, a, b)
            if d < rad + .012: u = np.linalg.norm(at - k); k0, m0 = S[f - 1]; return f / FPS, at, nrm(at - (k0 + m0[:, 1] * u))
    return None


REST = dict(shRx=6, shRz=9, elRx=14, haRx=4, shLx=4, shLz=7, elLx=14)          # the robot waits with the sword held low before it
LATE = .12
def start(d):          # raised in two stages, then everything after it
    up = d[0][1]; half = {k: REST.get(k, 0) + (q - REST.get(k, 0)) * .45 for k, q in up.items()}; return [(-1., dict(REST)), (.0, half), (.11, up), *((t + LATE, q) for t, q in d[1:])]
def later(steps): return [(f, a + LATE, b + LATE, *z) for f, a, b, *z in steps]
def light(hit=None):
    """A quick cut from above on her left shoulder."""
    k = start([(.06, dict(chesty=-40, bellyy=-14, pely=-10, shRx=-104, shRz=64, elRx=64, haRx=-6, shLx=-34, elLx=40, shLz=16, pz=-.10, py=-.05, pelx=4)), (.20, dict(pz=-.80, py=-.10)), (.36, dict(chesty=0, bellyy=2, pely=4, chestx=16, bellyx=8, shRx=-62, shRz=30, elRx=12, haRx=34, shLx=26, shLz=26, neckx=-8)), (.50, dict(shRx=-36, shRz=-34, chesty=34, bellyy=14, chestx=18, elRx=22, haRx=22)), (.72, dict(chesty=0, bellyy=0, pely=0, chestx=0, bellyx=0, neckx=0, pelx=0, pz=0, py=0, **REST))])
    kick = [(hit, dict(shRx=-300, chesty=-130, haRx=-260, elRx=160))] if hit else []; return dict(home=2.05, keys=k, kicks=kick, steps=later([('L', .12, .38, .02, -.92, 0, .08), ('R', .30, .50, -.02, -.36, 0, .05), ('L', .72, .98, 0, 0, 0, .07), ('R', .90, 1.12, 0, 0, 0, .05)]), set_=quick())
def heavy(hit=None):
    """A wide level swing with the whole body behind it."""
    k = start([(.06, dict(chesty=-58, bellyy=-22, pely=-20, shRx=-58, shRz=78, elRx=50, haRx=14, shLx=-46, elLx=46, shLz=10, pz=-.04, py=-.10, chestz=-6)), (.30, dict(pz=-.86, py=-.15)), (.48, dict(chesty=22, bellyy=12, pely=16, chestx=12, shRx=-68, shRz=16, elRx=8, haRx=46, shLx=30, shLz=40)), (.68, dict(chesty=38, bellyy=18, pely=20, shRx=-60, shRz=-8, elRx=14, haRx=34)), (.78, dict(chesty=0, bellyy=0, pely=0, chestx=0, chestz=0, pz=0, py=0, **REST))])
    kick = [(hit, dict(shRz=130, chesty=-120, haRx=-120))] if hit else []; return dict(home=2.05, keys=k, kicks=kick, steps=later([('L', .20, .50, .03, -1.0, 0, .09), ('R', .42, .64, -.03, -.40, 0, .05), ('L', .78, 1.06, 0, 0, 0, .07), ('R', .98, 1.22, 0, 0, 0, .05)]), set_=quick())
def over(hit=None):
    """Both feet into it, straight down from over its head."""
    k = start([(.06, dict(chesty=-16, chestx=-16, bellyx=-8, shRx=-170, shRz=16, elRx=62, haRx=-8, shLx=-120, shLz=14, elLx=50, pz=.04, py=-.08)), (.30, dict(pz=-.88, py=-.15)), (.48, dict(chesty=22, chestx=20, bellyx=10, pelx=6, shRx=-92, shRz=-2, elRx=8, haRx=30, shLx=-20, shLz=24, elLx=24, neckx=-14)), (.66, dict(shRx=-66, haRx=26)), (1.20, dict(chesty=0, chestx=0, bellyx=0, pelx=0, neckx=0, pz=0, py=0, **REST))])
    kick = [(hit, dict(shRx=-170, haRx=-160, chestx=-80))] if hit else []; return dict(home=2.05, keys=k, kicks=kick, steps=later([('L', .20, .50, .03, -1.02, 0, .10), ('R', .42, .64, -.02, -.42, 0, .05), ('L', 1.2, 1.5, 0, 0, 0, .07), ('R', 1.44, 1.7, 0, 0, 0, .05)]), set_=quick())


def hpush(t, late=.032, **parts):
    order = dict(chest=0, spine=.3, g=.5, b=.6, pel=.9, px=.7, py=.9, pz=.7, neck=1.1, head=1.4, l=1., free=0, lay=0, hip=1, kn=1, ft=1); d = {}
    for k, q in parts.items(): d.setdefault(round(t + late * order[hk(k)], 4), {})[k] = q
    return list(d.items())
def h_light(t, at, way):          # shoulder knocked back, trunk and head follow, the blade dips, weight on the back foot; back in the stance within half a second
    zero = {k: 0 for k in ('px', 'py', 'pz', 'chestx', 'chesty', 'chestz', 'spinex', 'spinez', 'pelz', 'pely', 'pelx', 'neckx', 'headx', 'heady', 'headz', 'gx', 'gy', 'gz', 'bx', 'by', 'bz')}
    keys = [(t, dict(pz=-.17, py=-.10, px=-.07, pely=10, chesty=26, chestx=2, chestz=15, spinez=9, neckx=6, headx=8, gy=-.05, bx=-14, bz=34)), (t + .24, zero)]
    kicks = hpush(t - .012, late=.018, chesty=760, chestz=520, chestx=-300, spinez=260, pely=120, px=-.7, pz=-1.7, py=-.5, neckx=-150, headx=-260, heady=-170, headz=220, gy=-.7, gz=-.4, bx=-60, bz=480)
    return dict(keys=keys, kicks=kicks, steps=[('R', t + .03, t + .19, -.08, -.24, -8, .05), ('R', t + .44, t + .66, 0, 0, 0, .05)]), t + 1.05, 0.
def h_heavy(t, at, way):          # folded over the blow and driven back a step: back foot first, then the front one; the left hand leaves the sword to catch her balance
    B = -.68; zero = {k: 0 for k in ('px', 'py', 'chestx', 'chesty', 'chestz', 'spinex', 'spiney', 'spinez', 'pelx', 'pelz', 'pely', 'neckx', 'headx', 'heady', 'headz', 'gx', 'gy', 'gz', 'bx', 'by', 'bz')}
    keys = [(t, dict(px=-.12, pz=B * .8, py=-.13, chesty=30, chestx=7, chestz=19, spinex=6, spinez=13, pelx=3, pelz=5, neckx=2, headx=2, headz=8, gx=-.10, gy=-.12, gz=-.02, bx=12, bz=70, by=-34, free=1, lx=.16, ly=.04, lz=.06)), (t + .16, dict(lx=.20, ly=-.10, lz=.16)), (t + .28, dict(px=-.02, pz=B, py=-.08, chesty=4, chestx=9, chestz=2, spinex=6, spinez=0, neckx=-8, headx=-8, headz=0, bx=10, bz=34, by=-16, gy=-.07, lx=.06, ly=.02)), (t + .52, dict(zero, pz=B, free=0, lx=0, ly=0, lz=0))]
    kicks = hpush(t, chesty=420, chestz=380, chestx=60, spinez=220, spinex=40, pz=-2.9, px=-.9, py=-.8, pelz=90, neckx=-220, headx=-260, headz=340, heady=-160, gx=-.8, gy=-.7, bx=80, bz=700, by=-300)
    return dict(keys=keys, kicks=kicks, steps=[('R', t + .04, t + .22, -.10, B - .06, -10, .07), ('L', t + .20, t + .42, .03, B + .04, 6, .07), ('R', t + .50, t + .70, 0, B, 0, .05), ('L', t + .72, t + .88, 0, B, 0, .03)]), t + 1.35, B
def h_fall(t, at, way):          # bent back over her heels, off her feet, flat on her back; the sword arm drops beside her
    keys = [(t, dict(pz=-.20, py=-.10, chestx=-20, spinex=-12, neckx=-4, headx=-10, chesty=10, pelx=-16, gy=.12, gz=-.04, bx=-30, bz=-20, free=1, lx=.20, ly=.34, lz=.16, hipLx=20, hipRx=6, knLx=24, knRx=34)), (t + .09, dict(pelx=-62, pely=8, spinex=14, chestx=12, neckx=16, headx=14, chesty=0, hipLx=66, hipRx=46, knLx=52, knRx=60, ftLx=20, ftRx=24, hipLz=8, hipRz=12, lay=.25)), (t + .17, dict(lay=1)), (t + .25, dict(pelx=-88)), (t + .32, dict(lay=1, pelx=-88, spinex=0, chestx=0, neckx=6, headx=2, heady=-16, hipLx=18, knLx=34, hipRx=2, knRx=6, hipLz=6, hipRz=16, ftLx=8, ftRx=26))]
    kicks = hpush(t, late=.02, chestx=-380, spinex=-120, chesty=90, headx=-320, neckx=220, pelx=-170, pz=-1.0, gy=.8, gz=-.3, bx=-260, lx=1., ly=1.6) + hpush(t + .42, late=.02, chestx=110, neckx=150, headx=-220, hipLx=150, hipRx=190, knLx=120)
    return dict(keys=keys, kicks=kicks, steps=[('R', t + .03, t + .13, -.03, -.16, 0, .03)], fall=dict(t=t + .07, vy=.8, vz=-3.3, slide=10., bounce=.24, let=.14), limp={'pel': (t + .06, 1.75, .85), 'hip': (t + .1, 2., .7)}), t + 1.25, None
KINDS = dict(light=(light, h_light, 'cut', .40), heavy=(heavy, h_heavy, 'cut', .56), fall=(over, h_fall, 'cut', .56))


if __name__ == '__main__':
    base = read('stance')[1][0]; base['chest'] = pose(base)[0][IX['chest']]; base.pop('hold', None)
    for name in sys.argv[1:] or KINDS:
        swing, react, kind_, after = KINDS[name]; B, _ = play_robot(150, **swing()); hit = touch(B, base, after)
        if not hit: k = min(((between(*(lambda q: (q[0], q[0] + q[1][:, 1]))(rblade(*b)), base['chest'] - Y * .1, base['chest'] + Y * .3)[0], i) for i, b in enumerate(B))); print(name, 'never touches her; nearest', k); continue
        t, at, way = hit; spec, end, root = react(t, at, way); n = int(round(end * FPS)) + 1
        if root is not None: n = max(n, 100)
        B, _ = play_robot(n, **swing(t)); lay = None
        if name == 'fall': lay = dict(out=dict(L=[.80, 0, .60], R=[-.86, 0, .50]), blade=[-.55, 0, -.83], edge=[.83, 0, -.55], bar=[.60, .05, -.80], sag=dict(L=.075, R=.035))
        C, land = play_her(n, base, lay=lay, **spec)
        if root is not None:          # the last quarter of a second settles exactly into the stance
            m = 16; s1 = dict(base, pel=base['pel'] + Zv * root, grip=base['grip'] + Zv * root, **{k: {s: base[k][s] + Zv * root for s in 'LR'} for k in ('elbow', 'knee', 'ball')})
            for i in range(m + 1): w = soft(i / m); c = C[n - 1 - m + i]; free, bar = c.get('free', 0), c['bar']; C[n - 1 - m + i] = dict(mix(c, s1, w), free=free * (1 - w), bar=bar)
        hits = [dict(t=t, kind=kind_, at=at.round(3).tolist(), dir=way.round(3).tolist(), shake={'light': .6, 'heavy': 1.2, 'fall': 1.5}[name])] + ([dict(t=land, kind='land', at=[0, .02, float(C[-1]['pel'][2] - .3)], dir=[0, 1, 0])] if land else [])
        save('h-' + name, C, B, dict(root=[0, 0, root or float(0)], hits=hits, rsword=[[*np.round(p, 4).tolist(), *R.from_matrix(m).as_quat().round(4).tolist()] for p, m in (rblade(*b) for b in B)], reach=SWORD, lies=root is None, robotHome=True, stand=2.05)); print('  touched at', round(t, 3), at.round(2), 'going', way.round(2), 'lands', land)
