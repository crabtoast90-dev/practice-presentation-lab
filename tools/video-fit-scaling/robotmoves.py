"""The robot's reactions to her three attacks, made with react.py, put into copies of version A of the moves (r-<move>): her own movement, cloak and hair stay byte for byte as they are.   python3 tools/video-fit-scaling/robotmoves.py [slash combo cuts]"""
from react import *


FAR = [1.]          # how far off it stands, set for each attacker
def slash(h, n):          # the overhead cut comes down on head and shoulder: driven down and back a step, knees give way, it drops onto them and slumps
    t = h[0]; keys = [(t + .02, dict(py=-.20, pz=.76, chestx=28, bellyx=16, pelx=10, neckx=16, headx=14, **both(sh_x=-24, el_x=38, sh_z=20))), (t + .22, dict(py=-.50, pz=.70, pelx=-4, bellyx=14, chestx=20, neckx=18, headx=16, **both(sh_x=-16, sh_z=16, el_x=22, ft_x=62))), (t + .62, dict(chestx=30, bellyx=19, neckx=24, headx=18, chesty=-8, **both(sh_x=-30, sh_z=9, el_x=14)))]
    kicks = push(t, chestx=430, bellyx=200, neckx=-320, headx=420, chestz=-60, py=-.5, pz=1.8, **both(sh_x=-250, sh_z=420, el_x=300)) + push(t + .47, late=.02, chestx=260, neckx=190, headx=280, **both(sh_x=130, el_x=90)) 
    return dict(home=2.05, keys=keys, kicks=kicks, steps=[('L', t + .03, t + .17, -.03, .84, 8, .06), ('R', t + .10, t + .27, .03, 1.08, -6, .06), ('L', t + .24, t + .38, -.03, 1.06, 5, .03)], limp={'py': (t + .2, 1.7, .8), 'sh': (t + .3, 1.7, .4), 'head': (t + .3, 2.6, .35)})
def combo(h, n):
    a, b, c, d = h; off = .13 if FAR[0] > 1 else .04
    keys = [  # low cut through the thigh: that leg is knocked from under it, it folds over the wound
        (a + .02, dict(px=-.07, py=-.15, pz=.05, pelz=-9, pelx=14, bellyx=16, chestx=18, chesty=14, chestz=8, neckx=-12, headx=-8, shLz=46, shLx=-20, shRx=-42, shRz=12, elLx=30, elRx=48)),
        (a + .30, dict(py=-.10, pz=.12, pelz=-3, chestx=26, chesty=4, bellyx=18, shLz=22, shLx=-34, elLx=52, shRz=10, shRx=-44, elRx=58)),
        # rising cut up the front: torn open, chest and arms thrown up and back
        (b + .01, dict(px=-.02, py=-.02, pz=.20, pelx=-8, pelz=0, bellyx=-16, chestx=-22, chesty=-10, chestz=-4, neckx=-10, headx=-12, shLz=66, shRz=58, shLx=-22, shRx=-10, elLx=40, elRx=34)),
        (b + .34, dict(py=-.09, pz=.24 + off, px=.05, pelx=-3, bellyx=8, chestx=6, chesty=-12, chestz=-6, neckx=8, headx=10, shLz=34, shRz=22, shLx=-22, shRx=12, elLx=52, elRx=30)),
        # kicked in the chest: doubled up round the boot, driven back over its own feet
        (c + .01, dict(py=-.13, pz=1.30 + off, pelx=-4, bellyx=26, chestx=12, neckx=10, headx=6, **both(sh_x=-62, sh_z=14, el_x=24))),
        (c + .30, dict(py=-.11, pz=1.72, pelx=2, bellyx=15, chestx=13, chesty=8, neckx=-6, headx=-4, shLx=-16, shRx=14, shLz=40, shRz=46, elLx=40, elRx=30)),
        # run through: off its feet, flat on its back
        (d + .00, dict(bellyx=20, chestx=18, neckx=14, headx=10, pelx=-20, **both(sh_x=-70, sh_z=12, el_x=16, hip_x=26, kn_x=20))),
        (d + .07, dict(pelx=-88, bellyx=16, chestx=12, neckx=18, headx=12, chesty=10, shLx=-70, shRx=-36, shLz=34, shRz=62, elLx=24, elRx=40, hipLx=52, hipRx=30, knLx=60, knRx=24, ftLx=20, ftRx=20)),
        (d + .38, dict(pelx=-90, bellyx=0, chestx=0, neckx=2, headx=0, chesty=0, chestz=0, pelz=0, pely=0, shLx=6, shRx=-4, shLz=74, shRz=58, elLx=14, elRx=26, hipLx=0, hipRx=2, hipLz=9, hipRz=13, knLx=2, knRx=6, ftLx=24, ftRx=30))]
    kicks = push(a, chesty=160, chestx=150, pelz=-200, pelx=170, py=-.9, px=-.7, neckx=-180, headx=120, headz=110, shLz=420, shRx=-260, elRx=240, elLx=200) + push(b, chestx=-420, bellyx=-240, neckx=160, headx=-380, py=.7, pz=1.1, chesty=-120, **both(sh_z=380, sh_x=-200, el_x=-100)) \
        + push(c, late=.022, bellyx=420, chestx=160, pz=6.2, pelx=-60, neckx=-260, headx=260, **both(sh_x=-430, el_x=-160)) + push(d, late=.015, bellyx=320, chestx=260, pelx=-120, headx=300, **both(sh_x=-420, el_x=-120)) + push(d + .42, late=.02, chestx=-120, neckx=-200, headx=-160, **both(hip_x=-150, kn_x=-120, sh_x=160, sh_z=80))
    steps = [('L', a + .10, a + .30, -.06, .22, 12), ('R', b + .05, b + .24, .05, .36 + off, -12), ('L', b + .18, b + .36, -.04, .26 + off, 8), ('L', c + .03, c + .17, -.04, 1.02, 6, .07), ('R', c + .14, c + .30, .07, 1.62, -14, .07), ('L', c + .28, c + .46, -.05, 1.98, 10, .06)]
    return dict(home=2.05, keys=keys, kicks=kicks, steps=steps, fall=dict(t=d + .035, vy=.35, vz=3.2, slide=12., bounce=.14, let=.12), limp={'pel': (d + .03, 1.25, .75), 'sh': (d + .3, 1.9, .5), 'el': (d + .3, 2.2, .5)})
