"""The plain body made ready: floor at 0 with room for the boot soles, head at a seventh of her height, fingers closed for the gun, weights on the fight's own joints.
Blender's own axes here: Z up, she faces -Y, her left is +X. Metres."""
import bpy
import numpy as np
from scipy.sparse import coo_matrix
from scipy.spatial import cKDTree
SOLE, HEAD = .028, 1.19
BONES = ['hips', 'spine', 'chest', 'head', 'sword', 'gunR', 'gunL'] + [n + s for n in ('uarm', 'farm', 'hand', 'paul', 'thigh', 'shin', 'foot', 'toe') for s in 'LR']
ix = {n: i for i, n in enumerate(BONES)}
smooth = lambda x: (lambda t: t * t * (3 - 2 * t))(np.clip(x, 0, 1))
unit = lambda a: a / np.maximum(np.linalg.norm(a, axis=-1, keepdims=True), 1e-9)


def tris(F): F = np.asarray(F); return np.vstack([F[:, [0, 1, 2]], F[:, [0, 2, 3]]]) if F.shape[1] == 4 else F


def rot(axis, a):
    x, y, z = unit(np.asarray(axis, float)); c, s = np.cos(a), np.sin(a); K = np.array([[0, -z, y], [z, 0, -x], [-y, x, 0]]); return np.eye(3) + s * K + (1 - c) * K @ K


def normals(V, T):
    n = np.cross(V[T[:, 1]] - V[T[:, 0]], V[T[:, 2]] - V[T[:, 0]]); N = np.zeros_like(V); [np.add.at(N, T[:, i], n) for i in range(3)]; return unit(N)


def graph(T, n):
    e = np.vstack([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]); g = coo_matrix((np.ones(len(e) * 2), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), shape=(n, n)).tocsr(); g.data[:] = 1; return g


def relax(X, T, k=10, a=.5, fix=None):
    g = graph(T, len(X)); d = np.maximum(np.asarray(g.sum(1)).ravel(), 1); X = X.copy(); D = d.reshape(-1, *([1] * (X.ndim - 1)))
    for _ in range(k):
        Y = X + a * ((g @ X) / D - X)
        if fix is not None: Y[fix] = X[fix]
        X = Y
    return X


def borrow(P, V, T, *A):
    """What the nearest place on another surface carries (weights, groups): blended across the triangle it falls in."""
    from trimesh import Trimesh; from trimesh.proximity import closest_point; from trimesh.triangles import points_to_barycentric
    m = Trimesh(V, T, process=False); q, d, t = closest_point(m, P); b = np.clip(np.nan_to_num(points_to_barycentric(V[T[t]], q), nan=1 / 3), 0, 1); b /= b.sum(1, keepdims=True)
    return [np.einsum('ij,ijk->ik', b, a[T[t]]) for a in A], q, d


def clip(V, T, f, A):
    """The mesh where f > 0, triangles cut exactly along f = 0, so every hem is a clean line. A: dict of things carried by the points."""
    f = np.where(np.abs(f) < 1e-7, 1e-7, f); inside = f > 0; k = inside[T].sum(1); out = [T[k == 3]]; new = {}; add = []; base = len(V)
    def cut(a, b):
        key = (a, b) if a < b else (b, a)
        if key not in new: new[key] = base + len(add); add.append(key)
        return new[key]
    for t in T[(k == 1) | (k == 2)]:
        i = inside[t]; r = int(np.argmax(i) if i.sum() == 1 else np.argmin(i)); a, b, c = t[r], t[(r + 1) % 3], t[(r + 2) % 3]; p, q = cut(a, b), cut(a, c)
        out.append([[a, p, q]] if inside[a] else [[p, b, c], [p, c, q]])
    e = np.array(add, int).reshape(-1, 2); w = (f[e[:, 0]] / (f[e[:, 0]] - f[e[:, 1]]))[:, None]; mixd = lambda X: np.vstack([X, X[e[:, 0]] * (1 - w) + X[e[:, 1]] * w])
    T2 = np.vstack([np.asarray(o, int).reshape(-1, 3) for o in out]); V2 = mixd(V); A2 = {n: mixd(a) for n, a in A.items()}; u, i = np.unique(T2, return_inverse=True); return V2[u], i.reshape(-1, 3), {n: a[u] for n, a in A2.items()}


