"""Checks the two-warden page, prints PASS or FAIL with the number for each, encodes both videos and makes the contact sheets.
python3 check.py [page.html] [name]          everything: every frame from both cameras, videos, sheets
python3 check.py [page.html] [name] --quick  all the measurements on every frame, but only the pictures the sheets need
python3 check.py [page.html] [name] --numbers  measurements only
name is added to the file names, for example -first-try. The attacker is measured the same way, as a yardstick (he is not changed)."""
import base64, io, json, subprocess, sys, tempfile, time
from multiprocessing import Pool
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright
from scipy.spatial import ConvexHull

HERE = Path(__file__).resolve().parent
FLAGS = [a for a in sys.argv[1:] if a.startswith('--')]; ARGS = [a for a in sys.argv[1:] if not a.startswith('--')] if __name__ == '__main__' else []
PAGE = HERE / (ARGS[0] if ARGS else 'warden-hits.html'); NAME = ARGS[1] if len(ARGS) > 1 else ''
FPS, FRAMES, WORKERS, SEEK = 60, 468, 4, 300
CAMS = ('close', 'high'); HITS = (1.490, 3.490, 5.470)
CHROME = '/opt/pw-browsers/chromium'

FREEZE, STILL = 0.4, 0.0005      # seconds; "does not move": no joint moves half a millimetre in a frame
POP = 3                          # a jump fails if it is over 3 times the bigger step beside it (the brief sets no limit)
SLIDE, SINK = 0.010, 0.003       # metres
STRETCH, OFFGRIP = 0.001, 0.005
REACH, DEEP, LATE = 0.0, 0.05, 2 / FPS
ONSET = 25                       # m/s2: a joint shoved harder than this has started to react
THROUGH = 0.010                  # his own parts into his own plates (hulls overstate this by a few millimetres)

COLLECT = """([frames, fps, hits]) => { const out = {};
  for (const w of ['A', 'D']) { const W = FIGHT[w], parts = {};
    for (const n of W.names) { const list = []; const root = W.parts[n]; root.updateMatrixWorld(true); const inv = root.matrixWorld.clone().invert();
      root.traverse(m => { if (!m.isMesh) return; const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry, a = g.attributes.position, M = inv.clone().multiply(m.matrixWorld), v = m.position.clone(), p = [];
        for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i).applyMatrix4(M); p.push(+v.x.toFixed(5), +v.y.toFixed(5), +v.z.toFixed(5)); }
        list.push({ p, metal: m.material.metalness ?? -1, rough: m.material.roughness ?? -1 }); });
      parts[n] = list; }
    const at = t => W.names.map(n => Array.from(W.at(n, t).elements, x => +x.toFixed(6)));
    out[w] = { names: W.names, parts, frames: Array.from({ length: frames }, (_, i) => at(i / fps)), fine: hits.map(h => Array.from({ length: 49 }, (_, i) => at(h - .1 + i / 240))) }; }
  return out; }"""


def open_page(p):
    b = p.chromium.launch(executable_path=CHROME); page = b.new_page(viewport={'width': 640, 'height': 360})
    page.goto(PAGE.as_uri() + '?still'); page.wait_for_selector('body.ready', timeout=300000); return b, page


def shot(page, n, cam):
    u = page.evaluate("([t, c]) => { renderAt(t, c); return document.getElementById('c').toDataURL('image/png'); }", [n / FPS, cam]); return base64.b64decode(u.split(',')[1])


def render(job):
    folder, jobs = job
    with sync_playwright() as p:
        b, page = open_page(p)
        for cam, n in jobs: (Path(folder) / f'{cam}_{n:04d}.png').write_bytes(shot(page, n, cam))
        b.close()


def seek_test(_=None):
    """Frame 300 first on a fresh page, against frame 300 after others in order (every 12th from the start, then the ten before it)."""
    order = list(range(0, SEEK - 10, 12)) + list(range(SEEK - 10, SEEK)); diff = 0
    with sync_playwright() as p:
        b, page = open_page(p); first = [shot(page, SEEK, 'close')]; b.close()
        b, page = open_page(p)
        for n in order: page.evaluate("t => renderAt(t, 'close')", n / FPS)
        later = [shot(page, SEEK, 'close')]; b.close()
    return sum(int((np.asarray(Image.open(io.BytesIO(x))) != np.asarray(Image.open(io.BytesIO(y)))).any(axis=2).sum()) for x, y in zip(first, later))


