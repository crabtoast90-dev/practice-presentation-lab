"""The training robot, and the first frame of the clips: her own 3D figure in her stance with the robot in front of her, from the locked side camera (Blender, Cycles).
python3 tools/swordswoman-video-fit/scene.py stance.json out.png combo|near [samples]      also writes public/swordswoman-video-fit/robot.glb"""
import json, math, os, sys, tempfile
import bpy, numpy as np
sys.path.insert(0, os.path.dirname(__file__))
from her import *
SRC, OUT, WHICH = sys.argv[1:4]; SAMPLES = int(sys.argv[4]) if len(sys.argv) > 4 else 48; CAM = CAMS[WHICH]
Z = lambda P: np.stack([P[..., 0], -P[..., 2], P[..., 1]], -1)     # three.js to Blender
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; rng = np.random.default_rng(4)
TMP = tempfile.mkdtemp()


def mat(name, color, rough=.5, metal=0.):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal; b.inputs['Base Color'].default_value = (*color, 1); return m


# joints of the robot, facing +z, metres, its left side
JR = dict(pelvis=(0, .97, 0), belly=(0, 1.08, 0), chest=(0, 1.24, 0), neck=(0, 1.535, -.005), head=(0, 1.60, .0), uarm=(.215, 1.465, -.005), farm=(.255, 1.175, -.01), hand=(.275, .915, .03), thigh=(.10, .925, 0), shin=(.112, .50, .005), foot=(.118, .085, -.02))
UP = dict(belly='pelvis', chest='belly', neck='chest', head='neck', uarm='chest', farm='uarm', hand='farm', thigh='pelvis', shin='thigh', foot='shin')


