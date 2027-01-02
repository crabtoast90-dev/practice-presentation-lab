"""Cut-outs of the robot for the pose reader, by color against the empty background.   robotmask.py folder from to step"""
import sys, cv2, numpy as np
out, a, b, st = sys.argv[1], *map(int, sys.argv[2:5]); bg = cv2.imread(out + '/bg.png').astype(int); last = None; bad = []
for i in range(a, b, st):
    f = cv2.imread(f'{out}/{i:03d}.jpg').astype(int); d = np.abs(f - bg).max(2); sat = f.max(2) - f.min(2); lum = f.mean(2)
    shell = ((f.mean(2) - bg.mean(2) > 14) & (sat < 26) & (lum > 165)).astype(np.uint8); shell = cv2.morphologyEx(shell, cv2.MORPH_OPEN, np.ones((7, 7), np.uint8))
    n, lab, st_, c = cv2.connectedComponentsWithStats(shell); big = [k for k in range(1, n) if st_[k, 4] > 250]; M = np.isin(lab, big).astype(np.uint8)
    near = cv2.dilate(M, np.ones((61, 61), np.uint8)); soft = ((d > 20) & (sat < 30) & (lum > 105) | (d > 60) & (sat < 22) & (lum < 110)).astype(np.uint8) & near; soft = cv2.morphologyEx(soft, cv2.MORPH_OPEN, np.ones((7, 7), np.uint8)); her = cv2.erode(((lum < 60) & (d > 50)).astype(np.uint8), np.ones((15, 15), np.uint8)); her = cv2.dilate(her, np.ones((25, 25), np.uint8)); M = (M | soft) & (1 - her)
    M = cv2.morphologyEx(M, cv2.MORPH_CLOSE, cv2.getStructuringElement(2, (21, 21))); n, lab, st_, c = cv2.connectedComponentsWithStats(M)
    k = 1 + int(np.argmax(st_[1:, 4])); M = (lab == k).astype(np.uint8); ys, xs = np.nonzero(M); pts = np.stack([xs, ys], 1)
    if i < 150: m_ = np.median(xs); pts = np.vstack([pts, [[min(xs.min(), m_ - 70), 962], [max(xs.max(), m_ + 70), 962]]]).astype(int)       # on its feet: down to the floor, whatever the color missed
    M = cv2.fillConvexPoly(np.zeros_like(M), cv2.convexHull(pts.astype(np.int32)), 1); M = (M & (1 - her)) * 255; cv2.imwrite(f'{out}/r{i:03d}.png', M); x, y, w, h, s = st_[k]
    if s < 9000: bad.append((i, int(s)))
print('small:', bad)
