"""Joins the generated parts into one figure the page can load: cuts, scales, skeleton, weights, cloth points.   python3 tools/swordswoman/assemble.py
Method after Meng To's notes: body skinned, head, hands, sword and cloak are separate parts with one owner each, the cloak is pinned at the collar and simulated."""
import json, os, sys
import numpy as np
from scipy.spatial import cKDTree
sys.path.insert(0, os.path.dirname(__file__))
from glb import load, tint, weld, islands, keep
H, OUT = 'hero/swordswoman/', 'public/swordswoman/'
v3 = lambda *a: np.array(a, float)

# ---- joints in the rest pose, metres, her left side (the right is its mirror) ----
J = dict(pelvis=v3(0, .96, -.01), spine=v3(0, 1.07, -.01), chest=v3(0, 1.20, -.015), neck=v3(0, 1.455, -.03), head=v3(0, 1.555, -.01),
         clav=v3(.03, 1.40, -.02), uarm=v3(.168, 1.375, -.045), farm=v3(.315, 1.137, -.052), hand=v3(.447, .945, .014),
         thigh=v3(.095, .905, -.012), shin=v3(.115, .475, -.028), foot=v3(.137, .098, -.058), toe=v3(.148, .022, .062))
SIDED = ['clav', 'uarm', 'farm', 'hand', 'thigh', 'shin', 'foot', 'toe']
MID = ['pelvis', 'spine', 'chest', 'neck', 'head']
BONES = MID + [n + s for n in SIDED for s in 'LR'] + [h + s for h in ('shH', 'elH', 'hiH', 'knH') for s in 'LR']      # the last ones turn half way, so joints do not collapse
ix = {n: i for i, n in enumerate(BONES)}
mir = lambda p, s: p * v3(1 if s == 'L' else -1, 1, 1)
rest = {**{n: J[n] for n in MID}, **{n + s: mir(J[n], s) for n in SIDED for s in 'LR'}}
for h, n in (('shH', 'uarm'), ('elH', 'farm'), ('hiH', 'thigh'), ('knH', 'shin')):
    for s in 'LR': rest[h + s] = rest[n + s]

SCALE = 1.774
smooth = lambda x: (lambda t: t * t * (3 - 2 * t))(np.clip(x, 0, 1))


def seg(P, a, b):
    d = b - a; t = np.clip((P - a) @ d / (d @ d), 0, 1); return np.linalg.norm(P - a - t[:, None] * d, axis=1)


def three(s):
    """Weights before, at and past a joint; s runs from -1 to 1 across it."""
    s = np.clip(s, -1, 1); h = 1 - smooth(np.abs(s)); return np.where(s < 0, 1 - h, 0), h, np.where(s >= 0, 1 - h, 0)


