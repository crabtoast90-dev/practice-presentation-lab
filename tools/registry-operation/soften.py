"""The 3D service paints white shine into hair and cloth, which turns to chrome under the night's lights. This pulls it down: dark cloth and hair more, skin less.   python3 tools/registry-operation/soften.py (reads hero/registry-operation/atlas, writes public/registry-operation/figures)"""
import numpy as np
from PIL import Image
T = dict(sayo=(.27, .56), mikage=(.27, .70), akane=(.27, .60), kaya=(.27, .60), reyes=(.62, .70), hollis=(.60, .78), watcher=(.55, .72), soldier=(.40, .70))  # where shine starts to be pulled down: everything else, skin
for n, (a, b) in T.items():
    x = np.asarray(Image.open(f'hero/registry-operation/atlas/{n}.webp').convert('RGB')).astype(float) / 255; L = x @ [.3, .59, .11]; warm = np.clip(((x[..., 0] - x[..., 2]) / (L + .05) - .03) / .08, 0, 1); 
    near = np.asarray(Image.fromarray((warm * 255).astype('u1')).resize((x.shape[1] // 8, x.shape[0] // 8), 2).resize((x.shape[1], x.shape[0]), 2)) / 255; skin = np.maximum(warm, np.clip(near * 1.6 - .5, 0, 1)); t = a + (b - a) * skin; K = np.where(L > t, t + (L - t) * (.16 + .1 * skin), L); y = x * (K / np.maximum(L, 1e-3))[..., None]
    if n in ('sayo', 'kaya'): g = (y @ [.3, .59, .11])[..., None]; d = (np.clip((L - .16) * 4, 0, 1) * (1 - skin))[..., None]; y = y + (g * [.92, .98, 1.16] - y) * .75 * d; y *= 1 - .22 * d   # dark hair: its shine was a bright blue
    if n == 'mikage': d = np.clip((L - .2) * 3, 0, 1) * (1 - skin); y[..., 2] -= .06 * d; y[..., 0] += .05 * d                         # her hair is auburn, its shine was violet
    Image.fromarray((np.clip(y, 0, 1) * 255).round().astype('u1')).save(f'public/registry-operation/figures/{n}.webp', quality=86, method=6)
