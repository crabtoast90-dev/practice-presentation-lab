"""Makes the game figure out of the two full-detail models: takes the drawn head off the body, seats the separate head, throws away what nobody can see, thins it with the face and hands kept,
gives it a new layout for one picture and bakes the full-detail colour and relief into it.
   python3 tools/registry-operation/forge.py kaya [shape|thin|lay|bake|paint ...]   (all five when none is named; about four minutes)
shape, thin: hero/registry-operation/tmp/   lay: hero/registry-operation/game-kaya.npz   bake: tmp/forge-kaya-*.png   paint: public/registry-operation/figures/kaya.webp, kaya-n.webp.   Then assemble.py kaya.
Everything here is in the body file's own space: its height is 1, floor 0, facing +Z, her left +X. Numbers for each figure: fit.py."""
import json, os, sys, time
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from glb import load, tint, weld, islands, keep
from fit import FIT
from seat import turned
D, TMP, OUT, SIZE = 'hero/registry-operation/', 'hero/registry-operation/tmp/', 'public/registry-operation/figures/', 4096; T0 = time.time(); say = lambda *a: print(f'{time.time() - T0:5.0f}s', *a, flush=True)
HOLD = float(os.environ.get('HOLD', 8e-4))      # how much the keep-detail group weighs against the shape itself: it is added per length of edge, so tiny numbers rule
LUM = np.array([.3, .59, .11]); unit = lambda P: (P - [0, P[:, 1].min(), 0]) / np.ptp(P[:, 1])


def skinny(C, J={}): l, a, b = (*J.get('skinfrom', (.38, .262)), 9)[:3]; L = C @ LUM; w = (C[:, 0] - C[:, 2]) / (L + .05); return (L > l) & (w > a) & (w < b)


def classes(P, C, J={}, n=70000):
    """A cloud of points saying: is this skin? Single light strokes in dark hair are outvoted by what lies round them."""
    from scipy.spatial import cKDTree
    r = np.random.default_rng(2).choice(len(P), min(n, len(P)), False); p, s = P[r], skinny(C[r], J).astype(float); t = cKDTree(p); return p, s[t.query(p, 40)[1]].mean(1)


def along(J, P):
    """For points near an arm: how far down it they are (from the shoulder joint), the nearest place on its middle line, and how far out."""
    from scipy.ndimage import gaussian_filter1d
    from scipy.spatial import cKDTree
    k = np.array([J[n] for n in ('shoulder', 'elbow', 'wrist', 'fist')], float); l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(k, axis=0), axis=1))]; u = np.linspace(-.03, l[-1], 400); A = np.stack([np.interp(u, l, k[:, i]) for i in range(3)], 1); A[u < 0] = k[0] + (k[1] - k[0]) / l[1] * u[u < 0, None]; A = gaussian_filter1d(A, 14, axis=0, mode='nearest'); T = np.gradient(A, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True); Q = P * [1, 1, 1]; Q[:, 0] = np.abs(Q[:, 0]); d, i = cKDTree(A).query(Q); v = Q - A[i]; a = (v * T[i]).sum(1); foot = A[i] + a[:, None] * T[i]; return u[i] + a, foot, Q - foot, T[i]


def naked(J, P):
    """0 to 1: her bare arms. arms = (from, to): along the arm from the shoulder joint to the glove or sleeve."""
    if 'arms' not in J and 'allskin' not in J: return np.zeros(len(P))
    st = lambda t: (lambda t: t * t * (3 - 2 * t))(np.clip(t, 0, 1)); u, _, v, _ = along(J, P); a, b = J.get('arms', (0, -1))[:2]; q = np.abs(P[:, 0]) - J['armpit'] - J.get('lean', .35) * np.maximum(0, J['shoulder'][1] - P[:, 1]); r = np.linalg.norm(v, axis=1); R = J.get('armr', .042); m = (st((u - a + .035) / .03) if a < .05 else (u > a)) * (u < b) * st((R - r) / .008) * (P[:, 2] > J.get('armback', -1)) * st((q + .004) / .018)
    return np.maximum(m, J['allskin'](P, u, r)) if 'allskin' in J else m


