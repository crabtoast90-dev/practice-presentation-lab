"""Where the sword passes through her own body, head or cloak, on the real surfaces of the page's finished files (measure.py only knows thin tubes and no cloak).
python3 tools/swordswoman-video-fit/through.py name ...        e.g. a-combo; between two pictures it looks twice more. --dir= reads other finished files. --who=knight for the Knight of video-fit-scaling (with --dir=public/video-fit-scaling)"""
import sys, json, re, numpy as np
from multiprocessing import Pool
H = 'public/swordswoman/'; I = json.load(open(H + 'her.json')); raw = open(H + 'her.bin', 'rb').read(); B = I['bones']; NB = len(B); ix = {n: i for i, n in enumerate(B)}; KIND = dict(u1='u1', i1='i1', u2='<u2', u4='<u4')
arr = lambda d: np.frombuffer(raw, KIND[d[2]], d[1], d[0]); rest = np.array([I['rest'][i] if isinstance(I['rest'], list) else I['rest'][b] for i, b in enumerate(B)], float); pts = np.array(I['cloth']['points'], float)
def part(n): d = I['parts'][n]; return np.array(d['lo']) + arr(d['pos']).reshape(-1, 3) / 65535 * np.array(d['size']), arr(d['idx']).reshape(-1, 3).astype(int), arr(d['si']).reshape(-1, 4).astype(int), arr(d['sw']).reshape(-1, 4) / 255.
MESH = {n: part(n) for n in ('body', 'head', 'cloak')}; FROM, TIP, WIDE = .10, 1.10, .018; NAMES = dict(pelvis='hips', spine='waist', chest='chest', neck='neck', head='head', clav='shoulder', uarm='upper arm', farm='forearm', hand='hand', thigh='thigh', shin='shin', foot='foot', toe='foot', shH='shoulder', elH='elbow', hiH='hip', knH='knee')
if '--who=knight' in sys.argv:          # one mesh with sword and gloves in it, which are left out; the cape is a net of points
    K = json.load(open('public/video-fit-scaling/knight.json')); kb = open('public/video-fit-scaling/knight.bin', 'rb').read(); k = {n: np.frombuffer(kb, KIND[d[2]], d[1], d[0]) for n, d in K['at'].items()}; rest = np.array(K['rest'][:NB], float); pts = np.array(K['cloth']['points'], float); TIP = 1.35
    si, sw, F = k['si'].reshape(-1, 4).astype(int), k['sw'].reshape(-1, 4) / 255., k['idx'].reshape(-1, 3).astype(int); own = si[np.arange(len(si)), sw.argmax(1)] < NB; W = K['cloth']['across']; q = np.array([j * W + i for j in range(K['cloth']['down'] - 1) for i in range(W - 1)]); one = np.zeros((len(pts), 4), int); one[:, 0] = np.arange(len(pts))
    MESH = dict(body=(np.array(K['lo']) + k['pos'].reshape(-1, 3) / 65535 * np.array(K['size']), F[own[F].all(1)], si, sw), cloak=(pts, np.r_[np.c_[q, q + W, q + 1], np.c_[q + 1, q + W, q + W + 1]], one, np.array([[1., 0, 0, 0]]).repeat(len(pts), 0)))
def say(b): s = b[-1] if b[-1] in 'LR' else ''; return dict(L='left ', R='right ').get(s, '') + NAMES[b[:-1] if s else b]
def mat(q): x, y, z, w = (q / np.linalg.norm(q, axis=-1, keepdims=True)).T; return np.stack([1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w), 2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w), 2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)], -1).reshape(-1, 3, 3)
def skin(P, si, sw, R, T, at): w = sw / sw.sum(1, keepdims=True); M = np.einsum('vj,vjab->vab', w, R[si]); t = np.einsum('vj,vja->va', w, (T - np.einsum('bij,bj->bi', R, at))[si]); return np.einsum('vab,vb->va', M, P) + t
def cross(V, F, a, b):
    """Where a line from a to b meets these surfaces, as parts of its length."""
    d = b - a; A, E1, E2 = V[F[:, 0]], V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]; p = np.cross(d, E2); det = (E1 * p).sum(1); det = np.where(np.abs(det) < 1e-12, 1e-12, det); s = a - A; u = (s * p).sum(1) / det; q = np.cross(s, E1); v = (q @ d) / det; t = (E2 * q).sum(1) / det; k = np.where((u >= 0) & (v >= 0) & (u + v <= 1) & (t >= 0) & (t <= 1))[0]; return k, t[k]
