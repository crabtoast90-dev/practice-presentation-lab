"""Plain clay pictures of the head alone, to judge the face's shape.  python3 tools/kaya/facelook.py <work>"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, pic
from PIL import Image
w = sys.argv[1]; d = np.load(w + '/base.npz'); V, F, G, N = d['V'], d['F'], d['G'], list(d['names']); g = lambda n: G[:, N.index(n)] > .5
V[:, 2] -= V[g('body'), 2].min(); neck = d['J'][list(d['joints']).index('neck_01')][0][2]
pic.fresh(); keep = g('body') & (V[:, 2] > neck - .02) & (abs(V[:, 0]) < .14); f = F[keep[F].all(1)]; pic.add('skin', V, f, (.62, .46, .38))
for s in 'lr': f = F[g(f'helper-{s}-eye')[F].all(1)]; pic.add('eye' + s, V, f, (.7, .75, .7), .2)
im = []
for y in (0, 40, 90): p = f'{w}/f{y}.png'; pic.shot(p, (0, -.03, neck + .13), 1.0, y, 3, (560, 640), 85); im.append(Image.open(p))
W = Image.new('RGB', (1680, 640)); [W.paste(i, (560 * k, 0)) for k, i in enumerate(im)]; W.save(w + '/face.png')
c = V[g('body') & (abs(V[:, 0]) < .012) & (V[:, 2] > neck)]; top = V[g('body'), 2].max(); front = c[c[:, 1] < c[:, 1].min() + .045]; print('crown', top, 'lowest front point of the chin', front[:, 2].min(), 'height / head', top / (top - front[:, 2].min()))