def rim(T):
    """The open edges, each as (from, to), in the direction the surface runs."""
    e = np.vstack([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]); s = {tuple(x) for x in e.tolist()}; return np.array([x for x in s if (x[1], x[0]) not in s], int).reshape(-1, 2)


def turn_in(V, T, A, depth, also=0):
    """Gives cloth an edge with thickness: the rim is carried inwards."""
    N = normals(V, T); e = rim(T); u = np.unique(e); m = {int(a): len(V) + i for i, a in enumerate(u)}; m2 = {int(a): len(V) + len(u) + i for i, a in enumerate(u)}; g = relax(V, T, 6); inward = unit(g[u] - V[u]); r1 = V[u] - N[u] * depth; r2 = r1 - N[u] * depth * .2 + inward * also
    X = [[a, m[b], b] for a, b in e] + [[a, m[a], m[b]] for a, b in e]; Y = [[m[a], m2[b], m[b]] for a, b in e] + [[m[a], m2[a], m2[b]] for a, b in e]
    return np.vstack([V, r1, r2]), np.vstack([T, X, Y]), {n: np.vstack([a, a[u], a[u]]) for n, a in A.items()}


def subdivide(V, F, times=1, A=None, uv=None):
    """Blender's own smooth subdivision, carrying point data along."""
    me = bpy.data.meshes.new('s'); me.from_pydata(V.tolist(), [], np.asarray(F).tolist()); o = bpy.data.objects.new('s', me); bpy.context.collection.objects.link(o)
    if uv is not None: l = me.uv_layers.new(name='uv'); l.data.foreach_set('uv', uv.astype(np.float32).ravel())
    m = o.modifiers.new('s', 'SUBSURF'); m.levels = m.render_levels = times; m.boundary_smooth = 'PRESERVE_CORNERS'; dg = bpy.context.evaluated_depsgraph_get(); q = o.evaluated_get(dg).to_mesh()
    P = np.empty(len(q.vertices) * 3, np.float32); q.vertices.foreach_get('co', P); P = P.reshape(-1, 3).astype(float); Q = np.empty(len(q.loops), np.int32); q.loops.foreach_get('vertex_index', Q); Q = Q.reshape(-1, 4).astype(int); U = None
    if uv is not None: U = np.empty(len(q.loops) * 2, np.float32); q.uv_layers[0].data.foreach_get('uv', U); U = U.reshape(-1, 4, 2)
    bpy.data.objects.remove(o); return P, Q, U


class Body: pass


def load(work):
    d = np.load(work + '/base.npz'); b = Body(); b.names = [str(n) for n in d['names']]; G = d['G']; V = d['V'].astype(float); F = d['F'].astype(int); b.uv = d['uv'].reshape(-1, 4, 2); jn = [str(x) for x in d['joints']]; J = {n: d['J'][i].astype(float) for i, n in enumerate(jn)}
    col = lambda n: G[:, b.names.index(n)]; b.g = lambda n: col(n) > .5; z0 = V[b.g('body'), 2].min(); up = np.array([0, 0, SOLE - z0]); V += up; J = {n: j + up for n, j in J.items()}
    # head: larger by an eighth, from the base of the skull, eased in up the neck
    h = J['head'][0]; hw = col('head') + .5 * col('neck_01'); loose = np.zeros(len(V), bool)
    for n in b.names:
        if n.startswith('helper-') and any(q in n for q in ('eye', 'teeth', 'tongue', 'hair')): loose |= b.g(n)
    hw = np.where(loose, 1, hw); k = smooth((V[:, 2] - h[2] + .05) / .07) * smooth(hw * 1.6); V = V + (V - h) * ((HEAD - 1) * k)[:, None]
    J['head'][1] = h + (J['head'][1] - h) * HEAD
    # a smaller nose than the sliders give
    m = np.where(b.g('body') & (np.abs(V[:, 2] - h[2]) < .06))[0]; t = V[m[np.argmin(V[m, 1])]]; k = np.exp(-(((V - t) / [.020, .022, .020]) ** 2).sum(1)) * (V[:, 1] < t[1] + .05); V = V + k[:, None] * [0, .0065, .0015]
    # fingers
    for S, s in (('R', 'r'), ('L', 'l')): V = close_hand(V, J, G, b.names, s)
    b.V, b.F, b.G, b.J, b.col = V, F, G, J, col
    # weights: the tool's 53 joints onto the fight's 23
    W = np.zeros((len(V), len(BONES))); L = {'pelvis': {'hips': 1}, 'Root': {'hips': 1}, 'spine_01': {'hips': .35, 'spine': .65}, 'spine_02': {'spine': .7, 'chest': .3}, 'spine_03': {'chest': 1}, 'neck_01': {'chest': .45, 'head': .55}, 'head': {'head': 1}}
    for S in 'LR':
        s = S.lower(); L.update({f'clavicle_{s}': {'chest': .72, 'paul' + S: .28}, f'upperarm_{s}': {'uarm' + S: 1}, f'lowerarm_{s}': {'farm' + S: 1}, f'thigh_{s}': {'thigh' + S: 1}, f'calf_{s}': {'shin' + S: 1}, f'foot_{s}': {'foot' + S: 1}, f'ball_{s}': {'toe' + S: 1}}); L.update({n: {'hand' + S: 1} for n in b.names if n.endswith('_' + s) and n.split('_')[0] in ('hand', 'index', 'middle', 'ring', 'pinky', 'thumb')})
    for n, to in L.items():
        if n in b.names:
            for t, k in to.items(): W[:, ix[t]] += col(n) * k
    b.W = W / np.maximum(W.sum(1, keepdims=True), 1e-9); return b