def cuts(h, n):
    a, b = h
    keys = [(.10, dict(pz=-.15, py=-.02)),          # it edges a hand's width towards her: her first cut, read from the clip, ends just short of where it stood
         # down across the chest: spun to one side, bent over, a step to catch itself
        (a + .01, dict(px=-.09, py=-.10, pz=-.06, chesty=26, bellyy=10, chestx=22, bellyx=12, chestz=12, pely=8, neckx=-4, headx=6, heady=-18, shLz=24, shLx=12, shRx=-58, shRz=6, elLx=26, elRx=46)),
        (a + .22, dict(px=-.06, py=-.07, pz=-.06, chesty=12, bellyy=4, chestx=20, bellyx=14, chestz=4, neckx=-8, headx=-4, heady=-4, shLz=24, shLx=-22, elLx=56, shRx=-36, shRz=12, elRx=58)),
        # up through it: lifted off its feet and thrown on its back
        (b + .01, dict(chestx=-9, bellyx=-7, chesty=-18, bellyy=-6, chestz=-6, pely=-8, pelx=-40, neckx=-8, headx=-14, shLz=84, shRz=96, shLx=-52, shRx=-30, elLx=20, elRx=16, **both(hip_x=12, kn_x=30, ft_x=30))),
        (b + .20, dict(pelx=-88, bellyx=8, chestx=8, neckx=16, headx=10, chesty=-4, shLx=-56, shRx=-48, shLz=52, shRz=60, **both(hip_x=36, kn_x=30, ft_x=24))),
        (b + .42, dict(pelx=-90, pely=-4, bellyx=0, bellyy=0, chestx=0, chesty=0, chestz=0, neckx=2, headx=0, heady=12, shLx=4, shRx=0, shLz=66, shRz=82, elLx=34, elRx=14, hipLx=14, knLx=30, hipRx=0, knRx=3, hipLz=7, hipRz=14, ftLx=16, ftRx=30))]
    kicks = push(a, chesty=360, bellyy=160, chestx=300, chestz=150, neckx=-160, headx=200, heady=-300, px=-.8, py=-.7, shLx=180, shLz=170, shRx=-420, elRx=240) + push(b, late=.02, chestx=-250, bellyx=-120, neckx=160, headx=-360, chesty=-220, pelx=-160, **both(sh_z=620, sh_x=-340, el_x=-160, kn_x=160)) + push(b + .45, late=.02, neckx=-200, headx=-180, **both(hip_x=-170, kn_x=-60, sh_z=120, sh_x=140))
    return dict(home=2.05, keys=keys, kicks=kicks, steps=[('R', .12, .30, 0, -.14, 0, .04), ('L', .26, .42, 0, -.14, 0, .04), ('L', a + .07, a + .25, -.20, .0, 22), ('R', a + .26, a + .46, .0, .08, 4)], fall=dict(t=b + .03, vy=.85, vz=3.0, slide=12., bounce=.14, let=.12), limp={'pel': (b + .03, 1.2, .75), 'sh': (b + .42, 1.9, .5), 'el': (b + .42, 2.2, .5)})


