# Cuts the image model's sprite sheets into frames, puts every frame on one ground line at one size, and packs a unit
# into the same sheet + json format as finish.py.   python3 -I tools/sprites/pack.py <unit-pack.json> <out-dir>
# Pixel units are snapped back to a true pixel grid. Repainted units are lined up with the 3D guide they were drawn over.
import json, os, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
from scipy.signal import fftconvolve
U = json.load(open(sys.argv[1])); out = sys.argv[2]; os.makedirs(out, exist_ok=True)
PIX, STAND = U.get('pixel', False), U['stand']
INK = np.array([26, 18, 44.])


def cells(path, cols, rows):
    """each figure whole, even where a sword or arc crosses its cell's edge"""
    im = np.asarray(Image.open(path).convert('RGBA')).astype(float); H, W = im.shape[:2]; ch, cw = H / rows, W / cols
    a = im[..., 3] > 60; lab, n = nd.label(a, np.ones((3, 3))); com = nd.center_of_mass(a, lab, range(1, n + 1)); size = nd.sum(a, lab, range(1, n + 1))
    owner = np.full(n + 1, -1)
    for i, ((y, x), s) in enumerate(zip(com, size)):
        if s > 24: owner[i + 1] = min(rows - 1, int(y // ch)) * cols + min(cols - 1, int(x // cw))
    own = owner[lab]; soft = nd.maximum_filter(own, 5); P = 200; big = np.pad(im, ((P, P), (P, P), (0, 0))); bo = np.pad(soft, P, constant_values=-1); r = []
    for k in range(rows * cols):
        y, x = round(k // cols * ch), round(k % cols * cw); c = big[y:y + int(ch) + 2 * P, x:x + int(cw) + 2 * P].copy(); m = bo[y:y + int(ch) + 2 * P, x:x + int(cw) + 2 * P] == k
        c[..., 3] *= m; r.append(c)
    return r, P, int(cw), int(ch)


def pitch(imgs, want):
    """the sheet's own art-pixel size, near the size the figure's height implies"""
    g = 0
    for im in imgs[:8]:
        p = im[..., :3] * (im[..., 3:] / 255)
        for ax in (0, 1): v = np.abs(np.diff(p, axis=ax)).sum(-1).sum(1 - ax); v = np.pad(v - v.mean(), (0, 2000 - len(v))); g = g + np.abs(np.fft.rfft(v, 65536))
    f = np.arange(len(g)) / 65536; m = (f > 1 / (want * 1.05)) & (f < 1 / (want * .95)); return 1 / f[np.argmax(g * m)]


def snap(im, p):
    """back to true pixels: find the grid's phase, then take each block's middle colour"""
    q = im[..., :3] * (im[..., 3:] / 255); ph = []
    for ax in (0, 1):
        v = np.abs(np.diff(q, axis=ax)).sum(-1).sum(1 - ax); t = np.arange(len(v)) + 1
        ph.append((np.angle((v * np.exp(2j * np.pi * t / p)).sum()) / (2 * np.pi) * p) % p)
    ny, nx = int((im.shape[0] - ph[0]) / p), int((im.shape[1] - ph[1]) / p); o = np.zeros((ny, nx, 4)); off = np.array([-.22, 0, .22]) * p
    ys = lambda d: np.clip((ph[0] + (np.arange(ny) + .5) * p + d).astype(int), 0, im.shape[0] - 1); xs = lambda d: np.clip((ph[1] + (np.arange(nx) + .5) * p + d).astype(int), 0, im.shape[1] - 1)
    s = np.stack([im[ys(a)][:, xs(b)] for a in off for b in off]); al = np.median(s[..., 3], 0); w = s[..., 3:] > 100
    d = np.abs(s[..., :3][:, None] - s[..., :3][None]).sum(-1).sum(1) + (~w[..., 0]) * 1e5     # medoid: a colour that is really there
    o[..., :3] = np.take_along_axis(s[..., :3], d.argmin(0)[None, ..., None], 0)[0]; o[..., 3] = (al > 110) * 255
    return o, ph


def shrink(im, k):
    h, w = round(im.shape[0] * k), round(im.shape[1] * k); a = im[..., 3:] / 255; pm = np.dstack([im[..., :3] * a, im[..., 3]])
    r = np.stack([np.asarray(Image.fromarray(pm[..., i].astype(np.float32), 'F').resize((w, h), Image.LANCZOS)) for i in range(4)], -1)
    A = np.clip(r[..., 3], 0, 255); return np.dstack([np.clip(r[..., :3] / np.maximum(A[..., None] / 255, .01), 0, 255), A])


def to_pixels(im, k):
    s = shrink(im, k); on = s[..., 3] > 128; e = on & ~nd.binary_erosion(on); s[e, :3] = s[e, :3] * .35 + INK * .65; s[..., 3] = on * 255; return s


frames, anims, k = [], {}, 0
for an, A in U['anims'].items():
    src = [c for sh in A['sheets'] for c in cells(sh, A['cols'], A['rows'])[0]]; _, P, cw, ch = cells(A['sheets'][0], A['cols'], A['rows'])
    pick = A.get('cells', list(range(len(src)))); fr = []
    guide = None
    if 'guide' in A:
        g = np.asarray(Image.open(A['guide']).convert('RGB')).astype(float); ga = np.abs(g - 150).sum(-1) > 30; G = json.load(open(A['ns'])); GF = json.load(open(A['frames3d']))
        guide = [ga[r * 512:r * 512 + 512, c * 512:c * 512 + 512] for r in range(A['rows']) for c in range(A['cols'])]
        ax_g = (512 - G['w']) // 2 + G['anchorX']; gy_g = 512 - 40
    H = A.get('height')
    if H is None:
        f = src[A.get('standing', 0)]; ys = np.nonzero((f[..., 3] > 120).sum(1) > 3)[0]; H = (ys.max() - ys.min()) / A.get('standScale', 1)
    if PIX and 'guide' not in A: p = A.get('pitch') or pitch(src, H / STAND); print(an, 'height', round(H), 'pixel', round(p, 2), 'wanted', round(H / STAND, 2))
    bottoms = {}
    for i in range(len(src)):
        ys = np.nonzero((src[i][..., 3] > 120).sum(1) > 6)[0]; bottoms.setdefault(i // A['cols'], []).append(ys.max() if len(ys) else 0)
    for n, i in enumerate(pick):
        f = src[i]
        if guide is not None:
            al = (f[P:P + 512, P:P + 512, 3] > 100).astype(float); best = (-1,)
            for sc in (1.0,) if A.get('fixed') else (.94, .97, 1, 1.03, 1.06):
                a2 = nd.zoom(al, sc, order=0) if sc != 1 else al
                c = fftconvolve(guide[i][::2, ::2].astype(float), a2[::2, ::2][::-1, ::-1], 'full'); y, x = np.unravel_index(c.argmax(), c.shape); sco = c.max() / np.sqrt(max(a2[::2, ::2].sum(), 1))
                if sco > best[0]: best = (sco, sc, (y - a2[::2, ::2].shape[0] + 1) * 2, (x - a2[::2, ::2].shape[1] + 1) * 2)
            _, sc, dy, dx = best; ax, gy = (ax_g - dx) / sc + P, (gy_g - dy) / sc + P; kk = sc * STAND / G['stand']
            if PIX: im = to_pixels(f, kk)
            else: im = shrink(f, kk)
            ax, gy = ax * kk, gy * kk
        else:
            body = f[..., 3] > 120; ground = float(np.median(bottoms[i // A['cols']])) + 1; ga = A.get('groundAt'); ga = ga[n] if isinstance(ga, list) else ga   # groundAt: a fixed line in the cell for flyers and hoppers, 'own' for a frame that lies on its own lowest point
            ground = float(bottoms[i // A['cols']][i % A['cols']]) + 1 if ga == 'own' else P + ga * ch if ga else ground; cx = P + cw / 2
            if A.get('align') == 'feet':
                b = body[int(ground - H * .1):int(ground)].any(0); xs = np.nonzero(b)[0]; cx = (xs.min() + xs.max()) / 2
            elif A.get('align', 'mass') == 'mass': c = np.cumsum(body.sum(0)); cx = float(np.searchsorted(c, c[-1] / 2))
            if PIX: im, ph = snap(f, p); ax, gy = (cx - ph[1]) / p, (ground - ph[0]) / p
            else: kk = STAND / H; im = shrink(f, kk); ax, gy = cx * kk, ground * kk
        ax -= A.get('dx', [0] * 99)[n] * STAND / 100; gy += A.get('up', [0] * 99)[n] * STAND / 100
        tr = None
        if guide is not None and A.get('idx3d'):
            q = GF['anims'][an]['frames'][A['idx3d'][n]]
            if q['smear'] and q['trail'][0]: s3 = STAND / G['stand'] * 448 / 1024; tr = (q['smear'], [[((x - GF['ground'][0]) * s3, (y - GF['ground'][1]) * s3) for x, y in t] for t in q['trail']])
        fr.append((im, ax, gy, tr))
    ms = A['ms'] if isinstance(A['ms'], list) else [A['ms']] * len(pick)
    anims[an] = dict(loop=bool(A.get('loop')), hit=A.get('hit'), first=k, ms=ms); k += len(pick); frames += fr

C = STAND * 5; org = (STAND * 2.5, STAND * 3.6); canv = []
for im, ax, gy, tr in frames:
    x, y = round(org[0] - ax), round(org[1] - gy); c = np.zeros((C + 400, C + 400, 4)); x += 200; y += 200
    x0, y0 = max(0, x), max(0, y); part = im[y0 - y:, x0 - x:]; part = part[:c.shape[0] - y0, :c.shape[1] - x0]; c[y0:y0 + part.shape[0], x0:x0 + part.shape[1]] = part
    if tr:
        sm, t = tr; n = len(t); ss = 4; sz = c.shape[0]; O = [(px + org[0] + 200, py + org[1] + 200) for _, (px, py) in t]; I = []
        for i, ((bx, by), (tx, ty)) in enumerate(t): w = (i / (n - 1)) ** .8 * .72; I.append((tx + (bx - tx) * w + org[0] + 200, ty + (by - ty) * w + org[1] + 200))
        for poly, col, al in ((O + [((a[0] + b[0]) / 2, (a[1] + b[1]) / 2) for a, b in zip(O, I)][::-1], (255, 255, 255), .97), (O + I[::-1], (188, 216, 255), .75)):
            m = Image.new('L', (sz * ss, sz * ss)); ImageDraw.Draw(m).polygon([(a * ss, b * ss) for a, b in poly], fill=255); m = np.asarray(m.resize((sz, sz), Image.BOX)) / 255.
            if PIX: m = (m > .5) * 1.; al = 1
            s = m * al * (sm if not PIX else 1) * (1 - c[..., 3] / 255); A0 = c[..., 3] / 255 + s
            c[..., :3] = (c[..., :3] * (c[..., 3:] / 255) + np.array(col) * s[..., None]) / np.maximum(A0, .001)[..., None]; c[..., 3] = A0 * 255
    canv.append(c)
if PIX:
    px = np.concatenate([c[c[..., 3] > 0][::3, :3] for c in canv]); q = Image.fromarray(px[None].clip(0, 255).astype(np.uint8)).quantize(U.get('colours', 32), Image.MEDIANCUT, kmeans=5); PAL = np.array(q.getpalette()[:U.get('colours', 32) * 3]).reshape(-1, 3).astype(float)
    for c in canv: m = c[..., 3] > 0; c[m, :3] = PAL[((c[m, :3][:, None] - PAL[None]) ** 2).sum(-1).argmin(-1)]
u = np.max([c[..., 3] for c in canv], 0) > 8; ys, xs = np.nonzero(u); x0, x1, y0, y1 = xs.min() - 1, xs.max() + 2, ys.min() - 1, ys.max() + 2; w, h = int(x1 - x0), int(y1 - y0)
cols = 10 if PIX else min(10, 4000 // w); meta = dict(w=w, h=h, cols=cols, anchorX=round(float(org[0] + 200 - x0), 1), groundY=round(float(org[1] + 200 - y0), 1), stand=STAND, pixel=PIX, anims=anims)


def recolour(im, rule):
    lo, hi, to, sat, gain = rule; r = im.copy(); c = im[..., :3] / 255; mx, mn = c.max(-1), c.min(-1); d = np.maximum(mx - mn, 1e-4); R, G_, B = c[..., 0], c[..., 1], c[..., 2]
    hh = np.where(mx == R, ((G_ - B) / d) % 6, np.where(mx == G_, (B - R) / d + 2, (R - G_) / d + 4)) * 60; s = d / np.maximum(mx, 1e-4); m = (hh >= lo) & (hh <= hi) & (s > sat) & (im[..., 3] > 0)
    v, sa = np.clip(mx * gain, 0, 1), np.clip(s * 1.05, 0, 1); k_ = lambda n: (n + to / 60) % 6; f = lambda n: v - v * sa * np.clip(np.minimum(k_(n), 4 - k_(n)), 0, 1)
    r[m, :3] = np.stack([f(5), f(3), f(1)], -1)[m] * 255; return r


for team, rule in {'blue': U.get('blue'), **({'red': U['red']} if 'red' in U else {})}.items():
    sheet = Image.new('RGBA', (w * cols, h * -(-len(canv) // cols)))
    for i, c in enumerate(canv):
        f = c[y0:y1, x0:x1].clip(0, 255); f = recolour(f, rule) if rule else f; sheet.paste(Image.fromarray(f.astype(np.uint8)), (i % cols * w, i // cols * h))
    b = f"{out}/{U['unit']}-{'pixel' if PIX else 'smooth'}-{team}"; sheet.save(b + '.webp', lossless=PIX, quality=90, method=6); json.dump(meta, open(b + '.json', 'w'))
    print(b, w, 'x', h, len(canv), 'frames', os.path.getsize(b + '.webp') // 1024, 'KB')