def slim(J, m):
    """The service makes bare arms lumpy: rounder and a little thinner, blending into shoulder and glove."""
    from scipy.ndimage import gaussian_filter
    P = m['P']; u, foot, v, T = along(J, P); r = np.linalg.norm(v, axis=1); a, b = J['arms'][:2]; q = np.abs(P[:, 0]); on = (u > a - .02) & (u < b + .02) & (r < J.get('armr', .042)) & (P[:, 2] > J.get('armback', -1)) & (r > .004) & (q > J['armpit'] - .012 + J.get('lean', .35) * np.maximum(0, J['shoulder'][1] - P[:, 1])); X = np.cross(T, [0, 0, 1.]); X /= np.linalg.norm(X, axis=1, keepdims=True); Z = np.cross(X, T); an = np.arctan2((v * X).sum(1), (v * Z).sum(1)); nu, na = 56, 32; fu = (u - a + .02) / (b - a + .04) * nu - .5; fa = (an / 2 / np.pi % 1) * na
    from scipy.ndimage import map_coordinates
    P = P.copy()
    for side in (P[:, 0] > 0, P[:, 0] <= 0):
        k = on & side; i, j = np.round(fu[k]).astype(int).clip(0, nu - 1), np.round(fa[k]).astype(int) % na; S = np.zeros((nu, na)); W = S.copy(); np.add.at(S, (i, j), r[k]); np.add.at(W, (i, j), 1); W = np.minimum(W, 20) / np.maximum(W, 1); S *= W; W *= np.bincount(i * na + j, minlength=nu * na).reshape(nu, na); g = lambda A: gaussian_filter(A, (J.get('armsoft', 3.2), 2.4), mode=('nearest', 'wrap')); R = g(S) / np.maximum(g(W), 1e-6); R = map_coordinates(np.c_[R, R[:, :1]], [fu[k], fa[k]], order=1, mode='nearest'); st = lambda t: (lambda t: t * t * (3 - 2 * t))(np.clip(t, 0, 1)); w = st((u[k] - a) / .06) * st((b - u[k]) / .025) * st((q[k] - J['armpit'] - J.get('lean', .35) * np.maximum(0, J['shoulder'][1] - P[k, 1]) + .012) / .026) * st((J.get('armr', .042) - r[k]) / .008); P[k] = (foot[k] + (u[k] * 0)[:, None] + v[k] * (1 - w + w * R * J.get('armslim', .92) / r[k])[:, None]) * np.stack([np.sign(P[k, 0]), np.ones(k.sum()), np.ones(k.sum())], 1)
    F = m['F']; n = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]]); w = weld(m['P']); N = np.stack([np.bincount(w[F].ravel(), np.repeat(n[:, i], 3), w.max() + 1) for i in range(3)], 1)[w]; m['P'] = P; m['N'] = N / np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-12); return m


def other(J, m):
    """Long hair blown over her right arm in the drawing: that arm goes, and the clean left one stands in for it, mirrored at the armhole."""
    g = m['P'][m['F']].mean(1); q = lambda x: x - J['armpit'] - J['lean'] * np.maximum(0, J['shoulder'][1] - g[:, 1]) - .004; arm = (g[:, 1] > .44) & (g[:, 1] < .86); mane = g[:, 2] < J['mane'] + .004; a = keep(m, ~(arm & (q(-g[:, 0]) > 0))); l = keep(m, arm & (q(g[:, 0]) > -.0015) & ~mane); n = len(a['P'])
    return {**a, 'P': np.r_[a['P'], l['P'] * [-1, 1, 1]], 'N': np.r_[a['N'], l['N'] * [-1, 1, 1]], 'UV': np.r_[a['UV'], l['UV']], 'F': np.r_[a['F'], l['F'][:, ::-1] + n]}


def parts(c):
    J = FIT[c]; b = load(D + f"raw-{J.get('body', c)}-body.glb"); b['P'] = unit(b['P'])
    if J.get('flip'): b['P'] = b['P'] * [-1, 1, -1]; b['N'] = b['N'] * [-1, 1, -1]
    b['P'] = J['tailor'](b['P']) if 'tailor' in J else b['P']
    b = keep(b, ~J['cut'](b['P'][b['F']].mean(1))); b = other(J, b) if J.get('mirror') else b; I = islands(b['F'], weld(b['P'])); u, n = np.unique(I, return_counts=True); b = keep(b, np.isin(I, u[n > 3000])); b = slim(J, b) if 'arms' in J else b
    h = load(D + f'raw-{c}-head.glb'); h['P'] = unit(h['P']) - [J.get('facex', 0), 0, 0]
    if J.get('fliphead'): h['P'] = h['P'] * [-1, 1, -1]; h['N'] = h['N'] * [-1, 1, -1]
    C = tint(h); g = h['P'][h['F']].mean(1); y, r = J['bust']; sk = C[h['F']].mean(1); light = sk @ LUM > .36
    if 'skinfrom' in J: from scipy.spatial import cKDTree; CP, CS = classes(h['P'], C, J); light = CS[cKDTree(CP).query(g, workers=3)[1]] > .4
    rr = np.hypot(g[:, 0], g[:, 2] - J.get('nape', 0)); h = keep(h, ~((g[:, 1] < y) & ((rr > r) & light | (g[:, 1] < J.get('bustfloor', .15))) | (g[:, 1] < y - .06) & light | (g[:, 1] < J.get('bustall', (-9, 9))[0]) & (rr > J.get('bustall', (-9, 9))[1]))); I = islands(h['F'], weld(h['P'])); u, n = np.unique(I, return_counts=True); h = keep(h, np.isin(I, u[n > 1500]))
    if 'ropes' in J: import braids; h = braids.add(h, J['ropes'])
    s, x, y, z, ry, rx = J['seat']; h['H'] = h['P'].copy(); fl, z0 = J.get('flare', (0, 0)); g = h['P']; k = 1 + fl * np.clip((J.get('chin', .30) - .02 - g[:, 1]) / .14, 0, 1) * (np.hypot(g[:, 0], g[:, 2] - z0) < .17); g[:, 0] *= k; g[:, 2] = z0 + (g[:, 2] - z0) * k; f = 1 + J.get('hairflare', 0) * np.clip((.55 - g[:, 1]) / .45, 0, 1) ** 1.5 * (np.hypot(g[:, 0], g[:, 2] - z0) > .19) * (g[:, 2] < .02); g[:, 0] *= f; g[:, 2] *= f; st = STRETCH(J); h['P'] = turned(h['P'], ry, rx) * [s, s / st, s] + [x, y, z]; h['N'] = turned(h['N'], ry, rx) * [1, st, 1]; h['N'] /= np.maximum(np.linalg.norm(h['N'], axis=1, keepdims=True), 1e-9); return b, h