def robot():
    """A plain jointed training robot of smooth pale shells on dark joints. Every part turns about its own joint."""
    from scipy.interpolate import PchipInterpolator
    shell, dark, mark = mat('shell', (.40, .42, .445), .42), mat('joint', (.055, .06, .07), .5, .3), mat('mark', (.55, .10, .08), .5); V3 = lambda *v: np.array(v, float)

    def turned(a, b, prof, sx=1., sz=1., seg=36, rows=26, fwd=(0, 0, 1)):
        """A shell turned about a to b from a profile of (part of the way, radius), rounded at both ends."""
        a, b = V3(*a), V3(*b); d = b - a; L = np.linalg.norm(d); y = d / L; z = V3(*fwd); z = z - y * (z @ y); z /= np.linalg.norm(z); x = np.cross(y, z); h, r = np.array(prof, float).T; f = PchipInterpolator(h, r); u = .5 - .5 * np.cos(np.linspace(0, math.pi, rows)); q = h[0] + (h[-1] - h[0]) * u; cap = np.sqrt(np.clip(1 - np.clip(1 - np.minimum(q - h[0], h[-1] - q) * L / .028, 0, 1) ** 2, 0, 1)); R_ = f(q) * (.0 + 1. * cap); t = np.linspace(0, 2 * math.pi, seg, endpoint=False)
        P = (a + y * (q * L)[:, None])[:, None] + R_[:, None, None] * (np.cos(t)[None, :, None] * x * sx + np.sin(t)[None, :, None] * z * sz); F = [(i * seg + j, i * seg + (j + 1) % seg, (i + 1) * seg + (j + 1) % seg, (i + 1) * seg + j) for i in range(rows - 1) for j in range(seg)]; return P.reshape(-1, 3), F
    ball = lambda c, r, sx=1, sy=1, sz=1: turned(V3(*c) - (0, r * sy, 0), V3(*c) + (0, r * sy, 0), [(0, 0), (.06, .47), (.15, .71), (.3, .917), (.5, 1), (.7, .917), (.85, .71), (.94, .47), (1, 0)], r * sx, r * sz, 28, 18)
    obj = {}

    def add(name, at, bits):
        vs, fs, ms = [], [], []
        for (P, F), m in bits: n = sum(map(len, vs)); vs.append(Z(P - V3(*at))); fs += [tuple(n + i for i in f) for f in F]; ms += [m] * len(F)
        me = bpy.data.meshes.new(name); me.from_pydata(np.vstack(vs).tolist(), [], fs); [me.materials.append(m) for m in (shell, dark, mark)]; me.polygons.foreach_set('material_index', ms); me.update(); import bmesh; B = bmesh.new(); B.from_mesh(me); bmesh.ops.remove_doubles(B, verts=B.verts, dist=.0002); bmesh.ops.recalc_face_normals(B, faces=B.faces); B.to_mesh(me); B.free(); [setattr(p, 'use_smooth', True) for p in me.polygons]
        o = bpy.data.objects.new(name, me); S.collection.objects.link(o); obj[name] = (o, V3(*at))
    J = JR
    add('pelvis', J['pelvis'], [(turned((0, .87, 0), (0, 1.055, 0), [(0, .085), (.35, .145), (.75, .150), (1, .12)], 1.08, .80), 0), (ball((0, 1.07, 0), .088, 1.1, 1, .9), 1)])
    add('belly', J['belly'], [(turned((0, 1.075, 0), (0, 1.235, 0), [(0, .112), (.5, .122), (1, .116)], 1.06, .80), 0), (ball((0, 1.245, 0), .095, 1.1, .9, .9), 1)])
    add('chest', J['chest'], [(turned((0, 1.215, 0), (0, 1.53, -.005), [(0, .118), (.3, .158), (.65, .180), (.86, .158), (1, .075)], 1.10, .74), 0), (turned((0, 1.375, .105), (0, 1.375, .140), [(0, .046), (1, .046)], 1, 1, 32, 8, (0, 1, 0)), 2)])
    add('neck', J['neck'], [(turned((0, 1.505, -.005), (0, 1.62, 0), [(0, .048), (1, .044)]), 1)])
    add('head', J['head'], [(turned((0, 1.575, .008), (0, 1.825, .0), [(0, .052), (.25, .083), (.6, .097), (.85, .078), (1, .035)], .92, 1.08), 0), (turned((0, 1.700, .014), (0, 1.732, .014), [(0, .0905), (1, .0905)], 1.06, 1.24, 36, 8), 1)])
    for s, k in (('L', 1), ('R', -1)):
        j = lambda n: tuple(V3(*J[n]) * (k, 1, 1)); m = lambda a, b, u: V3(*a) * (1 - u) + V3(*b) * u
        add('uarm' + s, j('uarm'), [(ball(j('uarm'), .060), 1), (turned(m(j('uarm'), j('farm'), -.14), m(j('uarm'), j('farm'), .88), [(0, .046), (.2, .067), (.55, .054), (1, .043)]), 0), (ball(j('farm'), .041), 1)])
        add('farm' + s, j('farm'), [(turned(m(j('farm'), j('hand'), .12), m(j('farm'), j('hand'), .93), [(0, .042), (.3, .050), (1, .033)]), 0), (ball(j('hand'), .029), 1)])
        h = V3(*j('hand')); add('hand' + s, j('hand'), [(turned(h + (0, -.02, .0), h + (k * .002, -.175, .012), [(0, .030), (.35, .042), (.75, .040), (1, .026)], .55, 1.05), 0)])
        add('thigh' + s, j('thigh'), [(ball(j('thigh'), .078), 1), (turned(m(j('thigh'), j('shin'), .02), m(j('thigh'), j('shin'), .90), [(0, .072), (.2, .088), (.6, .072), (1, .054)]), 0), (ball(j('shin'), .053), 1)])
        add('shin' + s, j('shin'), [(turned(m(j('shin'), j('foot'), .08), m(j('shin'), j('foot'), .93), [(0, .052), (.28, .062), (.7, .046), (1, .036)]), 0), (ball(j('foot'), .038), 1)])
        f = V3(*j('foot')); add('foot' + s, j('foot'), [(turned((f[0], .040, -.085), (f[0], .034, .175), [(0, .036), (.25, .044), (.65, .046), (1, .036)], 1.0, .84, 32, 20, (0, 1, 0)), 0)])
    for n, (o, at) in obj.items():
        side = n[-1] if n[-1] in 'LR' else ''; b = n[:-1] if side else n; u = UP.get(b)
        if u: u = u + side if u + side in obj else u; o.parent = obj[u][0]; o.location = Z(at - obj[u][1])
        else: o.location = Z(at)
    return obj


RB = robot(); root = bpy.data.objects.new('robot', None); S.collection.objects.link(root); RB['pelvis'][0].parent = root; bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in [root] + [o for o, _ in RB.values()]]
bpy.ops.export_scene.gltf(filepath='public/swordswoman-video-fit/robot.glb', export_format='GLB', use_selection=True, export_yup=True)
json.dump(JR, open('hero/swordswoman-video-fit/robot-joints.json', 'w'))
root.location = Z(np.array((0, 0, ROBOT[WHICH]), float)); root.rotation_euler = (0, 0, math.pi)

# ---- her
def mesh(name, p, P, m):
    me = bpy.data.meshes.new(name); me.from_pydata(Z(P).tolist(), [], p['F'].tolist()); u = me.uv_layers.new(); uv = p['UV'].copy(); uv[:, 1] = 1 - uv[:, 1]; idx = np.empty(len(me.loops), int); me.loops.foreach_get('vertex_index', idx); u.data.foreach_set('uv', uv[idx].astype(np.float32).ravel())
    # seams were cut for the texture: join them for the shading only
    me.materials.append(m); o = bpy.data.objects.new(name, me); S.collection.objects.link(o); bpy.context.view_layer.objects.active = o; w = o.modifiers.new('w', 'WELD'); w.merge_threshold = .00008
    for q in me.polygons: q.use_smooth = True
    return o


