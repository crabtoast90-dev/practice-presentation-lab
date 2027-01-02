"""A blade that passes through its own owner is led round: for a few pictures grip and blade swing aside by a smooth hill, as little as will do. Everything outside those pictures stays as it was, number for number; cloak and hair are worked out anew.
python3 tools/swordswoman-fight/past_body.py <finished file without .bin> <from s> <to s> [head=metres, a helmet with its crest] [knight]      e.g. public/video-fit-scaling/h-fall .80 1.15"""
import os; os.environ['OMP_NUM_THREADS'] = os.environ['OPENBLAS_NUM_THREADS'] = '1'
import sys, subprocess
F_, T0, T1 = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]); OPT = dict(a.split('=') for a in sys.argv[4:] if '=' in a); KN_ = 'knight' in sys.argv; NAME = os.path.basename(F_); DIR_ = os.path.dirname(F_) + '/'; os.environ['WORK'] = WORK_ = f'/tmp/past-{NAME}-{abs(hash(DIR_)) % 9999}'; os.makedirs(WORK_ + '/out', exist_ok=True); ARGS = sys.argv[1:]; sys.argv = sys.argv[:1]; sys.path[:0] = ['tools/video-fit-scaling', 'tools/swordswoman-fight']
from struck import *
import selfcut
from scipy.optimize import differential_evolution, minimize
TIP_ = 1.35 if KN_ else 1.10; K_ = 1.15 if KN_ else 1.08; A0, A1 = int(T0 * 60), int(T1 * 60) + 1; M = float(OPT.get('room', .035))
use(knight() if KN_ else HERS); m, C, B = read(NAME, DIR_); _, a, _ = selfcut.load(F_); P = a[:, :NB * 3].reshape(len(a), NB, 3); Q = a[:, NB * 3:NB * 7].reshape(len(a), NB, 4); A1 = min(A1, len(a) - 2)
for i, c in enumerate(C):          # where the left hand has let go of the sword, it is left where it was
    bl = nrm(c['blade']); g = a[i, NB * 7 + 7:NB * 7 + 10]
    if np.linalg.norm(g - c['grip'] - bl * fit.HOLD['L']) > .004: c['free'] = 1.; c['bar'] = (g, R.from_quat(a[i, NB * 7 + 10:NB * 7 + 14]).apply(Y))
N_ = A1 - A0 + 1; G0 = np.array([c['grip'] for c in C[A0:A1 + 1]]); D0 = nrm(np.array([c['blade'] for c in C[A0:A1 + 1]])); tt = np.arange(N_); SH = P[A0:A1 + 1][:, [IX['uarmR']] + ([IX['uarmL']] if not any(c.get('free') for c in C[A0:A1 + 1]) else [])]; LONG = (fit.UP_ + fit.LO_ + np.linalg.norm(fit.FIST)) * .99
# the body as thick lines, four times between two pictures
ks = []; sub = 2
for i in range(A0, A1):
    for u in np.arange(sub) / sub: q = Q[i] * (1 - u) + Q[i + 1] * np.sign((Q[i] * Q[i + 1]).sum(-1, keepdims=True)) * u; pp = P[i] * (1 - u) + P[i + 1] * u; q /= np.linalg.norm(q, axis=1, keepdims=True); d = selfcut.parts(pp, q, K_); d.update({'head': (pp[IX['head']] + R.from_quat(q[IX['head']]).apply((0, .02, -.03)), pp[IX['head']] + R.from_quat(q[IX['head']]).apply((0, .20, -.05)), float(OPT['head']))} if 'head' in OPT else {}); w = (pp[IX['uarmL']] - pp[IX['uarmR']]); d['wide'] = (pp[IX['uarmL']], pp[IX['uarmR']], .075 * K_); [d.update({'u' + s: (pp[IX['uarm' + s]], pp[IX['farm' + s]], .05), 'f' + s: (pp[IX['farm' + s]], pp[IX['farm' + s]] * .5 + pp[IX['hand' + s]] * .5, .04)}) for s in OPT.get('arms', '')]; ks.append(list(d.values()))
BA = np.array([[x[0] for x in k] for k in ks]); BB = np.array([[x[1] for x in k] for k in ks]); BR = np.array([x[2] for x in ks[0]]); V = np.linspace(0, 1, 6); BODY = BA[:, :, None] + (BB - BA)[:, :, None] * V[None, None, :, None]; U = np.linspace(.09, TIP_, 20); us = np.arange((A1 - A0) * sub) / sub; i0 = us.astype(int); fr = (us - i0)[:, None]
edge_ = np.minimum(1, np.minimum(tt, N_ - 1 - tt) / 4.) ; edge_ = edge_ ** 2 * (3 - 2 * edge_)
def hill(v): mid, w0, w1 = v[6:9]; u = tt - mid; return (np.exp(-.5 * (u / np.where(u < 0, w0, w1)) ** 2) * edge_)[:, None]
def moved(v):
    h = hill(v); g = G0 + h * v[:3]; d = D0 + h * v[3:6]; return g, d / np.linalg.norm(d, axis=1, keepdims=True)
