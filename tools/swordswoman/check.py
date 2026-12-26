"""Checks the swordswoman, prints PASS or FAIL with the number for each move, encodes the videos and makes the contact sheets.
The checker of the two Hollow Wardens (warden-hits/check.py), pointed at her: its freeze, jump, feet, limb, overlap, seam and seek measures, with her parts in place of his plates, plus joints, face and wrists.
python3 tools/swordswoman/check.py [name] [--moves=words,video] [--numbers | --quick] [--url=http://...]
name is added to the file names, for example -first-try."""
import base64, io, json, os, subprocess, sys, time
from multiprocessing import Pool
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy.spatial import ConvexHull, cKDTree
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]; OUT = ROOT / 'hero/swordswoman/checks'; OUT.mkdir(exist_ok=True)
FLAGS = [a for a in sys.argv[1:] if a.startswith('--')]; ARGS = [a for a in sys.argv[1:] if not a.startswith('--')] if __name__ == '__main__' else []
NAME = ARGS[0] if ARGS else ''; ONLY = next((f[8:].split(',') for f in FLAGS if f.startswith('--moves=')), None); URL = next((f[6:] for f in FLAGS if f.startswith('--url=')), 'http://localhost:4199/swordswoman.html')
FPS, WORKERS, CAMS, SIZE = 60, 4, ('close', 'high'), (640, 480)
GL = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']
# the warden's limits, kept
FREEZE, STILL, POP, SLIDE, SINK, STRETCH, OFFGRIP, THROUGH = .4, .0005, 3, .010, .003, .001, .005, .010
# added for skin and a face
GAP, FACE, WRIST, TURN = .003, .001, 70, 120        # m; m; degrees; degrees the hand may turn against the forearm in a fifth of a second

COLLECT = """([move, fps]) => { const H = window.__her, F = H.figure, L = Math.round(H.LENGTH[move] * fps), names = F.rig.bones, out = { frames: [], cloak: [], sword: [], grip: [], blade: [], wrist: [], hand: [], elbow: [], feet: [], hands: [] };
  const get = (m) => { const v = new m.position.constructor(), n = m.geometry.attributes.position.count, step = m === F.parts.cloak ? 5 : 1, a = []; for (let i = 0; i < n; i += step) { m.getVertexPosition(i, v); a.push(+v.x.toFixed(4), +v.y.toFixed(4), +v.z.toFixed(4)); } return a; };
  for (let f = 0; f <= L; f++) { const P = F.set(move, Math.min(f / fps, H.LENGTH[move])); out.frames.push(names.map((n) => [...P.pos[n].toArray(), ...P.rot[n].toArray()])); out.sword.push([...P.sword.pos.toArray(), ...P.sword.rot.toArray()]); out.hands.push(['L', 'R'].map((s) => [...P.hands[s].pos.toArray(), ...P.hands[s].rot.toArray(), P.hands[s].wrist, P.hands[s].twist, P.hands[s].bend])); out.feet.push(['L', 'R'].map((s) => P.feet[s].lift)); if (f % 2 === 0) out.cloak.push(get(F.parts.cloak)); }
  return out; }"""


def open_page(p):
    b = p.chromium.launch(executable_path='/opt/pw-browsers/chromium', args=GL); page = b.new_page(viewport={'width': 900, 'height': 800}); page.goto(URL + '?test'); page.wait_for_selector('body.ready', timeout=120000); return b, page


def shot(page, move, n, cam):
    u = page.evaluate("([m, t, c, w, h]) => { __her.renderAt(m, t, c, w, h); return document.getElementById('c').toDataURL('image/jpeg', .93); }", [move, n / FPS, cam, *SIZE]); return base64.b64decode(u.split(',')[1])


def png(page, move, n): return base64.b64decode(page.evaluate("([m, t]) => { __her.renderAt(m, t, 'close', 640, 480); return document.getElementById('c').toDataURL('image/png'); }", [move, n / FPS]).split(',')[1])


def render(job):
    folder, jobs = job
    with sync_playwright() as p:
        b, page = open_page(p)
        for move, cam, n in jobs: (Path(folder) / f'{move}_{cam}_{n:04d}.jpg').write_bytes(shot(page, move, n, cam))
        b.close()


