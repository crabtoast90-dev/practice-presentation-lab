"""The tracked blade drawn on the frames.   bladesheet.py folder in.json out.jpg from to [step]"""
import sys, cv2, json, numpy as np
folder, src, out, a, b = *sys.argv[1:4], *map(int, sys.argv[4:6]); st = int(sys.argv[6]) if len(sys.argv) > 6 else 1; R = json.load(open(src)); o = []
for k in sorted(map(int, R)):
    if not a <= k <= b or (k - a) % st: continue
    sc, x, y, t, l = R[str(k)]; im = cv2.imread(f'{folder}/{k:03d}.jpg'); c, s = np.cos(np.radians(t)), np.sin(np.radians(t)); im = cv2.copyMakeBorder(im, 0, 0, 200, 200, 0); x += 200
    cv2.line(im, (int(x + 20 * c - 6 * s), int(y + 20 * s + 6 * c)), (int(x + l * c - 6 * s), int(y + l * s + 6 * c)), (0, 255, 255), 1, cv2.LINE_AA); cv2.circle(im, (int(x), int(y)), 5, (0, 255, 0), 2); x0 = int(np.clip(x - 380, 0, 2320 - 760)); y0 = int(np.clip(y - 380, 0, 1080 - 620)); im = im[y0:y0 + 620, x0:x0 + 760]
    for g in range(0, 2320, 100):
        if x0 <= g < x0 + 760: cv2.putText(im, str(g - 200), (g - x0, 612), 0, .5, (255, 255, 255), 1); cv2.line(im, (g - x0, 0), (g - x0, 620), (255, 255, 255), 1) if 0 else None
    for g in range(0, 1080, 100):
        if y0 <= g < y0 + 620: cv2.putText(im, str(g), (0, g - y0 + 5), 0, .5, (255, 255, 255), 1)
    cv2.putText(im, f'{k}  {sc:.0f}', (40, 30), 0, .9, (255, 255, 255), 2); o.append(cv2.resize(im, (460, 375), interpolation=3))
c = 6; o += [o[0] * 0] * (-len(o) % c); cv2.imwrite(out, np.vstack([np.hstack(o[i:i + c]) for i in range(0, len(o), c)]))