# ---------- measuring ----------
def pieces(flat):
    """Split a mesh into its separate plates."""
    p = np.array(flat).reshape(-1, 3); _, idx = np.unique(np.round(p, 4), axis=0, return_inverse=True); idx = idx.ravel(); tri = idx.reshape(-1, 3)
    from scipy.sparse import coo_matrix
    from scipy.sparse.csgraph import connected_components
    n = idx.max() + 1; e = np.vstack([tri[:, :2], tri[:, 1:]]); _, lab = connected_components(coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(n, n)), directed=False)
    u = np.zeros((n, 3)); u[idx] = p; return [u[lab == k] for k in range(lab.max() + 1)]


class Body:
    def __init__(self, d):
        self.names = d['names']; self.ix = {n: i for i, n in enumerate(self.names)}
        mat = lambda a: np.array(a).reshape(len(a), len(self.names), 4, 4).transpose(0, 1, 3, 2)
        self.m = mat(d['frames']); self.fine = [mat(f) for f in d['fine']]; self.hulls = {}; self.pts = {}; self.blade = None
        for n in self.names:
            hs, pts = [], []
            for k, mesh in enumerate(d['parts'][n]):
                if n == 'sword':
                    v = np.unique(np.array(mesh['p']).reshape(-1, 3), axis=0)
                    if k == 0: self.blade = v
                    pts.append(v[::max(1, len(v) // 300)]); continue
                if mesh['metal'] < .5 or .36 <= mesh['rough'] <= .42: continue          # trim, horns and eyes do not count as plates
                for q in pieces(mesh['p']):
                    if len(q) < 8 or np.linalg.matrix_rank(q - q.mean(0), tol=1e-5) < 3: continue
                    h = ConvexHull(q[::max(1, len(q) // 400)]); hs.append((np.unique(np.round(h.equations, 3), axis=0), q.min(0), q.max(0))); pts.append(q[::max(1, len(q) // 160)])
            self.hulls[n] = hs; self.pts[n] = np.vstack(pts) if pts else np.zeros((0, 3))

    def world(self, n, M, p): m = M[self.ix[n]]; return p @ m[:3, :3].T + m[:3, 3]

    def signed(self, n, M, p, far=.05):
        """How far points are outside (+) or inside (-) part n. Points well clear come back as 'far'."""
        m = M[self.ix[n]]; q = (p - m[:3, 3]) @ np.linalg.inv(m[:3, :3]).T; out = np.full(len(p), far)
        for eq, lo, hi in self.hulls[n]:
            k = ((q > lo - far) & (q < hi + far)).all(1)
            if k.any(): out[k] = np.minimum(out[k], (q[k] @ eq[:, :3].T + eq[:, 3]).max(1))
        return out

    def joints(self, M):
        o = lambda n, p=(0, 0, 0): self.world(n, M, np.array([p], float))[0]; r = {'hips': o('hips'), 'chest': o('chest', (0, .2, 0)), 'head': o('head', (0, .2, 0))}
        for S, w in (('L', 'left'), ('R', 'right')):
            r.update({f'{w} shoulder': o('uarm' + S), f'{w} elbow': o('farm' + S), f'{w} wrist': o('hand' + S, (0, 0, -.08)), f'{w} hip': o('thigh' + S), f'{w} knee': o('shin' + S), f'{w} ankle': o('foot' + S)})
        return r


OWN = ['head', 'chest', 'spine', 'hips', 'tasL', 'tasR', 'tasBL', 'tasBR', 'paulL', 'paulR', 'uarmL', 'uarmR', 'farmL', 'farmR', 'thighL', 'thighR', 'shinL', 'shinR', 'footL', 'footR']
def pairs():
    out = [('sword', b) for b in OWN]
    for S, O in ('LR', 'RL'):
        for a in ('farm' + S, 'hand' + S): out += [(a, b) for b in ('head', 'chest', 'spine', 'hips', 'tasL', 'tasR', 'thighL', 'thighR', 'shinL', 'shinR', 'uarm' + O, 'paul' + O)]
        out += [('uarm' + S, b) for b in ('head', 'spine', 'hips')] + [('thigh' + S, b) for b in ('chest', 'thigh' + O, 'shin' + O)] + [('shin' + S, b) for b in ('hips', 'chest', 'shin' + O, 'foot' + O)] + [('paul' + S, 'head')]
    return out


def measure(B, foe=None):
    J = [B.joints(M) for M in B.m]; names = list(J[0]); X = np.array([[j[n] for n in names] for j in J]); r = {}
    nxt = np.roll(X, -1, axis=0).copy(); nxt[-1, :, 2] = X[0, :, 2] - ADV
    step = np.linalg.norm(nxt - X, axis=2)                                                     # step[n]: from frame n to n+1
    run = best = at = 0
    for n in range(2 * FRAMES):
        run = run + 1 if step[n % FRAMES].max() < STILL else 0
        if run > best: best, at = run, (n - run + 1) % FRAMES
    r['freeze'] = (best / FPS, at)
    inside = step[:-1]; n, k = np.unravel_index(inside.argmax(), inside.shape); r['jump'] = (step[n, k], names[k], int(n))
    beside = np.maximum(np.roll(step, 1, 0), np.roll(step, -1, 0)); q = np.where(step > .02, step / np.maximum(beside, 1e-9), 0); n, k = np.unravel_index(q.argmax(), q.shape); r['pop'] = (q[n, k], names[k], int(n), step[n, k])
    r['seam'] = (step[-1].max(), names[int(step[-1].argmax())])
    slide = (0, '', 0); sink = (0, '', 0); low = (0, '', 0)
    for S, w in (('L', 'left'), ('R', 'right')):
        P = [np.vstack([B.world(p + S, M, B.pts[p + S]) for p in ('foot', 'toe')]) for M in B.m]; Y = np.array([p[:, 1].min() for p in P]); n = int(Y.argmin())
        if Y[n] < sink[0]: sink = (Y[n], w + ' foot', n)
        total = np.zeros(2); start = 0
        for n in range(FRAMES - 1):
            a, b = P[n], P[n + 1]; k = (a[:, 1] < .006) & (b[:, 1] < .006)
            if not k.any(): total[:] = 0; start = n + 1; continue
            total += (b[k] - a[k])[:, [0, 2]].mean(0); s = float(np.hypot(*total))
            if s > slide[0]: slide = (s, w + ' foot', start, n + 1)
    for p in B.names:
        if p == 'sword' or not len(B.pts[p]): continue
        for n, M in enumerate(B.m):
            y = B.world(p, M, B.pts[p])[:, 1].min()
            if y < low[0]: low = (y, p, n)
    r['slide'], r['sink'], r['low'] = slide, sink, low
    L = {'shoulder>elbow': .30, 'elbow>wrist': .30, 'hip>knee': .44, 'knee>ankle': .445}; st = (0, '', 0); og = (0, '', 0)
    for n, j in enumerate(J):
        for w in ('left', 'right'):
            for key, l in L.items():
                a, b = key.split('>'); e = abs(np.linalg.norm(j[f'{w} {a}'] - j[f'{w} {b}']) - l)
                if e > st[0]: st = (e, f'{w} {key}', n)
            h = B.world('hand' + w[0].upper(), B.m[n], np.zeros((1, 3)))[0]; g = B.world('sword', B.m[n], np.array([[0, .085 if w == 'right' else -.085, 0]]))[0]; e = np.linalg.norm(h - g)
            if e > og[0]: og = (e, w + ' hand', n)
    r['stretch'], r['grip'] = st, og
    worst = {}
    for a, b in pairs():
        for n, M in enumerate(B.m):
            d = -B.signed(b, M, B.world(a, M, B.pts[a]), .001).min()
            if d > worst.get((a, b), (0, 0))[0]: worst[(a, b)] = (d, n)
    r['own'] = sorted(((d, a, b, n) for (a, b), (d, n) in worst.items()), reverse=True)
    bad = {}
    for a, b in pairs():                                                                       # frames in which each pair is through
        if worst.get((a, b), (0,))[0] > THROUGH:
            f = [n for n, M in enumerate(B.m) if -B.signed(b, M, B.world(a, M, B.pts[a]), .001).min() > THROUGH]; bad[f'{a} in {b}'] = f'{worst[(a, b)][0] * 100:.1f} cm, frames {f[0]} to {f[-1]} ({len(f)})'
    r['bad'] = bad
    if foe:
        r['contact'] = []
        plates = [p for p in B.names if p != 'sword']
        for h, T in enumerate(HITS):
            near = []; ts = T - .1 + np.arange(49) / 240
            for Ma, Md in zip(foe.fine[h], B.fine[h]):
                w = foe.world('sword', Ma, foe.blade); s = [(B.signed(p, Md, w, .6).min(), p) for p in plates]; near.append(min(s))
            gap = np.array([x[0] for x in near]); touch = np.where(gap <= 0)[0]
            j = np.array([[v for v in B.joints(M).values()] for M in B.fine[h][::2]]); acc = np.linalg.norm(j[2:] - 2 * j[1:-1] + j[:-2], axis=2) * 120 ** 2; on = np.where(acc.max(1) > ONSET)[0]
            t0 = ts[touch[0]] if len(touch) else None; t1 = ts[::2][on[0] + 2] if len(on) else None                      # the first moment he has visibly been moved
            r['contact'].append(dict(gap=gap.min(), part=near[int(gap.argmin())][1], first=near[touch[0]][1] if len(touch) else '-', at=ts[int(gap.argmin())], touch=t0, react=t1))
        deep = (0, '', 0)
        for n in range(FRAMES):
            w = foe.world('sword', foe.m[n], foe.blade)
            for p in plates:
                d = -B.signed(p, B.m[n], w, .001).min()
                if d > deep[0]: deep = (d, p, n)
        r['deep'] = deep
        clash = (0, '', 0)
        for n in range(FRAMES):
            w = B.world('sword', B.m[n], B.pts['sword'])
            for p in plates:
                d = -foe.signed(p, foe.m[n], w, .001).min()
                if d > clash[0]: clash = (d, p, n)
        r['clash'] = clash
    return r


def do(job): return measure(*job)


def numbers():
    global ADV
    with sync_playwright() as p:
        b, page = open_page(p); data = page.evaluate(COLLECT, [FRAMES, FPS, list(HITS)]); ADV = page.evaluate('FIGHT.ADV'); b.close()
    A, D = Body(data['A']), Body(data['D'])
    with Pool(2, initializer=set_adv, initargs=(ADV,)) as pool: d, a = pool.map(do, [(D, A), (A,)], chunksize=1)
    return d, a


def set_adv(x): global ADV; ADV = x


def report(d, a):
    cm = lambda x: f'{x * 100:.1f} cm'; res = []
    def say(ok, text): res.append(ok); print(('PASS  ' if ok else 'FAIL  ') + text, flush=True)
    say(d['freeze'][0] <= FREEZE, f"1. longest freeze: {d['freeze'][0]:.3f} s, from frame {d['freeze'][1]} (limit {FREEZE} s; attacker {a['freeze'][0]:.3f} s)")
    j, p = d['jump'], d['pop']
    say(p[0] <= POP, f"2. biggest jump: {cm(j[0])} in one frame, {j[1]}, frame {j[2]} (attacker {cm(a['jump'][0])}, {a['jump'][1]}); most sudden: {p[1]}, frame {p[2]}, {cm(p[3])}, {p[0]:.1f} times the step beside it (limit {POP}; attacker {a['pop'][0]:.1f})")
    s, k, l = d['slide'], d['sink'], d['low']
    say(s[0] < SLIDE and -k[0] <= SINK, f"3. feet: slide {cm(s[0])}, {s[1]}, frames {s[2:]} (limit 1 cm; attacker {cm(a['slide'][0])}); lowest point of a foot {-k[0] * 1000:.0f} mm under the floor, {k[1]} frame {k[2]} (limit 3; attacker {-a['sink'][0] * 1000:.0f}); lowest of all parts {-l[0] * 1000:.0f} mm, {l[1]} frame {l[2]}")
    say(d['stretch'][0] <= STRETCH and d['grip'][0] <= OFFGRIP, f"4. arms and hands: limb off its length by {d['stretch'][0] * 1000:.1f} mm; hand off the grip by {cm(d['grip'][0])}, {d['grip'][1]}, frame {d['grip'][2]} (limit 0.5 cm; attacker {cm(a['grip'][0])})")
    ok = True; words = []
    for i, c in enumerate(d['contact']):
        lag = None if c['touch'] is None or c['react'] is None else c['react'] - c['touch']; good = c['gap'] <= REACH and -c['gap'] <= DEEP and lag is not None and -1 / 240 - 1e-6 <= lag <= LATE; ok &= good
        words.append(f"hit {i + 1}: " + (f"touches {c['first']} at {c['touch']:.3f} s, deepest {cm(-c['gap'])} in {c['part']}" if c['touch'] is not None else f"MISSES by {cm(c['gap'])}") + (f", reacts {lag * FPS:+.1f} frames later" if lag is not None else ', no reaction timed') + ('' if good else ' <<'))
    ok &= d['deep'][0] <= DEEP
    say(ok, '5. contact: ' + '; '.join(words) + f"; deepest in any frame {cm(d['deep'][0])}, {d['deep'][1]} frame {d['deep'][2]} (limit 5 cm)")
    o = d['own'][0] if d['own'] else (0, '-', '-', 0); oa = a['own'][0]
    say(o[0] <= THROUGH, f"6. armour: his {o[1]} is {cm(o[0])} into his {o[2]}, frame {o[3]} (limit 1 cm; attacker {cm(oa[0])}, {oa[1]} in {oa[2]})")
    for k, v in d['bad'].items(): print('        ', k, v)
    print('         attacker, for comparison:', '; '.join(f'{k} {v}' for k, v in a['bad'].items()) or 'none')
    if d['clash'][0] > .01: print(f"         also: his sword is {cm(d['clash'][0])} into the attacker's {d['clash'][1]}, frame {d['clash'][2]}")
    say(d['seam'][0] < d['jump'][0], f"7. seam: last frame to first moves {cm(d['seam'][0])} at most, {d['seam'][1]} (biggest normal step {cm(d['jump'][0])})")
    return res


# ---------- pictures ----------
LOOP = [i * 15 for i in range(32)][:32]; LOOP = [n for n in LOOP if n < FRAMES]
AFTER = [[round(h * FPS) - 2 + 2 * i for i in range(16)] for h in HITS]


def sheet(job):
    folder, cam, kind = job; frames = LOOP if kind == 'loop' else sum(AFTER, []); w, h, pad, cols = 640, 360, 10, 4 if kind == 'loop' else 8
    if kind != 'loop': w, h = 480, 270
    rows = -(-len(frames) // cols); out = Image.new('RGB', (cols * (w + pad) + pad, rows * (h + 30 + pad) + pad), '#777777'); font = ImageFont.load_default(18); draw = ImageDraw.Draw(out)
    for k, n in enumerate(frames):
        x, y = pad + k % cols * (w + pad), pad + k // cols * (h + 30 + pad); out.paste(Image.open(Path(folder) / f'{cam}_{n:04d}.png').convert('RGB').resize((w, h), Image.LANCZOS), (x, y + 26))
        t = f'{n / FPS:.2f} s   frame {n}' + (f'   hit {k // 16 + 1} {n / FPS - HITS[k // 16]:+.2f} s' if kind != 'loop' else ''); draw.text((x, y), t, fill='white', font=font)
    f = HERE / f'sheet-{kind}-{cam}{NAME}.png'; out.save(f); return f.name


def change(job):
    folder, cam, n = job; g = lambda k: np.asarray(Image.open(Path(folder) / f'{cam}_{k:04d}.png').convert('RGB').resize((960, 540))).astype(np.int16)
    return float(np.abs(g(n) - g((n + 1) % FRAMES)).mean() / 2.55)


def main():
    start = time.time(); folder = Path(tempfile.gettempdir()) / f'warden-frames{NAME or "-final"}'; folder.mkdir(exist_ok=True)
    res = report(*numbers()); print(f'(measured in {time.time() - start:.0f} s)', flush=True)
    if '--numbers' in FLAGS: return
    full = '--quick' not in FLAGS; want = range(FRAMES) if full else sorted(set(LOOP + sum(AFTER, []) + [FRAMES - 1]))
    for f in folder.glob('*.png'): f.unlink()
    with Pool(WORKERS) as pool:
        jobs = [(c, n) for c in CAMS for n in want]; pool.map(render, [(folder, jobs[k::WORKERS]) for k in range(WORKERS)], chunksize=1); print(f'({len(jobs)} pictures by {time.time() - start:.0f} s)', flush=True)
        print('sheets:', *pool.map(sheet, [(folder, c, k) for c in CAMS for k in ('loop', 'hits')]))
        if full:
            enc = [subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', str(FPS), '-i', f'{folder}/{c}_%04d.png', '-c:v', 'libx264', '-crf', '16', '-preset', 'medium', '-threads', '2', '-pix_fmt', 'yuv420p', '-vf', 'scale=out_color_matrix=bt709:out_range=tv',
                    '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart', str(HERE / f'warden-hits-{c}{NAME}.mp4')]) for c in CAMS]
            for c in CAMS:
                ch = pool.map(change, [(folder, c, n) for n in range(FRAMES)], chunksize=20); ok = ch[-1] < max(ch[:-1]); res[6] &= ok; print(('PASS  ' if ok else 'FAIL  ') + f'7. seam in the picture, {c} camera: {ch[-1]:.2f}% (biggest normal step {max(ch[:-1]):.2f}%, frame {int(np.argmax(ch[:-1]))})')
            for e in enc:
                if e.wait(timeout=300): sys.exit('encoder failed')
        diff = pool.apply(seek_test); res.append(diff == 0); print(('PASS  ' if diff == 0 else 'FAIL  ') + f'8. seek: {diff} pixels differ at frame {SEEK}, drawn first against drawn in order')
    print(f'{sum(res)} of 8 pass, {time.time() - start:.0f} s')


if __name__ == '__main__': main()
