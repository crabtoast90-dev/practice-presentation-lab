# Strike test: cut out the four new knight poses, face them right, and write each in its own box.
#   python3 -I tools/strike-poses.py      hero/strike/knight-<pose>-a1.png -> public/strike/knight-<pose>.webp + poses.json
# Same scale as public/fight (tools/fight-build.py, 0.62); anchor = gold belt (sideways) and lowest point (ground).
import json, numpy as np
from PIL import Image
from rembg import new_session, remove
WEB, sess, out = .62, new_session('isnet-anime'), {}
for k in ('rising', 'backfist', 'leap', 'slam'):
    im = remove(Image.open(f'hero/strike/knight-{k}-a1.png').convert('RGB'), session=sess).transpose(Image.FLIP_LEFT_RIGHT)
    a = np.asarray(im).astype(int); al = a[..., 3] > 128; ys, xs = np.nonzero(al); top, bot = ys.min(), ys.max()
    gold = al & (a[..., 0] > 140) & (a[..., 1] > 100) & (a[..., 2] < 110) & (a[..., 0] - a[..., 2] > 70)
    band = gold[top + int((bot - top) * .33):top + int((bot - top) * .55)]; ax = np.median(np.nonzero(band)[1])
    l, t, r, b = xs.min() - 12, top - 12, xs.max() + 12, bot + 8
    c = im.crop((l, t, r, b)); W, H = round(c.width * WEB), round(c.height * WEB)
    c.resize((W, H), Image.LANCZOS).save(f'public/strike/knight-{k}.webp', quality=88, method=6)
    out[k] = {'w': W, 'h': H, 'ax': round((ax - l) * WEB), 'gy': round((bot - t) * WEB), 'reach': round((xs.max() - ax) * WEB), 'height': round((bot - top) * WEB)}
    print(k, out[k])
json.dump(out, open('public/strike/poses.json', 'w'), indent=1)
