"""Follows each found blade outwards to its real tip, which the line search stops short of.   tips.py folder in.json out.json skip,frames"""
import sys, cv2, json, numpy as np
fo, src, out = sys.argv[1:4]; skip = set(map(int, sys.argv[4].split(','))) if len(sys.argv) > 4 else set(); B = json.load(open(src)); bg = cv2.imread(fo + '/bg.png').astype(np.float32); ch = {}
for k, (sc, x, y, t, l) in B.items():
    if int(k) in skip: continue
    D = cv2.GaussianBlur(np.abs(cv2.imread(f'{fo}/{int(k):03d}.jpg').astype(np.float32) - bg).max(2), (0, 0), 1); a = np.radians(t); c, s = np.cos(a), np.sin(a); last = l - 30; gap = 0; mid = 0.
    for r in np.arange(l - 30, l + 120, 1.):
        v = [D[int(np.clip(y + r * s + q * c, 0, 1079)), int(np.clip(x + r * c - q * s, 0, 1919))] for q in range(-9, 10)]; j = int(np.argmax(v))
        if v[j] > 13: last = r; gap = 0; mid = j - 9
        else: gap += 1
        if gap > 7: break
    tx, ty = x + last * c - mid * s, y + last * s + mid * c; B[k] = [sc, x, y, float(np.degrees(np.arctan2(ty - y, tx - x))), float(np.hypot(tx - x, ty - y))]; ch[k] = int(B[k][4] - l)
json.dump(B, open(out, 'w')); print(ch)