def STRETCH(J):
    """How much more the rig stretches her trunk upwards than sideways: taken off the head beforehand, so that it comes out undistorted."""
    leg = np.linalg.norm(np.subtract(J['hip'], J['ankle'])); return J.get('headstretch', (.572 / (J['shoulder'][1] - J['hip'][1])) / (J.get('s', .948 / leg)))


def flat(t): a, b = t[:, 1] - t[:, 0], t[:, 2] - t[:, 0]; return np.abs(a[:, 0] * b[:, 1] - a[:, 1] * b[:, 0])


def welded(m): W = weld(m['P']); u, i = np.unique(W, return_index=True); F = W[m['F']]; F = F[(F[:, 0] != F[:, 1]) & (F[:, 1] != F[:, 2]) & (F[:, 0] != F[:, 2])]; return m['P'][i], F


def shape(c):
    import bpy, bl
    J = FIT[c]; b, h = parts(c); say('parts', len(b['F']), len(h['F'])); bl.clear(); s = bpy.context.scene; big = [bl.mesh(n, *welded(m)) for n, m in (('body', b), ('head', h))]
    for o in big: say('first', o.name, fewer(o, 330000))
    # light that reaches each point: what gets none cannot be seen and goes; the rest is kept as the depth of folds
    import bmesh
    for o in big:
        a = light(o, 1.0); bm = bmesh.new(); bm.from_mesh(o.data); bm.verts.ensure_lookup_table(); dead = [f for f in bm.faces if all(a[v.index] < .004 for v in f.verts)]; bmesh.ops.delete(bm, geom=dead, context='FACES'); bm.to_mesh(o.data); bm.free(); say(o.name, 'hidden triangles gone', len(dead), 'left', len(o.data.polygons))
    np.savez(TMP + f'seen-{c}.npz', **{o.name + k: v for o in big for k, v in (('P', co(o)), ('F', tris(o)))})


def thin(c):
    # where detail stays: 1 = keep. Decimate reads its group the other way round
    import bl
    from scipy.spatial import cKDTree
    J = FIT[c]; q = np.load(TMP + f'seen-{c}.npz'); b, h = parts(c); bl.clear(); big = [bl.mesh(n, q[n + 'P'], q[n + 'F']) for n in ('body', 'head')]; st = J['seat']; Pb, Ph = co(big[0]), co(big[1]); f = np.array(J['fist']); d = np.zeros(len(Pb)); q = np.abs(Pb[:, 0]); hand = np.linalg.norm(np.stack([q, Pb[:, 1], Pb[:, 2]], 1) - f, axis=1); d = np.maximum(d, np.clip((.050 - hand) / .012, 0, 1)); d = np.maximum(d, .15 * (Pb[:, 1] < .16)); d = np.maximum(d, .40 * (Pb[:, 1] > .80) * (q < .07))
    H = h['H'][cKDTree(h['P']).query(Ph)[1]]; CP, CS = classes(h['P'], tint(h), J); sk = CS[cKDTree(CP).query(Ph)[1]]; face = np.clip((H[:, 2] - J.get('facefront', .10)) / .06, 0, 1) * np.clip((J.get('facewide', .19) - np.abs(H[:, 0])) / .03, 0, 1) * (H[:, 1] > J.get('chin', .30) - .02) * (H[:, 1] < J.get('hairline', .76)); ey = J.get('eyes', .60); eye = face * np.exp(-((H[:, 1] - ey) / .06) ** 2); mouth = face * np.exp(-((H[:, 1] - J.get('mouth', .41)) / .04) ** 2) * (np.abs(H[:, 0]) < .08); dh = np.maximum.reduce([.62 * face, .95 * eye, .9 * mouth, .5 * (sk > .5), .12 * np.ones(len(H))]); dh[H[:, 1] < J.get('chin', .30) - .09] *= .3
    for o, w, goal in ((big[0], d, J['tris']['body']), (big[1], dh, J['tris']['head'])):
        g = o.vertex_groups.new(name='thin'); k = np.round((1 - J.get('keep', .9) * w) * 100).astype(int)
        for v in np.unique(k): g.add(np.where(k == v)[0].tolist(), v / 100, 'REPLACE')
        n = fewer(o, goal, 'thin')
        for _ in range(3):
            if n > goal * 1.03: n = fewer(o, goal, 'thin')
        X = co(o)[tris(o)]; q = np.abs(X[:, :, 0]).mean(1); say('thinned', o.name, n, 'hands', int((np.linalg.norm(np.stack([q, X[..., 1].mean(1), X[..., 2].mean(1)], 1) - f, axis=1) < .05).sum()), 'boots', int((X[..., 1].mean(1) < .16).sum())); o.vertex_groups.clear()
    np.savez(TMP + f'thin-{c}.npz', **{o.name + k: v for o in big for k, v in (('P', co(o)), ('F', tris(o)))})


