"""Hangs the mesh made by forge.py on the joints of src/registry-operation/figure/rig.js.
   python3 tools/registry-operation/assemble.py kaya        writes public/registry-operation/figures/kaya.bin, kaya-far.bin and their .json, and puts her on list.json
Joints are read off the raw body with ruler.py (its own height is 1, floor 0, facing +Z, its left +X). The body is stretched limb by limb to the rig's own bone lengths.
Head, weapon, shoulder plates and extras are stiff: each belongs to one joint."""
import json, os, sys
import numpy as np
from PIL import Image
from scipy.sparse import coo_matrix
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from glb import load, tint, weld, islands, keep
from fit import FIT
v3 = lambda *a: np.array(a, float)
BONES = ['hips', 'spine', 'chest', 'head', 'sword', 'gunR', 'gunL'] + [n + s for n in ('uarm', 'farm', 'hand', 'paul', 'thigh', 'shin', 'foot', 'toe') for s in 'LR']; ix = {n: i for i, n in enumerate(BONES)}
RIG = dict(uarm=.30, farm=.30, thigh=.478, shin=.470, trunk=.572)      # metres between the rig's joints; trunk: hip joint to shoulder joint, straight up
smooth = lambda x: (lambda t: t * t * (3 - 2 * t))(np.clip(x, 0, 1)); unit = lambda a: a / np.linalg.norm(a)


def seg(P, a, b): d = b - a; t = np.clip((P - a) @ d / (d @ d), 0, 1); return np.linalg.norm(P - a - t[:, None] * d, axis=1)


def bind(o, X, Y, Z, s):
    """Source space to a joint's own space: turned into its axes and stretched along them."""
    M = np.eye(4); M[:3, :3] = np.diag(s) @ np.stack([X, Y, Z]); M[:3, 3] = -M[:3, :3] @ o; return M


def limb(a, b, fw, s, L): Y = unit(a - b); Z = unit(fw - Y * (fw @ Y)); return bind(a, np.cross(Y, Z), Y, Z, v3(s, L / np.linalg.norm(a - b), s))


def body(c, J):
    m = load(f'hero/registry-operation/raw-{c}-body.glb'); P = m['P']; P[:, 1] -= P[:, 1].min(); P /= P[:, 1].max()
    if J.get('flip'): P *= v3(-1, 1, -1); m['N'] *= v3(-1, 1, -1)
    if J.get('cut'): g = P[m['F']].mean(1); m = keep(m, ~J['cut'](g)); P = m['P']
    I = islands(m['F'], weld(P)); u, n = np.unique(I, return_counts=True); m = keep(m, np.isin(I, u[n > 40])); P = m['P']
    return dress(c, J, m)