def load(name, DIR):
    m = json.load(open(f'{DIR}{name}.json')); b = open(f'{DIR}{name}.bin', 'rb').read(); n, w = m['frames'], m['width']; return m, np.frombuffer(b, '<f4', n * w).reshape(n, w).astype(float), np.frombuffer(b, '<i2', n * m['cloth'] * 7, n * w * 4).reshape(n, -1, 7).astype(float)
def moment(job):
    name, DIR, f = job; m, a, c = load(name, DIR) if moment.__dict__.get('of') != (name, DIR) else moment.data; moment.of, moment.data = (name, DIR), (m, a, c); i = min(int(f), m['frames'] - 2); u = f - i; A = a[i] * (1 - u) + a[i + 1] * u; C0, C1 = c[i], c[i + 1]; C1 = np.c_[C1[:, :3], C1[:, 3:] * np.where((C0[:, 3:] * C1[:, 3:]).sum(1, keepdims=True) < 0, -1, 1)]; C = C0 * (1 - u) + C1 * u
    T = A[:NB * 3].reshape(-1, 3); R = mat(A[NB * 3:NB * 7].reshape(-1, 4)); o = NB * 7; g = A[o:o + 3]; S = mat(A[o + 3:o + 7][None])[0]; out = []
    for n, (P, F, si, sw) in MESH.items():
        V = skin(P, si, sw, mat(C[:, 3:]), C[:, :3] / 5000, pts) if n == 'cloak' else skin(P, np.minimum(si, NB - 1), sw, R, T, rest)
        for x in (-WIDE, 0, WIDE):
            k, t = cross(V, F, g + S @ [x, FROM, 0], g + S @ [x * .3, TIP, 0])
            for j, q in zip(k, t): out.append(('cloak' if n == 'cloak' else say(B[int(np.bincount(np.minimum(si[F[j]].ravel(), NB - 1), sw[F[j]].ravel(), NB).argmax())]), float(FROM + q * (TIP - FROM))))
    return f, out
def scan(names, DIR='public/swordswoman-video-fit/', step=1 / 3, pool=None):
    res = {}
    for n in names:
        N = load(n, DIR)[0]['frames']; rows = (pool or Pool()).map(moment, [(n, DIR, f) for f in np.arange(0, N - 1 + 1e-6, step)], chunksize=8); by = {}
        for f, o in rows:
            for p, d in o: by.setdefault(p, {}).setdefault(round(f / 60, 3), []).append(d)
        res[n] = by
    return res
if __name__ == '__main__':
    names = [a for a in sys.argv[1:] if a[0] != '-']; DIR = next((a[6:].rstrip('/') + '/' for a in sys.argv if a.startswith('--dir=')), 'public/swordswoman-video-fit/')
    with Pool() as pool: res = scan(names, DIR, pool=pool)
    for n, by in res.items():
        print(n, '' if by else 'clear')
        for p, ts in sorted(by.items(), key=lambda x: min(x[1])):
            t = sorted(ts); g = [[t[0], t[0]]]
            for x in t[1:]:
                if x - g[-1][1] > .035: g.append([x, x])
                else: g[-1][1] = x
            for a, b in g: d = [v for x in t if a <= x <= b for v in ts[x]]; deep = max(max(ts[x]) - min(ts[x]) for x in t if a <= x <= b); print(f'   {p:16s} {a:.2f} to {b:.2f} s   {min(d):.2f} to {max(d):.2f} m along the sword, up to {deep * 100:.0f} cm inside')
