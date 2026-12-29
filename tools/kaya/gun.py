"""Her short submachine gun, a piece of its own. Game axes: grip at zero, Y up the grip, +Z along the barrel; the rig's units.
   python3 tools/kaya/gun.py <work> [picture.png]      writes <work>/part-gun.npz (points, triangles, colours)"""
import bpy, os, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pic
BLACK, STEEL, WORN, GRIP = (.085, .092, .105), (.150, .160, .178), (.34, .36, .39), (.060, .062, .070)


def build():
    pic.fresh(); out = []
    def done(o, col, bev=.0022, seg=2):
        if bev: m = o.modifiers.new('b', 'BEVEL'); m.width = bev; m.segments = seg; m.limit_method = 'ANGLE'
        bpy.context.view_layer.update(); q = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).data; M = np.array(o.matrix_world); V = np.array([v.co for v in q.vertices]) @ M[:3, :3].T + M[:3, 3]; q.calc_loop_triangles(); T = np.array([t.vertices[:] for t in q.loop_triangles]); out.append((V, T, np.tile(col, (len(V), 1)))); bpy.data.objects.remove(o)
    def shape(P, w, col, x=0, bev=.0022): # a side outline (z, y) given a width
        P = np.array(P, float); n = len(P); V = [(x - w / 2, y, z) for z, y in P] + [(x + w / 2, y, z) for z, y in P]; a = sum(P[i][0] * P[(i + 1) % n][1] - P[(i + 1) % n][0] * P[i][1] for i in range(n)); r = list(range(n)); F = [r if a > 0 else r[::-1], [i + n for i in (r[::-1] if a > 0 else r)]] + [([i, i + n, (i + 1) % n + n, (i + 1) % n] if a > 0 else [i, (i + 1) % n, (i + 1) % n + n, i + n]) for i in range(n)]
        me = bpy.data.meshes.new('s'); me.from_pydata(V, [], F); o = bpy.data.objects.new('s', me); bpy.context.collection.objects.link(o); done(o, col, bev)
    def tube(z0, z1, r, col, y=.080, x=0, n=16, bev=.001): bpy.ops.mesh.primitive_cylinder_add(vertices=n, radius=r, depth=z1 - z0, location=(x, y, (z0 + z1) / 2)); done(bpy.context.object, col, bev, 1)
    box = lambda z0, z1, y0, y1, w, col, x=0, bev=.0022: shape([(z0, y0), (z1, y0), (z1, y1), (z0, y1)], w, col, x, bev)
    # receiver: upper and lower
    shape([(-.105, .062), (.225, .062), (.225, .098), (.215, .108), (-.095, .108), (-.105, .098)], .046, BLACK); shape([(-.098, .066), (-.098, .046), (-.030, .034), (.095, .034), (.100, .020), (.160, .020), (.165, .040), (.200, .048), (.200, .066)], .040, STEEL)
    shape([(-.028, .038), (-.050, -.070), (-.044, -.082), (-.006, -.082), (.002, -.074), (.020, .038)], .034, GRIP, bev=.006)
    for i in range(6): box(-.043 + i * .0036, -.008 + i * .0036, -.066 + i * .016, -.061 + i * .016, .0365, BLACK, bev=.001)
    # trigger and its guard
    shape([(.022, .036), (.026, .006), (.036, -.003), (.074, -.003), (.084, .006), (.090, .022), (.096, .022), (.090, .002), (.077, -.010), (.033, -.010), (.019, .001), (.014, .036)], .012, STEEL, bev=.001); shape([(.046, .036), (.050, .016), (.046, .004), (.052, .004), (.058, .016), (.056, .036)], .007, WORN, bev=.001)
    # the long straight magazine ahead of the grip
    shape([(.106, .026), (.090, -.150), (.132, -.154), (.150, .026)], .027, BLACK, bev=.003); shape([(.087, -.146), (.086, -.160), (.137, -.165), (.138, -.150)], .031, STEEL)
    for i in range(4): shape([(.1055 - i * .0032, .008 - i * .036), (.1035 - i * .0032, -.013 - i * .036), (.1435 - i * .004, -.013 - i * .036), (.1455 - i * .004, .008 - i * .036)], .0295, STEEL, bev=.001)
    # handguard with slots, barrel and muzzle
    shape([(.222, .056), (.330, .060), (.334, .066), (.334, .098), (.326, .106), (.222, .108)], .042, GRIP, bev=.004)
    for i in range(4): box(.236 + i * .023, .250 + i * .023, .076, .090, .0435, BLACK, bev=.001)
    tube(.330, .392, .0105, WORN); tube(.385, .448, .0160, BLACK); [box(.394 + i * .014, .400 + i * .014, .072, .088, .0335, STEEL, bev=.0005) for i in range(4)]
    # rail, sights, bolt handle, port
    box(-.090, .322, .107, .113, .020, BLACK, bev=.001)
    for i in range(20): box(-.086 + i * .0205, -.075 + i * .0205, .112, .1175, .021, STEEL, bev=.0008)
    shape([(-.080, .116), (-.080, .146), (-.074, .150), (-.066, .150), (-.056, .116)], .020, BLACK); shape([(.290, .116), (.296, .146), (.304, .146), (.314, .116)], .014, BLACK); shape([(.040, .116), (.044, .126), (.050, .130), (.050, .158), (.056, .162), (.098, .162), (.104, .158), (.104, .130), (.110, .126), (.114, .116)], .034, BLACK, bev=.004); shape([(.1035, .133), (.1055, .133), (.1055, .157), (.1035, .157)], .024, (.30, .55, .62), bev=0)
    box(.170, .184, .086, .094, .030, WORN, x=.032); box(.050, .112, .078, .096, .003, WORN, x=-.0235, bev=.0005); box(-.004, .012, .046, .054, .046, WORN)
    # the skeleton stock, opened out
    for x in (-.017, .017): tube(-.262, -.100, .0052, STEEL, y=.092, x=x, n=10)
    shape([(-.262, .104), (-.276, .104), (-.288, -.016), (-.280, -.024), (-.268, -.020)], .040, BLACK, bev=.004); shape([(-.270, .000), (-.262, -.006), (-.104, .052), (-.104, .062)], .010, STEEL, bev=.002)
    V, T, C, o = [], [], [], 0
    for v, t, c in out: V.append(v); T.append(t + o); C.append(c); o += len(v)
    return np.vstack(V), np.vstack(T), np.vstack(C)


if __name__ == '__main__':
    V, T, C = build(); np.savez_compressed(sys.argv[1] + '/part-gun.npz', V=V, T=T, C=C); print('gun', len(V), 'points', len(T), 'triangles')
    if len(sys.argv) > 2: pic.fresh(); pic.add('gun', V[:, [0, 2, 1]] * [1, 1, 1], T[:, ::-1], vcol=C, rough=.4, smooth=False); pic.shot(sys.argv[2], (0, .08, .02), 2.4, 60, 15, (900, 560), 100, 32)
