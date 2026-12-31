# Packs the globes of the open galaxy (public/planets/maps) into one small picture each for the 3D fight stage, in three sizes, and the sky.   python3 tools/fight-look-3d/pack.py [name...]
# For the 3D fight inside the game (src/galaxy4/fight3d.js) one size is enough, kept small because the site is near its 1 GB:   python3 tools/fight-look-3d/pack.py game [name...]   writes every world of public/space/discs that has maps to public/galaxy4-fight3d.
# One picture holds three blocks of six cube faces, one under the other: the colour; which way the ground leans (two numbers) and where it glows; how wet it is and where clouds are.
import json, os, sys
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image
SRC, OUT, GAME, SIZES, G = 'public/planets/maps', 'public/fight-look-3d', 'public/galaxy4-fight3d', (192, 384, 640), 8
def faces(name, s):
    p = f'{SRC}/{name}.webp'
    if not os.path.exists(p): return None
    im = Image.open(p).convert('RGB'); n = im.width // 3 - 32
    return np.stack([np.asarray(im.crop((x := f % 3 * (n + 32) + 16, y := f // 3 * (n + 32) + 16, x + n, y + n)).resize((s, s), Image.BOX), dtype=np.float32) / 255 for f in range(6)])
def dirs(s):
    t, u = np.meshgrid((np.arange(s) + .5) / s * 2 - 1, (np.arange(s) + .5) / s * 2 - 1, indexing='ij'); o = np.ones_like(u)
    d = np.stack([np.stack(v, -1) for v in ((o, -t, -u), (-o, -t, u), (u, o, t), (u, -o, -t), (u, -t, o), (-u, -t, -o))]); return d / np.linalg.norm(d, axis=-1, keepdims=True)
def sheet(blocks, s):
    c = s + 2 * G; o = np.zeros((c * 6, c * 3, 3), np.float32)
    for b, B in enumerate(blocks):
        for f in range(6): x, y = f % 3 * c, (b * 2 + f // 3) * c; o[y:y + c, x:x + c] = np.pad(B[f], ((G, G), (G, G), (0, 0)), 'edge')
    return Image.fromarray((np.clip(o, 0, 1) * 255 + .5).astype(np.uint8))
def one(a):
    id, s = a; C, N, K = (faces(f'{id}-{k}', s) for k in 'cnk'); W, L = faces(f'{id}-c-s', s), faces(f'{id}-n-s', s); d = dirs(s)
    n = N * 2 - 1; n /= np.linalg.norm(n, axis=-1, keepdims=True) + 1e-6; T = np.stack([d[..., 2], 0 * d[..., 0], -d[..., 0]], -1); T /= np.linalg.norm(T, axis=-1, keepdims=True) + 1e-6; B = np.cross(d, T); up = np.maximum((n * d).sum(-1), .25)
    a, b = (n * T).sum(-1) / up, (n * B).sum(-1) / up; z = 0 * a; cl = K[..., 0] + K[..., 1] * (1 - K[..., 0]) if K is not None else z
    im = sheet([C, np.stack([a * .5 + .5, b * .5 + .5, L[..., 0] if L is not None else z], -1), np.stack([W[..., 0] if W is not None else z, cl, cl], -1)], s)
    p = f'{GAME if s == 256 else OUT}/{id}-{s}.webp'; im.save(p, quality={192: 82, 256: 72, 384: 78, 640: 78}[s], method=4, use_sharp_yuv=True); return id, s, os.path.getsize(p), float((n * d).sum(-1).mean())
def sky():
    p = 'hero/galaxy4/fight-look-3d/sky.jpg'
    if not os.path.exists(p): return
    im = Image.open(p).convert('L')
    for s in (1024, 2048): im.resize((s, s), Image.LANCZOS).save(f'{OUT}/sky-{s}.webp', quality=82, method=5); print('sky', s, os.path.getsize(f'{OUT}/sky-{s}.webp') // 1024, 'K')
if __name__ == '__main__' and sys.argv[1:2] == ['game']:
    import subprocess
    os.makedirs(GAME, exist_ok=True); ids = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', "import('./src/galaxy4/worlds.js').then((m) => console.log(JSON.stringify(m.ALL.map((w) => w.id))))"])); pick = [i for i in ids if not sys.argv[2:] or i in sys.argv[2:]]; tot = 0
    with ProcessPoolExecutor(4) as ex:
        for id, s, n, m in ex.map(one, [(i, 256) for i in pick]): tot += n; print(id, n // 1024, 'K', f'{m:.3f}')
    print(len(pick), 'worlds', f'{tot / 1e6:.2f} MB'); sys.exit()
if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True); ids = list(dict.fromkeys(p['id'] for f in ('fight-look/fight', 'fight-look-3d/fight-ice') for k in ('you', 'rival') for p in json.load(open(f'hero/galaxy4/{f}.json'))[k]['rings'])); pick = [i for i in ids if not sys.argv[1:] or i in sys.argv[1:]]; tot = {}
    with ProcessPoolExecutor(4) as ex:
        for id, s, n, m in ex.map(one, [(i, s) for i in pick for s in SIZES]): tot[s] = tot.get(s, 0) + n; print(id, s, n // 1024, 'K', f'{m:.3f}')
    print({s: f'{n / 1e6:.2f} MB' for s, n in tot.items()})
    if not sys.argv[1:] or 'sky' in sys.argv[1:]: sky()
