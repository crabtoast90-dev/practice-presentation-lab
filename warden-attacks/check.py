"""Checks the three attacks on both fighters: PASS or FAIL with the number for each.
python3 check.py --numbers                measurements only, straight from the source, no pictures (under a minute)
python3 check.py --yardstick FOLDER       the wrist check run on warden-hits (a copy with node_modules)
python3 check.py page.html NAME           everything: numbers, every frame from both cameras, light, seam, seek, videos, sheets. NAME is added to file names."""
import json, os, subprocess, sys, tempfile, time
from multiprocessing import Pool
from pathlib import Path
import numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from scipy.spatial import ConvexHull

HERE = Path(__file__).resolve().parent; FPS = 60; ATTACKS = ('thrust', 'sweep', 'ram'); WHO = {'A': 'attacker', 'D': 'target'}
FREEZE, STILL = 0.4, 0.0005      # seconds; "does not move": no joint moves half a millimetre in a frame
POP = 3                          # a jump fails if it is over 3 times the bigger step beside it
SLIDE, SINK, SPIN = 0.010, 0.003, 5     # metres, metres, degrees a planted foot may turn
STRETCH, OFFGRIP = 0.001, 0.005
DEEP, LATE, ONSET = 0.05, 2 / FPS, 25   # metres; seconds; m/s2 at which a joint has visibly been moved
THROUGH = 0.010                  # own parts into own plates (hulls overstate this by a few millimetres)
WRIST, WRIST_RUN, HANDLE = 20, 105, 3   # degrees: hand against forearm in one frame, and in any fifth of a second; round the handle in one frame


def pieces(flat):
    """Split a mesh into its separate plates."""
    p = np.array(flat).reshape(-1, 3); _, idx = np.unique(np.round(p, 4), axis=0, return_inverse=True); idx = idx.ravel(); tri = idx.reshape(-1, 3)
    n = idx.max() + 1; e = np.vstack([tri[:, :2], tri[:, 1:]]); _, lab = connected_components(coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(n, n)), directed=False)
    u = np.zeros((n, 3)); u[idx] = p; return [u[lab == k] for k in range(lab.max() + 1)]


