# Route 3 finish: turns render.mjs passes into drawn sprite frames, in two finishes, and packs each into one sheet.
#   python3 -I tools/sprites/finish.py <passes-dir> <unit> <out-dir> [--style smooth,pixel] [--team blue|red]
# smooth: three-tone paint, thick outer ink line, thinner inner lines. pixel: 8x8 blocks resolved to one part, fixed palette, 1 px outline.
import json, multiprocessing as mp, os, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd

src, unit, out = sys.argv[1:4]
opt = lambda k, d: sys.argv[sys.argv.index(k) + 1] if k in sys.argv else d
STYLES, TEAM = opt('--style', 'smooth,pixel').split(','), opt('--team', 'none')
os.makedirs(out, exist_ok=True)
M = json.load(open(f'{src}/frames.json')); N = M['size']
NAMES = {i: n for i, n in M['names']}
INK = np.array([26, 18, 44], float)
L = np.array([.22, .70, .62]); L /= np.linalg.norm(L)
SMOOTH_PX, PIXEL_BLOCK = N * 448 // 1024, 8
TEAMS = {'red': (196, 44, 50), 'blue': (52, 92, 190), 'none': (206, 44, 52)}   # cloth colour per side
TINT = M.get('tint', [])                                      # hue ranges (degrees) that are team cloth
CLOTH = M.get('cloth', {})                                    # part name -> which greys become team cloth


NOSH = np.array(['Head' in NAMES.get(i, '') for i in range(256)])   # no thrown shadow on faces: it hides them at this size


def load(name):
    c, n, i = [np.asarray(Image.open(f'{src}/{name}-{k}.png').convert('RGBA')).astype(float) for k in 'cni']
    a = c[..., 3] > 0
    nrm = n[..., :3] / 255 * 2 - 1
    pid = np.where(a, np.round(i[..., 0]), 0).astype(int)
    dep = np.where(a, i[..., 1] + i[..., 2] / 255, 400)   # 0-255 over 8 world units
    return c[..., :3], nrm, pid, dep, a


def hue_shift(rgb, team):
    """team colour: only strongly red cloth moves; steel, skin and leather stay"""
    if team in ('none', 'red'): return rgb
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    red = (r > 120) & (r - np.maximum(g, b) > 75) & (np.abs(g - b) < 45)
    o = rgb.copy(); hi = r[red]; lo = np.minimum(g, b)[red]
    o[red] = np.stack([lo * .75 + hi * .06, lo * .55 + hi * .38, hi * .98 + 18], -1)
    return o


def cloth(c, pid):
    """parts the unit file names as cloth take the team colour, keeping their own light and dark"""
    o = c.copy(); T = np.array(TEAMS[TEAM], float)
    for i, nm in NAMES.items():
        for key, (lo, hi) in CLOTH.items():
            if key not in nm: continue
            lum = c.mean(-1); sat = c.max(-1) - c.min(-1); m = (pid == i) & (sat < 40) & (lum >= lo) & (lum <= hi)
            o[m] = np.clip(T * (.62 + .5 * (lum[m] - lo) / max(hi - lo, 1))[:, None], 0, 255)
    if TINT:
        mx, mn = c.max(-1), c.min(-1); d = np.maximum(mx - mn, 1); r, g, b = c[..., 0], c[..., 1], c[..., 2]
        h = np.where(mx == r, (g - b) / d % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) * 60
        for a, z, k in TINT:
            m = (h >= a) & (h <= z) & (mx - mn > 25); o[m] = np.clip(T * k * (.45 + .75 * mx[m] / 150)[:, None], 0, 255)
    return o


def grade(c):
    """kit colours are flat greys: cool and brighten steel, add saturation elsewhere"""
    mx, mn = c.max(-1), c.min(-1); sat = (mx - mn) / np.maximum(mx, 1)
    steel = (sat < .2)[..., None]
    lum = c.mean(-1, keepdims=True)
    s = np.clip((lum - 100) * 1.5 + 112, 26, 235) * np.array([.92, .99, 1.12])
    v = np.clip(lum + (c - lum) * 1.22, 0, 255)
    return np.where(steel, s, v), steel[..., 0]


