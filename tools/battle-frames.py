# Battlefield frames: small copies of the fight frames with the ink outline drawn in, so the
# battlefield page never draws outlines live (the live outline was most of its per-frame cost).
#   python3 -I tools/battle-frames.py public/fight public/battle
# Reads <hero>.json and every <hero>-*.webp from the fight folder; writes the same names, scaled by
# SCALE, each with a solid ink outline OUTLINE px wide, plus <hero>-defeat-ko.webp (the knocked-out
# look: grey and darker, as the fight page draws it live) and a scaled <hero>.json.
import glob, json, os, sys
import numpy as np
from PIL import Image, ImageFilter

src, out = sys.argv[1:3]
SCALE = 0.45     # a standing hero becomes ~460 px tall: about 2 px per screen px at the largest battlefield size
OUTLINE = 4      # px in the small frame: about 2 px on screen, like the fight page's outline
INK = (10, 12, 36)
os.makedirs(out, exist_ok=True)


def outlined(im):
    a = im.split()[3]
    ring = a.filter(ImageFilter.MaxFilter(OUTLINE * 2 + 1))
    base = Image.new('RGBA', im.size, INK + (0,))
    base.putalpha(ring)
    base.alpha_composite(im)
    return base


for meta_path in glob.glob(f'{src}/*.json'):
    hero = os.path.basename(meta_path)[:-5]
    m = json.load(open(meta_path))
    pad = OUTLINE + 1
    W, H = round(m['w'] * SCALE) + 2 * pad, round(m['h'] * SCALE) + 2 * pad
    for f in sorted(glob.glob(f'{src}/{hero}-*.webp')):
        im = Image.open(f).convert('RGBA').resize((W - 2 * pad, H - 2 * pad), Image.LANCZOS)
        c = Image.new('RGBA', (W, H)); c.alpha_composite(im, (pad, pad))
        c = outlined(c)
        c.save(f'{out}/{os.path.basename(f)}', quality=86, method=6)
        if os.path.basename(f) == f'{hero}-defeat.webp':   # the defeat drawing itself, not the smears that end in -defeat
            arr = np.asarray(c).astype(float)
            grey = arr[..., :3] @ [.299, .587, .114]
            arr[..., :3] = (arr[..., :3] * .2 + grey[..., None] * .8) * (1 - .8 * .45)  # grayscale(.8) brightness(.64)
            Image.fromarray(arr.clip(0, 255).astype(np.uint8), 'RGBA').save(f'{out}/{hero}-defeat-ko.webp', quality=86, method=6)
    k = lambda v: round(v * SCALE)
    meta = dict(m, w=W, h=H, anchorX=k(m['anchorX']) + pad, groundY=k(m['groundY']) + pad,
                height={p: k(v) for p, v in m['height'].items()}, reach={p: k(v) for p, v in m['reach'].items()})
    json.dump(meta, open(f'{out}/{hero}.json', 'w'), indent=1)
    print(hero, W, 'x', H)
print(sum(os.path.getsize(f'{out}/{f}') for f in os.listdir(out)) // 1024, 'KB in', out)