def co(o): P = np.empty(len(o.data.vertices) * 3, 'f4'); o.data.vertices.foreach_get('co', P); return P.reshape(-1, 3)


def fewer(o, goal, group=None):
    import bpy
    bpy.context.view_layer.objects.active = o; m = o.modifiers.new('d', 'DECIMATE'); m.ratio = min(1, goal / len(o.data.polygons)); m.use_collapse_triangulate = True
    if group: m.vertex_group = group; m.vertex_group_factor = HOLD
    bpy.ops.object.modifier_apply(modifier='d'); return len(o.data.polygons)


def tris(o): ix = np.empty(len(o.data.polygons) * 3, 'i4'); o.data.loops.foreach_get('vertex_index', ix); return ix.reshape(-1, 3)


def charts(V, F, L, least, face=None):
    """Pieces of the layout too small to be worth their edges join the neighbour they share the most edge with, unless it faces quite another way."""
    X = V[F]; N = np.cross(X[:, 1] - X[:, 0], X[:, 2] - X[:, 0]); A = np.linalg.norm(N, axis=1) + 1e-12; e = np.sort(np.vstack([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]), 1); f = np.tile(np.arange(len(F)), 3); key = e[:, 0].astype(np.int64) * len(V) + e[:, 1]; o = np.argsort(key, kind='stable'); k = np.where(key[o][1:] == key[o][:-1])[0]; a, b = f[o[k]], f[o[k + 1]]; w = np.linalg.norm(V[e[o[k], 0]] - V[e[o[k], 1]], axis=1); L = np.unique(L, return_inverse=True)[1]
    for lim in [3, 6, 12, 25, least, least, least]:
        n = L.max() + 1; own = np.bincount(L[face]).argmax() if face is not None and face.any() else -1; size = np.bincount(L, minlength=n); nn = np.stack([np.bincount(L, N[:, i], n) for i in range(3)], 1); nn /= np.maximum(np.linalg.norm(nn, axis=1, keepdims=True), 1e-12); la, lb = L[a], L[b]; d = la != lb; la, lb, ww = np.r_[la[d], lb[d]], np.r_[lb[d], la[d]], np.r_[w[d], w[d]]; ky, i = np.unique(la.astype(np.int64) * n + lb, return_inverse=True); W = np.bincount(i, ww); p, q = ky // n, ky % n; score = W * (1.15 + (nn[p] * nn[q]).sum(1)); to = np.arange(n); best = np.zeros(n)
        for j in np.argsort(score): to[p[j]] = q[j] if size[p[j]] < lim and size[q[j]] >= size[p[j]] and (q[j] != own or (size[p[j]] < 40 and nn[p[j], 2] > .15)) else to[p[j]]
        for i in range(n):                                                  # chains end at a piece that stays
            r = i; seen = set()
            while to[r] != r and r not in seen: seen.add(r); r = to[r]
            to[i] = r
        L = np.unique(to[L], return_inverse=True)[1]
    return L


