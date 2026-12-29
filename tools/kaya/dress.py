"""Step 2b: Kaya's clothes at full detail, built the way the clothing skill describes: grown from a calm dummy, cut on clean lines, folds made by letting real cloth settle on her.
   python3 tools/kaya/dress.py <work> [part ...]      writes <work>/part-<name>.npz (points, triangles, weights, which piece)"""
import bpy, os, sys, time
import numpy as np
from scipy.ndimage import gaussian_filter
from scipy.spatial import cKDTree, ConvexHull
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pic
from body import *


def push(P, V, T, gap, N=None):
    """No point nearer to the body than gap."""
    from trimesh import Trimesh; from trimesh.proximity import closest_point
    m = Trimesh(V, T, process=False); q, d, t = closest_point(m, P); n = m.face_normals[t]; s = np.einsum('ij,ij->i', P - q, n); s = np.sign(s) * d; low = s < gap; P = P.copy(); g = np.broadcast_to(gap, len(P)); P[low] = q[low] + n[low] * g[low, None]; return P


def smooth_rim(P, T, n=12):
    """Evens the cut line itself, so an edge is a curve and not steps."""
    e = np.sort(np.vstack([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]), 1); u, c = np.unique(e, axis=0, return_counts=True); u = u[c == 1]; P = P.copy(); k = np.zeros(len(P)); np.add.at(k, u.ravel(), 1); m = k > 0
    for i in range(n * 2): S = np.zeros_like(P); np.add.at(S, u[:, 0], P[u[:, 1]]); np.add.at(S, u[:, 1], P[u[:, 0]]); P[m] += (.5 if i % 2 == 0 else -.52) * (S[m] / k[m, None] - P[m])
    return P


def settle(V, T, BV, BT, pin, shrink, frames=40, bend=.6, stiff=12, mass=.25, gravity=1., goal=None, gap=.003, quality=7, air=1., pressure=0):
    """Lets cloth fall on the body. shrink below 0 makes the cloth larger than it is drawn, so it has to fold."""
    pic.fresh(); S = bpy.context.scene; S.gravity = (0, 0, -9.81 * gravity); S.frame_start, S.frame_end = 1, frames; bo = pic.add('body', BV, BT); bo.modifiers.new('c', 'COLLISION'); bo.collision.thickness_outer = gap; bo.collision.thickness_inner = .02; bo.collision.cloth_friction = 12
    o = pic.add('cloth', V, T); g = o.vertex_groups.new(name='pin'); h = o.vertex_groups.new(name='shrink')
    for i, (p, k) in enumerate(zip(pin, shrink)): g.add([i], float(p), 'REPLACE'); h.add([i], float(k), 'REPLACE')
    m = o.modifiers.new('cloth', 'CLOTH'); c = m.settings; c.quality = quality; c.mass = mass; c.air_damping = air; c.tension_stiffness = c.compression_stiffness = stiff; c.shear_stiffness = stiff * .5; c.bending_stiffness = bend; c.vertex_group_mass = 'pin'; c.pin_stiffness = 1; k = float(np.max(np.abs(shrink))) or 1; c.vertex_group_shrink = 'shrink'; c.shrink_min = 0; c.shrink_max = 0
    h2 = np.asarray(shrink, float); lo = h2.min(); c.shrink_min = 0; c.shrink_max = lo
    for i, x in enumerate(h2): h.add([i], float(x / lo) if lo else 0., 'REPLACE')
    if pressure: c.use_pressure = True; c.uniform_pressure_force = pressure
    m.collision_settings.distance_min = gap; m.collision_settings.use_self_collision = True; m.collision_settings.self_distance_min = .003; m.point_cache.frame_end = frames
    for f in range(1, frames + 1): S.frame_set(f)
    q = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).data; P = np.empty(len(q.vertices) * 3, np.float32); q.vertices.foreach_get('co', P); return P.reshape(-1, 3).astype(float)


