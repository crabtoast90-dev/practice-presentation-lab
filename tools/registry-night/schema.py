# The two maps as plain diagrams, drawn from the rules' own numbers, for the picture model to paint over.   python3 -I tools/registry-night/schema.py
import re
from PIL import Image, ImageDraw
src = open('src/registry-night/data.js').read()
maps = [re.findall(r"'([^']+)'", b) for b in re.findall(r"map: \[(.*?)\n  \],", src, re.S)]
def draw(rows, k, col, out, gap=0):
    im = Image.new('RGB', (len(rows[0]) * k, len(rows) * k), (20, 20, 24)); d = ImageDraw.Draw(im)
    for y, r in enumerate(rows):
        for x, c in enumerate(r):
            d.rectangle([x * k, y * k, x * k + k - 1, y * k + k - 1], fill=col[c])
    for y, r in enumerate(rows):
        for x, c in enumerate(r):
            if c == 'C': d.rectangle([x * k, y * k, x * k + k - 1, y * k + k - 1], fill=(196, 198, 202)); d.rounded_rectangle([x * k + 5, y * k + 14, x * k + k - 6, y * k + k - 15], 14, fill=(60, 110, 190))
    im.save(out)
draw(maps[0], 80, {'#': (12, 12, 14), '.': (200, 200, 200), ',': (120, 140, 160), 'T': (120, 78, 40), 'o': (70, 150, 80), 'D': (240, 150, 40), '~': (10, 24, 70), 'R': (200, 200, 200)}, 'hero/registry-night/schema-reach.png')
draw(maps[1], 112, {'.': (196, 198, 202), 'C': (196, 198, 202), 'T': (120, 78, 40), 'S': (250, 250, 250), 'X': (240, 150, 40), '=': (40, 60, 80)}, 'hero/registry-night/schema-yard.png')