def tones(alb, steel, ndl, spec, rim, soft):
    """shadow, mid, light with a violet shadow tint and a warm light; steel gets a glint"""
    st = lambda x, e: np.clip((x - e) / soft + .5, 0, 1)[..., None]
    shadow = alb * np.array([.50, .46, .66]) + np.array([8, 4, 22])
    light = np.minimum(alb * np.array([1.20, 1.17, 1.08]) + np.array([16, 14, 6]), 255)
    o = shadow + (alb - shadow) * st(ndl, .10)
    o = o + (light - o) * st(ndl, .66)
    glint = np.array([250, 252, 255.])
    o = o + (glint - o) * st(spec, .90) * steel[..., None] * .9
    o = o + (np.array([255, 226, 178.]) - o) * rim[..., None] * .55
    return o


def shade_terms(nrm):
    ndl = nrm @ L
    h = L + np.array([0, 0, 1]); h /= np.linalg.norm(h)
    return ndl, np.clip(nrm @ h, 0, 1) ** 6


def smear_poly(trail, size):
    """the sword's sweep since the last frame: an outer crescent that thins toward its start"""
    k = size / N; tips = [t[1] for t in trail]; bases = [t[0] for t in trail]; n = len(trail)
    outer = [(x * k, y * k) for x, y in tips]
    inner = []
    for i, (b, t) in enumerate(zip(bases, tips)):
        w = (i / (n - 1)) ** .8 * .72
        inner.append(((t[0] + (b[0] - t[0]) * w) * k, (t[1] + (b[1] - t[1]) * w) * k))
    return outer + inner[::-1], outer + [((o[0] + i_[0]) / 2, (o[1] + i_[1]) / 2) for o, i_ in zip(outer, inner)][::-1]


def draw_smear(img, alpha, trail, size, cols, ss=4):
    full, core = smear_poly(trail, size)
    lay = []
    for poly in (full, core):
        m = Image.new('L', (size * ss, size * ss)); ImageDraw.Draw(m).polygon([(x * ss, y * ss) for x, y in poly], fill=255)
        lay.append(np.asarray(m.resize((size, size), Image.BOX)).astype(float) / 255)
    return lay