class Dress:
    def __init__(s, work):
        s.work = work; b = s.b = load(work); f = b.g('helper-tights')[b.F].all(1); F = b.F[f]; u, i = np.unique(F, return_inverse=True); s.SV, q, _ = subdivide(b.V[u], i.reshape(-1, 4), 2); s.ST = tris(q)
        f = b.g('body')[b.F].all(1); F = b.F[f]; u, i = np.unique(F, return_inverse=True); s.bu = u; s.BV, s.BT, s.BW = b.V[u], tris(i.reshape(-1, 4)), b.W[u]; s.BQ = i.reshape(-1, 4); s.Buv = b.uv[f]
        s.dummy = push(relax(s.SV, s.ST, 14), s.BV, s.BT, .001); s.N = normals(s.dummy, s.ST); pic.fresh()

    def save(s, name, V, T, W=None, piece=None, rounds=2):
        if W is None: (W,), _, _ = borrow(V, s.BV, s.BT, s.BW); W = relax(W, T, rounds)
        W = np.clip(W, 0, None); W /= W.sum(1, keepdims=True); np.savez_compressed(f'{s.work}/part-{name}.npz', V=V, T=T, W=W, piece=np.zeros(len(V), int) if piece is None else piece); print(name, len(V), 'points', len(T), 'triangles')

    def folds(s, Q, T):
        """The folds a game figure needs to read from far off, laid over the real ones: behind and above the knee, out from the crotch, stacked over the boot."""
        N = normals(relax(Q, T, 6), T); d = np.zeros(len(Q)); z = Q[:, 2]; ridge = lambda t: (1 - np.abs(np.sin(t))) ** 1.6 * 1.5 - .45
        for sd, t in ((1, 'l'), (-1, 'r')):
            hp, kn, an = (s.b.J[k + t][0] for k in ('thigh_', 'calf_', 'foot_')); on = Q[:, 0] * sd > 0; c = np.where((z > kn[2])[:, None], hp + np.outer((z - hp[2]) / (kn[2] - hp[2]), kn - hp), kn + np.outer((z - kn[2]) / (an[2] - kn[2]), an - kn)); r = Q - c; a = np.arctan2(r[:, 0] * sd, -r[:, 1]); bk = .5 - .5 * np.cos(a); fr = 1 - bk
            w = .5 * np.sin(a * 2 + sd) + .35 * np.sin(a * 3 + 1.7 * sd); k = .0062 * np.exp(-((z - kn[2] - .005) / .050) ** 2) * (.35 + .65 * bk) * ridge(z * 82 + w * 1.1 + np.abs(a) * .8)
            k += .0048 * np.exp(-((z - kn[2] - .085) / .035) ** 2) * fr * ridge(z * 62 - np.sin(a) * 1.8 + sd); k += .0068 * smooth((.43 - z) / .07) * smooth((z - .285) / .02) * ridge(z * 74 + 1.3 * np.sin(a + .6 * sd) + .6 * np.sin(2 * a))
            k += .0045 * np.exp(-((z - .845) / .055) ** 2) * fr * smooth((.13 - Q[:, 0] * sd) / .06) * ridge(z * 70 + Q[:, 0] * sd * 55); k += .0040 * np.exp(-((z - .80) / .04) ** 2) * bk * ridge(z * 75 - Q[:, 0] * sd * 22); d += np.where(on, k, 0)
        return Q + N * (1.75 * relax(d, T, 1, .5))[:, None]

    # ---- trousers: loose at knee and shin, tucked into the boots and hanging over their edge (needs the boots first)
    def trousers(s):
        V, N = s.dummy, s.N; z = V[:, 2]; WAIST, HEM = 1.033, .270; ease = np.interp(z, [.27, .284, .31, .34, .45, .55, .75, .95, 1.03], [.020, .032, .031, .026, .020, .016, .012, .007, .004]); P = V + N * ease[:, None]
        f = np.minimum(WAIST - z, z - HEM); f[np.abs(V[:, 0]) > .30] = -1; P, T, _ = clip(P, s.ST, f, {}); z = P[:, 2]; fix = np.unique(rim(T)); P = smooth_rim(relax(P, T, 6, fix=fix), T)
        d = np.load(s.work + '/part-boots.npz'); u = d['piece'] == 0; F = d['T'][u[d['T']].all(1)]; pic.fresh(); o = pic.add('b', d['V'], F); m = o.modifiers.new('d', 'DECIMATE'); m.ratio = .05; q = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).data; bv = np.array([v.co for v in q.vertices]); bt = np.array([p.vertices[:] for p in q.polygons]); used, inv = np.unique(bt, return_inverse=True); CV, CT = np.vstack([s.BV, bv[used]]), np.vstack([s.BT, inv.reshape(-1, 3) + len(s.BV)]); boot = lambda P, g: (lambda lo: (P.__setitem__(lo, push(P[lo], bv[used], inv.reshape(-1, 3), g)), P)[1])(np.where(P[:, 2] < .36)[0]); P = boot(push(P, s.BV, s.BT, .004), .0025)
        pin = np.maximum(smooth((z - .995) / .02), smooth((.279 - z) / .004)); big = np.interp(z, [.275, .30, .46, .52, .60, .70, .88, .97, 1.0], [-.02, -.10, -.09, -.11, -.075, -.05, -.05, -.02, 0])
        t = time.time(); kept = s.work + '/cloth-trousers.npy'; Q = np.load(kept) if os.path.exists(kept) and len(np.load(kept)) == len(P) else settle(P, T, CV, CT, pin, big, 44, bend=.12, stiff=15, mass=.35, gravity=1.4); np.save(kept, Q); print('cloth', round(time.time() - t, 1), 's'); Q = s.folds(relax(Q, T, 6, .6), T); Q = push(Q, s.BV, s.BT, .003); low = smooth((.40 - Q[:, 2]) / .05)[:, None]; Q = Q + (relax(Q, T, 7, .5) - Q) * low; Q = push(Q, s.BV, s.BT, .003); Q0 = turn_in(Q, T, {}, .003)[:2]; Vs, Ts, pc, off = [Q0[0]], [Q0[1]], [np.zeros(len(Q0[0]), int)], len(Q0[0]); N = normals(relax(Q, T, 8), T); C = relax(Q, T, 8)
        def patch(f, H, k):
            nonlocal off; V, T2, A = clip(C, T, f, dict(n=N, f=f[:, None], q=Q)); f2 = A['f'][:, 0]; b = np.einsum('ij,ij->i', A['q'] - V, A['n']); V = V + A['n'] * (np.maximum(b, 0) * .7 + .0008 + H * smooth(f2 / .0045))[:, None]; V[f2 < 1e-4] = A['q'][f2 < 1e-4]; Vs.append(V); Ts.append(T2 + off); pc.append(np.full(len(V), k)); off += len(V)
        for sd, t in ((1, 'l'), (-1, 'r')): # a cargo pocket outside each thigh and a flap over each back pocket
            hp, kn = s.b.J[f'thigh_{t}'][0], s.b.J[f'calf_{t}'][0]; w = (C[:, 2] - hp[2]) / (kn[2] - hp[2]); c = hp + np.outer(w, kn - hp); r = C - c; on = C[:, 0] * sd > .01; a = np.arctan2(-r[:, 1], r[:, 0] * sd); rad = np.linalg.norm(r[:, :2], axis=1); arc = a * rad; zz = C[:, 2]
            def box(c0, hw, z0, z1, sl=0): f = np.minimum(hw - np.abs(arc - c0), np.minimum(zz - z0 - sl * (arc - c0), z1 - zz)); return np.where(on & (np.abs(a) < 3), f, -1)
            patch(box(.012, .066, .615, .775), .0085, 1); patch(box(.012, .070, .738, .790, 0), .0135, 2)
            x = C[:, 0] * sd; f = np.minimum(np.minimum(.058 - np.abs(x - .092), zz - .862 - .16 * np.abs(x - .092)), .912 - zz); patch(np.where(C[:, 1] > 0, f, -1), .0045, 2)
        V = np.vstack(Vs); (W,), _, _ = borrow(V, s.BV, s.BT, s.BW); k = smooth((V[:, 2] - .96) / .03)[:, None]; s.save('trousers', V, np.vstack(Ts), W * (1 - k) + np.eye(len(BONES))[ix['hips']] * k, np.concatenate(pc), 0)

    # ---- the sleeveless top, high at the neck, cut in towards the neck at the shoulders
    def top(s):
        V = s.dummy; z = V[:, 2]; calm = smooth((z - 1.12) / .05) * smooth((1.40 - z) / .05) * smooth((-V[:, 1] + .02) / .04); C = push(relax(V, s.ST, 45), s.BV, s.BT, .001); V = V + (C - V) * calm[:, None]; V = push(V, s.BV, s.BT, .001); N = normals(V, s.ST); (AW,), _, _ = borrow(V, s.BV, s.BT, s.BW); arm = AW[:, ix['uarmL']] + AW[:, ix['uarmR']] + .0 * AW[:, 0]; arm = relax(arm, s.ST, 3)
        x, y, z = np.abs(V[:, 0]), V[:, 1], V[:, 2]; nk = s.b.J['neck_01'][0]; collar = 1.528 + .10 * (y - nk[1]); hole = np.interp(z, [1.285, 1.32, 1.345, 1.375, 1.41, 1.44, 1.47, 1.60], [.26, .172, .146, .118, .098, .085, .082, .30])
        f = np.minimum(np.minimum(np.minimum(z - 1.010, (collar - z)), (hole - x) * .8), (.30 - arm) * .12); f[x > .20] = -1; f = relax(f, s.ST, 1); ease = np.interp(z, [.99, 1.10, 1.30, 1.45, 1.53], [.003, .004, .0035, .004, .006]); P, T, _ = clip(V + N * ease[:, None], s.ST, f, {}); z = P[:, 2]; r = np.zeros(len(P)); r[np.unique(rim(T))] = 1; near = np.minimum(1, relax(r, T, 3) * 6)
        P = push(P, s.BV, s.BT, .003); big = np.interp(z, [1.01, 1.03, 1.06, 1.14, 1.20, 1.23], [0, -.06, -.08, -.06, -.02, 0]); Q = settle(P, T, s.BV, s.BT, np.maximum.reduce([near * (z > 1.2), smooth((1.03 - z) / .01), smooth((z - 1.20) / .04)]), big, 30, bend=.08, stiff=18, mass=.2, gravity=1.2); calm = relax(Q, T, 7, .6); Q = push(smooth_rim(push(Q + (calm - Q) * (.55 + .45 * smooth((.05 - np.abs(Q[:, 0])) / .03) * (Q[:, 1] > .0))[:, None], s.BV, s.BT, .0025), T), s.BV, s.BT, .003); V, T = turn_in(Q, T, {}, .003)[:2]; (W,), _, _ = borrow(V, s.BV, s.BT, s.BW); W = relax(W, T, 2); k = smooth((1.075 - V[:, 2]) / .05)[:, None]; hips = np.eye(len(BONES))[ix['hips']]; s.save('top', V, T, W * (1 - k) + hips * k)

    # ---- long fingerless gloves
    def gloves(s):
        b = s.b; V0, q, _ = subdivide(s.BV, s.BQ, 2); T0 = tris(q); G = b.G[s.bu]; Vs, Ts, off = [], [], 0
        for S, t in (('R', 'r'), ('L', 'l')):
            fing = sum(b.col(f'{f}_0{i}_{t}') for f in ('index', 'middle', 'ring', 'pinky') for i in (2, 3)) + b.col(f'thumb_03_{t}'); kn = sum(b.col(f'{f}_01_{t}') for f in ('index', 'middle', 'ring', 'pinky')) * .42 + b.col(f'thumb_02_{t}') * .35
            near = (s.BW[:, ix['hand' + S]] + s.BW[:, ix['farm' + S]] > .5); k = near[s.BT].any(1); (A,), _, _ = borrow(V0[(sel := (np.sign(V0[:, 0]) == (1 if S == 'L' else -1)) & (np.abs(V0[:, 0]) > .28))], s.BV, s.BT, np.c_[fing[s.bu] + kn[s.bu]]); tip = np.full(len(V0), 9.); tip[sel] = A[:, 0]
            el, wr = b.J[f'lowerarm_{t}'][0], b.J[f'hand_{t}'][0]; L = np.linalg.norm(wr - el); u = ((V0 - el) @ unit(wr - el)) / L; f = np.minimum(.42 - tip, (u - .30) * L * 6); f[~sel] = -9; P, T, _ = clip(V0, T0, relax(f, T0, 1), {}); N = normals(P, T); u = ((P - el) @ unit(wr - el)) / L
            a = np.arctan2(*((P - el) @ np.stack([unit(np.cross(wr - el, [0, 0, 1])), unit(np.cross(np.cross(wr - el, [0, 0, 1]), wr - el))]).T).T); fold = np.exp(-((u - .97) / .13) ** 2) * (.0026 * np.sin(u * 95 + 1.3 * np.sin(a * 2 + 1) + a) + .0012) + np.exp(-((u - .55) / .22) ** 2) * .0009 * np.sin(u * 52 + 2 * np.sin(a + 2)); cuff = .0026 * smooth((.375 - u) / .012)
            e = np.interp(u, [.3, .8, 1, 1.3], [.0040, .0030, .0024, .0020]); P = relax(P + N * (e + fold + cuff)[:, None], T, 1, .3); P, T, _ = turn_in(P, T, {}, .0025); Vs.append(P); Ts.append(T + off); off += len(P)
        s.save('gloves', np.vstack(Vs), np.vstack(Ts))

    # ---- boots: every level of foot and shin wrapped in its tight outline, melted together, on a lugged sole
    def boots(s):
        from skimage.measure import marching_cubes; b = s.b; out = [[], [], [], []]; off = 0
        for S, t in (('L', 'l'), ('R', 'r')):
            k = 1 if S == 'L' else -1; an = b.J[f'foot_{t}'][0]; P = s.SV[(s.SV[:, 0] * k > 0) & (s.SV[:, 2] < .36)]; B = s.BV[(s.BV[:, 0] * k > 0) & (s.BV[:, 2] < .36)]; P = np.vstack([P, B]); ball = b.J[f'ball_{t}'][0]; d = unit((ball - an) * [1, 1, 0]); side = np.array([-d[1], d[0], 0]); rel = lambda X: np.stack([(X - an) @ side, (X - an) @ d, X[:, 2]], 1); Q = rel(P)
            h = .0028; g = [np.arange(lo, hi, h) for lo, hi in ((-.085, .085), (-.10, .235), (.0, .345))]; X, Y = np.meshgrid(g[0], g[1], indexing='ij'); grid = np.c_[X.ravel(), Y.ravel()]; D = np.zeros((len(g[0]), len(g[1]), len(g[2])))
            for i, zz in enumerate(g[2]):
                zq = max(zz, SOLE + .012); q = Q[np.abs(Q[:, 2] - zq) < .011][:, :2]
                if zz < .11: # the toe cap keeps its height to the front
                    a = np.linspace(0, 2 * np.pi, 24); r = np.sqrt(max(0, 1 - ((zz - SOLE - .018) / .046) ** 2)) if zz > SOLE + .018 else 1; q = np.vstack([q, np.c_[.034 * r * np.cos(a) - .004, .142 + .046 * r * np.sin(a)]]) if r > .05 else q
                H = ConvexHull(q); D[:, :, i] = np.max(grid @ H.equations[:, :2].T + H.equations[:, 2], 1).reshape(X.shape)
            wall = np.interp(g[2], [0, .06, .13, .30, .345], [.0050, .0055, .0075, .0120, .0145]); D -= wall; D = gaussian_filter(D, (2.2, 2.2, 2.6)); Z = np.broadcast_to(g[2], D.shape); YY = np.broadcast_to(g[1][None, :, None], D.shape); TOP = .292; ang = np.arctan2(X, Y)[:, :, None]
            crease = .0030 * np.exp(-((Z - .135 + .10 * (YY - .03)) / .040) ** 2) * np.sin((Z + .35 * YY * (YY > 0) - .25 * YY) * 230 + np.sin(ang * 2) * 1.2); D = D + crease - .0032 * smooth((Z - TOP + .030) / .004); D2 = np.maximum(np.maximum(D, Z - TOP), SOLE - .004 - Z); inner = D + .0060; D3 = np.maximum(D2, -np.maximum(inner, .235 - Z)); V, F, _, _ = marching_cubes(D3, 0, spacing=(h, h, h)); V += [g[0][0], g[1][0], g[2][0]]; F = F[:, ::-1]
            parts = [(V, F, 0)]
            # the sole: the outline of the upper, wider, with a heel and lugs
            iz = np.argmin(abs(g[2] - .036)); field = D[:, :, iz]; from_c = [];
            hs = np.arange(-.004, .044, .0024); S3 = np.zeros((len(g[0]), len(g[1]), len(hs))); yy = g[1][None, :]; xx = g[0][:, None]
            for i, zz in enumerate(hs):
                e = field - .0065; arch = .010 * np.exp(-((yy - .035) / .022) ** 2) + .010 * smooth((yy - .15) / .05); low = arch - zz; lug = (np.abs(((yy + .002) / .017) % 1 - .5) > .36) & (np.abs(xx) > .012); cutm = np.where(lug & (yy > .06), .0075 - zz, -1); heelcut = np.where(lug & (yy < .0), .0060 - zz, -1); S3[:, :, i] = np.maximum.reduce([x + 0 * e for x in [e + .0016 * (np.abs(zz - .023) < .0013), np.full_like(e, zz - .034), low, cutm, heelcut]])
            S3 = gaussian_filter(S3, (.6, .6, .45)); S3[:, :, 0] = np.maximum(S3[:, :, 0], .002); V, F, _, _ = marching_cubes(S3, 0, spacing=(h, h, .0024)); V += [g[0][0], g[1][0], hs[0]]; V[:, 2] -= V[:, 2].min(); parts.append((V, F[:, ::-1], 1))
            # laces up the front: the front of the upper, level by level
            fr = lambda z, x=0.: (lambda c: np.array([x, g[1][c], z]))(np.max(np.where(D2[np.argmin(abs(g[0] - x)), :, np.argmin(abs(g[2] - z))] < 0)[0])); lv = [(z, w) for z, w in zip(np.linspace(.118, .272, 9), np.linspace(.017, .021, 9))]
            tube = lambda pts, r, n=6: tube_mesh(np.array(pts), r, n)
            for i, (z0, w0) in enumerate(lv):
                for sg in (-1, 1):
                    p = fr(z0, sg * w0) + [0, .0022, 0]; V, F = ring(p, unit(np.array([sg * .55, 1, 0])), .0042, .0013); parts.append((V, F, 3))
                    if i < len(lv) - 1: z1, w1 = lv[i + 1]; pts = [fr(z0 + (z1 - z0) * u, sg * (w0 + (-w1 - w0) * u)) + [0, .0034 + .0028 * np.sin(np.pi * u) + (.0012 if sg > 0 else 0), 0] for u in np.linspace(0, 1, 7)]; parts.append((*tube(pts, .0019), 2))
            for sg in (-1, 1): p = fr(.274, 0) + [0, .006, 0]; parts.append((*tube([p + np.array([sg * .021 * np.sin(np.pi * u), .003, .012 * np.sin(np.pi * 2 * u) * .8 - .004 * u]) for u in np.linspace(0, 1, 9)], .0018), 2)); parts.append((*tube([p + np.array([sg * .014 * u, .003 + .003 * u, -.034 * u]) for u in np.linspace(0, 1, 5)], .0017), 2))
            for V, F, pc in parts: V = an * [1, 1, 0] + V[:, :1] * side + V[:, 1:2] * d + V[:, 2:] * [0, 0, 1]; F = F if np.linalg.det(np.stack([side, d, [0, 0, 1]])) > 0 else F[:, ::-1]; out[0].append(V); out[1].append(F + off); out[2].append(np.full(len(V), pc)); off += len(V)
        V, T, pc = np.vstack(out[0]), np.vstack(out[1]), np.concatenate(out[2]); W = np.zeros((len(V), len(BONES)))
        for S, t in (('L', 'l'), ('R', 'r')):
            m = V[:, 0] * (1 if S == 'L' else -1) > 0; an, ba = b.J[f'foot_{t}'][0], b.J[f'ball_{t}'][0]; d = unit((ba - an) * [1, 1, 0]); up = smooth((V[:, 2] - .088) / .085); toe = smooth(((V - an) @ d - np.linalg.norm((ba - an)[:2]) + .012) / .055) * (1 - up); W[m, ix['shin' + S]] = up[m]; W[m, ix['foot' + S]] = ((1 - up) * (1 - toe))[m]; W[m, ix['toe' + S]] = toe[m]
        s.save('boots', V, T, W, pc)

    # ---- the belt: the outer line of the waist, so it bridges, with loops and a buckle
    def belt(s):
        d = np.load(s.work + '/part-trousers.npz'); P = np.vstack([d['V'], np.load(s.work + '/part-top.npz')['V']]); Vs, Ts, pc, off = [], [], [], 0
        def put(V, T, k):
            nonlocal off; Vs.append(V); Ts.append(T + off); pc.append(np.full(len(V), k)); off += len(V)
        q = P[np.abs(P[:, 2] - 1.018) < .020][:, :2]; h = q[ConvexHull(q).vertices]; c = h.mean(0); a = np.linspace(0, 2 * np.pi, 121)[:-1]; e = ConvexHull(q).equations; dirs = np.c_[np.sin(a), -np.cos(a)]; r = np.min((-(e[:, 2] + e[:, :2] @ c))[None] / np.maximum(dirs @ e[:, :2].T, 1e-6), 1); r = gaussian_filter(r, 2, mode='wrap'); s.belt_at = lambda ang, ex: np.r_[c + np.array([np.sin(ang), -np.cos(ang)]) * (np.interp(ang % (2 * np.pi), a, r, period=2 * np.pi) + ex)]
        prof = [(.0005, -.0185), (.0035, -.0195), (.0052, -.018), (.0056, -.0165), (.0056, .0165), (.0052, .018), (.0035, .0195), (.0005, .0185)]; n = len(prof); tilt = lambda an: .004 * np.cos(an); V = np.array([[*s.belt_at(t, ex), 1.018 + zz + tilt(t)] for t in a for ex, zz in prof]); T = []
        for i in range(len(a)):
            for j in range(n - 1): p, q1 = i * n + j, ((i + 1) % len(a)) * n + j; T += [[p, q1, q1 + 1], [p, q1 + 1, p + 1]]
        put(V, np.array(T), 0)
        def strip(an, w, zz, th=.0025, base=.0056, k=1):
            g = []; m = 5
            for i in range(m): t = an + (i / (m - 1) - .5) * w / .14; g.append([*s.belt_at(t, base + th * (1 if 0 < i < m - 1 else .2))])
            V = np.array([[*p, z1 + tilt(an)] for z1 in (zz[0], zz[0] + .002, zz[1] - .002, zz[1]) for p in g]); V[:m, :2] += (c - V[:m, :2]) * .02; V[-m:, :2] += (c - V[-m:, :2]) * .02; T = [t for r1 in range(3) for i in range(m - 1) for t in ([r1 * m + i, r1 * m + i + 1, (r1 + 1) * m + i + 1], [r1 * m + i, (r1 + 1) * m + i + 1, (r1 + 1) * m + i])]; put(V, np.array(T), k)
        for an in (.62, -.62, 1.75, -1.75, np.pi): strip(an, .012, (.990, 1.044))
        # buckle: a frame with a prong
        f0 = np.array([*s.belt_at(0, .0078), 1.018 + .004]); pts = [f0 + [x, -.0006, z] for x, z in ((-.021, -.0215), (0, -.0225), (.021, -.0215), (.0225, 0), (.021, .0215), (0, .0225), (-.021, .0215), (-.0225, 0), (-.021, -.0215))]; put(*tube_mesh(np.array(pts), .0030, 8), 2); put(*tube_mesh(np.array([f0 + [-.021, -.002, 0], f0 + [0, -.0042, 0], f0 + [.024, -.0030, 0]]), .0022, 6), 2)
        s.save('belt', np.vstack(Vs), np.vstack(Ts), np.tile(np.eye(len(BONES))[ix['hips']], (off, 1)), np.concatenate(pc), 0)