def seek(job):
    move, frames = job; at = frames * 2 // 5
    with sync_playwright() as p:
        b, page = open_page(p); one = png(page, move, at); b.close(); b, page = open_page(p)
        for n in range(0, at, 6): page.evaluate("([m, t]) => __her.renderAt(m, t, 'close', 640, 480)", [move, n / FPS])
        two = png(page, move, at); b.close()
    return move, at, int((np.asarray(Image.open(io.BytesIO(one))) != np.asarray(Image.open(io.BytesIO(two)))).any(axis=2).sum())


# ---------- her body in the rest pose, straight from the packed file ----------
def rest():
    D = ROOT / 'public/swordswoman'; info = json.load(open(D / 'her.json')); blob = open(D / 'her.bin', 'rb').read(); T = dict(u1='u1', i1='i1', u2='<u2', u4='<u4')
    arr = lambda d: np.frombuffer(blob, T[d[2]], d[1], d[0]); out = {}
    for n, p in info['parts'].items():
        P = arr(p['pos']).reshape(-1, 3) / 65535 * np.array(p['size']) + np.array(p['lo']); out[n] = dict(P=P, F=arr(p['idx']).reshape(-1, 3).astype(int), **(dict(I=arr(p['si']).reshape(-1, 4).astype(int), W=arr(p['sw']).reshape(-1, 4) / 255) if 'si' in p else {}))
    return info, out


def mats(rows):
    a = np.array(rows); x, y, z, w = a[..., 3], a[..., 4], a[..., 5], a[..., 6]
    R = np.stack([1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w), 2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w), 2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)], -1).reshape(*a.shape[:-1], 3, 3); return R, a[..., :3]


def skin(part, R, p, P0):
    q = np.zeros_like(part['P'])
    for k in range(4): b = part['I'][:, k]; q += part['W'][:, k:k + 1] * (np.einsum('nij,nj->ni', R[b], part['P'] - P0[b]) + p[b])
    return q


class Solid:
    """The stiff middle of a body part as a convex shape."""
    def __init__(self, pts):
        c = pts.mean(0); h = ConvexHull(pts); self.eq = np.unique(np.round(h.equations, 3), axis=0); self.r = np.linalg.norm(pts - c, axis=1).max() + .02; self.c = c
    def depth(self, q):
        k = np.linalg.norm(q - self.c, axis=1) < self.r; return -(q[k] @ self.eq[:, :3].T + self.eq[:, 3]).max(1).min() if k.any() else -1