def dress(c, J, m):
    """Weights and joint frames for a body mesh that is one tall and stands on 0."""
    P = m['P']; j = {n: {S: v3(*(J[n + S] if n + S in J else np.array(J[n]) * v3(1 if S == 'L' else -1, 1, 1))) for S in 'LR'} for n in ('shoulder', 'elbow', 'wrist', 'fist', 'hip', 'knee', 'ankle')}
    for S in 'LR':                                                                     # the back pictures showed toes too: what sticks out behind the heel is pressed in
        an = j['ankle'][S]; f = (P[:, 1] < an[1] * 1.15) & (P[:, 0] * an[0] > 0); d = np.minimum(P[:, 2] - (an[2] - .032), 0); P[f, 2] -= (d * .85)[f]
    leg = np.linalg.norm(j['hip']['L'] - j['ankle']['L']); s = J.get('s', (RIG['thigh'] + RIG['shin']) / leg); y0, y1 = j['hip']['L'][1], j['shoulder']['L'][1]; kv = RIG['trunk'] / (y1 - y0); print(c, 'scale', round(s, 3), 'trunk', round(kv, 3), 'shoulder half width', round(j['shoulder']['L'][0] * s, 3))
    E = np.eye(3); zc = J.get('z', 0); B = {n: bind(v3(0, y0 + h / kv, zc), *E, v3(s, kv, s)) for n, h in (('hips', .055), ('spine', .13), ('chest', .28))}
    w = np.zeros((len(P), len(BONES))); x, y = P[:, 0], P[:, 1]; at = lambda h: y0 + h / kv
    lo, hi = J.get('bend', (.10, .22)); a, b = smooth((y - at(lo)) / (.09 / kv)), smooth((y - at(hi)) / (.10 / kv)); w[:, ix['hips']] = 1 - a; w[:, ix['spine']] = a * (1 - b); w[:, ix['chest']] = a * b; legs = np.zeros_like(w); fw = v3(0, 0, 1); loose = 1 - smooth((J['mane'] - P[:, 2]) / .012) * (y > J.get('manelow', .42)) if 'mane' in J else 1      # long hair down the back goes with the trunk, never with arms or legs
    for S in 'LR':
        k = 1 if S == 'L' else -1; sh, el, wr, fi, hp, kn, an = [j[n][S] for n in ('shoulder', 'elbow', 'wrist', 'fist', 'hip', 'knee', 'ankle')]; q = x * k
        B['uarm' + S] = limb(sh, el, fw, s, RIG['uarm']); B['farm' + S] = limb(el, wr, fw, s, RIG['farm']); f = unit(fi - wr); Y = unit(fw - f * (fw @ f)); hs = s * J.get('fistsize', 1); B['hand' + S] = bind(fi, np.cross(Y, f), Y, f, v3(hs, hs, hs)); B['paul' + S] = bind(sh, *E, v3(s, s, s))
        B['thigh' + S] = limb(hp, kn, fw, s, RIG['thigh']); B['shin' + S] = limb(kn, an, fw, s, RIG['shin']); fs = s; B['foot' + S] = bind(an, *E, v3(fs, .088 / an[1], fs)); B['toe' + S] = bind(an + v3(0, -.044 * an[1] / .088, .115 / fs), *E, v3(fs, .088 / an[1], fs))
        # arm: everything outside the line of the armpit
        out = J['armpit'] + J.get('lean', .35) * np.maximum(0, sh[1] - y) * J.get('leaning', 1); near = np.minimum(np.minimum(seg(P, sh, el), seg(P, el, wr)), seg(P, wr, fi)); arm = smooth((q - out) / J.get('soft', .035) + .5) * (near < J.get('reach', .11)) * loose
        t1 = smooth(((P - el) @ unit(unit(el - sh) + unit(wr - el))) / .05 + .5); t2 = smooth(((P - wr) @ unit(fi - wr)) / .02 + .5); A = np.zeros_like(w); A[:, ix['uarm' + S]] = 1 - t1; A[:, ix['farm' + S]] = t1 * (1 - t2); A[:, ix['hand' + S]] = t1 * t2; w = w * (1 - arm)[:, None] + A * arm[:, None]
        half = smooth(q / J.get('half', .02) + .5); top = smooth((J['crotch'] + J.get('fold', .05) - y) / J.get('foldsoft', .07)); t1 = smooth((kn[1] - y) / .045 + .5); t2 = smooth((an[1] * 1.12 - y) / .03 + .5); toe = smooth((P[:, 2] - an[2] - .062) / .03) * (y < an[1]); A = np.zeros_like(w); A[:, ix['thigh' + S]] = 1 - t1; A[:, ix['shin' + S]] = t1 * (1 - t2); A[:, ix['foot' + S]] = t1 * t2 * (1 - toe); A[:, ix['toe' + S]] = t1 * t2 * toe
        g = top * half * (near > J.get('clear', .045) if J.get('handslow') else 1) * (np.abs(x) < J.get('legout', .16)) * loose; legs += A * g[:, None]
    f = legs.sum(1); armed = sum(w[:, ix[n + S]] for n in ('uarm', 'farm', 'hand') for S in 'LR'); legs *= (1 - armed)[:, None]; f = f * (1 - armed); w = w * (1 - f)[:, None] + legs; w /= w.sum(1, keepdims=True)
    W = weld(P); n = W.max() + 1; ww = np.zeros((n, len(BONES))); np.add.at(ww, W, w); ww /= np.bincount(W, minlength=n)[:, None]; T = W[m['F']]; e = np.vstack([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]); G = coo_matrix((np.ones(len(e) * 2), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), shape=(n, n)).tocsr(); G.data[:] = 1; D = np.maximum(np.asarray(G.sum(1)).ravel(), 1)
    for _ in range(J.get('rounds', 8)): ww = .5 * ww + .5 * (G @ ww) / D[:, None]
    m['W'] = ww[W]; return m, B


