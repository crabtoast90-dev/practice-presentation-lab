"""Step 3: the full-detail Kaya shrunk to a game copy, painted, and put on the fight's own skeleton.
   python3 tools/kaya/game.py <work>      writes public/figure-test-kaya/kaya.bin .json .webp and gun.bin"""
import bpy, json, os, sys, time
import numpy as np
from PIL import Image
from scipy.ndimage import distance_transform_edt
from scipy.spatial import cKDTree
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pic, head as hd
from body import *
from look import shown
OUT = 'public/figure-test-kaya/'; S = 1.17; SIZE, HAIR = 2048, 512; HEIGHT = SIZE + HAIR
SHARE = {'trousers': 17000, 'top': 6500, 'gloves': 6500, 'boots': 11000, 'belt': 1972, 'skin': 13000}
g3 = lambda P: np.stack([P[..., 0], P[..., 2], -P[..., 1]], -1)
v3 = lambda *a: np.array(a, float)


def shrink(V, T, n):
    if n >= len(T): return V, T
    pic.fresh(); o = pic.add('m', V, T); m = o.modifiers.new('d', 'DECIMATE'); m.ratio = n / len(T); m.use_collapse_triangulate = True; q = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).data; P = np.empty(len(q.vertices) * 3, np.float32); q.vertices.foreach_get('co', P); return P.reshape(-1, 3).astype(float), np.array([p.vertices[:] for p in q.polygons])


def shelter(P, N, V, T, rays=40, far=.11):
    """How open to the sky each point is, 0 to 1."""
    from embreex.rtcore_scene import EmbreeScene; from embreex.mesh_construction import TriangleMesh
    sc = EmbreeScene(); TriangleMesh(sc, V[T].astype(np.float32)); R = np.random.default_rng(0); got, tot = np.zeros(len(P)), 0
    for i in range(rays):
        d = R.normal(size=3); d /= np.linalg.norm(d); D = unit(N * 1.02 + d); h = sc.run((P + N * .0012).astype(np.float32), D.astype(np.float32), query='DISTANCE'); got += np.clip(np.where(h > 1e6, 1, h / far), 0, 1); tot += 1
    return got / tot


def bulge(V, T, r=2):
    """Positive on the crest of a fold, negative in its valley."""
    N = normals(V, T); d = np.einsum('ij,ij->i', V - relax(V, T, r, 1.), N); return d


def unwrap(V, T, zoom):
    """Flattened by Blender; what gets more picture is made bigger first."""
    pic.fresh(); o = pic.add('u', V * zoom[:, None], T); bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=np.radians(62), island_margin=.0016, area_weight=0, correct_aspect=True, scale_to_bounds=False); bpy.ops.object.mode_set(mode='OBJECT'); l = o.data.uv_layers.active; U = np.empty(len(o.data.loops) * 2, np.float32); l.data.foreach_get('uv', U); return U.reshape(-1, 3, 2).astype(float)


