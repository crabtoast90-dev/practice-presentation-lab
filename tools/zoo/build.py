# Rebuilds the zoo loop's animals from the saved drawings (no paid calls): pack settings, sheets, shadows, finer pixels for the big ones, the map of coat, markings and scarf, and the list of drawn animals.
#   python3 -I tools/zoo/build.py [animal ...]     default: every animal with all five sheets.   TWEAK in hero/zoo/tweak.json holds what had to be adjusted by hand after looking.
import glob, json, os, re, shutil, subprocess, sys, tempfile
import numpy as np
from PIL import Image
from scipy import ndimage as nd
sys.path.insert(0, 'tools/zoo'); from prompts import A as ANIMALS; from sizes import ratios
D, OUT = 'hero/zoo/sheets/', 'public/animals/'; TWEAK = json.load(open('hero/zoo/tweak.json')) if os.path.exists('hero/zoo/tweak.json') else {}
TALL = {k: int(v) for k, v in re.findall(r"(\w+): lk\((\d+)", open('src/zoo/data.js').read())}
ANIMS = dict(idle=1, move=2, attack=2, flinch=1, defeat=2)


def newest(a, an): t = TWEAK.get(a, {}).get(an, {}).get('t'); f = sorted(glob.glob(f'{D}{a}-{an}-a[0-9].webp')); return f'{D}{a}-{an}-a{t}.webp' if t else (f[-1] if f else None)


def measure(a):   # height and ground line of the first idle frame, in a 512 cell
    im = np.asarray(Image.open(newest(a, 'idle')).convert('RGBA'))[:, :512, 3] > 120; ys = np.nonzero(im.sum(1) > 6)[0]; return ys.min(), ys.max() + 1


def config(a):
    body = ANIMALS[a][3]; y0, y1 = measure(a); high = y1 - y0; r = ratios(a, newest); r = min((r['attack'], r['flinch']), key=lambda v: abs(v - 1)); r = r if abs(r - 1) > .05 else 1; stand = round(high * r / 4 * (.72 if body == 'fly' else 1)); heavy = body == 'heavy'; G = None
    if body == 'fly': G = 1.08
    if body == 'swim': G = round(y1 / 512, 3)
    idle4 = [260, 220, 260, 220]; big = [340, 280, 340, 280]
    an = dict(
        idle=dict(ms=[90, 70, 70, 70, 80, 70, 70, 70]) if body == 'fly' else dict(ms=big if heavy or body == 'swim' else idle4),
        move=dict(ms=dict(fly=62, heavy=82, crawl=80, crab=55, swim=70).get(body, 62)),
        attack=dict(hit=3, ms=[120, 130, 110, 60, 190, 110, 100, 90] if heavy else [110, 100, 70, 60, 150, 90, 80, 80], dx=[-4, -8, 4, 16, 18, 12, 5, 0] if heavy else [-6, -12, 8, 24, 27, 18, 7, 0]),
        flinch=dict(ms=[50, 130, 80, 70], dx=[-3, -7, -4, 0] if heavy else [-5, -14, -8, 0]),
        defeat=dict(ms=[90, 90, 110, 130, 120, 100, 90, 400], dx=[-6] * 8))
    if body == 'fly':
        an['attack'].update(ms=[150, 110, 90, 60, 170, 130, 110, 100], dx=[-16, -8, 22, 46, 48, 34, 14, 0], up=[14, 12, -8, -24, -24, -12, -3, 0]); an['flinch'].update(up=[0, 4, 0, 0]); an['defeat'].update(groundAt=[G] * 4 + ['own'] * 4, ms=[80, 90, 90, 90, 110, 110, 100, 400], dx=[-10, -16, -16, -14, -12, -10, -10, -10], up=[0, 0, -14, -30, 0, 0, 0, 0])
        for k in ('idle', 'move', 'attack', 'flinch'): an[k]['groundAt'] = G
    if body == 'swim':
        for k in ('idle', 'move', 'attack', 'flinch'): an[k]['groundAt'] = G
        an['defeat'].update(groundAt=[G] * 3 + ['own'] * 5)
    for k, x in an.items():
        rows = 2 if k == 'idle' and body == 'fly' else ANIMS[k]; base = dict(sheets=[newest(a, k)], cols=4, rows=rows, align='cell', pitch=4, height=stand * 4); base.update(x); base['pitch'] = 4 / r if k == 'idle' else 4; tw = {q: v for q, v in TWEAK.get(a, {}).get(k, {}).items() if q != 't'}; base.update(tw); an[k] = base
        if k in ('idle', 'move'): base['loop'] = 1
        if 'cells' in base and len(base['ms'] if isinstance(base['ms'], list) else [0] * len(base['cells'])) != len(base['cells']): base['ms'] = [base['ms'][i % len(base['ms'])] for i in range(len(base['cells']))]
    json.dump(dict(unit=a, stand=stand, pixel=True, colours=48, anims=an), open(f'hero/zoo/pack/{a}.json', 'w'), indent=1); return stand, body