def smooth(name, fr):
    c, nrm, pid, dep, a = load(name); c, steel = grade(cloth(hue_shift(c, TEAM), pid))
    ndl, spec = shade_terms(nrm)
    ndl = nd.gaussian_filter(np.where(a, ndl, 0), 2.0) / np.maximum(nd.gaussian_filter(a.astype(float), 2.0), 1e-3)
    inside = nd.distance_transform_edt(a)
    rim = ((inside < 15) & (nrm[..., 0] < -.25) & (nrm[..., 1] > -.2)).astype(float)   # warm back light on the leading edge
    rim = nd.gaussian_filter(rim, 1.2) * a
    # one shadow thrown by the nearest part onto what is behind it, down and to the right
    sh = np.zeros_like(a)
    for s in (6, 12, 18):
        d2 = np.roll(np.roll(dep, s, 0), s, 1); sh |= a & (dep - d2 > 2.2)
    ndl = np.where(sh, np.minimum(ndl, np.where(NOSH[pid], ndl, -.1)), ndl)
    o = tones(c, steel, ndl, spec, rim, .10)
    # lines
    er = lambda x, r: nd.grey_dilation(x, footprint=nd.iterate_structure(nd.generate_binary_structure(2, 1), r)) if r else x
    part = (nd.maximum_filter(pid, 3) != nd.minimum_filter(pid, 3)) & a
    gap = (nd.maximum_filter(dep, 5) - nd.minimum_filter(np.where(a, dep, 1e3), 5) > 2.6) & a
    nm = sum((nd.maximum_filter(nrm[..., k], 5) - nd.minimum_filter(nrm[..., k], 5)) for k in range(3)) > 1.35
    inner = np.clip(er(part.astype(np.uint8), 3) | er(gap.astype(np.uint8), 3), 0, 1)
    crease = er((nm & a).astype(np.uint8), 1)
    o = o * (1 - .45 * crease[..., None]) + INK * .45 * crease[..., None]
    o = o * (1 - .92 * inner[..., None]) + INK * .92 * inner[..., None]
    dist = nd.distance_transform_edt(~a)
    ink = np.clip((9.5 - dist) / 1.5, 0, 1)                      # outer line
    al = np.maximum(a, ink); rgb = np.where(a[..., None], o, INK)
    im = np.dstack([rgb * al[..., None], al * 255])              # premultiplied for a clean shrink
    im = np.stack([np.asarray(Image.fromarray(im[..., k].astype(np.float32), 'F').resize((SMOOTH_PX,) * 2, Image.LANCZOS)) for k in range(4)], -1)
    A = np.clip(im[..., 3], 0, 255); rgb = im[..., :3] / np.maximum(A[..., None] / 255, 1e-3)
    if fr['smear'] and fr['trail'][0]:
        full, core = draw_smear(None, None, fr['trail'], SMOOTH_PX, None)
        k = fr['smear']
        body = A / 255                                           # the arc sits behind the body, in front of nothing
        s = full * .78 * k; col = np.array([188, 216, 255.])[None, None] * (1 - core[..., None]) + 255 * core[..., None]
        s = np.maximum(s, core * .97 * k) * (1 - body)
        rgb = (rgb * body[..., None] + col * s[..., None]) / np.maximum(body + s, 1e-3)[..., None]; A = (body + s) * 255
    return np.dstack([np.clip(rgb, 0, 255), np.clip(A, 0, 255)]).astype(np.uint8)


def blocks(x, B): h = N // B; return x.reshape(h, B, h, B, *x.shape[2:]).swapaxes(1, 2).reshape(h, h, B * B, *x.shape[2:])


def pixel(name, fr):
    B = PIXEL_BLOCK; c, nrm, pid, dep, a = load(name); c, steel = grade(cloth(hue_shift(c, TEAM), pid)); H = N // B
    bp, bc, bn, bd, bs = blocks(pid, B), blocks(c, B), blocks(nrm, B), blocks(dep, B), blocks(steel.astype(float), B)
    cover = (bp > 0).mean(-1); on = cover > .45
    ids = np.unique(pid); cnt = np.stack([(bp == i).sum(-1) * (1.9 if 'sword' in NAMES.get(i, '') or 'staff' in NAMES.get(i, '') else 1) for i in ids[ids > 0]], -1)
    pick = ids[ids > 0][cnt.argmax(-1)]; own = (bp == pick[..., None]).astype(float); w = own.sum(-1, keepdims=True).clip(1)
    # one colour per block: the pixel nearest the block's own average, never a blend of two materials
    mean = (bc * own[..., None]).sum(2) / w; dd = np.abs(bc - mean[:, :, None]).sum(-1) + (1 - own) * 1e6
    alb = np.take_along_axis(bc, dd.argmin(-1)[..., None, None], 2)[:, :, 0]
    n = (bn * own[..., None]).sum(2) / w; n /= np.linalg.norm(n, axis=-1, keepdims=True).clip(1e-3)
    d = np.where(on, (bd * own).sum(-1) / w[..., 0], 400); stl = (bs * own).sum(-1) / w[..., 0] > .5
    ndl, spec = shade_terms(n)
    sh = on & (d - np.roll(np.roll(d, 1, 0), 1, 1) > 2.2); ndl = np.where(sh & ~NOSH[pick], -.2, ndl)
    o = tones(alb, stl, ndl, spec, np.zeros((H, H)), .001)
    pk = np.where(on, pick, 0)
    for ax, s in ((0, 1), (0, -1), (1, 1), (1, -1)):              # inner line: darken the farther side where two parts meet
        q, dq = np.roll(pk, s, ax), np.roll(d, s, ax); e = on & (q > 0) & (((q != pk) & (d - dq > .35)) | (d - dq > 3.0))
        o[e] = o[e] * .42 + INK * .58
    edge = nd.binary_dilation(on, nd.generate_binary_structure(2, 1)) & ~on
    rgb = np.where(on[..., None], o, INK); A = on | edge
    if fr['smear'] and fr['trail'][0]:
        full, core = draw_smear(None, None, fr['trail'], H, None)
        f, k = (full > .5) & ~A, (core > .5) & ~A
        rgb[f] = [150, 190, 245]; rgb[k] = [250, 252, 255]; A = A | f
    return np.dstack([np.clip(rgb, 0, 255), A * 255]).astype(np.uint8)


