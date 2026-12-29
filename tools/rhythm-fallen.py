"""Fight four's boss and backdrop, made for free from pictures we already have: the roguelike's Hollow King in cold colours, and its castle gate under snow.
python3 tools/rhythm-fallen.py  ->  public/rhythm/fallen.webp, .json, snowgate.webp"""
import json
import numpy as np
from PIL import Image, ImageFilter
from colorsys import rgb_to_hsv
R = 'public/roguelike/'; a = np.asarray(Image.open(R + 'sprites/hollow-pixel-blue.webp').convert('RGBA')).copy(); m = json.load(open(R + 'sprites/hollow-pixel-blue.json'))
hsv = np.asarray(Image.fromarray(a[..., :3]).convert('HSV')).copy().astype(int); h, s, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]; purple = (h > 178) & (h < 240) & (s > 50); warm = ((h < 42) | (h > 245)) & (s > 90)
h[purple] = 150; s[purple] = np.minimum(255, s[purple] + 20); v[purple] = np.minimum(255, v[purple] * 1.35); h[warm] = 138; s[warm] = s[warm] * .55; v[warm] = np.minimum(255, v[warm] * 1.12); steel = ~purple & ~warm; v[steel] = np.minimum(255, v[steel] * 1.18 + 5)
a[..., :3] = np.asarray(Image.fromarray(np.stack([h, s, v], 2).astype(np.uint8), 'HSV').convert('RGB')); a[a[..., 3] == 0] = 0
Image.fromarray(a).save('public/rhythm/fallen.webp', lossless=True, method=6); n = max(x['first'] + len(x['ms']) for x in m['anims'].values()); m.setdefault('shadow', [[0, round(m['w'] * .22, 1), 0]] * n); json.dump(m, open('public/rhythm/fallen.json', 'w'))
im = Image.open(R + 'bg/gate.webp').convert('RGB').resize((1920, 1080), Image.LANCZOS); x = np.asarray(im).astype(float) / 255; L = x @ [.3, .59, .11]; H, W = L.shape; yy = np.linspace(0, 1, H)[:, None]; rng = np.random.default_rng(4)
cold = L[..., None] * np.array([.80, .95, 1.22]) * 1.18; glow = np.clip((x[..., 0] - x[..., 2]) * 2.2 - .35, 0, 1)[..., None]; y = cold * (1 - .55 * glow) + x * .55 * glow                      # moonlight everywhere, the lamps keep a little warmth
soft = lambda r: np.asarray(Image.fromarray((rng.random((H // r + 2, W // r + 2)) * 255).astype(np.uint8)).resize((W, H), Image.BICUBIC)) / 255
drift = .5 * soft(160) + .3 * soft(60) + .2 * soft(14); ground = np.clip((yy - .60) / .12, 0, 1); up = np.clip((L - np.roll(L, 5, 0)) * 7, 0, 1); lay = np.clip(ground * (.42 + 1.1 * (drift - .42) + .5 * L), 0, .82); ledge = np.clip(np.asarray(Image.fromarray((np.clip(L - np.roll(L, 4, 0), 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2))) / 255 * 7, 0, .8) * (yy > .12) * (1 - ground)
k = np.maximum(lay, ledge)[..., None]; y = y * (1 - k) + np.array([.62, .73, .90]) * (.72 + .28 * drift[..., None]) * k
Image.fromarray((np.clip(y, 0, 1) * 255).astype(np.uint8)).save('public/rhythm/snowgate.webp', quality=84, method=6); print('fallen', n, 'frames; snowgate made')