def stiff(c, name, o):
    """A part that never bends: turned, sized in metres and moved into its joint's own space."""
    m = load(f'hero/registry-operation/raw-{c}-{o.get("file", name)}.glb'); P = m['P']; P[:, 1] -= P[:, 1].min(); P /= P[:, 1].max()
    if o.get('warp'): P[:] = o['warp'](P)
    if o.get('keep'): m = keep(m, o['keep'](P[m['F']].mean(1), tint(m)[m['F']].mean(1))); P = m['P']
    R = np.eye(3)
    for ax, deg in o.get('turn', []): a = np.radians(deg); k, l = {'x': (1, 2), 'y': (2, 0), 'z': (0, 1)}[ax]; r = np.eye(3); r[k, k] = r[l, l] = np.cos(a); r[l, k] = np.sin(a); r[k, l] = -np.sin(a); R = r @ R
    if o.get('mirror'): m['P'] = m['P'] * v3(-1, 1, 1); m['N'] = m['N'] * v3(-1, 1, 1); m['F'] = m['F'][:, ::-1]
    m['P'] = ((m['P'] - v3(*o['pivot'])) * v3(*np.broadcast_to(o['size'], 3))) @ R.T + v3(*o.get('at', (0, 0, 0))); m['N'] = m['N'] @ R.T; w = np.zeros((len(m['P']), len(BONES))); w[:, ix[o['bone']]] = 1; m['W'] = w; print(' ', name, m['P'].min(0).round(2), m['P'].max(0).round(2)); return m