def palette(frames, n=30):
    px = np.concatenate([f[f[..., 3] > 0][:, :3] for f in frames])
    q = Image.fromarray(px[None].astype(np.uint8)).quantize(n, Image.MEDIANCUT, kmeans=4)
    P = np.array(q.getpalette()[:n * 3]).reshape(-1, 3).astype(float)
    return np.vstack([P, INK, [250, 252, 255], [150, 190, 245]])


for style in STYLES:
    fn = smooth if style == 'smooth' else pixel; S = SMOOTH_PX if style == 'smooth' else N // PIXEL_BLOCK
    jobs = [(f'{an}-{i}', f) for an, A in M['anims'].items() for i, f in enumerate(A['frames'])]
    with mp.get_context('fork').Pool(4) as pool: done = iter(pool.starmap(fn, jobs))
    seq = {an: [next(done) for _ in A['frames']] for an, A in M['anims'].items()}
    allf = [f for fs in seq.values() for f in fs]
    if style == 'pixel':
        P = palette(allf)
        for f in allf:
            m = f[..., 3] > 0; f[m, :3] = P[((f[m, :3].astype(float)[:, None] - P[None]) ** 2).sum(-1).argmin(-1)]
    # crop every frame to one shared box so the sheet is small and the anchor never moves
    u = np.max([f[..., 3] for f in allf], 0) > 0; ys, xs = np.nonzero(u); x0, x1, y0, y1 = xs.min() - 1, xs.max() + 2, ys.min() - 1, ys.max() + 2
    x0, y0 = max(0, x0), max(0, y0); w, h = x1 - x0, y1 - y0; cols = max(1, 4096 // w) if style == 'smooth' else 10
    cols = int(min(cols, 10)); sheet = Image.new('RGBA', (w * cols, h * -(-len(allf) // cols))); anims = {}; k = 0
    for an, A in M['anims'].items():
        anims[an] = dict(loop=A['loop'], hit=A.get('hit'), first=k, ms=[f['ms'] for f in A['frames']])
        for f in seq[an]:
            sheet.paste(Image.fromarray(f[y0:y1, x0:x1]), (k % cols * w, k // cols * h)); k += 1
    idle = seq['idle'][0]; yy = np.nonzero(idle[..., 3].max(1) > 128)[0]; gx, gy = M['ground'][0] * S / N, M['ground'][1] * S / N
    base = f'{unit}-{style}' + ('' if TEAM == 'none' else '-' + TEAM)
    sheet.save(f'{out}/{base}.webp', lossless=style == 'pixel', quality=90, method=6)
    json.dump(dict(w=int(w), h=int(h), cols=cols, anchorX=round(float(gx - x0), 1), groundY=round(float(gy - y0), 1), stand=int(gy - yy.min()), pixel=style == 'pixel', anims=anims), open(f'{out}/{base}.json', 'w'))
    print(base, w, 'x', h, k, 'frames', os.path.getsize(f'{out}/{base}.webp') // 1024, 'KB, stands', int(gy - yy.min()), 'px')