def herm(n, rough=1., cloth=False):
    m = bpy.data.materials.new(n); m.use_nodes = True; t = m.node_tree; b = t.nodes['Principled BSDF']; L = t.links; tex = lambda f, data: (lambda q: (setattr(q, 'image', bpy.data.images.load(os.path.abspath(f'public/swordswoman/{n}-{f}.webp'))), setattr(q.image.colorspace_settings, 'name', 'Non-Color') if data else None, q)[-1])(t.nodes.new('ShaderNodeTexImage'))
    L.new(tex('color', 0).outputs['Color'], b.inputs['Base Color']); s = t.nodes.new('ShaderNodeSeparateColor'); L.new(tex('orm', 1).outputs['Color'], s.inputs[0]); k = t.nodes.new('ShaderNodeMath'); k.operation = 'MULTIPLY'; k.use_clamp = True; k.inputs[1].default_value = rough; L.new(s.outputs[1], k.inputs[0]); L.new(k.outputs[0], b.inputs['Roughness'])
    if not cloth: L.new(s.outputs[2], b.inputs['Metallic'])
    nm = t.nodes.new('ShaderNodeNormalMap'); nm.inputs['Strength'].default_value = .8; L.new(tex('normal', 1).outputs['Color'], nm.inputs['Color']); L.new(nm.outputs['Normal'], b.inputs['Normal']); return m


J = json.load(open(SRC)); f = J['frames'][0]; pos, rot = np.array(f['pos']), np.array(f['rot'])
import struct
cj = json.load(open('public/swordswoman/cloak.json')); C = np.frombuffer(open('public/swordswoman/cloak.bin', 'rb').read(), '<i2').reshape(-1, cj['n'], 7)[cj['index']['stance'][0]].astype(float); cq = C[:, 3:]; cq = cq / np.linalg.norm(cq, axis=1, keepdims=True)
mesh('body', PARTS['body'], skin(PARTS['body'], REST, pos, rot), herm('body')); mesh('head', PARTS['head'], skin(PARTS['head'], REST, pos, rot), herm('head', 1.4, True)); mesh('cloak', PARTS['cloak'], skin(PARTS['cloak'], NET, C[:, :3] * 1e-4, cq), herm('cloak', 1.2, True))
sw = np.array(f['sword']); mesh('sword', PARTS['sword'], stiff(PARTS['sword'], sw[:3], sw[3:]), herm('sword')); fm = herm('fist', 1, True)
for k, s in enumerate('LR'): h = np.array(f['hands'][k]); p = dict(PARTS['fist']); q = stiff(p, h[:3], h[3:], s == 'L'); p['F'] = p['F'][:, ::-1] if s == 'L' else p['F']; mesh('fist' + s, p, q, fm)

# ---- a plain grey room, soft light, the locked camera
g = mat('room', (.30, .31, .335), 1.)
n = 24; pts = [(-9, 0)] + [(5.2 + 3 * math.sin(a), 3 - 3 * math.cos(a)) for a in np.linspace(0, math.pi / 2, n)] + [(8.2, 9)]; vs = [(x, y_, z) for x, z in pts for y_ in (-14, 14)]; me = bpy.data.meshes.new('room'); me.from_pydata(vs, [], [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(len(pts) - 1)]); [setattr(p, 'use_smooth', True) for p in me.polygons]; me.materials.append(g); S.collection.objects.link(bpy.data.objects.new('room', me))
def lamp(at, to, size, power, col):
    l = bpy.data.lights.new('l', 'AREA'); l.size = size; l.energy = power; l.color = col; o = bpy.data.objects.new('l', l); S.collection.objects.link(o); a, b = (Z(np.array(v, float)) for v in (at, to)); from mathutils import Vector; o.location = a; o.rotation_euler = Vector(b - a).to_track_quat('-Z', 'Y').to_euler()
lamp((-4.5, 5.2, 3.6), (0, 1, .6), 2.6, 620, (1, .96, .9)); lamp((-5, 2.6, -3.8), (0, 1, .4), 3, 260, (.86, .93, 1)); lamp((3, 4, -2.5), (0, 1.2, .3), 2, 300, (.9, .95, 1))
W = bpy.data.worlds.new('w'); S.world = W; W.use_nodes = True; W.node_tree.nodes['Background'].inputs[0].default_value = (.75, .8, .88, 1); W.node_tree.nodes['Background'].inputs[1].default_value = .55
c = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', c); S.collection.objects.link(co); S.camera = co; M, a = look(CAM); from mathutils import Matrix; B = np.eye(4); B[:3, :3] = np.stack([Z(M[0]), Z(M[1]), Z(M[2])], 1); B[:3, 3] = Z(a); co.matrix_world = Matrix(B.tolist()); c.sensor_fit = 'VERTICAL'; c.angle = math.radians(CAM['fov'])
S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'; S.cycles.samples = SAMPLES; S.cycles.use_denoising = True; S.cycles.max_bounces = 5; S.render.resolution_x, S.render.resolution_y = 1920, 1080; S.view_settings.view_transform = 'AgX'; S.view_settings.look = 'AgX - Medium High Contrast'; S.render.filepath = os.path.abspath(OUT); S.render.image_settings.file_format = 'PNG'; bpy.ops.render.render(write_still=True)