def body():
    m = load(H + 'raw-body.glb'); m['P'] *= SCALE; m['P'][:, 1] -= m['P'][:, 1].min(); C = tint(m); m['C'] = C; P = m['P']; W = weld(P)
    F = m['F']; c = C[F].mean(1); y = P[F][:, :, 1].mean(1); g = P[F].mean(1)
    skin = (y > 1.44) & ((c[:, 0] > c[:, 2] * 1.25 + .03) | (y > 1.535)) & (np.abs(g[:, 0]) < .12)                 # her own head and neck go: the separate head takes their place
    fwd = (J['hand'] - J['farm']) / np.linalg.norm(J['hand'] - J['farm']); q = np.abs(g[:, 0])[:, None] * v3(1, 0, 0) + g * v3(0, 1, 1)
    hand = (np.abs(g[:, 0]) > .36) & ((q - J['hand']) @ fwd > CUT)
    m = keep(m, ~skin & ~hand); I = islands(m['F'], weld(m['P'])); u, n = np.unique(I, return_counts=True); m = keep(m, np.isin(I, u[n > 400]))
    P = m['P']; N = len(P); w = np.zeros((N, len(BONES)))
    # trunk by height
    y, x = P[:, 1], P[:, 0]; a = smooth((y - .98) / .10); b = smooth((y - 1.06) / .13); k = smooth((y - 1.445) / .06); trunk = np.zeros_like(w)
    trunk[:, ix['pelvis']] = 1 - a; trunk[:, ix['spine']] = a * (1 - b); trunk[:, ix['chest']] = a * b * (1 - k); trunk[:, ix['neck']] = a * b * k
    w[:] = trunk
    for S in 'LR':
        sx = x if S == 'L' else -x; Q = P * v3(1 if S == 'L' else -1, 1, 1)
        # arm
        arm = seg(Q, J['uarm'], J['farm']); fore = seg(Q, J['farm'], J['hand']); near = np.minimum(arm, fore); s = ((sx - .148) - (near - .062)) / .075; s = np.where(sx < .05, -1, s); s = np.where(sx > .30, 1, s)
        t, h, u = three(s); up = (J['farm'] - J['uarm']) / np.linalg.norm(J['farm'] - J['uarm']); lo = (J['hand'] - J['farm']) / np.linalg.norm(J['hand'] - J['farm']); mid = (up + lo) / np.linalg.norm(up + lo)
        e0, e1, e2 = three(((Q - J['farm']) @ mid) / .06); side = (s > -1)
        clav = smooth((sx - .05) / .10) * smooth((y - 1.28) / .10) * .8                                                # the shoulder top follows the collar bone
        T = w.copy(); T *= (1 - clav)[:, None]; T[:, ix['clav' + S]] += clav
        A = np.zeros_like(w); A += T * t[:, None]; A[:, ix['shH' + S]] += h; A[:, ix['uarm' + S]] += u * e0; A[:, ix['elH' + S]] += u * e1; A[:, ix['farm' + S]] += u * e2; w = np.where(side[:, None], A, np.where((sx > 0)[:, None], T, w))
        # leg
        L = y < .99; half = smooth((sx + .02) / .04); t, h, u = three((.885 - y) / .085); k0, k1, k2 = three((J['shin'][1] - y) / .07); f = smooth((.125 - y) / .05); toe = smooth((Q[:, 2] - .035) / .04) * (y < .12)
        A = np.zeros_like(w); A[:, ix['hiH' + S]] = h; A[:, ix['thigh' + S]] = u * k0; A[:, ix['knH' + S]] = u * k1; A[:, ix['shin' + S]] = u * k2 * (1 - f); A[:, ix['foot' + S]] = u * k2 * f * (1 - toe); A[:, ix['toe' + S]] = u * k2 * f * toe
        w = np.where((L & (y >= .97))[:, None], w, np.where((L & (sx > -.02))[:, None], 0, w)) if False else w
        if S == 'L': legs = np.zeros_like(w)
        legs += (A + trunk * t[:, None]) * half[:, None]
    w = np.where((y < .97)[:, None] & (np.abs(x) < .28)[:, None] & (seg(P * v3(1, 1, 1), v3(-.1, .9, 0), v3(.1, .9, 0)) < 2)[:, None], legs, w)
    # even the weights out over the surface; plates on the shin, forearm and chest are left stiff by the short bands above
    W = weld(P); n = W.max() + 1; ww = np.zeros((n, len(BONES))); cnt = np.bincount(W, minlength=n)[:, None]; np.add.at(ww, W, w); ww /= cnt
    from scipy.sparse import coo_matrix
    T = W[m['F']]; e = np.vstack([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]); G = coo_matrix((np.ones(len(e) * 2), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), shape=(n, n)).tocsr(); G.data[:] = 1; D = np.asarray(G.sum(1)).ravel(); D[D == 0] = 1
    for _ in range(12): ww = .5 * ww + .5 * (G @ ww) / D[:, None]
    m['W'] = ww[W]; return m


CUT = -.012                                                                                                        # where the glove is cut, along the forearm from the wrist


