"""Blender helpers shared by forge.py and shot.py (python package bpy). Axes stay as in the game: Y up, she faces +Z, her left is +X."""
import os
import bpy, numpy as np
THREADS = int(os.environ.get('THREADS', 3))


def clear():
    bpy.ops.wm.read_factory_settings(use_empty=True); s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.device = 'CPU'; s.render.threads_mode = 'FIXED'; s.render.threads = THREADS; s.cycles.use_denoising = False; return s


def mesh(name, P, F, UV=None, N=None):
    """UV and N are per point, V counted from the top as in the game's files."""
    me = bpy.data.meshes.new(name); me.vertices.add(len(P)); me.vertices.foreach_set('co', np.asarray(P, 'f4').ravel()); k = len(F); me.loops.add(k * 3); me.loops.foreach_set('vertex_index', np.asarray(F, 'i4').ravel()); me.polygons.add(k); me.polygons.foreach_set('loop_start', np.arange(0, k * 3, 3, 'i4')); me.update(calc_edges=True)
    if UV is not None: l = me.uv_layers.new(name='UV'); q = np.asarray(UV, 'f4')[np.asarray(F).ravel()].copy(); q[:, 1] = 1 - q[:, 1]; l.uv.foreach_set('vector', q.ravel())
    me.polygons.foreach_set('use_smooth', np.ones(k, bool)); 
    if N is not None: me.normals_split_custom_set_from_vertices(np.asarray(N, 'f4'))
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); return o


def image(pil, name, data=False):
    p = f'/tmp/bl-{os.getpid()}-{name}.png'; pil.save(p, compress_level=1); im = bpy.data.images.load(p); im.pack(); os.remove(p)
    if data: im.colorspace_settings.name = 'Non-Color'
    return im


def paint(o, color=None, normal=None, rough=None, emit=False):
    """A material from pictures; emit shows the colour alone."""
    m = bpy.data.materials.new(o.name); m.use_nodes = True; t = m.node_tree; b = t.nodes['Principled BSDF']; b.inputs['Roughness'].default_value = .8; b.inputs['Specular IOR Level'].default_value = .2
    def tex(im): n = t.nodes.new('ShaderNodeTexImage'); n.image = im; return n
    if color: c = tex(color); t.links.new(c.outputs[0], b.inputs['Base Color'])
    if normal: n = tex(normal); q = t.nodes.new('ShaderNodeNormalMap'); t.links.new(n.outputs[0], q.inputs['Color']); t.links.new(q.outputs[0], b.inputs['Normal'])
    if emit: e = t.nodes.new('ShaderNodeEmission'); t.links.new((tex(rough) if rough else c).outputs[0], e.inputs[0]); t.links.new(e.outputs[0], t.nodes['Material Output'].inputs[0])
    o.data.materials.clear(); o.data.materials.append(m); return m


def shoot(out, views, size=(900, 1400), centre=(0, .5, 0), span=1.05, samples=12, grey=False):
    """Straight-on pictures, one beside the other. views: angles about Y in degrees, 0 is her front, 90 her left side."""
    from PIL import Image
    s = bpy.context.scene; s.cycles.samples = samples; s.cycles.max_bounces = 2; s.cycles.use_denoising = False; s.render.resolution_x, s.render.resolution_y = size; s.view_settings.view_transform = 'Standard'; w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.62, .64, .68, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .55
    c = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); s.collection.objects.link(c); s.camera = c; c.data.type = 'ORTHO'; c.data.ortho_scale = span * max(1, size[0] / size[1]); l = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN')); l.data.energy = 2.6; l.data.angle = .1; s.collection.objects.link(l); R = []
    from mathutils import Matrix, Vector
    for i, a in enumerate(views):
        t, e = (np.radians(a[0]), np.radians(a[1])) if isinstance(a, tuple) else (np.radians(a), 0); d = Vector((np.sin(t) * np.cos(e), np.sin(e), np.cos(t) * np.cos(e))); z = d.normalized(); x = Vector((0, 1, 0)).cross(z).normalized(); y = z.cross(x); M = Matrix((x, y, z)).transposed().to_4x4(); M.translation = Vector(centre) + d * 5; c.matrix_world = M; q = (d + x * -.7 + y * .8).normalized(); xx = Vector((0, 1, .01)).cross(q).normalized(); L = Matrix((xx, q.cross(xx), q)).transposed().to_4x4(); l.matrix_world = L
        s.render.filepath = f'/tmp/bl-{os.getpid()}-{i}.png'; bpy.ops.render.render(write_still=True); R.append(Image.open(s.render.filepath).convert('RGB').copy()); os.remove(s.render.filepath)
    W = Image.new('RGB', (sum(r.width for r in R), size[1])); x = 0
    for r in R: W.paste(r, (x, 0)); x += r.width
    W.save(out); bpy.data.objects.remove(c); bpy.data.objects.remove(l)