def write(out, m, B, J):
    P, WW = m['P'], m['W']; I = np.argsort(-WW, 1)[:, :4]; w = np.take_along_axis(WW, I, 1); w = np.round(w / w.sum(1, keepdims=True) * 255).astype(int); w[:, 0] += 255 - w.sum(1); lo, hi = P.min(0), P.max(0); blob = bytearray(); info = dict(bones=BONES, bind=[[round(float(x), 6) for x in B.get(n, np.eye(4)).T.ravel()] for n in BONES], lo=lo.tolist(), size=(hi - lo).tolist(), rig=J.get('rig', {}), at={})
    def put(n, a):
        while len(blob) % 4: blob.append(0)
        info['at'][n] = [len(blob), int(a.size), a.dtype.str[1:]]; blob.extend(a.tobytes())
    put('pos', np.round((P - lo) / (hi - lo) * 65535).astype('<u2')); put('nor', np.round(np.clip(m['N'], -1, 1) * 32767).astype('<i2')); put('uv', np.round(m['UV'] * 65535).astype('<u2')); put('mat', np.round(np.clip(m['mat'], 0, 1) * 255).astype('u1')); put('si', I.astype('u1')); put('sw', w.astype('u1')); put('idx', m['F'].astype('<u4').ravel())
    open(out + '.bin', 'wb').write(blob); json.dump(info, open(out + '.json', 'w'), separators=(',', ':')); print(out, len(P), 'points', len(m['F']), 'triangles', os.path.getsize(out + '.bin') // 1024, 'KB')


def game(c):
    """The new way: forge.py has made one mesh with one picture; here it gets its weights, and a light copy for far away."""
    J = FIT[c]; q = np.load(f'hero/registry-operation/game-{c}.npz'); t = np.load(f'hero/registry-operation/mat-{c}.npz'); m = {k: q[k].astype(float) for k in ('P', 'N', 'UV')}; m['F'] = q['F'].astype(int); head = q['part'] > 0
    dark = 1 - np.clip(t['skin'] + t['hair'], 0, 1); glove = J.get('gloss', lambda P: P[:, 1] * 0)(m['P']) * dark; rough = .56 * t['skin'] + .74 * t['hair'] + dark * (.94 - .30 * glove); m['mat'] = np.stack([rough, t['skin'], q['ao'] + (1 - q['ao']) * t['front'], np.maximum(t['hair'], t['eyes'])], 1)
    from PIL import Image; I = np.asarray(Image.open(f'public/registry-operation/figures/{c}.webp')) / 255. @ [.3, .59, .11]; n = len(I); lum = I[(m['UV'][:, 1] * n).astype(int).clip(0, n - 1), (m['UV'][:, 0] * n).astype(int).clip(0, n - 1)]; lash = J.get('lash', 1) * np.minimum(1, t['eyes'] * 1.5) * np.clip((.30 - lum) / .08, 0, 1); m['mat'][:, 0] += (1 - m['mat'][:, 0]) * lash; m['mat'][:, 2] *= 1 - .9 * lash; m['mat'][:, 3] *= 1 - lash      # lashes stay dark, no light runs along them
    F0 = m['F']; nb = int(q['nb']); u, i = np.unique(F0[:nb], return_inverse=True); b = {k: m[k][u].copy() for k in ('P', 'N', 'UV')}; b['F'] = i.reshape(-1, 3); b, B = dress(c, J, b); W = np.zeros((len(m['P']), len(BONES))); W[u] = b['W']; m['P'][u] = b['P']; W[head] = 0; W[head, ix['head']] = 1
    y0, y1 = J.get('collar', (.832, .862)); P = m['P']; k = np.where(head | (np.hypot(P[:, 0], P[:, 2]) > .07), 0, smooth((P[:, 1] - y0) / (y1 - y0))) * .85; W *= (1 - k)[:, None]; W[:, ix['head']] += k; st = B['chest'][1, 1] / B['chest'][0, 0]; m['N'][:, 1] /= 1 + (st * st - 1) * W[:, [ix[n] for n in ('hips', 'spine', 'chest', 'head')]].sum(1); m['N'] /= np.linalg.norm(m['N'], axis=1, keepdims=True)      # the collar's upper edge goes along with the head
    # the head's own frame: where the neck leaves the collar it lies as the chest carries it; its size is even in all directions (forge.py has taken the trunk's stretch off it)
    B['head'] = B['chest'].copy(); B['head'][:3, 3] -= v3(0, .468, -.008); m['W'] = W; out = f'public/registry-operation/figures/{c}'; write(out, m, B, J)
    import bpy, bl                                                             # the light copy: same picture, same joints, thinned with its layout kept
    bl.clear(); V = weld(m['P'], 1e-6); u, f = np.unique(V, return_index=True); o = bl.mesh('far', m['P'][f], V[m['F']]); l = o.data.uv_layers.new(name='UV'); w = m['UV'][m['F'].ravel()].astype('f4'); l.uv.foreach_set('vector', w.ravel()); g = o.vertex_groups.new(name='t'); Q = m['P'][f]; h = head[f]; fist = np.linalg.norm(np.stack([abs(Q[:, 0]), Q[:, 1], Q[:, 2]], 1) - J['fist'], axis=1); free = np.where(h, .75 - .35 * t['skin'][f], 1.); free[fist < .045] = .5; lv = np.round(free * 20).astype(int)
    for v in np.unique(lv): g.add(np.where(lv == v)[0].tolist(), v / 20, 'REPLACE')
    d = o.modifiers.new('d', 'DECIMATE'); bpy.context.view_layer.objects.active = o; d.ratio = J['tris']['far'] / len(m['F']); d.vertex_group = 't'; d.use_collapse_triangulate = True; bpy.ops.object.modifier_apply(modifier='d'); me = o.data; n = len(me.polygons); X = np.empty(len(me.vertices) * 3, 'f4'); me.vertices.foreach_get('co', X); X = X.reshape(-1, 3); me.polygons.foreach_set('use_smooth', np.ones(n, bool)); me.update(); N = np.empty(len(X) * 3, 'f4'); me.vertices.foreach_get('normal', N); N = N.reshape(-1, 3); L = np.empty(n * 3, 'i4'); me.loops.foreach_get('vertex_index', L); w = np.empty(n * 6, 'f4'); me.uv_layers[0].uv.foreach_get('vector', w); w = w.reshape(-1, 2)
    _, i, F = np.unique(np.c_[L, np.round(w * 16384).astype(int)], axis=0, return_index=True, return_inverse=True); from scipy.spatial import cKDTree; near = cKDTree(m['P']).query(X[L[i]])[1]; write(out + '-far', dict(P=X[L[i]].astype(float), N=N[L[i]], UV=np.clip(w[i], 0, 1), F=F.reshape(-1, 3), W=m['W'][near], mat=m['mat'][near]), B, J)
    p = 'public/registry-operation/figures/list.json'; l = json.load(open(p)) if os.path.exists(p) else {}; l[c] = 1; json.dump(l, open(p, 'w'))


if 'seat' in FIT[sys.argv[1]]: game(sys.argv[1])
else: raise SystemExit('fit.py has no seat for ' + sys.argv[1] + ': run seat.py and fill in the new numbers')
