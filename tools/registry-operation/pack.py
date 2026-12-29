# Web copies of the operation's pictures: the meetings, the faces, the ace's strip.   python3 -I tools/registry-operation/pack.py   Full quality goes to art-library/registry-operation/
from PIL import Image, ImageEnhance
import os, colorsys
H, P, A = 'hero/registry-operation/', 'public/registry-operation/', 'art-library/registry-operation/'
for d in ('art', 'face'): os.makedirs(P + d, exist_ok=True)
os.makedirs(A, exist_ok=True)
for n in ('imani', 'imani-warm', 'imani-hurt', 'teddy', 'teddy-warm', 'teddy-hurt', 'voss'):
    f = H + n + '.png'
    im = Image.open(f if os.path.exists(f) else A + n + '.webp').convert('RGB'); im.save(A + n + '.webp', quality=95, method=6); im.resize((1760, 990), Image.LANCZOS).save(P + f'art/{n}.webp', quality=84, method=6)
box = {'imani': (1720, 60, 2240, 580), 'teddy': (1520, 40, 2060, 580), 'voss': (1290, 30, 1810, 550)}
for n, b in box.items(): Image.open(A + n + '.webp').convert('RGB').crop(b).resize((192, 192), Image.LANCZOS).save(P + f'face/{n}.webp', quality=88)
im = Image.open(A + 'voss.webp').convert('RGB'); im.crop((0, 60, 2560, 60 + 956)).resize((1500, 560), Image.LANCZOS).save(P + 'art/voss-strip.webp', quality=84)
def tint(src, dst, c, k):   # another kind of opponent, by colour
    im = Image.open(f'public/registry-squad/face/{src}.webp').convert('RGB'); g = im.convert('L').convert('RGB'); o = Image.new('RGB', im.size, c); from PIL import ImageChops; m = ImageChops.multiply(g, o); Image.blend(im, ImageEnhance.Brightness(m).enhance(1.6), k).save(P + f'face/{dst}.webp', quality=88)
tint('watcher', 'caller', (255, 205, 90), .55); tint('soldier', 'marksman', (255, 90, 80), .55); tint('soldier', 'shield', (110, 160, 255), .55)
