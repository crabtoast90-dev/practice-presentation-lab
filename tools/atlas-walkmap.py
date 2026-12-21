# Walk map for world.html from the posed depth views: floor height and walls on a grid (Atlas units).
#   python3 tools/atlas-walkmap.py <task folder> [<task folder>...]  -> public/world/walk.json + a preview picture (last argument --preview=<png>)
import json, sys
import numpy as np
from scipy import ndimage as nd
import atlas_cam as C
prev = [a[10:] for a in sys.argv[1:] if a.startswith('--preview=')]; dirs = [a for a in sys.argv[1:] if not a.startswith('--')]
X0, X1, Z0, Z1, CELL = -7.0, 7.0, -13.0, 8.0, .1
W, H = round((X1 - X0) / CELL), round((Z1 - Z0) / CELL)
pts = []
for d in dirs:
    r = json.load(open(d + '/operation.json'))['response']['frames']
    for f in r:
        dep = C.depth(d + '/' + f['depth']['depthAsset']['file']); p = C.points(f['camera'], dep, 2).reshape(-1, 3); pts.append(p[np.isfinite(p).all(1)])
P = np.concatenate(pts); ix, iz = ((P[:, 0] - X0) / CELL).astype(int), ((P[:, 2] - Z0) / CELL).astype(int)
ok = (ix >= 0) & (ix < W) & (iz >= 0) & (iz < H); P, k = P[ok], (iz * W + ix)[ok]
low = P[:, 1] < .25; n_low = np.bincount(k[low], minlength=W * H); s = np.bincount(k[low], P[low, 1], minlength=W * H)
floor = np.where(n_low > 4, s / np.maximum(n_low, 1), np.nan).reshape(H, W)
body = np.bincount(k[(P[:, 1] > .3) & (P[:, 1] < 1.0)], minlength=W * H).reshape(H, W)   # anything between shin and head height is a wall or rock
wall = body > 12
known = ~np.isnan(floor)
idx = nd.distance_transform_edt(~known, return_distances=False, return_indices=True); fill = nd.gaussian_filter(nd.median_filter(floor[tuple(idx)], 5), 1.2)
free = nd.binary_fill_holes(nd.binary_closing(known, iterations=3) | wall) & ~nd.binary_dilation(wall, iterations=2)   # keep a body's width off the walls
lab, _ = nd.label(free); mid = lab[round((-5.1 - Z0) / CELL), round((0 - X0) / CELL)]; free = lab == mid
print('walkable area (units^2)', free.sum() * CELL**2, 'x', X0 + np.where(free.any(0))[0][[0, -1]] * CELL, 'z', Z0 + np.where(free.any(1))[0][[0, -1]] * CELL, 'floor height range', fill[free].min(), fill[free].max())
json.dump({'x0': X0, 'z0': Z0, 'cell': CELL, 'w': W, 'h': H, 'free': ''.join('1' if v else '0' for v in free.ravel()), 'y': [round(float(v), 3) for v in fill.ravel()]}, open('public/world/walk.json', 'w'), separators=(',', ':'))
if prev:
    from PIL import Image
    im = np.zeros((H, W, 3), np.uint8); im[known] = (70, 70, 90); im[free] = (90, 200, 90); im[wall] = (200, 90, 60); Image.fromarray(im).resize((W * 5, H * 5), 0).save(prev[0])