def lay(c):
    """One picture for all of her: the face is one piece with extra room, creases cut the rest."""
    import bpy, bl
    from scipy.spatial import cKDTree
    J = FIT[c]; q = np.load(TMP + f'thin-{c}.npz'); b, h = parts(c); CP, CS = classes(h['P'], tint(h), J); tree, near = cKDTree(CP), cKDTree(h['P']); bl.clear(); big = []; say('ready')
    for name, room in (('body', 1.0), ('head', J.get('headroom', 1.35))):
        V, F = q[name + 'P'], q[name + 'F']; o = bl.mesh(name, V, F); big.append(o); me = o.data; me.uv_layers.new(name='UV'); bpy.context.view_layer.objects.active = o; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); n = len(F); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_mode(type='FACE'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=np.radians(70), island_margin=0, area_weight=.5, correct_aspect=False, scale_to_bounds=False); bpy.ops.object.mode_set(mode='OBJECT')
        uv = np.empty(n * 6, 'f4'); me.uv_layers[0].uv.foreach_get('vector', uv); first = uv.reshape(n, 3, 2).copy(); L = islands(np.unique(np.c_[F.ravel(), np.round(uv.reshape(-1, 2) * 1e5).astype(int)], axis=0, return_inverse=True)[1].reshape(-1, 3), np.arange(n * 3)); face = np.zeros(n, bool)
        if name == 'head':
            G = V[F].mean(1); X = V[F]; N = np.cross(X[:, 1] - X[:, 0], X[:, 2] - X[:, 0]); N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-12); H = h['H'][near.query(G)[1]]; ok = CS[tree.query(G)[1]] > .30; ok |= (np.abs(H[:, 1] - J.get('eyes', .60)) < .085) & (np.abs(H[:, 0]) < .15) & (H[:, 2] > .19); m = ok & (N[:, 2] > .10) & (H[:, 2] > J.get('facefront', .10)) & (np.abs(H[:, 0]) < J.get('facewide', .19)) & (H[:, 1] > J.get('chin', .30) - .01) & (H[:, 1] < J.get('hairline', .76)); I = islands(F[m], np.arange(len(V))); u, k = np.unique(I, return_counts=True); w = np.where(m)[0][I == u[k.argmax()]]; L[w] = L.max() + 1; face[w] = True
        L = charts(V, F, L, J.get('least', 45), face); f = L == np.bincount(L[face]).argmax() if face.any() else face; say(name, 'pieces', L.max() + 1, 'face', f.sum())
        e = np.sort(np.vstack([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]), 1); key = e[:, 0].astype(np.int64) * len(V) + e[:, 1]; T = np.tile(L, 3); r = np.argsort(key, kind='stable'); d = (key[r][1:] == key[r][:-1]) & (T[r][1:] != T[r][:-1]); cut = np.unique(key[r][1:][d]); ed = np.empty(len(me.edges) * 2, 'i4'); me.edges.foreach_get('vertices', ed); ed = np.sort(ed.reshape(-1, 2), 1); me.edges.foreach_set('use_seam', np.isin(ed[:, 0].astype(np.int64) * len(V) + ed[:, 1], cut)); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.unwrap(method='ANGLE_BASED', fill_holes=True, margin=0); bpy.ops.object.mode_set(mode='OBJECT')
        me.uv_layers[0].uv.foreach_get('vector', uv); x = uv.reshape(n, 3, 2).copy(); X = V[F]; A = np.linalg.norm(np.cross(X[:, 1] - X[:, 0], X[:, 2] - X[:, 0]), axis=1); a = flat(x); nl = L.max() + 1; sg = (x[:, 1] - x[:, 0])[:, 0] * (x[:, 2] - x[:, 0])[:, 1] - (x[:, 1] - x[:, 0])[:, 1] * (x[:, 2] - x[:, 0])[:, 0]; pos = np.bincount(L, np.maximum(sg, 0), nl); al = np.bincount(L, a, nl); AL = np.bincount(L, A, nl); r0 = np.median(al / AL); st2 = np.bincount(L, np.abs(np.log(np.maximum(a, 1e-14) / np.maximum(A, 1e-14) / np.maximum((al / AL)[L], 1e-14))) * A, nl) / AL; bad = (al < AL * r0 * .05) | (st2 > 1.5) | (np.minimum(pos, al - pos) > .04 * al) | ~np.isfinite(al); say('why', (st2 > 1.5).sum(), (np.minimum(pos, al - pos) > .04 * al).sum(), (al < AL * r0 * .05).sum()); say('pieces that would not lie flat, cut finer', bad.sum(), 'triangles', bad[L].sum()); x[bad[L]] = first[bad[L]]
        if f.any(): Y = V[F[f]]; dz = np.maximum(0, Y[..., 2].max() - Y[..., 2] - .02) * .75; bad[L[f][0]] = False; x[f] = np.stack([Y[..., 0] + np.sign(Y[..., 0]) * dz, Y[..., 1]], -1) + [50, 50]      # the face: as seen from the front, its sides spread out
        a = flat(x); k = np.sqrt(np.bincount(L, A, nl) / np.maximum(np.bincount(L, a, nl), 1e-14)) * room; k[~np.isfinite(k)] = 0
        if f.any(): k[L[f][0]] *= J.get('faceroom', 2.5)
        x *= k[L][:, None, None]; me.uv_layers[0].uv.foreach_set('vector', x.ravel().astype('f4')); say(name, 'flat')
    nb = len(big[0].data.polygons); facet = np.concatenate([np.zeros(nb, bool), f]); bpy.ops.object.select_all(action='DESELECT')
    for o in big: o.select_set(True)
    bpy.context.view_layer.objects.active = big[0]; bpy.ops.object.join(); o = big[0]; me = o.data; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.pack_islands(rotate=True, scale=True, margin_method='FRACTION', margin=.0012, shape_method='CONCAVE'); bpy.ops.object.mode_set(mode='OBJECT'); say('packed')
    n = len(me.polygons); uv = np.empty(n * 6, 'f4'); me.uv_layers[0].uv.foreach_get('vector', uv); uv = uv.reshape(-1, 2); V = np.empty(len(me.vertices) * 3, 'f4'); me.vertices.foreach_get('co', V); V = V.reshape(-1, 3); ix = tris(o).ravel(); me.polygons.foreach_set('use_smooth', np.ones(n, bool)); me.update(); N = np.empty(len(V) * 3, 'f4'); me.vertices.foreach_get('normal', N); N = N.reshape(-1, 3); a = light(o, .10)
    key = np.unique(np.c_[ix, np.round(uv * 16384).astype(int)], axis=0, return_index=True, return_inverse=True); i, F = key[1], key[2].reshape(-1, 3); UV = uv[i].copy(); UV[:, 1] = 1 - UV[:, 1]; part = np.zeros(len(i), 'u1'); part[np.unique(F[nb:])] = 1; part[np.unique(F[facet])] = 2; np.savez_compressed(D + f'game-{c}.npz', P=V[ix[i]].astype('f4'), N=N[ix[i]], UV=UV.astype('f4'), F=F.astype('u4'), ao=np.clip(a[ix[i]], 0, 1).astype('f4'), part=part, nb=nb); say('shape', len(i), 'points', n, 'triangles, picture used', round(float(flat(uv.reshape(n, 3, 2)).sum() / 2), 2))


