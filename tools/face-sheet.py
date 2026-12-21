# Face sheet for screening poses: python3 -I tools/face-sheet.py out.jpg label=file ...  (crop around the head of a figure on flat grey)
import sys, numpy as np
from PIL import Image, ImageDraw
out = sys.argv[1]; tiles = []
for a in sys.argv[2:]:
    lab, p = a.split('=', 1)
    im = Image.open(p).convert('RGBA'); arr = np.asarray(im).astype(int)
    if p.endswith('.webp') or arr[..., 3].min() < 255: m = arr[..., 3] > 128
    else: m = np.abs(arr[..., :3] - arr[8, 8, :3]).sum(2) > 45
    ys, xs = np.nonzero(m); top = ys.min(); H = ys.max() - top
    hs = int(H * 0.11) if '-defeat' not in p else int(H * 0.15)
    band = m[top:top + hs]; cx = int(np.nonzero(band.any(0))[0].mean())
    # head column: median x of the top band rows
    cols = np.nonzero(m[top:top + int(hs * .6)].any(0))[0]; cx = int(np.median(cols))
    side = int(hs * 1.2); box = (cx - side // 2, top + side // 6, cx + side // 2, top + side // 6 + side)
    bg = Image.new('RGBA', im.size, (128, 132, 141, 255)); bg.alpha_composite(im)
    t = bg.crop(box).convert('RGB').resize((300, 300), Image.LANCZOS)
    ImageDraw.Draw(t).text((6, 4), lab, fill=(255, 255, 0)); tiles.append(t)
s = Image.new('RGB', (300 * len(tiles), 300)); [s.paste(t, (i * 300, 0)) for i, t in enumerate(tiles)]; s.save(out, quality=92)
