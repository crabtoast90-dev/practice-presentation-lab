# Lays drawn sheets out on green, two per row, to look at.   python3 -I tools/animals/contact.py out.png sheet.png ...
import sys
from PIL import Image
im = [Image.open(p).convert('RGBA') for p in sys.argv[2:]]; w = 1000; hs = [round(i.height * w / i.width) for i in im]; rows = [max(hs[k:k + 2]) for k in range(0, len(hs), 2)]
W = Image.new('RGB', (w * 2, sum(rows)), (120, 140, 90)); y = 0
for k, i in enumerate(im):
    s = i.resize((w, hs[k])); W.paste(s, (k % 2 * w, y), s)
    if k % 2: y += rows[k // 2]
W.save(sys.argv[1])