def measure(job):
    move, d = job; info, parts = rest(); names = info['bones']; ix = {n: i for i, n in enumerate(names)}; P0 = np.array(info['rest']); R, p = mats(d['frames']); N = len(p); r = {}
    use = [n for n in names if n[:-1] not in ('shH', 'elH', 'hiH', 'knH') and n not in ('neck',)]; X = p[:, [ix[n] for n in use]]; Rs, ps = mats(d['sword']); tip = np.einsum('nij,j->ni', Rs, np.array([0, 1.09, 0])) + ps
    label = [dict(pelvis='hips', uarmL='left shoulder', uarmR='right shoulder', farmL='left elbow', farmR='right elbow', handL='left wrist', handR='right wrist', thighL='left hip', thighR='right hip', shinL='left knee', shinR='right knee', footL='left ankle', footR='right ankle', toeL='left toes', toeR='right toes', clavL='left collar bone', clavR='right collar bone').get(n, n) for n in use]
    step = np.linalg.norm(np.diff(X, axis=0), axis=2); both = np.maximum(step.max(1), np.linalg.norm(np.diff(tip, axis=0), axis=1)); run = best = at = 0
    for n, s in enumerate(both):
        run = run + 1 if s < STILL else 0
        if run > best: best, at = run, n - run + 1
    r['freeze'] = (best / FPS, at); n, k = np.unravel_index(step.argmax(), step.shape); r['jump'] = (float(step[n, k]), label[k], int(n))
    a = np.vstack([step[:1] * 0, step[:-1]]); b = np.vstack([step[1:], step[-1:] * 0]); side = np.maximum(np.maximum(a, b), 1e-9); q = np.where(step > .02, step / side, 0); q[[0, -1]] = 0; n, k = np.unravel_index(q.argmax(), q.shape); r['pop'] = (float(q[n, k]), label[k], int(n), float(step[n, k]))
    # skin on every second frame, feet on every frame
    B = parts['body']; W = B['W']; main = np.array(names)[B['I'][np.arange(len(W)), W.argmax(1)]]; stiff = W.max(1) > .93; lift = np.array(d['feet']); slide = (0, '', 0); sink = (0, '', 0)
    for i, s in enumerate('LR'):
        f = [k for k in np.where(np.isin(main, ['foot' + s, 'toe' + s]))[0]]; sub = {**B, 'P': B['P'][f], 'I': B['I'][f], 'W': B['W'][f]}; last = None; total = np.zeros(2)
        for n in range(N):
            q = skin(sub, R[n], p[n], P0); y = q[:, 1].min(); w = ('left' if s == 'L' else 'right') + ' foot'
            if y < sink[0]: sink = (float(y), w, n)
            if last is not None and lift[n, i] == 0 and lift[n - 1, i] == 0:
                k = (q[:, 1] < .008) & (last[:, 1] < .008)
                if k.any(): total += (q[k] - last[k])[:, [0, 2]].mean(0); e = float(np.hypot(*total)); slide = max(slide, (e, w, n))
                else: total[:] = 0
            else: total[:] = 0
            last = q
    r['slide'], r['sink'] = slide, sink
    ln = {('uarm', 'farm'): 'upper arm', ('farm', 'hand'): 'forearm', ('thigh', 'shin'): 'thigh', ('shin', 'foot'): 'shin'}; st = (0, '', 0); og = (0, '', 0); wr = (0, '', 0); tw = (0, '', 0); H = np.array(d['hands'])
    for (a, b), w in ln.items():
        for s in 'LR':
            e = np.abs(np.linalg.norm(p[:, ix[a + s]] - p[:, ix[b + s]], axis=1) - np.linalg.norm(P0[ix[a + s]] - P0[ix[b + s]])); n = int(e.argmax()); st = max(st, (float(e[n]), ('left ' if s == 'L' else 'right ') + w, n))
    for i, w in enumerate(('left hand', 'right hand')):
        q = np.einsum('nij,nj->ni', Rs.transpose(0, 2, 1), H[:, i, :3] - ps); e = np.hypot(q[:, 0], q[:, 2]) + np.maximum(0, np.abs(q[:, 1]) - .08); n = int(e.argmax()); og = max(og, (float(e[n]), w, n)); n = int(H[:, i, 7].argmax()); wr = max(wr, (float(H[n, i, 7]), w, n))
        t = np.unwrap(np.radians(H[:, i, 8])) * 180 / np.pi; g = np.abs(t[12:] - t[:-12]); n = int(g.argmax()); tw = max(tw, (float(g[n]), w, n))
    r['stretch'], r['grip'], r['wrist'], r['turn'] = st, og, wr, tw
    # joints: the cut edges of the parts must stay covered; skin must not tear
    body = [skin(B, R[n], p[n], P0) for n in range(0, N, 2)]; E = np.vstack([B['F'][:, [0, 1]], B['F'][:, [1, 2]], B['F'][:, [2, 0]]]); L0 = np.linalg.norm(B['P'][E[:, 0]] - B['P'][E[:, 1]], axis=1); key = np.unique(np.round(B['P'], 4), axis=0, return_inverse=True)[1].ravel(); order = np.argsort(key); same = order[1:][key[order[1:]] == key[order[:-1]]]; twin = order[:-1][key[order[1:]] == key[order[:-1]]]; gap = (0, '', 0); tear = (0, '', 0)
    fist = parts['fist']['P']; cuffx = fist[:, 0].max(); mouth = fist[fist[:, 0] > cuffx - .035]
    for m, q in enumerate(body):
        e = np.linalg.norm(q[same] - q[twin], axis=1); k = int(e.argmax()); gap = max(gap, (float(e[k]), 'skin at the ' + main[same[k]], m * 2)); l = np.linalg.norm(q[E[:, 0]] - q[E[:, 1]], axis=1); ok = L0 > .003; k = np.percentile(l[ok] / L0[ok], 99.9); tear = max(tear, (float(k), '', m * 2))
        for i, s in enumerate('LR'):
            Rh, ph = mats(H[m * 2, i, :7]); c = (mouth * np.array([1, 1, 1 if s == 'R' else -1])) @ Rh.T + ph; sl = q[main == 'farm' + s]; ax = p[m * 2, ix['hand' + s]] - p[m * 2, ix['farm' + s]]; ax /= np.linalg.norm(ax); ends = (sl - p[m * 2, ix['hand' + s]]) @ ax; end = np.percentile(ends, 98); lo = ((c - p[m * 2, ix['hand' + s]]) @ ax).min(); gap = max(gap, (float(lo - end), ('left' if s == 'L' else 'right') + ' wrist, sleeve to glove', m * 2))
    r['gap'], r['tear'] = gap, tear
    # head keeps its shape
    Hd = parts['head']; a = Hd['W'][np.arange(len(Hd['W'])), Hd['W'].argmax(1)]; hv = np.where((np.array(names)[Hd['I'][np.arange(len(a)), Hd['W'].argmax(1)]] == 'head') & (Hd['P'][:, 1] > 1.53))[0]; sub = {**Hd, 'P': Hd['P'][hv], 'I': Hd['I'][hv], 'W': Hd['W'][hv]}; face = (0, 0)
    for n in range(0, N, 4): q = skin(sub, R[n], p[n], P0); i = ix['head']; e = np.linalg.norm((q - p[n, i]) @ R[n, i] - (sub['P'] - P0[i]), axis=1).max(); face = max(face, (float(e), n))
    r['face'] = face
    # solids: sword and cloak against her
    group = dict(head=['head'], chest=['chest'], hips=['pelvis'], uarmL=['uarmL'], uarmR=['uarmR'], farmL=['farmL'], farmR=['farmR'], thighL=['thighL'], thighR=['thighR'], shinL=['shinL'], shinR=['shinR']); sw = parts['sword']['P']; blade = sw[(sw[:, 1] > .16)]; blade = blade[::max(1, len(blade) // 900)]; hilt = sw[sw[:, 1] < -.13][::6]; worst = {}
    C = np.array(d['cloak']).reshape(len(d['cloak']), -1, 3); arms = {s: np.where((main == 'farm' + s) & stiff)[0][::4] for s in 'LR'}
    for m, q in enumerate(body):
        n = m * 2; S = {}
        for g, bs in group.items():
            v = q[np.isin(main, bs) & stiff] if g != 'head' else skin(sub, R[n], p[n], P0)
            if len(v) > 30: S[g] = Solid(v[::max(1, len(v) // 500)])
        s1 = blade @ Rs[n].T + ps[n]; s2 = hilt @ Rs[n].T + ps[n]
        for g, z in S.items():
            for w, q2 in (('blade', s1), ('pommel', s2), ('cloak', C[m])):
                if w == 'pommel' and g.startswith('farm'): continue
                if w == 'cloak' and g == 'head': continue
                e = z.depth(q2) - (.022 if w == 'cloak' else 0)                                      # a hull is a little bigger than the body it wraps
                if e > worst.get((w, g), (0, 0))[0]: worst[(w, g)] = (float(e), n)
            for s in 'LR':
                if g in ('chest', 'head', 'hips', 'thighL', 'thighR') : e = z.depth(q[arms[s]]) - .012; 
                else: continue
                if e > worst.get(('forearm ' + s, g), (0, 0))[0]: worst[('forearm ' + s, g)] = (float(e), n)
    r['own'] = sorted(((e, w, g, n) for (w, g), (e, n) in worst.items()), reverse=True)
    r['ends'] = (X[0].tolist(), X[-1].tolist(), tip[0].tolist(), tip[-1].tolist()); r['label'] = label; r['frames'] = N; r['peak'] = int(np.linalg.norm(np.diff(tip, axis=0), axis=1).argmax()); r['tipspeed'] = float(np.linalg.norm(np.diff(tip, axis=0), axis=1).max() * FPS)
    return move, r


def report(move, r, home):
    cm = lambda x: f'{x * 100:.1f} cm'; res = []
    def say(ok, t): res.append(bool(ok)); print(('  PASS  ' if ok else '  FAIL  ') + t, flush=True)
    print(f"{move}: {r['frames'] / FPS:.2f} s, sword tip fastest at frame {r['peak']} ({r['tipspeed']:.0f} m/s)")
    say(r['freeze'][0] <= FREEZE or move == 'stance', f"longest freeze: {r['freeze'][0]:.2f} s, from frame {r['freeze'][1]} (limit {FREEZE} s)")
    j, p = r['jump'], r['pop']; say(p[0] <= POP, f'biggest jump: {cm(j[0])}, {j[1]}, frame {j[2]}; most sudden {p[1]}, frame {p[2]}, {p[0]:.1f} times the step beside it (limit {POP})')
    say(r['slide'][0] < SLIDE and -r['sink'][0] <= SINK, f"feet: slide {cm(r['slide'][0])} {r['slide'][1]} frame {r['slide'][2]} (limit 1 cm); {-r['sink'][0] * 1000:.0f} mm under the floor {r['sink'][1]} frame {r['sink'][2]} (limit 3)")
    say(r['stretch'][0] <= STRETCH and r['grip'][0] <= OFFGRIP, f"arms and hands: limb off its length by {r['stretch'][0] * 1000:.1f} mm; hand off the grip by {cm(r['grip'][0])} (limit 0.5 cm)")
    say(r['wrist'][0] <= WRIST and r['turn'][0] <= TURN, f"wrists: bent {r['wrist'][0]:.0f} degrees, {r['wrist'][1]}, frame {r['wrist'][2]} (limit {WRIST}); turns {r['turn'][0]:.0f} degrees in a fifth of a second, {r['turn'][1]}, frame {r['turn'][2]} (limit {TURN})")
    say(r['gap'][0] <= GAP, f"joints: widest gap {r['gap'][0] * 1000:.0f} mm, {r['gap'][1] or 'none'}, frame {r['gap'][2]} (limit 3); skin stretched at most {r['tear'][0]:.1f} times, frame {r['tear'][2]}")
    for w, t in (('cloak', 'cloak'), ('sword', 'sword')):
        o = [x for x in r['own'] if (x[1] == 'cloak') == (w == 'cloak') and not x[1].startswith('forearm')]; b = [x for x in o if x[0] > THROUGH]; say(not b, f'{t} through her body: ' + ('; '.join(f'{cm(e)} {a} in {g}, frame {n}' for e, a, g, n in b) or f"no ({cm(o[0][0]) if o else '0'} at most)") + ' (limit 1 cm)')
    b = [x for x in r['own'] if x[1].startswith('forearm') and x[0] > .015]; say(not b, 'arms through her body: ' + ('; '.join(f'{cm(e)} {a} in {g}, frame {n}' for e, a, g, n in b) or 'no') + ' (limit 1.5 cm)')
    say(r['face'][0] <= FACE, f"face: head changes shape by {r['face'][0] * 1000:.2f} mm (limit 1)")
    a, b, ta, tb = [np.array(x) for x in r['ends']]; h = np.array(home[0]); e = np.linalg.norm(b - h, axis=1); k = int(e.argmax()); t = np.linalg.norm(tb - np.array(home[2])); say(max(e.max(), t) < max(r['jump'][0], .01), f"seam: ends {cm(max(e[k], t))} from the resting stance (biggest normal step {cm(r['jump'][0])})")
    return res


def sheet(job):
    folder, move, cam, kind, frames, clip = job; w, h, pad = (400, 300, 8); cols = 5 if kind == 'loop' else 5; cell = h + 24 + (h if clip else 0); rows = -(-len(frames) // cols); out = Image.new('RGB', (cols * (w + pad) + pad, rows * (cell + pad) + pad), '#6f6f6f'); f = ImageFont.load_default(16); g = ImageDraw.Draw(out)
    for k, n in enumerate(frames):
        x, y = pad + k % cols * (w + pad), pad + k // cols * (cell + pad); out.paste(Image.open(Path(folder) / f'{move}_{cam}_{n:04d}.jpg').resize((w, h), 1), (x, y + 22)); g.text((x, y), f'{n / FPS:.2f} s', fill='white', font=f)
        if clip:
            import cv2; c = cv2.VideoCapture(str(ROOT / 'public/swordswoman' / clip['src'])); c.set(cv2.CAP_PROP_POS_MSEC, (clip['from'] + n / FPS * clip['rate']) * 1000); ok, im = c.read()
            if ok: im = Image.fromarray(im[:, :, ::-1]); im.thumbnail((w, h)); out.paste(im, (x + (w - im.width) // 2, y + 22 + h))
    p = OUT / f'sheet-{move}-{kind}-{cam}{NAME}.jpg'; out.save(p, quality=88); return p.name


def main():
    t0 = time.time(); srv = None
    if 'localhost:4199' in URL: srv = subprocess.Popen(['npx', 'vite', '--port', '4199', '--strictPort', '--logLevel', 'error'], cwd=ROOT, stdout=subprocess.DEVNULL, start_new_session=True); time.sleep(3)
    try:
        with sync_playwright() as p:
            b, page = open_page(p); show = page.evaluate('__her.SHOW'); moves = [s['move'] for s in show]; clips = {s['move']: s.get('clip') for s in show}; data = {m: page.evaluate(COLLECT, [m, FPS]) for m in moves if m == 'stance' or not ONLY or m in ONLY}; b.close()
        with Pool(WORKERS) as pool:
            R = dict(pool.imap_unordered(measure, data.items())); good = total = 0
            for m in data:
                if ONLY and m not in ONLY: continue
                q = report(m, R[m], R['stance']['ends']); good += sum(q); total += len(q)
            print(f'(measured in {time.time() - t0:.0f} s)', flush=True)
            if '--numbers' not in FLAGS:
                folder = Path('/tmp') / f'her-frames{NAME or "-final"}'; folder.mkdir(exist_ok=True); todo = [m for m in data if not ONLY or m in ONLY]; jobs = []; sheets = []
                for m in todo:
                    L = R[m]['frames'] - 1; loop = list(range(0, L + 1, 15)); hits = page_hits(m); near = sorted({n for h in hits for n in range(max(0, h - 14), min(L, h + 16) + 1, 2)}); want = sorted({*loop, *near}) if '--quick' in FLAGS else range(L + 1); jobs += [(m, c, n) for c in CAMS for n in want]
                    for c in CAMS:
                        sheets.append((folder, m, c, 'loop', loop, clips.get(m) if m in ('video', 'combo', 'hurt') else None))
                        if near: sheets.append((folder, m, c, 'strike', near, clips.get(m) if m in ('video', 'combo', 'hurt') else None))
                pool.map(render, [(folder, jobs[k::WORKERS]) for k in range(WORKERS)], chunksize=1); print(f'({len(jobs)} pictures by {time.time() - t0:.0f} s)', *pool.map(sheet, sheets), flush=True)
                for m, at, diff in pool.imap(seek, [(m, R[m]['frames']) for m in todo]): good += diff == 0; total += 1; print(('  PASS  ' if diff == 0 else '  FAIL  ') + f'seek, {m}: {diff} pixels differ at frame {at}, drawn first against drawn in order')
                if '--quick' not in FLAGS:
                    for m in todo:
                        for c in CAMS: subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', str(FPS), '-i', f'{folder}/{m}_{c}_%04d.jpg', '-c:v', 'libx264', '-crf', '20', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', str(OUT / f'{m}-{c}{NAME}.mp4')], check=True)
        print(f'{good} of {total} pass, {time.time() - t0:.0f} s')
    finally:
        if srv: os.killpg(srv.pid, 15)


def page_hits(m):
    """The strike moments come from the table of times."""
    s = subprocess.run(['node', '--input-type=module', '-e', "import {TIMES,HITS} from './src/swordswoman/times.js';console.log(JSON.stringify((HITS[process.argv[1]]||[]).map(k=>TIMES[process.argv[1]][k])))", m], cwd=ROOT, capture_output=True, text=True); return [round(t * FPS) for t in json.loads(s.stdout or '[]')]


if __name__ == '__main__': main()