def head():
    m = load(H + 'raw-head.glb'); s = SCALE * .1665; m['C'] = tint(m); P = m['P']; F = m['F']; c = m['C'][F].mean(1); g = P[F].mean(1)
    lum = c.mean(1); cloth = (g[:, 1] < -.18) & (c[:, 0] < c[:, 2] * 1.2 + .03) & (lum < .45) | (g[:, 1] < -.44)
    m = keep(m, ~cloth); I = islands(m['F'], weld(m['P'])); u, n = np.unique(I, return_counts=True); print('head pieces', sorted(n)[-6:]); m = keep(m, np.isin(I, u[n > 600]))
    P = m['P'] * s; P[:, 1] += 1.7403 - P[:, 1].max() - .004; P[:, 2] += HEADZ; m['P'] = P
    # carry the neck down inside the collar
    W = weld(P); T = W[m['F']]; e = np.vstack([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]); raw = np.vstack([m['F'][:, [0, 1]], m['F'][:, [1, 2]], m['F'][:, [2, 0]]]); key = np.sort(e, 1); _, inv, cnt = np.unique(key, axis=0, return_inverse=True, return_counts=True); edge = raw[(cnt[inv.ravel()] == 1)]
    edge = edge[(P[edge][:, :, 1] < 1.56).all(1)]; print('neck edge', len(edge), P[edge][:, :, 1].min() if len(edge) else '-')
    PP, NN, UU, FF = [m['P']], [m['N']], [m['UV']], [m['F']]; base = len(P)
    a, b = edge[:, 0], edge[:, 1]; k = len(a); down = lambda i: P[i] * v3(.86, 0, .86) + v3(0, 1.40, -.004)
    PP += [P[a], P[b], down(a), down(b)]; NN += [m['N'][a], m['N'][b]] * 2; UU += [m['UV'][a], m['UV'][b]] * 2; i = np.arange(k); FF += [np.stack([base + i + k, base + i, base + i + 2 * k], 1), np.stack([base + i + k, base + i + 2 * k, base + i + 3 * k], 1)]
    m.update(P=np.vstack(PP), N=np.vstack(NN), UV=np.vstack(UU), F=np.vstack(FF)); w = np.zeros((len(m['P']), len(BONES))); y = m['P'][:, 1]; k = smooth((y - 1.45) / .07); back = m['P'][:, 2] < -.05; k = np.where(back, smooth((y - 1.45) / .03), k); w[:, ix['head']] = k; w[:, ix['neck']] = 1 - k; m['W'] = w; return m


HEADZ = -.002


def sword():
    m = load(H + 'raw-sword.glb'); P = m['P']; L = 1.25; x = P[:, 0].copy(); g0, g1 = -.432, -.272; r = np.where((x > g0) & (x < g1), .70, np.where(x > -.235, .78, 1.0))     # a longer and thinner grip, for two hands
    x = np.where(x < g0, x, np.where(x > g1, x + (g1 - g0) * .35, g0 + (x - g0) * 1.35)); mid = (g0 + g1 + (g1 - g0) * .35) / 2
    g = np.where((P[:, 0] > g1) & (P[:, 0] < -.235), .42, 1.0); m['P'] = np.stack([P[:, 1] * r, x - mid, -P[:, 2] * r * g], 1) * L; n = m['N']; m['N'] = np.stack([n[:, 1], n[:, 0], -n[:, 2]], 1); m['F'] = m['F']; print('sword', m['P'].min(0), m['P'].max(0)); return m                    # +Y to the tip, edges along X


def fist():
    m = load(H + 'raw-fist.glb'); P = m['P']; e = np.abs(P[:, 1]) > .40; c = P[e][:, [0, 2]].mean(0); r = np.linalg.norm(P[e][:, [0, 2]] - c, axis=1).max(); s = .27
    P = P - v3(c[0], 0, c[1]); rad = np.hypot(P[:, 0], P[:, 2]); f = m['F']; rod = (rad[f] < r * 1.12).all(1); hy = P[rad > r * 1.8][:, 1]; near = P[(rad < r * 2.6) & (rad > r * 1.25)][:, 1]; mid = (np.percentile(near, 2) + np.percentile(near, 98)) / 2; print('fist rod', r * s, 'height', (near.max() - near.min()) * s)
    m['P'] = (P - v3(0, mid, 0)) * s; m = keep(m, ~rod); P = m['P']; far = P[np.hypot(P[:, 0], P[:, 2]) > np.percentile(np.hypot(P[:, 0], P[:, 2]), 97)]; cuff = far.mean(0); a = np.arctan2(cuff[2], cuff[0]); R = np.array([[np.cos(a), 0, np.sin(a)], [0, 1, 0], [-np.sin(a), 0, np.cos(a)]]); m['P'] = P @ R.T; m['N'] = m['N'] @ R.T; cuff = R @ cuff; print('cuff at', cuff); m['cuff'] = cuff; return m


def clear(P, b, gap=.012):
    """Moves the cloak out of the breastplate and collar it lies on, evenly, so no armour shows through."""
    t, i = cKDTree(P), None; own = np.abs(b['P'][:, 0]) < .20; bp, bn = b['P'][own], b['N'][own]; bt = cKDTree(bp)
    for _ in range(6):
        d, k = bt.query(P, k=6); n = bn[k].mean(1); n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-9; s = ((P[:, None] - bp[k]) * n[:, None]).sum(2).max(1); need = np.where((d[:, 0] < .09) & (P[:, 1] > 1.02), np.maximum(0, gap - s), 0)
        if i is None: i = t.query(P, k=40)[1]
        soft = np.maximum(need, need[i].mean(1)); P = P + n * soft[:, None]
    return P


