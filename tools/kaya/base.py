"""Step 1 and 2a: the free body-making tool (MPFB, from GitHub) gives Kaya's plain body, shaped by its own sliders.
   python3 tools/kaya/base.py <folder with the mpfb2 checkout> <work folder>
Writes <work>/base.npz: points, faces, picture layout, named groups, joint places and weights of the 53-joint game skeleton. Nothing is drawn: she has no clothes yet."""
import bpy, os, shutil, sys, time
import numpy as np
src, out = sys.argv[1:3]; t0 = time.time()
d = bpy.utils.user_resource('EXTENSIONS', path='user_default', create=True)
if not os.path.exists(d + '/mpfb'): shutil.copytree(src + '/src/mpfb', d + '/mpfb')
bpy.ops.preferences.addon_enable(module='bl_ext.user_default.mpfb')
from bl_ext.user_default.mpfb.services.humanservice import HumanService
from bl_ext.user_default.mpfb.services.targetservice import TargetService
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.preferences.addon_enable(module='bl_ext.user_default.mpfb')
# an athletic woman of about thirty; every number is one of the tool's own sliders, 0 to 1
MACRO = dict(gender=0.0, age=0.56, muscle=0.74, weight=0.44, proportions=0.70, height=0.60, cupsize=0.52, firmness=0.75, race=dict(asian=.15, caucasian=.85, african=0.))
SHAPE = {'torso/torso-scale-vert-incr': .25, 'arms/measure-lowerarm-length-incr': .6, 'head/head-oval': .35, 'head/head-invertedtriangular': .35, 'chin/chin-jaw-drop-decr': .25, 'chin/chin-width-decr': .35, 'chin/chin-prominent-incr': .10, 'cheek/{s}-cheek-bones-incr': .45, 'cheek/{s}-cheek-volume-decr': .5,
         'eyes/{s}-eye-scale-incr': .55, 'eyes/{s}-eye-corner1-up': .15, 'nose/nose-scale-horiz-decr': .30, 'nose/nose-point-width-decr': .25, 'mouth/mouth-lowerlip-volume-incr': .4, 'mouth/mouth-upperlip-volume-incr': .35,
         'arms/{s}-upperarm-shoulder-muscle-incr': .30, 'arms/{s}-upperarm-muscle-incr': .15}
o = HumanService.create_human(mask_helpers=False, detailed_helpers=True, extra_vertex_groups=True, feet_on_ground=True, scale=0.1, macro_detail_dict=MACRO)
T = src + '/src/mpfb/data/targets/'
for k, w in SHAPE.items():
    for s in ('l', 'r') if '{s}' in k else ('',):
        p = T + k.format(s=s) + '.target.gz'
        if os.path.exists(p): TargetService.load_target(o, p, weight=w)
        else: print('no slider', p, [f for f in os.listdir(os.path.dirname(p)) if k.split('/')[1].format(s=s).split('-')[1] in f][:12])
rig = HumanService.add_builtin_rig(o, 'game_engine')
dg = bpy.context.evaluated_depsgraph_get(); o.modifiers.foreach_set('show_viewport', [False] * len(o.modifiers)); dg.update(); m = o.evaluated_get(dg).to_mesh()
V = np.array([v.co for v in m.vertices]); F = [list(p.vertices) for p in m.polygons]; uv = np.array([l.uv for l in m.uv_layers[0].data]); names = [g.name for g in o.vertex_groups]
G = np.zeros((len(V), len(names)), np.float32)
for v in m.vertices:
    for g in v.groups: G[v.index, g.group] = g.weight
V = np.array([o.matrix_world @ v.co for v in m.vertices]); J = {b.name: [list(rig.matrix_world @ b.head_local), list(rig.matrix_world @ b.tail_local)] for b in rig.data.bones}
np.savez_compressed(out + '/base.npz', V=V, F=np.array(F), uv=uv, G=G, names=np.array(names), joints=np.array(list(J)), J=np.array(list(J.values())))
B = V[G[:, names.index('body')] > 0]; H = np.ptp(B[:, 2]); print('height', round(H, 3), 'points', len(B), 'seconds', round(time.time() - t0, 1), 'Blender', bpy.app.version_string)
for n in ('pelvis', 'spine_01', 'spine_02', 'spine_03', 'neck_01', 'head', 'clavicle_l', 'upperarm_l', 'lowerarm_l', 'hand_l', 'thigh_l', 'calf_l', 'foot_l', 'ball_l'): print(n, np.round((np.array(J[n][0]) - [0, 0, B[:, 2].min()]) / 1, 3), round((J[n][0][2] - B[:, 2].min()) / H, 3))
