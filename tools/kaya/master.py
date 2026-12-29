"""The full-detail Kaya as one Blender file: every part its own object, weights to the fight's joints on it. python3 tools/kaya/master.py <work>"""
import bpy, os, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import look
from body import *
b = look.scene(sys.argv[1], 1.); w = sys.argv[1]; n = 0; bpy.data.objects.remove(bpy.data.objects['skin'])
P = {k: np.load(f'{w}/part-{k}.npz') for k in ('trousers', 'top', 'gloves', 'boots')}; keep = look.shown(b, P); f = keep[b.F].all(1) & (b.g('body') > 0)[b.F].all(1); u, i = np.unique(b.F[f], return_inverse=True); V, q, _ = subdivide(b.V[u], i.reshape(-1, 4), 2); W, = borrow(V, b.V, tris(b.F[(b.g('body') > 0)[b.F].all(1)]), b.W)[0]; W0 = {'skin': W}; look.pic.add('skin', V, tris(q), (.55, .34, .24), .5)
g = np.load(w + '/part-gun.npz'); look.pic.add('gun (own piece, game axes)', g['V'], g['T'], vcol=g['C']); bpy.data.objects['gun (own piece, game axes)'].location = (1, 0, 1)
for o in bpy.data.objects:
    if o.type != 'MESH': continue
    n += len(o.data.polygons); W = W0.get(o.name)
    if W is None and os.path.exists(f'{w}/part-{o.name}.npz'): W = np.load(f'{w}/part-{o.name}.npz')['W']
    if W is None or len(W) != len(o.data.vertices): continue
    for j, k in enumerate(BONES):
        m = np.where(W[:, j] > .004)[0]
        if len(m):
            vg = o.vertex_groups.new(name=k); r = np.round(W[m, j], 2)
            for x in np.unique(r): vg.add(m[r == x].tolist(), float(x), 'REPLACE')
os.makedirs('hero/figure-test-kaya', exist_ok=True); p = os.path.abspath('hero/figure-test-kaya/kaya-master.blend'); bpy.ops.wm.save_as_mainfile(filepath=p, compress=True); print(n, 'triangles', os.path.getsize(p) // 1024, 'KB')
