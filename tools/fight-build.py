# Fight page frames from cut-out poses (2D fight slice v2).
#   python3 -I tools/fight-build.py <cut-dir> <hero> <out-dir> [--flip]
# <cut-dir>/<hero>-<pose>.png are background-removed RGBA poses on the same 2048 square canvas
# (Nano Banana 3 Edit output cut with rembg isnet-anime). Standing poses keep the model's scale;
# kneeling "defeat" poses come out drawn larger, so they are scaled to the standing head width.
# Every pose stands on one ground line (its lowest point) with its gold belt on one vertical line,
# cropped to one shared box, and written as <hero>-<pose>.webp plus smear frames and
# <hero>.json (box size, anchor, standing height, reach of each pose) for fight.html.
import glob, json, os, sys
import numpy as np
from PIL import Image

cut, hero, out = sys.argv[1:4]
flip = '--flip' in sys.argv
WEB = 0.62  # web scale: a standing pose (~1640 px) becomes ~1020 px tall
SMEARS = {  # name: (from, to, blend, streak px in the output's facing; + = toward the right)
    'knight': [('idle-windup', 'idle', 'windup', .5, -24), ('windup-strike-1', 'windup', 'strike', .35, 70), ('windup-strike-2', 'windup', 'strike', .7, 70),
               ('strike-recoil', 'strike', 'recoil', .5, -30), ('recoil-idle', 'recoil', 'idle', .5, 0), ('idle-recoil', 'idle', 'recoil', .5, -30),
               ('idle-guard', 'idle', 'guard', .5, 0), ('guard-idle', 'guard', 'idle', .5, 0), ('idle-charge', 'idle', 'charge', .5, -16),
               ('charge-release', 'charge', 'release', .5, 60), ('release-idle', 'release', 'idle', .5, 0), ('idle-defeat', 'idle', 'defeat', .5, 0),
               ('recoil-defeat', 'recoil', 'defeat', .5, 0)],
    'sorceress': [('idle-windup', 'idle', 'windup', .5, 24), ('windup-release-1', 'windup', 'release', .35, -70), ('windup-release-2', 'windup', 'release', .7, -70),
                  ('release-idle', 'release', 'idle', .5, 0), ('idle-recoil', 'idle', 'recoil', .5, 30), ('recoil-idle', 'recoil', 'idle', .5, 0),
                  ('idle-defeat', 'idle', 'defeat', .5, 0), ('recoil-defeat', 'recoil', 'defeat', .5, 0)],
}[hero]


def head_width(al):
    top = np.nonzero(al.any(1))[0][0]
    c = np.nonzero(al[top + 70])[0]
    return c.max() - c.min()


poses = {}
for f in sorted(glob.glob(f'{cut}/{hero}-*.png')):
    im = Image.open(f).convert('RGBA')
    if flip:
        im = im.transpose(Image.FLIP_LEFT_RIGHT)
    poses[os.path.basename(f)[len(hero) + 1:-4]] = im
ref = np.median([head_width(np.asarray(im)[..., 3] > 128) for k, im in poses.items() if k not in ('defeat', 'windup')])
G, X, C = 2600, 1600, 3200  # ground line, anchor x, working canvas
placed = {}
for k, im in poses.items():
    # kneeling scale, measured once from head widths and checked by eye (pinned so remaking another pose does not move it)
    s = {'knight': .727, 'sorceress': .765}[hero] if k == 'defeat' else 1.0
    im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    al = np.asarray(im)[..., 3] > 128
    ys, xs = np.nonzero(al)
    bot, top = ys.max(), ys.min()
    a = np.asarray(im).astype(int)
    gold = al & (a[..., 0] > 140) & (a[..., 1] > 100) & (a[..., 2] < 110) & (a[..., 0] - a[..., 2] > 70)
    lo, hi = (.45, .75) if k == 'defeat' else (.33, .55)
    band = gold[top + int((bot - top) * lo):top + int((bot - top) * hi)]
    fx = np.median(np.nonzero(band)[1])  # sideways anchor: the gold belt (body centre); the feet set the ground line
    c = Image.new('RGBA', (C, C))
    c.alpha_composite(im, (int(X - fx), int(G - bot)))
    placed[k] = (c, s)
box = [C, C, 0, 0]
for c, _ in placed.values():
    l, t, r, b = c.getbbox()
    box = [min(box[0], l), min(box[1], t), max(box[2], r), max(box[3], b)]
box = [box[0] - 20, box[1] - 20, box[2] + 20, G + 12]
W, H = round((box[2] - box[0]) * WEB), round((box[3] - box[1]) * WEB)
web = {k: c.crop(box).resize((W, H), Image.LANCZOS) for k, (c, s) in placed.items()}
os.makedirs(out, exist_ok=True)
meta = {'w': W, 'h': H, 'anchorX': round((X - box[0]) * WEB), 'groundY': round((G - box[1]) * WEB), 'reach': {}, 'height': {}, 'scale': {}}
for k, im in web.items():
    im.save(f'{out}/{hero}-{k}.webp', quality=88, method=6)
    al = np.asarray(im)[..., 3] > 128
    ys, xs = np.nonzero(al)
    meta['reach'][k] = int(xs.max() - meta['anchorX']) if hero == 'knight' else int(xs.min() - meta['anchorX'])
    meta['height'][k] = int(meta['groundY'] - ys.min())
    meta['scale'][k] = round(placed[k][1], 3)


def smear(a, b, t, dx):
    """In-between: a cross-dissolve of two poses streaked along the motion (same as tools/acting-build.py)."""
    arr = np.asarray(Image.blend(a, b, t)).astype(float)
    pm = arr.copy(); pm[..., :3] *= pm[..., 3:] / 255
    steps = 9
    acc = sum(np.roll(pm, int(round(dx * i / (steps - 1))), axis=1) for i in range(steps)) / steps
    al = acc[..., 3:]
    rgb = np.where(al > 0, acc[..., :3] * 255 / np.maximum(al, 1e-6), 0)
    al = np.minimum(255, al * 2.2)
    return Image.fromarray(np.concatenate([rgb, al], 2).clip(0, 255).astype(np.uint8), 'RGBA')


meta['smears'] = []
for name, a, b, t, dx in SMEARS:
    smear(web[a], web[b], t, dx * .6 * W / 1000).save(f'{out}/{hero}-smear-{name}.webp', quality=85, method=6)
    meta['smears'].append(name)
meta['poses'] = sorted(web)
json.dump(meta, open(f'{out}/{hero}.json', 'w'), indent=1)
print(hero, 'box', W, 'x', H, 'anchor', meta['anchorX'], meta['groundY'], 'defeat scale', meta['scale'].get('defeat'))
print(' heights', meta['height'])
print(' reach', meta['reach'])
