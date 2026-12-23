# The drawn wave the sea animals travel in: eight frames, flat bottom and square ends rounded off so it sits on the grass.   python3 -I tools/zoo/splash.py
import numpy as np
from PIL import Image
im = np.asarray(Image.open('hero/zoo/sheets/splash-loop-a1.webp').convert('RGBA'))[2::4, 2::4]; h, w = im.shape[0] // 2, im.shape[1] // 4; F = [im[y * h:y * h + h, x * w:x * w + w] for y in range(2) for x in range(4)]; on = np.max([f[..., 3] > 120 for f in F], 0); ys, xs = np.nonzero(on.any(1))[0], np.nonzero(on.any(0))[0]; y0, x0, x1 = ys[0], xs[0], xs[-1] + 1; out = []
for f in F:
    b = np.nonzero((f[..., 3] > 120).sum(1) > w * .5)[0][-1] + 1; c = np.zeros((h - y0, x1 - x0, 4), np.uint8); q = f[max(0, b - (h - y0)):b, x0:x1]; c[-len(q):] = q; c[..., 3] = np.where(c[..., 3] > 120, 255, 0); H, W = c.shape[:2]; X = np.abs((np.arange(W) + .5) / W * 2 - 1)
    cut = np.round(17 * (1 - np.sqrt(np.clip(1 - X ** 2.6, 0, 1)))).astype(int); wob = np.round(1.2 * np.sin(np.arange(W) * .5)).astype(int)
    for x in range(W):
        k = max(0, cut[x] + wob[x] * (X[x] > .5)); c[H - k:, x, 3] = 0 if k else c[H - k:, x, 3]
        if X[x] > .86: c[:H - round(17 - (X[x] - .86) / .14 * 12), x, 3] = 0
        r = np.nonzero(c[:, x, 3])[0]
        if len(r): c[r[-1], x, :3] = (30, 52, 84)
    out.append(c)
S = np.concatenate(out, 1); Image.fromarray(S).save('public/animals/splash.webp', lossless=True, method=6); print(S.shape, H, W)