def thrust(h, n):          # run through at the waist: folds round the blade, is carried back a step; as the blade is pulled out it loses its hold and goes down on its knees
    t, = h; o = t + .42; keys = [(t + .015, dict(pz=.17, py=-.08, pelx=-10, bellyx=24, chestx=22, neckx=-4, headx=12, **both(sh_x=-46, sh_z=12, el_x=34))), (t + .20, dict(pz=.22, py=-.10, bellyx=20, chestx=18, headx=18, neckx=8, shLx=-40, shRx=-34, elLx=66, elRx=58)),
        (o, dict(pz=.34, py=-.14, pelx=4, bellyx=24, chestx=24, neckx=12, chesty=-10, shLx=-30, shRx=-24, elLx=74, elRx=52)), (o + .20, dict(py=-.50, pz=.24, pelx=-4, bellyx=15, chestx=22, neckx=18, headx=18, chesty=-4, **both(sh_x=-20, sh_z=12, el_x=40, ft_x=62))), (o + .60, dict(chestx=30, bellyx=19, neckx=24, **both(sh_x=-30, sh_z=9, el_x=16)))]
    kicks = push(t, late=.018, bellyx=420, chestx=200, pelx=-120, pz=2.2, neckx=-260, headx=380, **both(sh_x=-360, el_x=-160)) + push(o, late=.025, chestx=-120, headx=-160, pz=.5) + push(o + .46, late=.02, chestx=220, neckx=160, headx=240, **both(sh_x=110, el_x=80))
    return dict(home=2.05, keys=keys, kicks=kicks, steps=[('L', t + .05, t + .21, -.05, .30, 8, .05), ('R', t + .15, t + .33, .05, .22, -10, .05), ('L', o + .02, o + .16, -.05, .58, 5, .04), ('R', o + .12, o + .28, .04, .60, -6, .04)], limp={'py': (o + .18, 1.7, .8), 'sh': (o + .25, 1.7, .4), 'head': (o + .25, 2.6, .35)})
def sweep(h, n):          # level across the chest from its right to its left: spun round and bowled over sideways, a stagger, down on its side
    t, = h; keys = [(t + .01, dict(px=-.12, py=-.10, pz=.02, chesty=-44, bellyy=-18, pely=-16, chestx=6, bellyx=4, chestz=-20, neckx=-4, headx=6, heady=26, shRz=30, shRx=-44, shLx=-52, shLz=14, elLx=34, elRx=30)),
        (t + .24, dict(px=-.28, pz=.50, py=-.10, chesty=-26, bellyy=-10, pely=-22, chestx=24, bellyx=18, chestz=-6, neckx=8, headx=10, heady=6, shRz=26, shRx=-34, elRx=56, shLx=-36, shLz=18, elLx=62)),
        (t + .50, dict(py=-.16, chesty=-10, bellyx=14, chestx=14, chestz=4, neckx=-4, headx=0, shLz=24, shRz=20, shLx=-22, shRx=-18))]
    kicks = push(t, late=.022, chesty=-560, bellyy=-220, chestz=-320, chestx=90, px=-1.7, pz=2.0, py=-.5, neckx=-160, heady=420, headx=180, shRz=240, shRx=-320, elRx=200, shLx=-420, elLx=180)
    return dict(home=2.05, keys=keys, kicks=kicks, steps=[('R', t + .04, t + .18, -.24, .30, -28, .07), ('L', t + .15, t + .33, -.26, .72, -22, .07), ('R', t + .32, t + .50, -.20, .50, -26, .05)])
