# Repaint route: lays chosen 3D frames on a grid of 512 px cells (flat grey, no smears) as the pose guide for the image model.
#   python3 -I tools/sprites/guide.py <unit-3d> <team> <anim:i,i,i...> <cols> <out.png>
import json, sys
from PIL import Image
u, team, spec, cols, out = sys.argv[1:6]; cols = int(cols); an, idx = spec.split(':'); idx = [int(i) for i in idx.split(',')]
J = json.load(open(f'{u}-smooth-{team}.json')); sh = Image.open(f'{u}-smooth-{team}.webp').convert('RGBA'); A = J['anims'][an]
C = 512; rows = -(-len(idx) // cols); im = Image.new('RGB', (cols * C, rows * C), (150, 150, 150))
for k, i in enumerate(idx):
    n = A['first'] + i; f = sh.crop((n % J['cols'] * J['w'], n // J['cols'] * J['h'], n % J['cols'] * J['w'] + J['w'], n // J['cols'] * J['h'] + J['h']))
    x = k % cols * C + (C - J['w']) // 2; y = k // cols * C + C - 40 - round(J['groundY']); im.paste(f, (x, y), f)
im.save(out)
