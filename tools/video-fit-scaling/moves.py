"""Finished moves as a library: read one back as controls (hips, trunk, grip, blade, elbows, feet), change it, put it on any body with the same bone names, write it for the page.
Everything about her skeleton, wrists and knees is the tool of the fitted video (tools/swordswoman-video-fit), used as it is; only what differs per body is set here."""
import sys, os, json
_argv = sys.argv; sys.path.insert(0, 'tools/swordswoman-video-fit'); WORK = os.environ.get('WORK', '/tmp/vfs'); os.makedirs(WORK, exist_ok=True)
if not os.path.exists(WORK + '/stance.json'): os.system(f'node tools/swordswoman-video-fit/stance.mjs {WORK}/stance.json')
sys.argv = ['bake', WORK + '/stance.json', WORK]; import fit, bake; from bake import *; sys.argv = _argv
OLD, NEW = 'public/swordswoman-video-fit/', 'public/video-fit-scaling/'; NB = len(BONES)
HERS = dict(rest=dict(fit.rest), L=(fit.UP_, fit.LO_, fit.TH_, fit.SH_), FIST=fit.FIST.copy(), HOLD=dict(fit.HOLD), sole=.022)


def use(b):
    """From here on every pose is built on this body."""
    fit.rest.clear(); fit.rest.update(b['rest']); fit.UP_, fit.LO_, fit.TH_, fit.SH_ = b['L']; fit.FIST[:] = b['FIST']; fit.HOLD.clear(); fit.HOLD.update(b['HOLD']); use.sole = b['sole']
    for s in 'LR':
        for a, c, f in (('uarm', 'farm', Zv), ('farm', 'hand', Zv), ('thigh', 'shin', -Zv), ('shin', 'foot', -Zv)): d = nrm(b['rest'][c + s] - b['rest'][a + s]); fit.RF[a + s] = frame_(d, np.cross(d, f))
def knight():
    I = json.load(open(NEW + 'knight.json')); r = {n: np.array(p) for n, p in zip(I['bones'], I['rest'])}; l = lambda a, b: np.linalg.norm(r[a] - r[b])
    return dict(rest=r, L=(l('uarmL', 'farmL'), l('farmL', 'handL'), l('thighL', 'shinL'), l('shinL', 'footL')), FIST=np.array([np.linalg.norm(np.array(I['fists']['L'][0]) - r['handL']), 0, 0]), HOLD=dict(R=.055, L=-.115), sole=.046)
use.sole = .022


def read(name, folder=OLD):
    m = json.load(open(folder + name + '.json')); a = np.fromfile(folder + name + '.bin', '<f4', m['frames'] * m['width']).reshape(m['frames'], -1).astype(float); n = m['frames']; C = []; BT = []
    pos = a[:, :NB * 3].reshape(n, NB, 3); rot = R.from_quat(a[:, NB * 3:NB * 7].reshape(-1, 4)).as_matrix().reshape(n, NB, 3, 3); o = NB * 7; sq = R.from_quat(a[:, o + 3:o + 7]).as_matrix()
    for i in range(n):
        g = lambda b: pos[i, IX[b]]; q = rot[i]; C.append(dict(pel=g('pelvis'), rot={b: q[IX[b]] for b in ('pelvis', 'spine', 'chest', 'neck', 'head', 'clavL', 'clavR')}, grip=a[i, o:o + 3], blade=sq[i, :, 1], edge=sq[i, :, 0], elbow={s: g('farm' + s) for s in 'LR'}, knee={s: g('shin' + s) for s in 'LR'}, ball={s: g('toe' + s) for s in 'LR'}, foot={s: q[IX['foot' + s]] for s in 'LR'}, down={s: float(soft((.06 - g('toe' + s)[1]) / .03)) for s in 'LR'}))
    o += 21; rr = R.from_quat(a[:, o + 3:o + 3 + len(RO) * 4].reshape(-1, 4)).as_matrix().reshape(n, len(RO), 3, 3); return m, C, [(a[i, o:o + 3], rr[i]) for i in range(n)]


def at(C, t):
    """The controls at any moment between two pictures."""
    f = float(np.clip(t * FPS, 0, len(C) - 1)); i = min(len(C) - 2, int(f)); return mix(C[i], C[i + 1], f - i)


def save(name, C, B, info, folder=None):
    bake.write(name, C, B, info)
