"""Cuts the three-in-one pictures apart and writes the jobs for the 3D models.   python3 tools/registry-operation/cut.py sayo,mikage > jobs.json"""
import json, os, sys
import numpy as np
from PIL import Image, ImageOps
OUT, FACES = [], dict(body=2000000, head=2000000)
for c in sys.argv[1].split(','):
    for p in (sys.argv[2].split(',') if len(sys.argv) > 2 else ('body', 'head')):
        f = f'hero/registry-squad/{c}-{p}.webp'; im = Image.open(f if os.path.exists(f) else f'hero/registry-operation/{c}-{p}.png').convert('RGB')      # the sheets were drawn and paid for in the squad build
        if (c, p) == ('akane', 'head'): im = im.crop((1210, 250, 2560, 1000))      # she was drawn whole beside her head once more
        a = np.asarray(im).astype(int); bg = np.median(np.concatenate([a[:12].reshape(-1, 3), a[-12:].reshape(-1, 3)]), 0); m = np.abs(a - bg).sum(2) > 45; col = m.sum(0) > 3
        runs, s = [], None
        for x in range(len(col) + 1):
            on = x < len(col) and col[x]
            if on and s is None: s = x
            if not on and s is not None: runs.append([s, x]); s = None
        runs = [r for r in runs if r[1] - r[0] > 40]
        while len(runs) > 3: i = min(range(len(runs) - 1), key=lambda i: runs[i + 1][0] - runs[i][1]); runs[i][1] = runs[i + 1][1]; del runs[i + 1]
        assert len(runs) == 3, (c, p, runs)
        rows = np.where(m[:, runs[0][0]:runs[2][1]].sum(1) > 3)[0]; y0, y1 = max(0, rows[0] - 20), min(a.shape[0], rows[-1] + 20); h = y1 - y0; w = max(r[1] - r[0] for r in runs) + 40; side = max(h, w)
        for n, r in zip(('front', 'left', 'back'), runs):
            q = Image.new('RGB', (side, side), tuple(int(v) for v in bg)); cx = (r[0] + r[1]) // 2; box = im.crop((max(0, r[0] - 12), y0, min(a.shape[1], r[1] + 12), y1)); q.paste(box, (side // 2 - box.width // 2, (side - h) // 2)); q = ImageOps.mirror(q) if n == 'left' else q;      # drawn facing right, which is her right side: the service wants her left
            q.resize((1280, 1280), 1).save(f'hero/registry-operation/{c}-{p}-{n}.png')
        OUT.append(dict(ep='tripo3d/h3.5/multiview-to-3d', input=dict(image_urls=[f'file:hero/registry-operation/{c}-{p}-{n}.png' for n in ('front', 'left', 'back')], face_limit=FACES[p], texture_quality='detailed', geometry_quality='detailed', texture=True, pbr=True), out=f'hero/registry-operation/raw-{c}-{p}', note=f'{c}, 3D model of the {p}', max=.65))
print(json.dumps(OUT))
