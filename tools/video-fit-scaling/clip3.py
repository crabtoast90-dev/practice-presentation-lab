"""Three moves from one clip: the fitted-video tools as they are, pointed at this test's own folder.   python3 tools/video-fit-scaling/clip3.py blade|solve|bake [move ...]
Each move is solved by itself from its stretch of the clip; what only an eye can tell is in hero/video-fit-scaling/hand-<move>.json."""
import sys, os, json, pickle, runpy, subprocess
from struck import *
import read, track, inspect
H3 = 'hero/video-fit-scaling/'; POSES = WORK + '/h3/'; STRETCH = dict(thrust=(4, 66), sweep=(74, 142), low=(146, 214)); FRAMES = WORK + '/three'
def ready():
    os.makedirs(POSES + 'poses', exist_ok=True); os.path.exists(WORK + '/rest.json') or os.system(f'node tools/swordswoman-video-fit/stance.mjs {WORK}/rest.json'); link = lambda a, b: os.path.lexists(b) or os.symlink(os.path.abspath(a), b); link(H3 + 'poses/first-near.json', POSES + 'poses/first-near.json')
    for n, (a, b) in STRETCH.items():
        link(H3 + f'hand-{n}.json', POSES + f'hand-{n}.json')
        for f in range(a, b, 2): link(H3 + f'poses/three-{f:03d}.json', POSES + f'poses/{n}-{f:03d}.json')
    read.H = fit.H = POSES
# one hand: while she holds the sword with the right hand alone, only that hand says where the grip is
_s = inspect.getsource(fit.solve).replace('G0 = .5 * (g0[0] + g0[1])', "ONE = HND.get('onehand'); wl = .5 * (1 - loose(t, ONE))[:, None] if ONE else .5; G0 = (1 - wl) * g0[0] + wl * g0[1]"); fit.loose = loose = lambda f, o: soft((np.asarray(f, float) - o[0]) / (o[1] - o[0])) * soft((o[3] - np.asarray(f, float)) / (o[3] - o[2])) if o else 0. * np.asarray(f, float)
exec(_s, fit.__dict__)


def play(n, q):
    """The stretch as the page plays it: real speed, held poses shortened, out of the resting stance and back into it."""
    H_ = q['HND']; tr = Track(q); k = np.array(H_['time'], float); F = PchipInterpolator(k[:, 0], k[:, 1]); N = int(round(k[-1, 0] * FPS)); st = q['st']; i_ = ORDER.index('handL'); q0 = R.from_quat(st['rot'][IX['handL']]).as_matrix(); sq = R.from_quat(st['sword'][3:]).as_matrix(); oh = q0.T @ (np.array(st['sword'][:3]) - np.array(st['pos'][IX['handL']])); HL = np.array([p + m @ oh for p, m in zip(q['w'][:, i_], q['rot'][:, i_])]); DL = np.einsum('tij,j->ti', q['rot'][:, i_], q0.T @ sq[:, 1]); pl, dl = CubicSpline(q['t'], HL), CubicSpline(q['t'], DL); C = []; base = stance_controls(st); inn, out = .12, H_.get('out', .28)
    for i in range(N + 1):
        t = i / FPS; f = float(F(t)); c = tr.controls(f); free = float(loose(f, H_.get('onehand'))); far = Zv * sum(z * soft((f - a) / (b - a)) for a, b, z in H_['travel']['body'])
        bar = (pl(f) + far, nrm(dl(f)))
        for w, keep in ((1 - soft(t / inn), t < inn), (soft((t - (N / FPS - out)) / out), t > N / FPS - out)):
            if keep:
                d = mix(c, base, w)
                c = d
        c['free'], c['bar'] = free, bar; C.append(c)
    C += [C[-1]] * int(round(H_.get('rest', 0) * FPS))          # she stands while the robot finishes going down
    still = (np.array([0, .97, 2.05]), UPRIGHT); save('c-' + n, C, [still] * len(C), dict(root=[0, 0, 0], clip='three', hits=H_['hits'], map=[round(float(F(min(i, N) / FPS)), 2) for i in range(len(C))], stops={}, stand=2.05, start=0))


if __name__ == '__main__':
    what, names = sys.argv[1], sys.argv[2:] or list(STRETCH); ready()
    for n in names:
        a, b = STRETCH[n]; raw, tip = f'{WORK}/{n}-raw.json', f'{H3}blade-{n}.json'
        if what == 'blade':
            sys.argv = ['blade', n, FRAMES, str(a), str(b), '2', raw]; sys.path.insert(0, 'tools/swordswoman-video-fit'); src = open('tools/swordswoman-video-fit/blade.py').read().replace('from read import *', f'from read import *\nH = {POSES!r}'); exec(compile(src, 'blade', 'exec'), dict(__name__='blade'))
            subprocess.run(['python3', 'tools/swordswoman-video-fit/tips.py', FRAMES, raw, tip]); subprocess.run(['python3', 'tools/swordswoman-video-fit/bladesheet.py', FRAMES, tip, f'/tmp/w/blade-{n}.jpg', str(a), str(b)])
        if what == 'solve': q = fit.solve(n, WORK + '/rest.json', tip); pickle.dump(q, open(f'{WORK}/{n}.pkl', 'wb')); print(n, q['report'])
        if what == 'bake': play(n, pickle.load(open(f'{WORK}/{n}.pkl', 'rb')))