def split(im):   # scale2x: a big animal's pixels split 2 x 2 with rounded steps, so they are no chunkier than a cheetah's
    v = im.astype(np.uint32); v = v[..., 0] << 24 | v[..., 1] << 16 | v[..., 2] << 8 | v[..., 3]; P = np.pad(v, 1, 'edge'); a, b, c, d = P[:-2, 1:-1], P[1:-1, 2:], P[1:-1, :-2], P[2:, 1:-1]; o = np.zeros((v.shape[0] * 2, v.shape[1] * 2), np.uint32)
    o[::2, ::2] = np.where((c == a) & (c != d) & (a != b), a, v); o[::2, 1::2] = np.where((a == b) & (a != c) & (b != d), b, v); o[1::2, ::2] = np.where((d == c) & (d != b) & (c != a), c, v); o[1::2, 1::2] = np.where((b == d) & (b != a) & (d != c), d, v); return np.stack([o >> 24, o >> 16 & 255, o >> 8 & 255, o & 255], -1).astype(np.uint8)


OUTL, COAT, MARK, PALE, SCARF, OTHER, FACE = 1, 2, 3, 4, 5, 6, 7
RULE = {   # markings are darker than dark, bellies paler than pale, coat hues in degrees (anything vivid outside is left alone); lines: thin dark lines are contours, not markings
    'dog': (62, 205, (10, 45), 0), 'cat': (70, 172, (0, 70), 1), 'goat': (60, 172, (10, 45), 0), 'boar': (40, 190, (0, 60), 0), 'horse': (46, 190, (0, 40), 0), 'crab': (58, 185, (0, 45), 1), 'lizard': (70, 180, (35, 110), 1),
    'wolf': (62, 185, (0, 360), 0), 'bear': (46, 175, (0, 50), 0), 'bat': (52, 190, (0, 45), 0), 'owl': (66, 185, (10, 48), 1), 'bull': (38, 175, (0, 50), 0), 'stag': (52, 185, (5, 45), 0), 'turtle': (60, 190, (20, 90), 1), 'scorpion': (58, 200, (10, 50), 1), 'shark': (50, 175, (0, 360), 0),
    'lion': (56, 200, (15, 50), 0), 'rhino': (52, 190, (0, 360), 0), 'crocodile': (56, 175, (25, 100), 1), 'komodo': (58, 180, (15, 80), 1), 'orca': (0, 150, (0, 360), 0), 'tiger': (72, 198, (12, 45), 1), 'polarbear': (70, 250, (0, 70), 0), 'hippo': (54, 200, (0, 360), 0), 'greatwhite': (48, 175, (0, 360), 0)}


