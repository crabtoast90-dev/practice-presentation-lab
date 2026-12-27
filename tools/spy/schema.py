# Draws the two diagrams the picture model turns into illustrations: the service floor (from src/spy/data.js, so the picture always fits the rules) and the hotel cut open.   python3 -I tools/spy/schema.py
import re
from PIL import Image, ImageDraw
m = re.findall(r"'([#.SDCOX]{14})'", open('src/spy/data.js').read()); K = 160; im = Image.new('RGB', (14 * K, 9 * K), '#101010'); d = ImageDraw.Draw(im); C = {'.': '#b9bcc2', 'S': '#4a78c8', 'O': '#58a870', 'X': '#8a5ac0', 'C': '#7a5230', 'D': '#e08a30'}
for y, r in enumerate(m):
    for x, c in enumerate(r):
        if c == '#': continue
        d.rectangle([x * K, y * K, x * K + K - 1, y * K + K - 1], fill=C['.' if c == 'C' else c])
        if c == 'C': d.rectangle([x * K + 10, y * K + 10, x * K + K - 11, y * K + K - 11], fill=C['C'])
im.save('hero/spy/schema-plan.png')
im = Image.new('RGB', (832, 2080), '#101010'); d = ImageDraw.Draw(im); H = 416
for i, c in enumerate(['#6a6470', '#8a9098', '#70685e', '#5a626e', '#4c5a72']):
    d.rectangle([24, i * H + 14, 807, (i + 1) * H - 15], fill=c)
    for k in range([2, 1, 2, 3, 1][i]): x = 24 + 784 * (k + 1) // ([2, 1, 2, 3, 1][i] + 1); d.rectangle([x - 8, i * H + 14, x + 8, i * H + (150 if i != 3 else 401)], fill='#101010')
im.save('hero/spy/schema-cut.png')
