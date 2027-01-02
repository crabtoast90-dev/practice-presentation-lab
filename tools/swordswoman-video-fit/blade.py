"""Finds the sword in each frame: a thin straight line that starts at her hands and differs from the empty background. Writes guesses; what is wrong is put right by hand in sword-<clip>.json.
blade.py clip framesfolder from to step out.json"""
import sys, cv2
from read import *
name, folder, a, b, st, out = sys.argv[1], sys.argv[2], *map(int, sys.argv[3:6]), sys.argv[6]; bg = cv2.imread(folder + '/bg.png').astype(np.float32); res = {}
TH = np.radians(np.arange(0, 360, 1.)); near = None
for f in range(a, b, st):
    p = person(f'{H}poses/{name}-{f:03d}.json', near); near = p['cx']; n = p['names']; w = (p['k2'][n.index('left-wrist')] + p['k2'][n.index('right-wrist')] + p['k2'][n.index('left-middle-first-joint')] + p['k2'][n.index('right-middle-first-joint')]) / 4
    im = cv2.imread(f'{folder}/{f:03d}.jpg').astype(np.float32); red = im[..., 2] - im[..., :2].max(2); D = np.minimum(np.abs(im - bg).max(2), 60); D[red > 22] *= .3; D = cv2.GaussianBlur(D, (0, 0), 1.2)
    at = lambda x, y: D[np.clip(y.round().astype(int), 0, 1079), np.clip(x.round().astype(int), 0, 1919)]; best = (-1,)
    for dx in range(-36, 37, 6):
        for dy in range(-36, 37, 6):
            gx, gy = w[0] + dx, w[1] + dy; r = np.arange(40, 345, 6.)[:, None]; c, s = np.cos(TH), np.sin(TH); X, Y = gx + r * c, gy + r * s; m = at(X, Y); side = np.maximum(at(X - 13 * s, Y + 13 * c), at(X + 13 * s, Y - 13 * c)); q = m - 1.0 * side; cum = np.cumsum(q - 7, 0); k = cum.argmax(0); v = cum[k, np.arange(len(TH))]; i = v.argmax()
            sc = v[i] - .25 * (abs(dx) + abs(dy))
            if sc > best[0]: best = (float(sc), float(gx), float(gy), float(np.degrees(TH[i])), float(r[k[i], 0]))
    res[f] = [round(x, 1) for x in best]
json.dump(res, open(out, 'w'))
