# Walk map for world.html from the posed depth views: floor height and walls on a grid (Atlas units).
#   python3 tools/atlas-walkmap.py <task folder> [<task folder>...] [--out=public/world/walk.json] [--box=x0,x1,z0,z1] [--seed=x,z] [--preview=<png>]
#   --box: the area mapped (Atlas units, default the courtyard's); --seed: a point inside the walkable area (default the courtyard's centre)
#   --ground: floor height in Atlas units (default 0); --scale: metres per Atlas unit (default the courtyard's 2.02). Heights and the grid follow these, so
#   the courtyard map comes out as before. Ground more than 0.3 m below the floor (water, ditches) is not walkable.
import json, sys
import numpy as np
from scipy import ndimage as nd
import atlas_cam as C
opt = dict(a[2:].split('=', 1) for a in sys.argv[1:] if a.startswith('--')); dirs = [a for a in sys.argv[1:] if not a.startswith('--')]
prev = [opt['preview']] if 'preview' in opt else []
X0, X1, Z0, Z1 = map(float, opt.get('box', '-7,7,-13,8').split(','))
G, M = float(opt.get('ground', 0)), float(opt.get('scale', 2.02)); U = 2.02 / M   # U: one courtyard unit in this scene's units
CELL = round(.1 * U, 3)
SX, SZ = map(float, opt.get('seed', '0,-5.1').split(','))
W, H = round((X1 - X0) / CELL), round((Z1 - Z0) / CELL)
pts = []
for d in dirs:
    r = json.load(open(d + '/operation.json'))['response']['frames']
    for f in r:
        dep = C.depth(d + '/' + f['depth']['depthAsset']['file']); p = C.points(f['camera'], dep, 2).reshape(-1, 3); pts.append(p[np.isfinite(p).all(1)])
P = np.concatenate(pts); ix, iz = ((P[:, 0] - X0) / CELL).astype(int), ((P[:, 2] - Z0) / CELL).astype(int)
ok = (ix >= 0) & (ix < W) & (iz >= 0) & (iz < H); P, k = P[ok], (iz * W + ix)[ok]
low = P[:, 1] < G + .25 * U; n_low = np.bincount(k[low], minlength=W * H); s = np.bincount(k[low], P[low, 1], minlength=W * H)
floor = np.where(n_low > 4, s / np.maximum(n_low, 1), np.nan).reshape(H, W)
body = np.bincount(k[(P[:, 1] > G + .3 * U) & (P[:, 1] < G + 1.0 * U)], minlength=W * H).reshape(H, W)   # anything between shin and head height is a wall or rock
wall = body > 12
wall |= floor < G - .3 / M   # water and ditches
known = ~np.isnan(floor)
idx = nd.distance_transform_edt(~known, return_distances=False, return_indices=True); fill = nd.gaussian_filter(nd.median_filter(floor[tuple(idx)], 5), 1.2)
free = nd.binary_fill_holes(nd.binary_closing(known, iterations=3) | wall) & ~nd.binary_dilation(wall, iterations=2)   # keep a body's width off the walls
lab, _ = nd.label(free); mid = lab[round((SZ - Z0) / CELL), round((SX - X0) / CELL)]; free = lab == mid
print('walkable area (units^2)', free.sum() * CELL**2, 'x', X0 + np.where(free.any(0))[0][[0, -1]] * CELL, 'z', Z0 + np.where(free.any(1))[0][[0, -1]] * CELL, 'floor height range', fill[free].min(), fill[free].max())
json.dump({'x0': X0, 'z0': Z0, 'cell': CELL, 'w': W, 'h': H, 'free': ''.join('1' if v else '0' for v in free.ravel()), 'y': [round(float(v), 3) for v in fill.ravel()]}, open(opt.get('out', 'public/world/walk.json'), 'w'), separators=(',', ':'))
if prev:
    from PIL import Image
    im = np.zeros((H, W, 3), np.uint8); im[known] = (70, 70, 90); im[free] = (90, 200, 90); im[wall] = (200, 90, 60); Image.fromarray(im).resize((W * 5, H * 5), 0).save(prev[0])
