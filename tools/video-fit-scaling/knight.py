"""The castle's Knight (royal-squad-dynasty, public/fight3d/figures/knight.*) put onto the swordswoman's bone names, in metres, in one mesh the page can load. Nothing is generated.
python3 tools/video-fit-scaling/knight.py <folder with knight.bin .json .webp>      writes public/video-fit-scaling/knight.*"""
import sys, json, shutil, numpy as np
from scipy.spatial.transform import Rotation as R
SRC, OUT = sys.argv[1] + '/knight', 'public/video-fit-scaling/knight'; I = json.load(open(SRC + '.json')); blob = open(SRC + '.bin', 'rb').read(); HER = json.load(open('public/swordswoman/her.json'))
get = lambda n: np.frombuffer(blob, '<' + I['at'][n][2], I['at'][n][1], I['at'][n][0]); P = np.array(I['lo']) + get('pos').reshape(-1, 3) / 65535 * np.array(I['size']); N = get('nor').reshape(-1, 3) / 127.; si = get('si').reshape(-1, 4).astype(int); sw = get('sw').reshape(-1, 4) / 255.
B = {n: np.array(m).reshape(4, 4).T for n, m in zip(I['bones'], I['bind'])}; raw = {n: np.linalg.inv(m)[:3, 3] for n, m in B.items()}; S = 1.9032; nrm = lambda v: v / np.linalg.norm(v); v3 = lambda *a: np.array(a, float)
UP, LO, TH, SH, HIP, TR, SHW = .30, .30, .478, .470, 1.036, .572, .250
# joints in metres, in the pose the body was generated in: arms a little out
rest = dict(pelvis=v3(0, HIP + .055, 0), spine=v3(0, HIP + .13, 0), chest=v3(0, HIP + .28, 0), neck=v3(0, HIP + .28 + .36, -.008), head=v3(0, HIP + .28 + .468, -.008)); turn = {b: np.eye(3) for b in rest}
def frame(a, b): Y = nrm(a - b); Z = nrm(v3(0, 0, 1) - Y * Y[2]); return np.stack([np.cross(Y, Z), Y, Z], 1)
for s, k in (('L', 1), ('R', -1)):
    d = lambda a, b: nrm(raw[b + s] - raw[a + s]); sh = v3(SHW * k, HIP + TR, 0); el = sh + d('uarm', 'farm') * UP; wr0 = {'L': v3(.262, .612, -.028), 'R': v3(-.262, .612, .058)}[s]; f = nrm(wr0 - raw['farm' + s]); wr = el + f * LO; hp = v3(raw['thigh' + s][0] * S, HIP, 0); kn = hp + d('thigh', 'shin') * TH; an = kn + d('shin', 'foot') * SH
    rest.update({'clav' + s: v3(.05 * k, HIP + TR + .01, 0), 'uarm' + s: sh, 'farm' + s: el, 'hand' + s: wr, 'thigh' + s: hp, 'shin' + s: kn, 'foot' + s: an, 'toe' + s: an + v3(0, -.044, .115), 'shH' + s: sh, 'elH' + s: el, 'hiH' + s: hp, 'knH' + s: kn}); turn.update({'uarm' + s: frame(sh, el), 'farm' + s: frame(el, wr), 'thigh' + s: frame(hp, kn), 'shin' + s: frame(kn, an), 'foot' + s: np.eye(3), 'toe' + s: np.eye(3), 'shH' + s: np.eye(3)})
fists = {}
for s, k in (('L', 1), ('R', -1)):          # the fist closes round a bar that points forward; its cuff runs into the forearm, so it needs its place in the resting body too
    wr0, fi = {'L': (v3(.262, .612, -.028), v3(.273, .562, -.042)), 'R': (v3(-.262, .612, .058), v3(-.273, .564, .075))}[s]; f = nrm(fi - wr0); Y = nrm(v3(0, 0, 1) - f * f[2]); fists[s] = (np.stack([np.cross(Y, f), Y, f], 1), rest['hand' + s] + f * np.linalg.norm(fi - wr0) * S)
