# The slither the image model could not draw (two tries): keeps one drawn head and neck, and redraws the trailing body along a travelling wave,
# coloured with the drawn body's own pixels.   python3 -I tools/animals/slither.py   -> hero/animals/sheets/cobra-move-code.webp (8 frames, no paid call)
import numpy as np
from PIL import Image
im = np.asarray(Image.open('hero/animals/sheets/cobra-move-a1.webp').convert('RGBA'))[512:1024, 1024:1536][2::4, 2::4]   # try 1, frame 7
JOIN, CY, R, LEN, N = 80, 101., 6.6, 100, 128
s = np.linspace(0, LEN, 900); ramp = np.clip(s / 26, 0, 1); ramp = ramp * ramp * (3 - 2 * ramp); rad = R * np.clip((LEN + 2 - s) / 58, .12, 1) ** .8
Y, X = np.mgrid[0:N, 0:N]; out = np.zeros((1024, 2048, 4), np.uint8)
for f in range(8):
    y = CY - ramp * (6.5 + 7.5 * np.sin(2 * np.pi * (s / 47 - f / 8))); dy = np.gradient(y, s); x = JOIN - np.cumsum(np.sqrt(np.clip(1 - np.clip(dy, -.93, .93) ** 2, .1, 1))) * (s[1] - s[0])
    d2 = (X[..., None] - x) ** 2 + (Y[..., None] - y) ** 2; near = (np.sqrt(d2) / rad); i = near.argmin(-1); q = np.take_along_axis(near, i[..., None], -1)[..., 0]
    dc = np.clip(dy, -.93, .93); side = np.sign((X - x[i]) * dc[i] + (Y - y[i]) * np.sqrt(1 - dc[i] ** 2)); row = np.clip(np.round(CY + side * q * 6), 95, 107).astype(int); col = JOIN + 2 + (s[i].astype(int) % 16)
    c = np.zeros_like(im); m = q <= 1; c[m] = im[row[m], col[m]]; c[m, 3] = 255; rim = m & (q > 1 - .9 / rad[i]); c[rim, :3] = (44, 26, 24); c[:, JOIN:] = np.where(im[:, JOIN:, 3:] > 110, im[:, JOIN:], c[:, JOIN:])
    top = np.arange(N) < 72; c[top, 62:JOIN] = np.where(im[top, 62:JOIN, 3:] > 110, im[top, 62:JOIN], c[top, 62:JOIN])   # hood and scarf knot reach back over the body
    out[f // 4 * 512:f // 4 * 512 + 512, f % 4 * 512:f % 4 * 512 + 512] = np.kron(c, np.ones((4, 4, 1), np.uint8))
Image.fromarray(out).save('hero/animals/sheets/cobra-move-code.webp', lossless=True)