def room(v):
    g, d = moved(v); g, d = g[i0] * (1 - fr) + g[i0 + 1] * fr, d[i0] * (1 - fr) + d[i0 + 1] * fr; L = g[:, None] + d[:, None] * U[None, :, None]; e = np.linalg.norm(L[:, None, :, None] - BODY[:, :, None], axis=-1).min((2, 3)) - BR; return e
V0 = np.linalg.norm(np.diff(G0 + D0 * TIP_, axis=0), axis=1)
def cost(v):
    g, d = moved(v); e = room(v); tip = g + d * TIP_; sp = np.linalg.norm(np.diff(tip, axis=0), axis=1); far = np.linalg.norm(g[:, None] - SH, axis=-1) - LONG; low = .05 - np.minimum(tip[:, 1], g[:, 1])
    return 400 * np.maximum(0, M - e).sum() / sub + 2.5 * np.linalg.norm(v[:3]) ** 2 * 6 + 1.2 * np.linalg.norm(v[3:6]) ** 2 + 300 * np.maximum(0, far).sum() + 100 * np.maximum(0, low).sum() + 6 * np.maximum(0, sp - V0 - .04).sum() + 8 * np.linalg.norm(np.diff(tip, 3, axis=0), axis=1).sum() * .3
n0 = room(np.r_[np.zeros(6), N_ / 2, 3, 3]); print(NAME, 'room before', n0.min().round(3)); lim = [(-.4, .4)] * 3 + [(-1.4, 1.4)] * 3 + [(N_ * .2, N_ * .8), (2, N_ / 3), (2, N_ / 3)]
res = min((minimize(cost, r.x, method='Powell', options=dict(maxiter=3)) for r in [differential_evolution(cost, lim, maxiter=int(OPT.get('iter', 60)), popsize=7, seed=s, polish=False, tol=1e-5) for s in (1,)]), key=lambda r: r.fun); v = res.x; print('grip', v[:3].round(2), 'blade', v[3:6].round(2), 'hill', v[6:].round(1), 'room', room(v).min().round(3), 'cost', round(res.fun, 2))
g, d = moved(v); D = list(C)
for k in range(N_):
    c = C[A0 + k]; b = d[k]; r, _ = R.align_vectors(b[None], D0[k][None]); e = r.apply(c['edge']); D[A0 + k] = dict(c, grip=g[k], blade=b, edge=e - b * (e @ b), elbow={s: c['elbow'][s] + (g[k] - G0[k]) * .5 for s in 'LR'})
save('new', D, B, {}); new = np.fromfile(WORK_ + '/new.raw', '<f4').reshape(len(D), -1).astype(float); nw = NB * 7 + 21; wt = np.array([soft((i - A0 + 1) / 4) * soft((A1 + 1 - i) / 4) for i in range(len(a))])[:, None]; x = a.copy(); y, o = new[:, :nw].copy(), a[:, :nw]; w = wt
y[:, :NB * 3] = o[:, :NB * 3] * (1 - w) + y[:, :NB * 3] * w
for k in [NB * 3 + 4 * b for b in range(NB)] + [NB * 7 + 3, NB * 7 + 10, NB * 7 + 17]: s = np.sign((o[:, k:k + 4] * y[:, k:k + 4]).sum(1, keepdims=True)); q = o[:, k:k + 4] * (1 - w) + y[:, k:k + 4] * s * w; y[:, k:k + 4] = q / np.linalg.norm(q, axis=1, keepdims=True)
for k in (NB * 7, NB * 7 + 7, NB * 7 + 14): y[:, k:k + 3] = o[:, k:k + 3] * (1 - w) + y[:, k:k + 3] * w
keep = w[:, 0] < 1e-6; y[keep] = o[keep]; x[:, :nw] = y; x[:, :m['width'] - 3].astype('<f4').tofile(f'{WORK_}/{NAME}.raw'); json.dump({k: q for k, q in m.items() if k not in ('width', 'cloth')}, open(f'{WORK_}/{NAME}.json', 'w'))
save('stance', *read('k-stance' if KN_ else 'stance', NEW if KN_ else OLD)[1:], dict(root=[0, 0, 0], loop=True))
subprocess.run(['node', 'tools/video-fit-scaling/cloth.mjs', WORK_, WORK_ + '/out/', NEW + 'knight.json' if KN_ else 'public/swordswoman/her.json', 'stance', NAME], check=True); os.system(f'cp {WORK_}/out/{NAME}.bin {WORK_}/out/{NAME}.json {DIR_}')