bones = HER['bones'] + ['sword', 'fistL', 'fistR']; ix = {n: i for i, n in enumerate(bones)}; to = dict(hips='pelvis', spine='spine', chest='chest', head='head', sword='sword', handL='fistL', handR='fistR', paulL='shHL', paulR='shHR', **{a + s: a + s for a in ('uarm', 'farm', 'thigh', 'shin', 'foot', 'toe') for s in 'LR'})
GRIP = np.array([[0, 0, -1.], [0, 1, 0], [1, 0, 0]])          # a closed fist in the castle's axes, turned into hers: cuff, blade, side
M = {}
for n in I['bones']:
    if n not in to: M[n] = np.eye(4); continue
    t = to[n]; T = np.eye(4); T[:3, :3], T[:3, 3] = fists[n[-1]] if n in ('handL', 'handR') else (turn.get(t, np.eye(3)), rest.get(t, np.zeros(3))); M[n] = T @ B[n]
MM = np.array([M[n] for n in I['bones']]); NN = np.array([np.linalg.inv(m[:3, :3]).T for m in MM]); Q = np.zeros_like(P); V = np.zeros_like(N)
for k in range(4): Q += sw[:, k:k + 1] * (np.einsum('vij,vj->vi', MM[si[:, k], :3, :3], P) + MM[si[:, k], :3, 3]); V += sw[:, k:k + 1] * np.einsum('vij,vj->vi', NN[si[:, k]], N)
V /= np.maximum(1e-9, np.linalg.norm(V, axis=1, keepdims=True)); idx = np.array([ix[to.get(n, 'pelvis')] for n in I['bones']]); SI = idx[si]
for n in ('pelvis', 'head', 'sword', 'fistR', 'footL', 'shHL'): q = Q[SI[:, 0] == ix[n]]; print(n, q.min(0).round(2), q.max(0).round(2))
# his cape: a strip of cloth from the shoulder plates, 9 across and 14 down, with the points the cloth tool wants
W, H = 9, 14; top, LEN = rest['chest'][1] + .25, 1.2; pts = []; pin = []
for j in range(H):
    v = j / (H - 1); w = .215 + .15 * v
    for i in range(W): u = i / (W - 1) * 2 - 1; pts.append([u * w, top - LEN * v, -.25 - .035 * v + .085 * u * u * (1 - v) + .012 * np.cos(u * 9.4)]); pin.append(j == 0)
at = lambda i, j: j * W + i; links = [[at(i, j), at(i + 1, j)] for j in range(H) for i in range(W - 1)] + [[at(i, j), at(i, j + 1)] for j in range(H - 1) for i in range(W)] + [[at(i + a, j), at(i + 1 - a, j + 1)] for j in range(H - 1) for i in range(W - 1) for a in (0, 1)]; bends = [[at(i, j), at(i + 2, j)] for j in range(H) for i in range(W - 2)] + [[at(i, j), at(i, j + 2)] for j in range(H - 2) for i in range(W)]
lo, hi = Q.min(0), Q.max(0); out = bytearray(); info = dict(bones=bones, rest=[rest.get(n, np.zeros(3)).round(5).tolist() for n in bones], lo=lo.tolist(), size=(hi - lo).tolist(), fists={s: [q[1].round(5).tolist(), R.from_matrix(q[0] @ GRIP.T).as_quat().round(6).tolist()] for s, q in fists.items()}, cloth=dict(points=np.round(pts, 4).tolist(), links=links, bends=bends, pin=[int(p) for p in pin], across=W, down=H), at={})
def put(n, a):
    while len(out) % 4: out.append(0)
    info['at'][n] = [len(out), int(a.size), a.dtype.str[1:]]; out.extend(a.tobytes())
put('pos', np.round((Q - lo) / (hi - lo) * 65535).astype('<u2')); put('nor', np.round(V * 127).astype('i1')); put('uv', get('uv')); put('si', SI.astype('u1')); put('sw', get('sw')); put('idx', get('idx'))
open(OUT + '.bin', 'wb').write(out); json.dump(info, open(OUT + '.json', 'w'), separators=(',', ':')); shutil.copy(SRC + '.webp', OUT + '.webp'); print({k: np.round(v, 3).tolist() for k, v in rest.items() if k[-1] != 'R'}, len(out) // 1024, 'KB')
