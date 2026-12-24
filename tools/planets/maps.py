# Packs the raw surface pictures for the web.   python3 tools/planets/maps.py <raw dir> [name...]
import sys, os, glob
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image
raw, only = sys.argv[1], sys.argv[2:]; out = 'public/planets/maps'; os.makedirs(out, exist_ok=True); SIZE = {'sky': 512, 'moon': 256}
def pad(im, s, g=16): # a border round each face, its own edge repeated, so squeezing the file leaves no seam on the globe
    o = Image.new('RGB', ((s + 2 * g) * 3, (s + 2 * g) * 2))
    for f in range(6):
        x, y = f % 3 * s, f // 3 * s; a = np.asarray(im.crop((x, y, x + s, y + s))); o.paste(Image.fromarray(np.pad(a, ((g, g), (g, g), (0, 0)), 'edge')), (f % 3 * (s + 2 * g), f // 3 * (s + 2 * g)))
    return o
def pack(f):
    n = os.path.basename(f)[:-4]; base = n.split('-')[0]
    if only and base not in only: return
    kind = n.split('-')[1] if '-' in n else ''
    if kind == 'k' and n.endswith('-s') or n == 'sky-s': return
    im = Image.open(f).convert('RGB'); s = SIZE.get(base, 1024); im = pad(im.resize((s * 3, s * 2), Image.BOX), s)
    q = 94 if kind == 'n' else 92 if base in SIZE else 86 if kind == 'c' else 82
    if n.endswith('-s'): im = im.convert('L').convert('RGB'); q = 82
    im.save(f'{out}/{n}.webp', quality=q, method=5, use_sharp_yuv=True); return n, os.path.getsize(f'{out}/{n}.webp')
with ThreadPoolExecutor(3) as ex: done = [x for x in ex.map(pack, sorted(glob.glob(raw + '/*.png'))) if x]
print(' '.join(f'{n}:{b // 1024}K' for n, b in done), 'total', sum(b for _, b in done) // 1024, 'K')