def maps(a, J, im):   # what every pixel is (red, part x 30) and how far coat is from a marking (green); genes.js reads it. -> the mean coat colour
    dk, pl, hue, lines = RULE[a]; im = im.astype(float); on = im[..., 3] > 0; r, g, b = im[..., 0], im[..., 1], im[..., 2]; L = .3 * r + .55 * g + .15 * b; mx, mn = im[..., :3].max(-1), im[..., :3].min(-1); d = np.maximum(mx - mn, 1e-3); sat = d / np.maximum(mx, 1)
    h = np.where(mx == r, ((g - b) / d) % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) * 60; m = np.zeros(on.shape, int); m[on] = COAT; inside = nd.binary_erosion(on, np.ones((3, 3))); vivid = (sat > .34) & ((h < hue[0]) | (h > hue[1])) & (L > 45); m[on & vivid] = OTHER; m[on & (L > pl) & ~vivid] = PALE
    dark = on & (L < dk) & ~((h > 200) & (h < 250) & (sat > .4)); m[dark] = MARK; m[on & (L < 90) & ~inside & (m != SCARF)] = OUTL
    if lines:
        lab, n = nd.label(m == MARK, np.ones((3, 3))); box = nd.find_objects(lab); size = nd.sum(m == MARK, lab, range(1, n + 1)); q = 2 if J['stand'] > 120 else 1
        for i, (bx, s) in enumerate(zip(box, size)):
            hh, ww = bx[0].stop - bx[0].start, bx[1].stop - bx[1].start
            if max(hh, ww) > 14 * q and s < max(hh, ww) * 1.8 * q: m[bx][lab[bx] == i + 1] = OUTL
    sc = on & (h > 205) & (h < 250) & (sat > .5); m[nd.binary_closing(sc, np.ones((3, 3))) & on & (sc | ((L < 60) & (b > r)))] = SCARF; m[sc] = SCARF
    far = nd.distance_transform_edt(m != MARK).clip(0, 25); far[m != COAT] = 0; out = np.zeros(on.shape + (3,), np.uint8); out[..., 0] = m * 30; out[..., 1] = np.round(far * 10).clip(0, 250); Image.fromarray(out).save(f'{OUT}{a}-map.webp', lossless=True, method=6)
    c = im[m == COAT][:, :3]; return [int(v) for v in c.mean(0)] if len(c) else [128, 128, 128]


names = sys.argv[1:] or [a for a in ANIMALS if all(newest(a, k) for k in ANIMS)]; T = tempfile.mkdtemp(); body = {}
for a in names: body[a] = config(a)[1]; r = subprocess.run(['python3', '-I', 'tools/sprites/pack.py', f'hero/zoo/pack/{a}.json', T], capture_output=True, text=True); print((r.stdout.strip().split('\n') or [''])[-1], r.stderr[-400:])
subprocess.run(['python3', '-I', 'tools/sprites/shadows.py', T], check=True)
for a in names:
    f = f'{T}/{a}-pixel-blue'; m = json.load(open(f + '.json')); im = np.asarray(Image.open(f + '.webp').convert('RGBA'))
    if TWEAK.get(a, {}).get('clean'):   # stray marks floating beside the body
        im = im.copy(); lab, n = nd.label(im[..., 3] > 0, np.ones((3, 3))); sz = nd.sum(im[..., 3] > 0, lab, range(1, n + 1)); im[np.isin(lab, 1 + np.nonzero(sz < TWEAK[a]['clean'])[0])] = 0
    if TALL[a] / m['stand'] > 2.45:
        im = split(im)
        for k in ('w', 'h', 'anchorX', 'groundY', 'stand'): m[k] *= 2
        m['shadow'] = [[v * 2 for v in s] for s in m['shadow']]
    if body[a] == 'fly': m['shadow'] = [[x, max(h, m['stand'] * .28), y] for x, h, y in m['shadow']]
    else:
        out = []
        for i in range(len(m['shadow'])):   # the shadow spans the whole body, not just the feet
            x, y = i % m['cols'] * m['w'], i // m['cols'] * m['h']; al = im[y:y + m['h'], x:x + m['w'], 3] > 120; w = al.sum(0).astype(float); c = np.cumsum(w) / max(1, w.sum()); l, r = np.searchsorted(c, .04), np.searchsorted(c, .92)
            up = m['groundY'] - np.nonzero(al.sum(1) > 2)[0].max(); half = (r - l) / 2 * (1 if up < m['stand'] * .08 else .7); out.append([round(float((l + r) / 2 - m['anchorX']), 1), round(float(half), 1), round(-m['stand'] * .035, 1)])
        m['shadow'] = out
    Image.fromarray(im).save(f'{OUT}{a}.webp', lossless=True, method=6); m['coat'] = maps(a, m, im); json.dump(m, open(f'{OUT}{a}.json', 'w')); print(a, 'stand', m['stand'], 'coat', m['coat'], os.path.getsize(f'{OUT}{a}.webp') // 1024, 'KB')
shutil.rmtree(T)
have = [a for a in ANIMALS if os.path.exists(f'{OUT}{a}.json')]; open('src/zoo/drawn.js', 'w').write('// Written by tools/zoo/build.py: the new animals that have a sprite sheet.\nexport const DRAWN = ' + json.dumps(have).replace('"', "'") + ';\n')