# how far each finger joint closes, in degrees: knuckle, middle, end
GRIP = {'r': {'index': (42, 48, 22), 'middle': (62, 78, 42), 'ring': (66, 80, 44), 'pinky': (70, 80, 44)}, 'l': {'index': (44, 58, 30), 'middle': (50, 62, 32), 'ring': (54, 64, 34), 'pinky': (58, 66, 34)}}


def close_hand(V, J, G, names, s):
    P = {n: J[f'{n}_{s}'][0].copy() for n in ('hand', 'index_01', 'middle_01', 'ring_01', 'pinky_01', 'thumb_01', 'thumb_02', 'thumb_03')}; tip = J[f'thumb_03_{s}'][1]
    fwd = unit(P['middle_01'] - P['hand']); side = unit(P['index_01'] - P['pinky_01']); n = unit(np.cross(fwd, side)); w = np.stack([G[:, names.index(m)] if m in names else np.zeros(len(V)) for m in (f'hand_{s}',)], 1)
    n *= np.sign((tip - P['hand']) @ n - .25 * 0) or 1; V = V.copy(); out = V.copy()
    # n points out of the palm; each finger turns about the line across it, so its tip goes towards n
    for f, ang in GRIP[s].items():
        M, at = np.eye(3), None; W = [G[:, names.index(f'{f}_0{i}_{s}')] for i in (1, 2, 3)]; tot = np.zeros((len(V), 3)); used = np.zeros(len(V)); T = np.eye(4)
        for i in range(3):
            a = J[f'{f}_0{i + 1}_{s}'][0]; e = J[f'{f}_0{i + 1}_{s}'][1]; ax = unit(np.cross(unit(e - a), n)); R = np.eye(4); R[:3, :3] = rot(ax, np.radians(ang[i])); R[:3, 3] = a - R[:3, :3] @ a; T = T @ R; tot += W[i][:, None] * (V @ T[:3, :3].T + T[:3, 3]); used += W[i]
        out += tot - used[:, None] * V
    T = np.eye(4); tot = np.zeros((len(V), 3)); used = np.zeros(len(V))
    for i, (flex, across) in enumerate(((18, 30), (26, 0), (30, 0))):
        a, e = J[f'thumb_0{i + 1}_{s}']; dr = unit(e - a); ax = unit(np.cross(dr, -side)); R3 = rot(ax, np.radians(flex)); 
        if across: R3 = rot(np.cross(dr, n), np.radians(across)) @ R3
        R = np.eye(4); R[:3, :3] = R3; R[:3, 3] = a - R3 @ a; T = T @ R; k = G[:, names.index(f'thumb_0{i + 1}_{s}')]; tot += k[:, None] * (V @ T[:3, :3].T + T[:3, 3]); used += k
    return out + tot - used[:, None] * V
