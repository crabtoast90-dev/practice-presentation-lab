"""Head against body, from a side-on picture without her hair. python3 tools/kaya/measure.py <work> <out.png>"""
import bpy, os, sys
import numpy as np
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import look
b = look.scene(sys.argv[1]); [bpy.data.objects.remove(bpy.data.objects[n]) for n in ('hair', 'eyes')]; look.pic.shot(sys.argv[2], (0, 0, .95), 5, 90, 0, (700, 1000), 50, 8, .35, 2.0)
I = Image.open(sys.argv[2]).convert('RGB'); A = np.asarray(I).astype(int); bg = A[3, 3]; m = np.abs(A - bg).sum(2) > 24; r = np.where(m[:, 150:].any(1))[0]; top, floor = r[0], r[-1]
# the chin: below the lips, the lowest row in which the outline still stands clear in front of the throat
front = np.array([np.where(m[y])[0].min() if m[y].any() else 999 for y in range(1000)]); h = floor - top; rows = np.arange(top + int(h * .11), top + int(h * .19)); step = np.diff(front[rows]); chin = rows[int(np.argmax(step))]
print('height', h + 1, 'px, head', chin - top + 1, 'px: one part in', round((h + 1) / (chin - top + 1), 2)); d = ImageDraw.Draw(I); [d.line([(0, y), (700, y)], (230, 40, 40)) for y in (top, chin, floor)]; I.save(sys.argv[2])