def light(o, dist):
    """How much open sky each point sees within that distance."""
    import bpy
    s = bpy.context.scene; s.world = s.world or bpy.data.worlds.new('w'); s.world.light_settings.distance = dist; s.render.bake.target = 'VERTEX_COLORS'; s.cycles.samples = 48; a = o.data.color_attributes.new('ao', 'FLOAT_COLOR', 'POINT'); o.data.color_attributes.active_color = a; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o; bpy.ops.object.bake(type='AO'); v = np.empty(len(o.data.vertices) * 4, 'f4'); o.data.color_attributes['ao'].data.foreach_get('color', v); o.data.color_attributes.remove(o.data.color_attributes['ao']); return v.reshape(-1, 4)[:, 0]


def bake(c):
    import bpy, bl
    b, h = parts(c); q = np.load(D + f'game-{c}.npz'); s = bl.clear(); src = []
    for n, m in (('body', b), ('head', h)): o = bl.mesh(n, m['P'], m['F'], m['UV'], m['N']); bl.paint(o, bl.image(m['color'], n + 'c')); src.append(o)
    say('full models in'); low = bl.mesh('game', q['P'], q['F'], q['UV'], q['N']); mt = bl.paint(low); t = mt.node_tree; node = t.nodes.new('ShaderNodeTexImage'); t.nodes.active = node; s.cycles.samples = 1; k = s.render.bake; k.margin = 12; k.margin_type = 'EXTEND'; k.use_pass_direct = k.use_pass_indirect = False
    def go(name, kind, a, **w):
        im = bpy.data.images.new(name, SIZE, SIZE, alpha=True, float_buffer=False); im.generated_color = (0, 0, 0, 0); im.colorspace_settings.name = 'sRGB' if kind == 'DIFFUSE' else 'Non-Color'; node.image = im; bpy.ops.object.select_all(action='DESELECT')
        if a:
            for o in src: o.select_set(True)
        low.select_set(True); bpy.context.view_layer.objects.active = low; bpy.ops.object.bake(type=kind, use_selected_to_active=a, **w); p = np.empty(SIZE * SIZE * 4, 'f4'); im.pixels.foreach_get(p); p = p.reshape(SIZE, SIZE, 4)[::-1]; bpy.data.images.remove(im); say('baked', name); return p
    ray = dict(cage_extrusion=FIT[c].get('cage', .0022), max_ray_distance=.0075); rgb = go('c', 'DIFFUSE', True, pass_filter={'COLOR'}, **ray); Image.fromarray((np.clip(rgb[..., :3], 0, 1) * 255).round().astype('u1')).save(TMP + f'forge-{c}-c.png'); del rgb; n = go('n', 'NORMAL', True, **ray); Image.fromarray((np.clip(n[..., :3], 0, 1) * 255).round().astype('u1')).save(TMP + f'forge-{c}-n.png'); del n


def where(q, n):
    """The place on her body of every point of the picture, whether that is the face, and whether the head."""
    f = q['part'][q['F']].min(1) == 2; own = q['part'][q['F'][:, 0]] > 0; Q, B0 = np.zeros((n, n), bool), np.zeros((n, n), bool); P, UV, F = q['P'], q['UV'] * n, q['F']; M = np.full((n, n, 3), np.nan, 'f4'); T = UV[F]; lo = np.floor(T.min(1)).astype(int).clip(0, n - 1); hi = np.ceil(T.max(1)).astype(int).clip(0, n - 1)
    for i in range(len(F)):
        x0, y0 = lo[i]; x1, y1 = hi[i]; X, Y = np.meshgrid(np.arange(x0, x1 + 1) + .5, np.arange(y0, y1 + 1) + .5); a, b, c = T[i]; d = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1])
        if abs(d) < 1e-9: continue
        u = ((b[1] - c[1]) * (X - c[0]) + (c[0] - b[0]) * (Y - c[1])) / d; v = ((c[1] - a[1]) * (X - c[0]) + (a[0] - c[0]) * (Y - c[1])) / d; w = 1 - u - v; k = (u > -.6) & (v > -.6) & (w > -.6); A, B, C = P[F[i]]; M[y0:y1 + 1, x0:x1 + 1][k] = (u[..., None] * A + v[..., None] * B + w[..., None] * C)[k]; Q[y0:y1 + 1, x0:x1 + 1][k] = f[i]; B0[y0:y1 + 1, x0:x1 + 1][k] = own[i]
    return M, Q, B0


