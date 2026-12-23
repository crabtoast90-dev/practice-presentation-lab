# Writes <animal>-map.webp beside each pixel sheet: what every pixel is (red channel, part x 30) and, for coat, how far it is from the nearest marking (green).
# genes.js reads it to recolour an individual.   python3 -I tools/animals/maps.py [preview-dir]
import json, sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
OUT, COAT, MARK, PALE, SCARF, OTHER, FACE = 1, 2, 3, 4, 5, 6, 7   # face: a species' own face lines (tear line, eye, mouth), which genes never change
RULE = {   # markings are darker than `dark`; bellies and heads paler than `pale`; coat hue range in degrees; anything vivid outside it (beak, tongue, eye) is left alone
    'cheetah': dict(dark=88, pale=188, hue=(15, 50)), 'frog': dict(dark=78, pale=150, hue=(50, 130)), 'elephant': dict(dark=60, pale=190, hue=(0, 360)),
    'eagle': dict(dark=0, pale=150, hue=(0, 33)), 'cobra': dict(dark=62, pale=170, hue=(5, 40))}
for a, R in RULE.items():
    im = np.asarray(Image.open(f'public/animals/{a}.webp').convert('RGBA')).astype(float); on = im[..., 3] > 0; r, g, b = im[..., 0], im[..., 1], im[..., 2]
    L = .3 * r + .55 * g + .15 * b; mx, mn = im[..., :3].max(-1), im[..., :3].min(-1); d = np.maximum(mx - mn, 1e-3); sat = d / np.maximum(mx, 1)
    h = np.where(mx == r, ((g - b) / d) % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) * 60
    m = np.zeros(on.shape, int); m[on] = COAT; inside = nd.binary_erosion(on, np.ones((3, 3)))
    vivid = (sat > .3) & ((h < R['hue'][0]) | (h > R['hue'][1])); m[on & vivid] = OTHER; m[on & (L > R['pale']) & ~vivid] = PALE
    if a == 'frog': m[on & (m == PALE) & (h >= 52)] = COAT; m[on & (h < 50) & (L > 95) & (sat < .62)] = PALE; m[on & (h > 20) & (h < 50) & (L <= 95)] = MARK
    dark = on & (L < R['dark']) & ~((h > 200) & (h < 250) & (sat > .4)); m[dark] = MARK; m[dark & ~inside] = OUT
    lab, n = nd.label(m == MARK, np.ones((3, 3))); box = nd.find_objects(lab); size = nd.sum(m == MARK, lab, range(1, n + 1))
    for i, (bx, s) in enumerate(zip(box, size)):   # long thin dark lines are the drawing's inner contours, not markings
        hh, ww = bx[0].stop - bx[0].start, bx[1].stop - bx[1].start
        if a in ('cheetah', 'frog') and max(hh, ww) > 9 and s < max(hh, ww) * 2.2: m[bx][lab[bx] == i + 1] = OUT
    sc = on & (h > 205) & (h < 250) & (sat > .42); m[nd.binary_closing(sc, np.ones((3, 3))) & on & (sc | (L < 60))] = SCARF; m[sc] = SCARF
    far = nd.distance_transform_edt(m != MARK).clip(0, 250); far[m != COAT] = 0
    J = json.load(open(f'public/animals/{a}.json')); w, h_ = J['w'], J['h']
    if a in ('cheetah', 'frog'):
        for i in range(len(J['shadow'])):   # the head: whatever is in front of the scarf and above its tip
            x, y = i % J['cols'] * w, i // J['cols'] * h_; c = m[y:y + h_, x:x + w]; sy, sx = np.nonzero(c == SCARF)
            if len(sx) < 20: continue
            H = np.zeros(c.shape, bool); H[:int(np.percentile(sy, 97)), int(np.percentile(sx, 45)):] = True; c[H & (c == MARK)] = FACE; far[y:y + h_, x:x + w][H] = 25
    out = np.zeros(on.shape + (3,), np.uint8); out[..., 0] = m * 30; out[..., 1] = np.round(far * 10).clip(0, 250); Image.fromarray(out).save(f'public/animals/{a}-map.webp', lossless=True, method=6)
    if len(sys.argv) > 1:
        P = np.array([(120, 140, 90), (0, 0, 0), (240, 180, 90), (200, 0, 0), (255, 255, 255), (0, 0, 255), (0, 255, 255), (255, 0, 255)], np.uint8)[m]; q = Image.new('RGB', (w * 4, h_)); q.paste(Image.fromarray(P[:h_, :w]), (0, 0)); q.paste(Image.fromarray(im[:h_, :w].astype(np.uint8)), (w, 0), Image.fromarray(im[:h_, :w].astype(np.uint8)))
        k = J['anims']['defeat']['first'] + 7; x, y = k % J['cols'] * w, k // J['cols'] * h_; q.paste(Image.fromarray(P[y:y + h_, x:x + w]), (w * 2, 0)); q.paste(Image.fromarray(im[y:y + h_, x:x + w].astype(np.uint8)), (w * 3, 0)); q.resize((w * 12, h_ * 3), 0).save(f'{sys.argv[1]}/map-{a}.png')
