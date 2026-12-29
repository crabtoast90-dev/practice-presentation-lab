"""Pictures of meshes given as arrays: a small studio in Blender's quality renderer, no graphics card needed."""
import bpy, math
import numpy as np
from mathutils import Vector


def fresh(): bpy.ops.wm.read_factory_settings(use_empty=True)


def add(name, V, F, color=(.5, .5, .5), rough=.6, smooth=True, vcol=None, img=None, uv=None, metal=0):
    me = bpy.data.meshes.new(name); me.from_pydata(np.asarray(V).tolist(), [], [list(map(int, f)) for f in F]); me.update()
    if smooth: me.shade_smooth()
    o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o); m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*color, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    if vcol is not None:
        a = me.color_attributes.new('c', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.c_[vcol, np.ones(len(vcol))].astype(np.float32).ravel()); n = m.node_tree.nodes.new('ShaderNodeVertexColor'); n.layer_name = 'c'; m.node_tree.links.new(n.outputs['Color'], b.inputs['Base Color'])
    if img is not None:
        l = me.uv_layers.new(name='uv'); l.data.foreach_set('uv', np.asarray(uv, np.float32).ravel()); n = m.node_tree.nodes.new('ShaderNodeTexImage'); n.image = bpy.data.images.load(img, check_existing=False); m.node_tree.links.new(n.outputs['Color'], b.inputs['Base Color'])
    me.materials.append(m); return o


def shot(path, at, dist, yaw=0, pitch=5, size=(700, 700), lens=60, samples=24, bg=.35, ortho=None):
    """yaw 0 looks at her face, 90 at her left side."""
    S = bpy.context.scene; S.render.engine = 'CYCLES'; S.cycles.samples = samples; S.cycles.use_denoising = True; S.cycles.device = 'CPU'; S.render.resolution_x, S.render.resolution_y = size; S.view_settings.view_transform = 'Standard'
    if not S.world: S.world = bpy.data.worlds.new('w')
    S.world.use_nodes = True; S.world.node_tree.nodes['Background'].inputs[0].default_value = (bg, bg, bg * 1.05, 1)
    if not S.camera:
        c = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); bpy.context.collection.objects.link(c); S.camera = c
        for i, (p, e, s, col) in enumerate((((-2.2, -3, 3.4), 180, 1.2, (1, .97, .92)), ((3, -1.5, 2.2), 60, 2, (.8, .9, 1)), ((.5, 3, 3), 130, 1.2, (.85, .92, 1)))):
            l = bpy.data.lights.new(f'l{i}', 'AREA'); l.energy = e; l.size = s; l.color = col; q = bpy.data.objects.new(f'l{i}', l); q.location = p; q.rotation_euler = (Vector((0, 0, 1.2)) - Vector(p)).to_track_quat('-Z', 'Y').to_euler(); bpy.context.collection.objects.link(q)
    c = S.camera; a, b = math.radians(yaw), math.radians(pitch); d = Vector((math.sin(a) * math.cos(b), -math.cos(a) * math.cos(b), math.sin(b))); c.location = Vector(at) + d * dist; c.rotation_euler = (-d).to_track_quat('-Z', 'Y').to_euler(); c.data.lens = lens; c.data.type = 'ORTHO' if ortho else 'PERSP'
    if ortho: c.data.ortho_scale = ortho
    S.render.filepath = path; bpy.ops.render.render(write_still=True)
