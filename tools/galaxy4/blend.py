# Stitches a hybrid world's surface pictures from two or three finished worlds, free.   python3 tools/galaxy/blend.py [id...]
import json, subprocess, sys, os
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image
D, G = 'public/planets/maps', 16
def faces(F):   # the direction each dot of the padded 3 x 2 sheet looks in (same folding as glsl-bake.js)
    c = (np.arange(F) + .5) / F * 2 - 1; x, y = np.meshgrid(c, c); o = np.ones_like(x); out = np.zeros(((F + 2 * G) * 2, (F + 2 * G) * 3, 3), np.float32)
    for f, v in enumerate([(o, -y, -x), (-o, -y, x), (x, o, y), (x, -o, -y), (x, -y, o), (-x, -y, -o)]):
        d = np.stack(v, 2); d /= np.linalg.norm(d, axis=2, keepdims=True); d = np.pad(d, ((G, G), (G, G), (0, 0)), 'edge'); a, b = f % 3 * (F + 2 * G), f // 3 * (F + 2 * G); out[b:b + F + 2 * G, a:a + F + 2 * G] = d
    return out
def noise(d, seed, f):
    r = np.random.default_rng(seed); n = 0
    for k in range(6):   # waves in random directions, bent by each other: smooth, no seams, cheap
        amp, fr = .55 ** k, f * 1.9 ** k; w = 0
        for _ in range(5): v = r.normal(size=3); v /= np.linalg.norm(v); w = w + np.sin(d @ v.astype(np.float32) * fr * np.pi + r.uniform(0, 6.28) + (n if k else 0) * 1.6)
        n = n + amp * w / 2.2
    return n
def weights(d, w, n):
    r = np.random.default_rng(w['seed']); a0 = r.uniform(0, 6.28); L = []
    for i in range(n):   # each climate has a heartland, spread round the middle; ragged borders between them
        a = a0 + i * 2 * np.pi / n; c = np.array([np.cos(a), (.35 if i % 2 else -.35) * (n > 2), np.sin(a)], np.float32); L.append(d @ c * .9 + noise(d, w['seed'] * 10 + i, 1.1) * .42)
    e = np.exp((np.stack(L) - np.max(L, 0)) * 26); return e / e.sum(0)
def load(id, k):
    f = f'{D}/{id}-{k}.webp'; return np.asarray(Image.open(f).convert('RGB')).astype(np.float32) / 255 if os.path.exists(f) else None
def toned(x, t):   # an older surface in a new colour: [colour, how much of it, how bright]; its light and dark stay
    c = np.array([int(t[0][i:i + 2], 16) / 255 for i in (1, 3, 5)], np.float32); l = x @ np.array([.3, .59, .11], np.float32); return np.clip((x * (1 - t[1]) + (l / max(.15, float(l.mean())) * .8)[..., None] * c * t[1]) * t[2], 0, 1)
def one(w):
    ps = w['from']; size = {}
    for k, q in (('c', 86), ('c-s', 82), ('n', 94), ('n-s', 82), ('k', 82)):
        im = [load(p, k) for p in ps]; im = im if any(x is not None for x in im) else [load('titan', k) if load('titan', k) is not None else load('maw', k)] * len(ps); ref = next(x for x in im if x is not None); F = ref.shape[0] // 2 - 2 * G; W = size.setdefault(F, None)
        if W is None: W = size[F] = weights(faces(F), w, len(ps))
        out = 0
        for i, x in enumerate(im):
            if x is None: continue
            if k in ('c', 'c-s') and w.get('tone'): x = toned(x, w['tone'][i])
            if k == 'n-s' and i not in w['glowFrom']: continue
            out = out + (x * 2 - 1 if k == 'n' else x * (w.get('gain', [1] * 9)[i] ** .5 if k == 'c' else 1)) * W[i][..., None]
        if k == 'n': out = out / np.maximum(np.linalg.norm(out, axis=2, keepdims=True), 1e-4) * .5 + .5
        if np.isscalar(out): out = np.zeros_like(ref)
        Image.fromarray((np.clip(out, 0, 1) * 255 + .5).astype(np.uint8)).save(f"{D}/{w['id']}-{k}.webp", quality=q, method=5, use_sharp_yuv=True)
    return w['id']
if __name__ == '__main__':
    ws = json.loads(subprocess.check_output(['node', '-e', "Promise.all([import('./src/galaxy4/hybrids-4.js'),import('./src/galaxy4/hybrids-5.js')]).then(([a,b])=>console.log(JSON.stringify([...a.HYBRIDS_4,...b.HYBRIDS_5])))"])); only = sys.argv[1:]
    with ProcessPoolExecutor(2) as ex:
        for x in ex.map(one, [w for w in ws if not only or w['id'] in only]): print(x, flush=True)