def raster(U, w, h):
    """For every texel: which triangle, and where in it. U in pixels."""
    tri = np.full((h, w), -1, np.int32); bar = np.zeros((h, w, 3), np.float32)
    for i, u in enumerate(U):
        x0, y0 = np.floor(u.min(0) - .5).astype(int); x1, y1 = np.ceil(u.max(0) + .5).astype(int); x0, y0 = max(x0, 0), max(y0, 0); x1, y1 = min(x1, w), min(y1, h)
        if x1 <= x0 or y1 <= y0: continue
        X, Y = np.meshgrid(np.arange(x0, x1) + .5, np.arange(y0, y1) + .5); a, b, c = u; d = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])
        if abs(d) < 1e-9: continue
        s = ((X - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (Y - a[1])) / d; t = ((b[0] - a[0]) * (Y - a[1]) - (X - a[0]) * (b[1] - a[1])) / d; r = 1 - s - t; m = (s >= -.02) & (t >= -.02) & (r >= -.02); tri[y0:y1, x0:x1][m] = i; bar[y0:y1, x0:x1][m] = np.stack([r, s, t], -1)[m]
    return tri, bar


def binds(b):
    J = {n: g3(j) for n, j in b.J.items()}; E = np.eye(3); B = {}
    def bind(o, X, Y, Z, s): M = np.eye(4); M[:3, :3] = np.diag(np.broadcast_to(s, 3)) @ np.stack([X, Y, Z]); M[:3, 3] = -M[:3, :3] @ o; return M
    def limb(a, c, L): Y = unit(a - c); Z = v3(0, 0, 1); Z = unit(Z - Y * (Z @ Y)); return bind(a, np.cross(Y, Z), Y, Z, v3(S, L / np.linalg.norm(a - c), S))
    hip = J['thigh_l'][0]; zc = .012; y0 = hip[1]; low = .088 / S; rig = {}; at = lambda h, z=0: v3(0, y0 + h / S, zc + z / S)
    for n, h in (('hips', .055), ('spine', .13), ('chest', .28)): B[n] = bind(at(h), *E, S)
    B['head'] = bind(at(.28 + .468, -.008), *E, S); rig['shw'] = float(J['upperarm_l'][0][0] * S)
    for s, t in (('L', 'l'), ('R', 'r')):
        sh, el, wr = J[f'upperarm_{t}'][0], J[f'lowerarm_{t}'][0], J[f'hand_{t}'][0]; B['uarm' + s] = limb(sh, el, .30); B['farm' + s] = limb(el, wr, .30); f = unit(J[f'middle_01_{t}'][0] - wr); Y = J[f'index_01_{t}'][0] - J[f'pinky_01_{t}'][0]; Y = unit(Y - f * (Y @ f)); B['hand' + s] = bind(wr + f * .080 / S, np.cross(Y, f), Y, f, S); B['paul' + s] = bind(sh, *E, S)
        hp, kn, an = J[f'thigh_{t}'][0], J[f'calf_{t}'][0], J[f'foot_{t}'][0].copy(); an[1] = low; rig['TH'], rig['SH'] = float(np.linalg.norm(hp - kn) * S), float(np.linalg.norm(kn - an) * S); B['thigh' + s] = limb(hp, kn, rig['TH']); B['shin' + s] = limb(kn, an, rig['SH']); d = unit((J[f'ball_{t}'][0] - an) * [1, 0, 1]); X = np.cross([0, 1, 0], d); B['foot' + s] = bind(an, X, v3(0, 1, 0), d, S); B['toe' + s] = bind(an + d * .115 / S - v3(0, .044 / S, 0), X, v3(0, 1, 0), d, S)
    rig['hy'] = round(rig['TH'] + rig['SH'] - .948 + .055, 4); return B, rig


def main(work):
    t0 = time.time(); say = lambda *a: print(f'{time.time() - t0:5.0f} s', *a); b = load(work); P = {n: np.load(f'{work}/part-{n}.npz') for n in ('trousers', 'top', 'gloves', 'boots', 'belt', 'eyes', 'hair')}
    # the skin that shows, a step finer than the tool gives it
    keep = shown(b, P); f = keep[b.F].all(1) & (b.g('body') > 0)[b.F].all(1); F = b.F[f]; u, i = np.unique(F, return_inverse=True); SV, q, _ = subdivide(b.V[u], i.reshape(-1, 4), 1); ST = tris(q); SW, = borrow(SV, b.V, tris(b.F[(b.g('body') > 0)[b.F].all(1)]), b.W)[0]; master = {n: (d['V'], d['T'], d['W'], d['piece']) for n, d in P.items() if n not in ('hair',)}; master['skin'] = (SV, ST, SW, np.zeros(len(SV), int))
    HV, HT, Huv, Hid = hd.hair(b, rows=17, sides=5); CV, CT = hd.cap(b, hd.head_skin(b, 0)); hn = P['hair']; k = hn['piece'] >= 0
    allV, allT, o = [], [], 0
    for n, (V, T, _, _) in master.items(): allV.append(V); allT.append(T + o); o += len(V)
    allV.append(hn['V']); allT.append(hn['T'] + o); AV, AT = np.vstack(allV), np.vstack(allT); say('full detail:', len(AT), 'triangles')
    # shrink each part; what it carries comes from the full one
    G = {}
    for n, (V, T, W, pc) in master.items():
        if n == 'eyes': V2, T2 = shrink(V, T, 900)
        elif n == 'skin': # the face keeps more than arms and fingers
            V2, T2 = shrink(V, T, SHARE[n])
        else: V2, T2 = shrink(V, T, SHARE[n])
        Mn = normals(V, T); tree = cKDTree(V); _, j = tree.query(V2); bw, = borrow(V2, V, T, W)[0]; N2 = unit(normals(V2, T2) * .35 + Mn[j]); bad = np.einsum('ij,ij->i', N2, normals(V2, T2)) < .1; N2[bad] = normals(V2, T2)[bad]; G[n] = dict(V=V2, T=T2, N=N2, W=bw, pc=pc[j])
    G['cap'] = dict(V=CV, T=CT, N=normals(CV, CT), W=np.eye(len(BONES))[np.full(len(CV), ix['head'])], pc=np.zeros(len(CV), int)); names = list(G); say({n: len(g['T']) for n, g in G.items()}, 'hair', len(HT))
    V, N, W = (np.vstack([G[n][k] for n in names]) for k in 'VNW'); o = np.cumsum([0] + [len(G[n]['V']) for n in names]); T = np.vstack([G[n]['T'] + k for n, k in zip(names, o)]); part = np.concatenate([np.full(len(G[n]['V']), i) for i, n in enumerate(names)]); pc = np.concatenate([G[n]['pc'] for n in names])
    zoom = np.ones(len(V)); zoom[part == names.index('boots')] = .85; zoom[(part == names.index('skin')) & (V[:, 2] > 1.53)] = 2.1; zoom[part == names.index('eyes')] = 1.6; zoom[part == names.index('cap')] = .6; zoom[(part == names.index('gloves'))] = .95; U = unwrap(V, T, zoom); say('flattened')
    # paint: every texel knows where on her it is
    tri, bar = raster(U * SIZE, SIZE, SIZE); m = tri >= 0; t = T[tri[m]]; w = bar[m][..., None]; X = (V[t] * w).sum(1); XN = unit((N[t] * w).sum(1)); prt = part[t[:, 0]]; say('texels', len(X), f'{m.mean():.0%} of the picture used'); col = np.zeros((len(X), 3))
    for i, n in enumerate(names):
        q = prt == i
        if n == 'cap': col[q] = PAINT['hair'] * .42; continue
        MV, MT, _, mpc = master[n]; MN = normals(MV, MT); op = shelter(MV, MN, AV, AT); op = relax(op, MT, 1, .5); cr = relax(bulge(MV, MT, 8 if n in ('trousers', 'top') else 3), MT, 1, .5); d, j = cKDTree(MV).query(X[q], k=3, workers=-1); ww = 1 / (d + 2e-4); ww /= ww.sum(1, keepdims=True); mix = lambda a: (a[j] * ww).sum(1)
        same = mpc[j] if n in ('boots', 'belt', 'trousers') else None; pp = pc[t[q][:, 0]]; aux = {}
        if n == 'eyes': aux['angle'] = mix(P['eyes']['angle'])
        if n == 'skin': aux = {k: borrow(X[q], b.V, tris(b.F[(b.g('body') > 0)[b.F].all(1)]), G0[:, None])[0][0][:, 0] for k, G0 in (('lips', b.col('lips').astype(float)), ('ears', b.col('ears').astype(float)))}
        if n in ('top', 'gloves'): e = np.unique(rim(master[n][1])) ; aux['none'] = 0
        base = paint(n, X[q], XN[q], pp, aux, b); O = mix(op); K = np.clip(mix(cr) / (.0026 if n in ('trousers', 'top') else .0011), -1, 1); up = .5 + .5 * XN[q][:, 2]; k1 = {'skin': (.55, .06), 'eyes': (.35, 0), 'trousers': (.80, .42), 'top': (.80, .26)}.get(n, (.80, .18)); sh = (1 - k1[0] + k1[0] * np.clip(O * 1.25, 0, 1.1)) * (1 + k1[1] * K) * (.90 + .16 * up); col[q] = base * sh[:, None]
    say('painted'); A = np.zeros((HEIGHT, SIZE, 3)); A[:SIZE][m] = np.clip(col, 0, 1)
    # hair: one strip of picture to each lock
    n = Hid.max() + 1; cols = int(np.ceil(n / 2)); wpx = SIZE / cols; HN = normals(HV, HT); HN = unit(HN * (.12 + .33 * smooth((HV[:, 2] - 1.52) / .09))[:, None] + .75 * unit((HV - v3(0, -.03, 1.62)) * [1, 1, .55])); Hop = shelter(HV, HN, AV, AT, 40, .07); R = np.random.default_rng(3); tone = R.uniform(.80, 1.20, n); shift = R.normal(size=(n, 1)) * [.02, .012, .0]; row = 5; corner = Huv[HT]; Hu = np.zeros((len(HT), 3, 2)); ring = np.arange(len(HV)) % row; rr = ring[HT]; seam = (rr.max(1) - rr.min(1)) >= 3; x = rr.astype(float); x[seam & (True)] = np.where(rr[seam] == 0, 5, rr[seam]); y = corner[..., 0]; lk = Hid[HT[:, 0]]
    x0 = (lk % cols)[:, None] * wpx; Hu[..., 0] = x0 + 2 + x / 5 * (wpx - 4); Hu[..., 1] = SIZE + (lk // cols)[:, None] * (HAIR / 2) + 3 + y * (HAIR / 2 - 6); flat = Hu.copy(); flat[..., 1] -= SIZE; ti, ba = raster(flat, SIZE, HAIR); hm = ti >= 0; tt = HT[ti[hm]]; ww = ba[hm]; uu = (Huv[tt][..., 0] * ww).sum(1); O = (Hop[tt] * ww).sum(1); px = np.stack(np.nonzero(hm)[::-1], 1); l = Hid[tt[:, 0]]; ln = px[:, 0] % wpx
    streak = R.uniform(-1, 1, (SIZE + 8)); streak = streak * .6 + .4 * np.convolve(streak, np.ones(4) / 2, 'same'); st = streak[px[:, 0]]; side = (np.einsum('ijk,ij->ik', HN[tt], ww) * unit((HV[tt] * ww[..., None]).sum(1) - v3(0, -.03, 1.62))).sum(1); c = PAINT['hair'] * (tone[l] * (.72 + .62 * smooth(uu * 1.1)) * (1 + .17 * st) * (.35 + .80 * np.clip(O * 1.3, 0, 1)) * (.62 + .42 * smooth(side)))[:, None] + shift[l] * .5; hz = (HV[tt][..., 2] * ww).sum(1); c *= (1 + .55 * np.exp(-((hz - 1.755 - .008 * np.sin(l * 2.)) / .017) ** 2) * (side > .4))[:, None]; A[SIZE:][hm] = np.clip(c, 0, 1); full = np.zeros((HEIGHT, SIZE), bool); full[:SIZE] = m; full[SIZE:] = hm
    idx = distance_transform_edt(~full, return_distances=False, return_indices=True); A = A[idx[0], idx[1]]; os.makedirs(OUT, exist_ok=True); Image.fromarray((A * 255).round().astype(np.uint8)).save(OUT + 'kaya.webp', quality=88, method=6); say('picture')
    # one mesh; points on a seam of the picture are doubled
    n0 = len(V); V = np.vstack([V, HV]); N = np.vstack([N, HN]); HW = np.zeros((len(HV), len(BONES))); low = smooth((1.53 - HV[:, 2]) / .09) * .30; HW[:, ix['head']] = 1 - low; HW[:, ix['chest']] = low; W = np.vstack([W, HW]); T = np.vstack([T, HT + n0]); UV = np.vstack([U * SIZE, Hu]) / v3(SIZE, HEIGHT)[:2]; key = np.c_[T.ravel(), np.round(UV.reshape(-1, 2) * 16384).astype(int)]; _, first, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); src = T.ravel()[first]; uv = UV.reshape(-1, 2)[first]; idx = inv.reshape(-1, 3); p, nn, W = g3(V[src]), g3(N[src]), W[src]
    B, rig = binds(b); I = np.argsort(-W, 1)[:, :4]; w = np.take_along_axis(W, I, 1); w = np.round(w / w.sum(1, keepdims=True) * 255).astype(int); w[:, 0] += 255 - w.sum(1); lo, hi = p.min(0), p.max(0); blob = bytearray(); info = dict(bones=BONES, bind=[[round(float(x), 6) for x in B.get(n, np.eye(4)).T.ravel()] for n in BONES], lo=lo.tolist(), size=(hi - lo).tolist(), rig=rig, at={})
    # where the gun lies in her palm, measured on her own hand
    M = B['handR']; j = lambda n, e=0: g3(b.J[n + '_r'][e]); palm = (j('middle_01') + j('middle_03')) / 2; info['palm'] = (M[:3, :3] @ palm + M[:3, 3]).round(4).tolist()
    def put(n, a):
        while len(blob) % 4: blob.append(0)
        info['at'][n] = [len(blob), int(a.size), a.dtype.str[1:]]; blob.extend(a.tobytes())
    put('pos', np.round((p - lo) / (hi - lo) * 65535).astype('<u2')); put('nor', np.round(np.clip(nn, -1, 1) * 127).astype('i1')); put('uv', np.round(np.clip(uv, 0, 1) * 65535).astype('<u2')); put('col', np.full(p.shape, 255, 'u1')); put('si', I.astype('u1')); put('sw', w.astype('u1')); put('idx', idx.astype('<u4').ravel()); open(OUT + 'kaya.bin', 'wb').write(blob); json.dump(info, open(OUT + 'kaya.json', 'w'), separators=(',', ':'))
    g = np.load(work + '/part-gun.npz'); gv, gt, gc = g['V'], g['T'], g['C']; f = gv[gt].reshape(-1, 3); fn = np.repeat(unit(np.cross(f[1::3] - f[0::3], f[2::3] - f[0::3])), 3, 0); open(OUT + 'gun.bin', 'wb').write(np.round(f * 20000).astype('<i2').tobytes() + np.round(fn * 127).astype('i1').tobytes() + np.round(gc[gt].reshape(-1, 3) * 255).astype('u1').tobytes())
    say(len(p), 'points', len(idx), 'triangles; gun', len(gt), {k: os.path.getsize(OUT + k) // 1024 for k in ('kaya.bin', 'kaya.json', 'kaya.webp', 'gun.bin')}, 'KB', rig, info['palm'])


C8 = lambda *a: np.array(a, float) / 255
PAINT = dict(hair=C8(66, 47, 43), skin=C8(206, 158, 132), top=C8(54, 57, 67), trousers=C8(70, 74, 85), gloves=C8(44, 42, 48), boots=C8(46, 46, 52), sole=C8(30, 30, 33), lace=C8(92, 94, 100), ring=C8(150, 152, 160), belt=C8(36, 33, 35), buckle=C8(176, 178, 186))


def paint(n, X, N, pc, aux, b):
    line = lambda d, w: np.exp(-(d / w) ** 2); x, y, z = X.T; R = np.random.default_rng(5); base = np.tile(PAINT.get(n, C8(200, 200, 200)), (len(X), 1)); tone = np.ones(len(X))
    if n == 'top':
        s = np.interp(z, [1.0, 1.15, 1.30, 1.42, 1.5], [.050, .058, .078, .070, .050]); tone -= .34 * line(np.abs(x) - s, .0016) * (z < 1.47); tone += .20 * line(np.abs(x) - s - .0035, .0014) * (z < 1.47); tone -= .30 * line(z - 1.512 - .10 * (y - .0), .0016); tone -= .30 * line(x, .0015) * (y > .02)
    if n == 'trousers':
        side = np.abs(np.abs(N[:, 0]) - 1) < .06; tone -= .22 * side * line(y + .025, .0016) * (pc == 0); tone += .18 * (pc == 2) + .06 * (pc == 1); tone -= .34 * line(x, .0014) * (np.abs(y) > .02) * (z > .87); tone -= .26 * line(x - .020, .0012) * (y < 0) * (z > .895) * (z < 1.0) * (pc == 0); hip = np.abs(x) - (.070 + (1.0 - z) * .75); tone -= .32 * line(hip, .0016) * (y < 0) * (z > .925) * (pc == 0)
        zp = (pc == 2) & (np.abs(z - .750) < .0022) & (z < .85); base[zp] = PAINT['ring'] * .8
    if n == 'gloves': tone += .10 * smooth((N[:, 2] + .2) / 1.2)
    if n == 'boots':
        for k, c in ((1, 'sole'), (2, 'lace'), (3, 'ring')): base[pc == k] = PAINT[c]
        up = pc == 0; tone += .14 * smooth(N[:, 2]) * up; toe = np.linalg.norm((X - np.where((x > 0)[:, None], b.J['ball_l'][0], b.J['ball_r'][0]))[:, :2], axis=1); tone -= .30 * line(toe - .052, .0015) * up * (y < b.J['ball_l'][0][1]); tone -= .25 * line(z - .262, .0012) * up
    if n == 'belt': base[pc == 2] = PAINT['buckle']; tone += .12 * line(np.abs(z - 1.018) - .015, .0012) * (pc == 0)
    if n == 'eyes':
        a = aux['angle']; w = C8(224, 222, 220); g = C8(92, 158, 112); base = np.tile(w, (len(X), 1)); i = a < 31; base[i] = g * (.70 + .45 * smooth(a[i] / 30))[:, None]; base[(a > 27) & (a < 32)] = C8(30, 56, 44); base[a < 13] = C8(14, 16, 18)
    if n == 'skin':
        lp = smooth((aux['lips'] - .35) / .4); base = base * (1 - lp[:, None]) + C8(168, 104, 94) * lp[:, None]; top = 0
        for s, t in ((1, 'l'), (-1, 'r')):
            e = b.V[b.g(f'helper-{t}-eye') > 0]; c = e.mean(0); dx = (x - c[0]) * s; dz = z - c[2]; f = y < c[1] + .012; on = smooth((dx + .020) / .008) * smooth((.031 - dx) / .014); bz = .0185 + .22 * np.minimum(dx, .014) - .55 * np.maximum(dx - .014, 0); th = np.interp(dx, [-.02, .0, .03], [.0044, .0040, .0016]); br = on * smooth((th + .0010 - np.abs(dz - bz)) / .0016) * f; base = base * (1 - .88 * br[:, None]) + C8(48, 32, 28) * .88 * br[:, None]
            la = np.vstack([b.V[b.g(f'helper-{t}-eyelashes-{k}') > 0] for k in (1, 2)]); near = f & (np.hypot(dx, dz) < .035); d = np.full(len(X), 1.); up = la[la[:, 2] > c[2] - .001]
            if near.any(): d[near] = cKDTree(up).query(X[near])[0]
            k = smooth((.0058 - d) / .0024) * .92; base = base * (1 - k[:, None]) + C8(34, 24, 24) * k[:, None]; r = np.hypot((dx - .0), (dz - .004) * 1.3); base *= (1 - .10 * line(np.maximum(r - .012, 0), .008) * f)[:, None]
            ch = np.exp(-(((dx - .012) / .020) ** 2 + ((dz + .030) / .014) ** 2)) * f; base = base * (1 - .16 * ch[:, None]) + C8(214, 128, 112) * .16 * ch[:, None]
        base[:, 0] *= 1; neck = smooth((1.545 - z) / .03) * (z > 1.4) * (np.abs(x) < .08); tone -= .12 * neck
    return base * np.clip(tone, .3, 1.5)[:, None]


if __name__ == '__main__': main(sys.argv[1])