def paint(c):
    look = c; c = FIT[c].get('of', c); J = FIT[look]
    from scipy.spatial import cKDTree
    from scipy.ndimage import distance_transform_edt, gaussian_filter
    q = np.load(D + f'game-{c}.npz'); n = SIZE // 2; b, h = parts(c); x = np.asarray(Image.open(TMP + f'forge-{c}-c.png').resize((n, n), Image.LANCZOS)).astype('f4') / 255; N = np.asarray(Image.open(TMP + f'forge-{c}-n.png')).astype('f4') / 127.5 - 1; N = N.reshape(n, 2, n, 2, 3).mean((1, 3)); l = np.linalg.norm(N, axis=2, keepdims=True); bad = (l[..., 0] < .5) | (N[..., 2] < .05); N = N / np.maximum(l, 1e-6); N[bad] = [0, 0, 1]; say('pictures in; relief missing', round(float(bad.mean()), 3))
    M, front, ofhead = where(q, n // 2); front0 = front; ok = ~np.isnan(M[..., 0]); CP, CS = [np.concatenate(a) for a in zip(classes(b['P'], tint(b), {**J, **J.get('onbody', {})}), classes(h['P'], tint(h), J))]; CS[:len(CP) // 2] *= J['bodyskin'](CP[:len(CP) // 2]) if 'bodyskin' in J else 1; hh = (CP - [J['seat'][1], J['seat'][2], J['seat'][3]]) / [J['seat'][0], J['seat'][0] / STRETCH(J), J['seat'][0]]; nh = np.arange(len(CP)) >= len(CP) // 2; CS = np.where(nh & ((hh[:, 1] > J.get('hairline', .76)) | ((hh[:, 2] < 0) & (hh[:, 1] > J.get('chin', .30)))), 0, CS); tr = cKDTree(CP); sk = np.zeros(M.shape[:2]); d, i = tr.query(M[ok], 6, workers=3); sk[ok] = CS[i].mean(1); s0, _, yh = J['seat'][:3]; st = STRETCH(J); H = np.zeros_like(M); H[ok] = (M[ok] - [J['seat'][1], yh, J['seat'][3]]) / [s0, s0 / st, s0]; hair = ok & (H[..., 1] > .1) & (np.linalg.norm(H - [0, .5, 0], axis=2) < .62) & (sk < .5) & ~front & ~((np.abs(M[..., 0]) > .056) & (M[..., 1] < .845)); hair = ok & ofhead & (H[..., 1] > -.2) & (sk < .5) & ~front if 'ropes' in J else hair
    up = lambda a: np.asarray(Image.fromarray(a.astype('f4')).resize((n, n), Image.BILINEAR)); e = distance_transform_edt(~ok, return_distances=False, return_indices=True); sk, front, hair = [up(gaussian_filter(a.astype(float)[tuple(e)], .8)) for a in (sk, front, hair)]
    R = M[ok]; q1 = np.zeros(ok.shape); q1[ok] = naked(J, R); bare = up(gaussian_filter(q1, .7)); q2 = np.zeros(ok.shape); q3 = q2.copy(); q3[ok] = np.clip((.055 - np.linalg.norm(np.abs(R) * [1, 0, 0] + R * [0, 1, 1] - J['fist'], axis=1)) / .012, 0, 1); hands = up(q3)
    if 'arms' in J and len(J['arms']) > 2: u, _, v, _ = along(J, R); q2[ok] = (u >= J['arms'][1]) & (u < J['arms'][1] + J['arms'][2]) & (np.linalg.norm(v, axis=1) < .062) & (np.abs(R[:, 0]) > J['armpit'])
    cuff = up(gaussian_filter(q2, .7)); eyes = up(ok & (np.abs(H[..., 1] - J.get('eyes', .60)) < .05) & (np.abs(H[..., 0]) < .15) & front0); ahead = up(ok & (H[..., 2] > .05) & (H[..., 1] < J.get('hairline', .76)) & (H[..., 1] > 0))
    # painted shine: white strokes in hair, on cloth and along the arms. It turns to chrome in the night's light, so it is pulled down towards the colour round it
    W0 = J.get('skinfrom', (.38, .262))[1]; L = x @ LUM; warm = np.clip(((x[..., 0] - x[..., 2]) / (L + .05) - W0 + .062) / .06, 0, 1); surely = np.clip(((x[..., 0] - x[..., 2]) / (L + .05) - W0 + .012) / .02, 0, 1) * np.clip((L - .4) * 8, 0, 1) * np.maximum(ahead, J.get('sure', 0) * (L > .5) * ~(((up(H[..., 1]) > .20) & (up(H[..., 2]) < .10) | (up(H[..., 1]) > .70) | (up(H[..., 1]) > .08) & (np.abs(up(H[..., 0])) > .185)) | (up(M[..., 2]) < J.get('mane', -9)))); hair = hair * (1 - surely); skin = np.maximum(np.clip((sk - .35) / .3, 0, 1), surely); skin = skin * (1 - up(np.where(ok, J['never'](M), 0))) if 'never' in J else skin; t = np.where(hair > .5, J.get('hairshine', .20), J.get('clothshine', .27)); t = t + (J.get('skinshine', .70) - t) * np.maximum(skin, front); k = np.where(hair > .5, .10, J.get('clothkeep', .14)) * (1 - skin) + .35 * skin; K = np.where(L > t, t + (L - t) * k, L); face = np.clip(front * 4 - 2.5, 0, 1); K = K + (L - K) * face; y = x * (K / np.maximum(L, 1e-3))[..., None]
    if 'haircolour' in J: g = np.array(J['haircolour']); g = g / (g @ LUM); f = (np.clip((L - .14) * 5, 0, 1) * np.clip(hair * 2 - .5, 0, 1) * (1 - np.maximum(skin, front)))[..., None]; y = y + ((y @ LUM)[..., None] * g - y) * f * .85
    m1 = (skin > .95) & (warm > .9); ref = np.median(L[m1]) if m1.any() else .6; tone = np.median(x[m1 & (L > min(.55, ref))].reshape(-1, 3), 0) if m1.any() else np.ones(3) * .5; f = (skin * (1 - front) * np.clip((L - min(.74, ref * 1.3)) / .1, 0, 1))[..., None]; y = y + (tone * (K / (tone @ LUM))[..., None] - y) * f; own = np.median(x[(bare > .95) & (warm > .7) & (L > min(.45, ref * .8))].reshape(-1, 3), 0) if ((bare > .95) & (warm > .7)).any() else tone; g = (bare * J.get('armflat', .85))[..., None]; y = y + (own * .97 - y) * g; skin = np.maximum(skin, bare) * (1 - up(np.where(ok, J['never'](M), 0)) if 'never' in J else 1)      # bare arms: one even skin tone, the shading is the light's own
    dk = np.median(x[(cuff > .95) & (L < .3)].reshape(-1, 3), 0) if (cuff > .95).any() else tone; g = (cuff * np.clip((L - .20) / .08, 0, 1))[..., None]; y = y + (dk - y) * g; skin = skin * (1 - cuff); y = y * (1 + J.get('handlight', .45) * hands * (1 - skin) + J.get('clothlift', 0) * (1 - np.maximum(skin, front)) * (1 - np.clip(hair * 2 - .5, 0, 1)) + J.get('hairlift', .25) * np.clip(hair * 2 - .5, 0, 1) * (1 - front))[..., None]      # a clean edge where the glove begins; gloves and dark hair a little lighter
    if 'recolour' in J: up3 = lambda A: np.stack([up(np.where(ok, A[..., i], 0)) for i in range(3)], -1); y = J['recolour'](y, up3(M), up3(H), np.clip(hair * 2 - .5, 0, 1) * (1 - front), np.maximum(skin, front))
    w = eyes * np.clip((L - .16) * 8, 0, 1) * np.clip((W0 - .042 - (x[..., 0] - x[..., 2]) / (L + .05)) / .06, 0, 1); y = y * (1 + J.get('eyelight', .15) * w)[..., None]; lc = eyes * np.clip((x[..., 2] - x[..., 0] - J.get('lashcool', 9)) / .03, 0, 1) * np.clip((.72 - L) / .1, 0, 1); y = y + (np.array([.09, .06, .07]) - y) * lc[..., None]; say('skin tone', tone.round(3)); y = np.clip(y, 0, 1)
    os.makedirs(OUT, exist_ok=True); Image.fromarray((y * 255).round().astype('u1')).save(OUT + look + '.webp', quality=92, method=6, use_sharp_yuv=True)
    if look != c: p = OUT + 'list.json'; l = json.load(open(p)); l[look] = c; json.dump(l, open(p, 'w')); return say(look, 'is', c, 'in other colours')
    Image.fromarray(((N * .5 + .5) * 255).round().astype('u1')).save(OUT + c + '-n.webp', quality=88, method=6)
    # for the material, on each point: roughness, skin, depth of folds, hair
    i = lambda a: a[(q['UV'][:, 1] * n).astype(int).clip(0, n - 1), (q['UV'][:, 0] * n).astype(int).clip(0, n - 1)]; S, Hh, Fr = i(skin), None, i(front); Hh = i(np.clip(hair * 2 - .5, 0, 1)); np.savez_compressed(D + f'mat-{c}.npz', skin=S.astype('f4'), hair=(Hh * (1 - S)).astype('f4'), front=Fr.astype('f4'), eyes=(np.exp(-(((q['P'] - [J['seat'][1], yh, J['seat'][3]]) / [s0, s0 / st, s0] - [0, J.get('eyes', .60), 0])[:, 1] / .035) ** 2) * (q['part'] == 2) * (np.abs(q['P'][:, 0] / s0) < .15)).astype('f4')); say('painted', {f: os.path.getsize(OUT + c + f) // 1024 for f in ('.webp', '-n.webp')}, 'KB')


if __name__ == '__main__':
    todo = sys.argv[2:] or ['shape', 'thin', 'lay', 'bake', 'paint']
    for f in (shape, thin, lay, bake, paint):
        if f.__name__ in todo: f(sys.argv[1])