def tube_mesh(P, r, n=6):
    d = unit(np.gradient(P, axis=0)); u = unit(np.cross(d, [.13, .31, .94])); w = np.cross(d, u); a = np.linspace(0, 2 * np.pi, n, endpoint=False); V = (P[:, None] + r * (np.cos(a)[None, :, None] * u[:, None] + np.sin(a)[None, :, None] * w[:, None])).reshape(-1, 3); T = []
    for i in range(len(P) - 1):
        for j in range(n): p, q = i * n + j, i * n + (j + 1) % n; T += [[p, q, q + n], [p, q + n, p + n]]
    m = len(P) - 1; T += [[0, j + 1, j] for j in range(1, n - 1)] + [[m * n, m * n + j, m * n + j + 1] for j in range(1, n - 1)]; return V, np.array(T)


def ring(p, d, R, r, n=10):
    u = unit(np.cross(d, [0, 0, 1.])); w = np.cross(d, u); a = np.linspace(0, 2 * np.pi, n + 1); V, T = tube_mesh(np.array([p + R * (np.cos(t) * u + np.sin(t) * w) for t in a]), r, 5); return V, T


if __name__ == '__main__':
    d = Dress(sys.argv[1])
    for n in sys.argv[2:] or ('boots', 'gloves', 'top', 'trousers', 'belt'): t = time.time(); getattr(d, n)(); print('  ', round(time.time() - t, 1), 's')