def cloak(under):
    m = load(H + 'raw-cape.glb', turn=False); P, N = m['P'], m['N']; P = np.stack([P[:, 2], P[:, 1], -P[:, 0]], 1); m['N'] = np.stack([N[:, 2], N[:, 1], -N[:, 0]], 1)       # its picture shows the back, so it is turned to face front
    P = P * 1.25; P[:, 1] += 1.555 - .625; P[:, 2] += -.022
    P0 = P.copy(); f = 1 - smooth((P[:, 1] - 1.22) / .16); back = -.165 + .25 * (P[:, 2] + .12) - .015 * smooth((1.1 - P[:, 1]) / .5); P[:, 2] = P[:, 2] * (1 - f) + back * f                                # thrown back: below the cowl it hangs behind her, not round her sides
    a, b = [np.stack([np.linalg.norm(q[m['F'][:, i]] - q[m['F'][:, (i + 1) % 3]], axis=1) for i in range(3)], 1) for q in (P0, P)]; g = P0[m['F']].mean(1)
    side = (g[:, 1] > 1.18) & (g[:, 1] < 1.44) & (g[:, 2] > -.075) & (f[m["F"]].mean(1) > .004); m['P'] = P; m['P0'] = P0; ok = ~(side | ((b / np.maximum(a, .002)).max(1) > 1.7))                 # the strip that would be dragged across the shoulder goes; the cowl covers its top
    u, i = np.unique(m['F'][ok], return_inverse=True); m = {**m, **{k: m[k][u] for k in ('P', 'N', 'UV')}, 'F': i.reshape(-1, 3)}; I = islands(m['F'], weld(m['P'])); u, n = np.unique(I, return_counts=True); m = keep(m, np.isin(I, u[n > 300])); print('cloak pieces', sorted(n)[-5:])
    # the outer columns start lower than the middle ones: they are drawn up and in, so the whole cape comes out from under the cowl
    P = m['P']; hang = (P[:, 2] < -.07) & (P[:, 1] < 1.34); xs = np.arange(-.40, .401, .02); top = np.array([np.percentile(P[hang & (np.abs(P[:, 0] - x) < .02), 1], 99.5) if (hang & (np.abs(P[:, 0] - x) < .02) & (P[:, 1] > .9)).sum() > 20 else np.nan for x in xs]); ok = ~np.isnan(top); top = np.interp(xs, xs[ok], top[ok]); top = np.convolve(np.pad(top, 1, 'edge'), [.25, .5, .25], 'valid'); t = np.interp(P[:, 0], xs, top); print('cape tops', np.round(top[::3], 2))
    w = np.where(hang, smooth((P[:, 1] - .45) / np.maximum(t - .45, .1)), 0); lift = np.maximum(0, 1.33 - t) * w; P[:, 1] += lift; P[:, 0] *= 1 - np.where(hang, .24 * smooth((P[:, 1] - .75) / .55), 0); m['P'] = P
    m['P'] = clear(m['P'], under); return m