def low(h, n):          # from the shoulder down to the far knee: chest beaten down and round, the cut leg gives way, it falls back over that side
    t, = h; keys = [(t + .01, dict(px=.05, py=-.16, pz=.16, chesty=30, bellyy=14, pely=8, chestx=13, bellyx=7, chestz=16, pelz=6, neckx=6, headx=16, heady=-10, shRz=24, shRx=-44, elRx=40, shLx=10, shLz=40, elLx=30)),
        (t + .13, dict(pelx=-34, bellyx=8, chestx=4, chesty=14, neckx=-6, headx=-12, shLz=58, shRz=50, shLx=-30, shRx=-50, hipLx=46, knLx=56, hipRx=26, knRx=40, ftLx=16, ftRx=16)),
        (t + .26, dict(pelx=-84, bellyx=10, chestx=8, neckx=16, headx=10, chesty=4, shLx=-50, shRx=-44, shLz=54, shRz=60)),
        (t + .50, dict(pelx=-90, bellyx=0, bellyy=0, chestx=0, chesty=0, chestz=0, pelz=0, neckx=2, headx=0, heady=16, shLx=4, shRx=-2, shLz=78, shRz=60, elLx=18, elRx=36, hipLx=18, knLx=40, hipRx=0, knRx=3, hipLz=10, hipRz=12, ftLx=12, ftRx=30))]
    kicks = push(t, late=.022, chestx=160, chesty=360, bellyx=80, chestz=200, py=-1.6, pz=1.7, neckx=-160, headx=300, shRx=-380, shLz=380, elRx=260) + push(t + .50, late=.02, neckx=-180, headx=-170, **both(hip_x=-120, kn_x=-60, sh_x=120, sh_z=80))
    return dict(home=2.05, keys=keys, kicks=kicks, steps=[('L', t + .05, t + .20, -.05, .34, 10, .06)], fall=dict(t=t + .17, vy=.25, vz=1.9, slide=11., bounce=.14, let=.14), limp={'pel': (t + .15, 1.5, .8), 'sh': (t + .46, 1.9, .5), 'el': (t + .46, 2.2, .5)})


MOVES = dict(slash=slash, combo=combo, cuts=cuts); CLIP = dict(thrust=thrust, sweep=sweep, low=low)
LEGK = 1.171          # the Knight stands that much further off, and throws it that much further


def gap(a, b, c, d):
    u, v = np.meshgrid(np.linspace(0, 1, 22), np.linspace(0, 1, 10)); x = a + (b - a) * u[..., None]; y = c + (d - c) * v[..., None]; e = np.linalg.norm(x - y, axis=-1); i = np.unravel_index(e.argmin(), e.shape); return float(e[i]), x[i]
def deeper(rows, at_, f, nb, reach, body):
    a = at_(f + 1.); q = R.from_quat(a[nb + 3:nb + 7]).apply(Y); return min((gap(a[nb:nb + 3] + q * .15, a[nb:nb + 3] + q * reach, b0, b1) for b0, b1, _ in body), key=lambda e: e[0])[1]