class Body:
    def __init__(self, d, shapes=True):
        self.names = d['names']; self.ix = {n: i for i, n in enumerate(self.names)}; mat = lambda a: np.array(a).reshape(len(a), len(self.names), 4, 4).transpose(0, 1, 3, 2)
        self.m = mat(d['frames']); self.fine = mat(d['fine']) if shapes else None; self.hulls = {}; self.pts = {}; self.blade = None
        if not shapes: return
        for n in self.names:
            hs, pts = [], []
            for k, mesh in enumerate(d['parts'][n]):
                if n == 'sword':
                    v = np.unique(np.array(mesh['p']).reshape(-1, 3), axis=0)
                    if k == 0: self.blade = v
                    pts.append(v[::max(1, len(v) // 200)]); continue
                if mesh['metal'] < .5 or .36 <= mesh['rough'] <= .42: continue          # trim, horns and eyes do not count as plates
                for q in pieces(mesh['p']):
                    if len(q) < 8 or np.linalg.matrix_rank(q - q.mean(0), tol=1e-5) < 3: continue
                    h = ConvexHull(q[::max(1, len(q) // 400)]); hs.append((np.unique(np.round(h.equations, 3), axis=0), q.min(0), q.max(0))); pts.append(q[::max(1, len(q) // 120)])
            self.hulls[n] = hs; self.pts[n] = np.vstack(pts) if pts else np.zeros((0, 3))

    def world(self, n, M, p): m = M[self.ix[n]]; return p @ m[:3, :3].T + m[:3, 3]

    def signed(self, n, M, p, far=.05):
        m = M[self.ix[n]]; q = (p - m[:3, 3]) @ m[:3, :3]; out = np.full(len(p), far)      # parts are never scaled: the transpose undoes the turn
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


def turn(R): return np.degrees(np.arccos(np.clip((np.trace(R, axis1=1, axis2=2) - 1) / 2, -1, 1)))


def wrists(B):
    """Per hand: degrees a frame that it turns against its forearm, and round the handle."""
    r = {}
    for S, w in (('L', 'left'), ('R', 'right')):
        R = lambda n: B.m[:, B.ix[n], :3, :3]; T = np.transpose; a = T(R('farm' + S), (0, 2, 1)) @ R('hand' + S); g = T(R('sword'), (0, 2, 1)) @ R('hand' + S)
        ta = turn(T(a[:-1], (0, 2, 1)) @ a[1:]); z = np.unwrap(np.arctan2(g[:, 0, 2], g[:, 2, 2])); r[w] = (ta, np.degrees(np.abs(np.diff(z))))
    return r


def wrist_words(W):
    worst = max((t.max(), w, int(t.argmax()) + 1) for w, (t, h) in W.items()); roll = max((h.max(), w, int(h.argmax()) + 1) for w, (t, h) in W.items())
    run = max((float(c.max()), w, int(c.argmax()) + 1) for w, (t, h) in W.items() for c in [np.convolve(t, np.ones(12), 'valid')])
    ok = worst[0] <= WRIST and run[0] <= WRIST_RUN and roll[0] <= HANDLE
    return ok, f"wrist against forearm {worst[0]:.0f} deg in one frame ({worst[1]}, {worst[2]}), {run[0]:.0f} deg in a fifth of a second ({run[1]}, frames {run[2]} to {run[2] + 12}); round the handle {roll[0]:.1f} deg in one frame ({roll[1]}, {roll[2]}); in total left {W['left'][0].sum():.0f}, right {W['right'][0].sum():.0f}, round the handle {max(h.sum() for t, h in W.values()):.0f}"


def gap_between(a, b):
    """Smallest distance between two straight blades, and which side one passes the other."""
    p = a[0] + (a[1] - a[0]) * np.linspace(0, 1, 81)[:, None]; e = b[1] - b[0]; w = np.clip((p - b[0]) @ e / (e @ e), 0, 1); q = np.linalg.norm(p - b[0] - w[:, None] * e, axis=1)
    return q.min(), np.sign(np.dot(np.cross(a[1] - a[0], e), b[0] - a[0]))


def check(job):
    name, folder = job; data = json.load(open(f'{folder}/{name}.json')); out = []; cm = lambda x: f'{x * 100:.1f} cm'; body = {w: Body(data[w]) for w in 'AD'}; N = len(data['A']['frames']); keep = {}
    def say(k, who, ok, text): out.append((k, who, bool(ok), text))
    for w, B in body.items():
        J = [B.joints(M) for M in B.m]; names = list(J[0]); X = np.array([[j[n] for n in names] for j in J]); keep[w] = X; step = np.linalg.norm(np.roll(X, -1, 0) - X, axis=2); who = WHO[w]
        run = best = at = 0
        for n in range(2 * N):
            run = run + 1 if step[n % N].max() < STILL else 0
            if run > best: best, at = run, (n - run + 1) % N
        say(1, who, best / FPS <= FREEZE, f'freeze: {best / FPS:.2f} s, from frame {at}')
        n, k = np.unravel_index(step.argmax(), step.shape); beside = np.maximum(np.roll(step, 1, 0), np.roll(step, -1, 0)); q = np.where(step > .02, step / np.maximum(beside, 1e-9), 0); a, b = np.unravel_index(q.argmax(), q.shape)
        say(2, who, q[a, b] <= POP, f'jumps: fastest {cm(step[n, k])} in one frame, {names[k]}, frame {n}; most sudden {names[b]}, frame {a}, {cm(step[a, b])}, {q[a, b]:.1f} times the step beside it (limit {POP})')
        slide = (0, '', 0); sink = (0, '', 0); spin = (0, '', 0)
        for S, side in (('L', 'left'), ('R', 'right')):
            P = [np.vstack([B.world(p + S, M, B.pts[p + S]) for p in ('foot', 'toe')]) for M in B.m]; Y = np.array([p[:, 1].min() for p in P]); n = int(Y.argmin()); yaw = np.unwrap(np.arctan2(B.m[:, B.ix['foot' + S], 0, 2], B.m[:, B.ix['foot' + S], 2, 2]))
            if Y[n] < sink[0]: sink = (Y[n], side, n)
            total = np.zeros(2); start = 0
            for n in range(N - 1):
                k = (P[n][:, 1] < .006) & (P[n + 1][:, 1] < .006)
                if not k.any(): total[:] = 0; start = n + 1; continue
                total += (P[n + 1][k] - P[n][k])[:, [0, 2]].mean(0); slide = max(slide, (float(np.hypot(*total)), side, start, n + 1)); spin = max(spin, (abs(float(np.degrees(yaw[n + 1] - yaw[start]))), side, start, n + 1))
        say(3, who, slide[0] < SLIDE and -sink[0] <= SINK and spin[0] <= SPIN, f'feet: slide {cm(slide[0])} ({slide[1]}, frames {slide[2:]}); {-sink[0] * 1000:.0f} mm under the floor ({sink[1]} {sink[2]}); a planted foot turns {spin[0]:.0f} deg ({spin[1]}, frames {spin[2:]})')
        L = {'shoulder>elbow': .30, 'elbow>wrist': .30, 'hip>knee': .44, 'knee>ankle': .445}; st = (0, '', 0); og = (0, '', 0)
        for n, j in enumerate(J):
            for side in ('left', 'right'):
                for key, l in L.items(): a, b = key.split('>'); st = max(st, (abs(np.linalg.norm(j[f'{side} {a}'] - j[f'{side} {b}']) - l), f'{side} {key}', n))
                h = B.world('hand' + side[0].upper(), B.m[n], np.zeros((1, 3)))[0]; g = B.world('sword', B.m[n], np.array([[0, .085 if side == 'right' else -.085, 0]]))[0]; og = max(og, (float(np.linalg.norm(h - g)), side, n))
        fold = min((float(np.degrees(np.arccos(np.clip(np.dot(j[f'{s} shoulder'] - j[f'{s} elbow'], j[f'{s} wrist'] - j[f'{s} elbow']) / .09, -1, 1)))), s) for j in [J[round(data['touch'] * FPS)]] for s in ('left', 'right'))
        say(4, who, st[0] <= STRETCH and og[0] <= OFFGRIP, f'arms and hands: limb off its length {st[0] * 1000:.1f} mm; hand off the grip {cm(og[0])} ({og[1]}, frame {og[2]}); most bent elbow at the hit {fold[0]:.0f} deg')
        ok, t = wrist_words(wrists(B)); say(5, who, ok, 'wrists: ' + t)
        worst = {}
        for a, b in pairs():
            d = np.array([-B.signed(b, M, B.world(a, M, B.pts[a]), .001).min() for M in B.m]); f = np.where(d > THROUGH)[0]
            worst[(a, b)] = (d.max(), int(d.argmax()), f'{a} in {b} {cm(d.max())} at {d.argmax()}, frames {f[0]} to {f[-1]} ({len(f)})' if len(f) else '')
        o = max(worst.items(), key=lambda x: x[1][0]); bad = sorted((v for v in worst.values() if v[2]), reverse=True)
        say(7, who, not bad, f'own armour: deepest {o[0][0]} in {o[0][1]} {cm(max(0, o[1][0]))}' + ''.join('\n              ' + v[2] for v in bad))
        say(8, who, step[-1].max() < .02, f'seam: last frame to first {cm(step[-1].max())}, {names[int(step[-1].argmax())]}')
    # the blow
    A, D = body['A'], body['D']; plates = [p for p in D.names if p != 'sword']; T = data['touch']; ts = T - .125 + np.arange(61) / 240
    striker = (lambda M: A.world('sword', M, A.blade)) if name != 'ram' else (lambda M: np.vstack([A.world(p, M, A.pts[p]) for p in ('paulL', 'uarmL', 'farmL', 'handL', 'chest', 'head', 'thighL', 'shinL', 'farmR', 'handR', 'paulR')]))
    near = [min((D.signed(p, Md, w, .6).min(), p) for p in plates) for Ma, Md in zip(A.fine, D.fine) for w in [striker(Ma)]]; gap = np.array([x[0] for x in near]); hit = np.where(gap <= 0)[0]
    j = np.array([list(D.joints(M).values()) for M in D.fine[::2]]); acc = np.linalg.norm(j[2:] - 2 * j[1:-1] + j[:-2], axis=2) * 120 ** 2; on = np.where(acc.max(1) > ONSET)[0]
    deep = (0, '', 0); blade = (0, '', 0); bodies = (0, '', 0); back = (0, '', 0); sw = (9, 0); cross = []; last = 0
    for n in range(N):
        a, d = A.m[n], D.m[n]; w = A.world('sword', a, np.vstack([A.blade, A.pts['sword']]))
        for p in plates: blade = max(blade, (-D.signed(p, d, w, .001).min(), p, n))
        w = D.world('sword', d, D.pts['sword'])
        for p in plates: back = max(back, (-A.signed(p, a, w, .001).min(), p, n))
        if np.linalg.norm(keep['A'][n][0] - keep['D'][n][0]) < 1.5:
            w = np.vstack([A.world(p, a, A.pts[p]) for p in plates])
            for p in plates: bodies = max(bodies, (-D.signed(p, d, w, .001).min(), p, n))
    for i in range(2 * N):
        n = i // 2; mid = lambda B: (B.m[n, B.ix['sword']] + B.m[min(N - 1, n + i % 2), B.ix['sword']]) / 2; ends = [(np.array([[0, -.2, 0], [0, 1.37, 0]]) @ m[:3, :3].T + m[:3, 3]) for m in (mid(A), mid(D))]; g, s = gap_between(*ends)
        if g < sw[0]: sw = (g, n)
        if last and s != last and g < .15: cross.append(n)
        last = s
    t0 = ts[hit[0]] if len(hit) else None; t1 = ts[::2][on[0] + 2] if len(on) else None; lag = None if t0 is None or t1 is None else t1 - t0; most = max(blade[0], bodies[0])
    ok = t0 is not None and lag is not None and -1 / 240 - 1e-6 <= lag <= LATE and most <= DEEP
    say(6, 'both', ok, 'contact: ' + (f'touches {near[hit[0]][1]} at {t0:.3f} s (table says {T:.3f})' if t0 is not None else f'MISSES by {cm(gap.min())} ({near[int(gap.argmin())][1]} at {ts[int(gap.argmin())]:.3f} s)') + (f', reacts {lag * FPS:+.1f} frames later' if lag is not None else '') + f'; deepest: sword {cm(blade[0])} in {blade[1]} frame {blade[2]}, body {cm(bodies[0])} in {bodies[1]} frame {bodies[2]} (limit 5 cm)')
    say(7, 'both', back[0] <= THROUGH and sw[0] > .02 and not cross, f"swords: nearest to each other {cm(sw[0])}, frame {sw[1]}{', PASS THROUGH at ' + str(cross) if cross else ''}; the target's sword in the attacker {cm(back[0])} {back[1]} frame {back[2]}")
    return name, sorted(out, key=lambda x: x[0])


def numbers():
    f = tempfile.mkdtemp(); ps = [subprocess.Popen(['node', str(HERE / 'dev/export.mjs'), f, a]) for a in ATTACKS]
    if any(p.wait() for p in ps): sys.exit('export failed')
    good = total = 0
    with Pool(3) as pool:
        for name, out in pool.imap(check, [(a, f) for a in ATTACKS], chunksize=1):
            print(f'\n{name.upper()}')
            for k, who, ok, text in out: good += ok; total += 1; print(f"{'PASS' if ok else 'FAIL'}  {k}. {who:9s}{text}", flush=True)
    print(f'\n{good} of {total} measurements pass'); return good, total


def yardstick(folder):
    f = tempfile.mktemp('.json'); subprocess.run(['node', 'dev/export.mjs', f], cwd=folder, check=True); d = json.load(open(f)); os.unlink(f)
    for w, t in (('A', 'warden-hits, attacker (the 4.1 attack)'), ('D', 'warden-hits, target (the hit reactions)')):
        B = Body(d[w], False); W = wrists(B); ok, words = wrist_words(W); print('PASS ' if ok else 'FAIL ', t, words)
        for a, b in ((339, 350),): print('       frames 339 to 350:', '; '.join(f'{s} wrist {h[0][a - 1:b].sum():.0f} deg, most {h[0][a - 1:b].max():.0f} in a frame, round the handle {h[1][a - 1:b].sum():.0f}' for s, h in W.items()))


if __name__ == '__main__':
    if '--yardstick' in sys.argv: yardstick(sys.argv[-1])
    elif '--numbers' in sys.argv: numbers()
    else:
        if len(sys.argv) < 2 or 'first-try' not in sys.argv[1]: numbers()          # the source belongs to the current page, not to the kept first try
        import pictures; pictures.main()