def cloth_points(m, size=.078):
    """The cloak as a loose net of points; the drawn cloak hangs on them."""
    P = m['P']; W = weld(P); Q = P * v3(1, 1, .5); cell = np.floor(Q / size + .5).astype(int); _, k = np.unique(cell, axis=0, return_inverse=True); k = k.ravel(); n = k.max() + 1
    cen = np.stack([np.bincount(k, P[:, a], n) for a in range(3)], 1) / np.bincount(k, minlength=n)[:, None]; size_ = np.bincount(k, minlength=n)
    for _ in range(3):                                                                                             # even them out
        k = cKDTree(cen * v3(1, 1, .5)).query(Q)[1]; cnt = np.bincount(k, minlength=n); ok = cnt > 0; cen[ok] = (np.stack([np.bincount(k, P[:, a], n) for a in range(3)], 1) / np.maximum(cnt, 1)[:, None])[ok]
    good = np.where(np.bincount(k, minlength=n) > 6)[0]; cen = cen[good]; k = cKDTree(cen * v3(1, 1, .5)).query(Q)[1]; n = len(cen)
    E = set(); T = k[m['F']]
    for a, b in ((0, 1), (1, 2), (2, 0)):
        for i, j in np.unique(np.sort(T[:, [a, b]], 1), axis=0):
            if i != j: E.add((int(i), int(j)))
    nb = [set() for _ in range(n)]
    for i, j in E: nb[i].add(j); nb[j].add(i)
    B = {(i, j) for i in range(n) for q in nb[i] for j in nb[q] if j > i and j not in nb[i]}                         # second neighbours keep it from folding up
    idx = np.zeros((len(P), 4), int); wt = np.zeros((len(P), 4))
    for v in range(len(P)):
        c = np.array([k[v], *nb[k[v]]]); d = np.linalg.norm(cen[c] - P[v], axis=1); o = np.argsort(d)[:4]; w = np.maximum(1 - d[o] / (size * 1.9), 1e-4) ** 2; idx[v, :len(o)] = c[o]; wt[v, :len(o)] = w / w.sum()
    y = cen[:, 1]; pin = (y > 1.29) | (cen[:, 2] > -.06) & (y > 1.18)
    print('cloth points', n, 'links', len(E), len(B), 'pinned', int(pin.sum())); return dict(points=cen, links=sorted(E), bends=sorted(B), pin=pin, idx=idx, wt=wt)


def main():
    os.makedirs(OUT, exist_ok=True); blob = bytearray(); info = dict(bones=BONES, rest=[[round(float(x), 5) for x in rest[n]] for n in BONES], parts={})
    def put(a):
        while len(blob) % 4: blob.append(0)
        o = len(blob); blob.extend(a.tobytes()); return [o, int(a.size), a.dtype.str[1:]]
    def part(name, m, tex, W=None, I=None, hold='body'):
        P = m['P']; lo, hi = P.min(0), P.max(0); d = dict(lo=lo.tolist(), size=(hi - lo).tolist(), hold=hold, pos=put(np.round((P - lo) / (hi - lo) * 65535).astype('<u2')), nor=put(np.round(np.clip(m['N'], -1, 1) * 127).astype('i1')), uv=put(np.round(np.clip(m['UV'], 0, 1) * 65535).astype('<u2')), idx=put(m['F'].astype('<u4' if len(P) > 65535 else '<u2').ravel()))
        if W is not None:
            if I is None: I = np.argsort(-W, 1)[:, :4]; W = np.take_along_axis(W, I, 1); W = W / W.sum(1, keepdims=True)
            w = np.round(W * 255).astype(int); w[:, 0] += 255 - w.sum(1); d['si'] = put(I.astype('<u2')); d['sw'] = put(w.astype('u1'))
        for k, (px, q) in tex.items(): m[k].resize((px, px), 1).save(f'{OUT}{name}-{k}.webp', quality=q, method=6)
        info['parts'][name] = d; print(f"{name}: {len(P)} points, {len(m['F'])} triangles")
    b = body(); part('body', b, dict(color=(2048, 82), orm=(1024, 80), normal=(1536, 80)), b['W'])
    h = head(); part('head', h, dict(color=(1536, 86), orm=(512, 80), normal=(1024, 82)), h['W'])
    s = sword(); part('sword', s, dict(color=(1024, 82), orm=(512, 80), normal=(512, 80)), hold='sword')
    f = fist(); part('fist', f, dict(color=(512, 82), orm=(256, 80), normal=(512, 80)), hold='hand'); info['cuff'] = f['cuff'].tolist()
    c = cloak(b); n = cloth_points(c); part('cloak', c, dict(color=(1024, 82), orm=(256, 80), normal=(1024, 80)), n['wt'], n['idx'], hold='cloth')
    info['cloth'] = dict(points=np.round(n['points'], 5).tolist(), links=n['links'], bends=n['bends'], pin=[int(x) for x in n['pin']])
    open(OUT + 'her.bin', 'wb').write(blob); json.dump(info, open(OUT + 'her.json', 'w'), separators=(',', ':'))
    print('files', {f: os.path.getsize(OUT + f) // 1024 for f in sorted(os.listdir(OUT)) if os.path.isfile(OUT + f)}, 'KB', sum(os.path.getsize(OUT + f) for f in os.listdir(OUT) if os.path.isfile(OUT + f)) // 1024)


if __name__ == '__main__': main()
