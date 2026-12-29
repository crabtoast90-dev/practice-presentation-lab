# Web copies of the Registry's pictures: public/registry-night/*.webp, and lossless originals in art-library/registry.   python3 -I tools/registry-night/pack.py
import glob, os, numpy as np
from PIL import Image
O, A = 'public/registry-night/', 'art-library/registry-night/'; os.makedirs(O, exist_ok=True); os.makedirs(A, exist_ok=True)
def save(im, n, q=80): im.convert('RGB').save(f'{O}{n}.webp', quality=q, method=6)
SPIES = {'sayo-corridor': 'sayo/corridor-look-back', 'sayo-lunge': 'sayo/moonlit-lunge', 'sayo-cut': 'sayo/cut-screen', 'sayo-rain': 'sayo/drawing-in-rain', 'sayo-beam': 'sayo/beam-from-below', 'mikage-walk': 'mikage/corridor-walk', 'mikage-aim': 'mikage/aiming-close', 'mikage-roof': 'mikage/rooftop-aim', 'mikage-park': 'mikage/car-park', 'mikage-chair': 'mikage/armchair', 'akane-draw': 'akane/hall-draw', 'akane-blade': 'akane/blade-before-face', 'akane-side': 'akane/hall-side', 'akane-kneel': 'akane/kneeling'}
for n, f in SPIES.items():
    im = Image.open(f'art-library/spies/{f}.webp').convert('RGB'); w = min(1760, im.width); save(im.resize((w, w * im.height // im.width), Image.LANCZOS), n)
for f in sorted(glob.glob('hero/registry-night/*.png')):
    n = os.path.basename(f)[:-4]
    if n.startswith('schema'): continue
    im = Image.open(f).convert('RGB'); im.save(f'{A}{n}.webp', lossless=True, method=4) if not os.path.exists(f'{A}{n}.webp') else None
    if n == 'map-reach': # the diagram's orange doorways become worn wooden thresholds
        a = np.asarray(im.resize((1792, 1024), Image.LANCZOS)).astype(float); m = (a[..., 0] > 190) & (a[..., 1] > 95) & (a[..., 1] < 190) & (a[..., 2] < 110); b = np.asarray(Image.fromarray((m * 255).astype('uint8')).resize((1792, 1024))).astype(bool)
        yy, xx = np.mgrid[0:1024, 0:1792]; plank = 1 + .1 * np.sin(yy / 3.1) + .05 * np.sin(xx / 17 + yy // 12); a = np.where(b[..., None], np.array([104, 84, 66]) * plank[..., None], a)
        e = np.zeros_like(m); e[2:-2, 2:-2] = (b[4:, 2:-2] | b[:-4, 2:-2] | b[2:-2, 4:] | b[2:-2, :-4]) & ~b[2:-2, 2:-2]; a[e] *= .75; save(Image.fromarray(np.clip(a, 0, 255).astype('uint8')), n, 84); continue
    if n == 'map-yard': save(im.resize((1824, 1056), Image.LANCZOS), n, 84); continue
    save(im.resize((1760, 990), Image.LANCZOS), n)
print(len(glob.glob(O + '*.webp')), 'pictures,', sum(os.path.getsize(f) for f in glob.glob(O + '*.webp')) // 1024, 'KB')