def contact(rows, B, h, bones, reach):
    """The first moment the blade (or the boot) is at its body, and where, and which way it was going."""
    nb = len(bones) * 7; U = 8          # the blade goes half a metre between two pictures: looked at eight times in between
    def at_(f): i = int(f); u = f - i; x, y = rows[i].copy(), rows[i + 1]; w = x * (1 - u) + y * u; q = y[nb + 3:nb + 7]; q = q * np.sign(q @ x[nb + 3:nb + 7]); w[nb + 3:nb + 7] = nrm(x[nb + 3:nb + 7] * (1 - u) + q * u); return w
    for f in np.arange((h['t'] - .13) * FPS, (h['t'] + .10) * FPS, 1 / U):
        a = at_(f); z = at_(f - .5); T, r = B[int(round(f))]; J = T + rchain(r); g = lambda n: J[JX[n]]; up = r[JX['head']] @ Y
        body = [(g('pelvis'), g('chest'), .125), (g('chest'), g('neck'), .125), (g('head'), g('head') + up * .16, .085)] + ([(g('uarmL'), g('uarmR'), .07)] if h['kind'] == 'cut' else []) + ([(g('thigh' + s), g('shin' + s), .07) for s in 'LR'] if h['kind'] == 'cut' else [])
        if h['kind'] == 'kick': segs = [(a[3 * i:3 * i + 3], a[3 * j:3 * j + 3], z[3 * j:3 * j + 3]) for i, j in ((bones.index('foot' + s), bones.index('toe' + s)) for s in 'LR')]; thick = .05
        else: q, q0 = (R.from_quat(x[nb + 3:nb + 7]).apply(Y) for x in (a, z)); segs = [(a[nb:nb + 3] + q * .15, a[nb:nb + 3] + q * reach, None)]; thick = .015
        for s0, s1, old in segs:
            for b0, b1, rad in body:
                d, at = gap(s0, s1, b0, b1)
                if d < rad + thick: way = (s1 - old) if old is not None else at - (z[nb:nb + 3] + q0 * np.linalg.norm(at - a[nb:nb + 3])); at = at if h['kind'] == 'kick' else (lambda e: e if abs(e[0]) < .22 else at)(deeper(rows, at_, f, nb, reach, body)); return float(f) / FPS, at, nrm(way)
    return None


def patch(src, name, out, bones, reach, k=1.):
    b = np.fromfile(src + '.bin', np.uint8); m = json.load(open(src + '.json')); a = b[:m['frames'] * m['width'] * 4].view('<f4').reshape(m['frames'], -1); o = NB * 7 + 21; hits = [h for h in m['hits'] if h['kind'] != 'land']; t = [h['t'] for h in hits]; new = []
    FAR[0] = k
    def run():
        e = (MOVES | CLIP)[name](t, m['frames']); e['home'] *= k; e['keys'] = [(q, dict(d, **({'pz': d['pz'] * k} if 'pz' in d else {}))) for q, d in e['keys']]; e['steps'] = [(f, x, y, side, al * k, *z) for f, x, y, side, al, *z in e['steps']]
        return play_robot(m['frames'], **e)
    for i, h in enumerate(hits):          # blow after blow: where it stands depends on the one before
        B, land = run(); c = contact(a, B, h, bones, reach); new.append(dict(h, **(dict(t=c[0], at=c[1].round(3).tolist(), dir=c[2].round(3).tolist()) if c else {}))); t[i] = new[-1]['t']; print(f"   {h['kind']} {h['t']:.3f} ->", f'{c[0]:.3f} {c[1].round(2)}' if c else 'no touch')
    B, land = run(); P = np.array([t_ for t_, _ in B]); q = np.array([R.from_matrix(r).as_quat() for _, r in B])
    for i in range(1, len(q)): f = (q[i] * q[i - 1]).sum(-1) < 0; q[i][f] *= -1
    a[:, o:o + 3] = P; a[:, o + 3:o + 3 + len(RO) * 4] = q.reshape(len(q), -1); m['hits'] = new + ([dict(t=land, kind='land')] if land else []); m['robotBy'] = 'code'; b.tofile(out + '.bin'); json.dump(m, open(out + '.json', 'w')); print(out, 'lands', land, 'robot ends at', P[-1].round(2))
if __name__ == '__main__':
    which = [x for x in sys.argv[1:] if x in MOVES] or MOVES; HB = json.load(open('public/swordswoman/her.json'))['bones']; KB = [b for b in json.load(open(NEW + 'knight.json'))['bones'] if b[:5] not in ('sword',) and b[:4] != 'fist']
    for name in [x for x in sys.argv[1:] if x in CLIP]: patch('/tmp/k0/c-' + name, name, NEW + 'c-' + name, HB, 1.10)
    for name in which if len(sys.argv) < 2 or sys.argv[1] in MOVES else []:
        patch(OLD + 'a-' + name, name, NEW + 'r-' + name, HB, 1.10)
        if os.path.exists(f'/tmp/k0/k-{name}.bin'): patch('/tmp/k0/k-' + name, name, NEW + 'k-' + name, KB, 1.35, LEGK)          # the Knight's move as cloth.mjs left it (kept there first)
