# Arena ambient layers as small pictures (drawn once, so the page never computes masks or gradients live):
#   python3 -I tools/arena-ambient.py   -> public/arena/rays.webp, public/arena/haze.webp (shown at 2x size)
import numpy as np
from PIL import Image

# light shafts: warm diagonal stripes fading out from the top-left corner (550x450, shown at 1100x900)
W, H = 550, 450
y, x = np.mgrid[0:H, 0:W].astype(np.float32)
u = (x * np.cos(np.radians(15)) + y * np.sin(np.radians(15)))       # across the stripes
period = 115.0
ph = (u % period) / period
stripe = np.clip(1 - np.abs(ph - .55) / .22, 0, 1) ** 1.5
fade = np.clip(1 - np.hypot((x - W * .15) / (W * .7), (y - H * .1) / (H * .7)) / .75, 0, 1)
a = stripe * fade * .22
img = np.zeros((H, W, 4), np.float32); img[..., 0], img[..., 1], img[..., 2], img[..., 3] = 255, 236, 190, a * 255
Image.fromarray(img.astype(np.uint8), 'RGBA').save('public/arena/rays.webp', quality=80)

# haze: one soft warm ellipse (400x80, shown at 1300x260 and 1600x200)
W, H = 400, 80
y, x = np.mgrid[0:H, 0:W].astype(np.float32)
r = np.hypot((x - W / 2) / (W / 2), (y - H / 2) / (H / 2))
a = np.clip(1 - r, 0, 1) ** 1.2 * .42
img = np.zeros((H, W, 4), np.float32); img[..., 0], img[..., 1], img[..., 2], img[..., 3] = 255, 240, 215, a * 255
Image.fromarray(img.astype(np.uint8), 'RGBA').save('public/arena/haze.webp', quality=80)
