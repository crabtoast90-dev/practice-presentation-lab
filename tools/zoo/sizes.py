# Is every sheet of an animal drawn at the size of its idle sheet?   python3 -I tools/zoo/sizes.py animal ...   1.00 = same body area (square root); under 1 = drawn smaller
import glob, sys
import numpy as np
from PIL import Image
def cells(f): im = np.asarray(Image.open(f).convert('RGBA'))[..., 3] > 120; r = im.shape[0] // 512; return [im[y * 512:y * 512 + 512, x * 512:x * 512 + 512] for y in range(r) for x in range(im.shape[1] // 512)]
area = lambda c: c.sum() ** .5
def ratios(a, pick=lambda a, k: sorted(glob.glob(f'hero/zoo/sheets/{a}-{k}-a[0-9].webp'))[-1]):
    ref = area(cells(pick(a, 'idle'))[0]); out = {}
    for k in ('move', 'attack', 'flinch', 'defeat'): c = cells(pick(a, k)); out[k] = round(float((area(c[-1]) if k in ('attack', 'flinch') else np.median([area(x) for x in c]) if k == 'move' else area(c[0])) / ref), 3)
    return out
if __name__ == '__main__':
    for a in sys.argv[1:]: print(a, ratios(a))
