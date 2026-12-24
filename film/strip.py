"""Looks closely: python3 strip.py out.png first last [step] [x y w h] [cols] [scale] [page]"""
import sys, io
from PIL import Image, ImageDraw
from playwright.sync_api import sync_playwright
import check
a = sys.argv[1:]; out = a[0]; f, l = int(a[1]), int(a[2]); st = int(a[3]) if len(a) > 3 else 1
box = list(map(int, a[4:8])) if len(a) > 7 else [400, 100, 1120, 800]
cols = int(a[8]) if len(a) > 8 else 5; sc = float(a[9]) if len(a) > 9 else .35
page_file = check.HERE / (a[10] if len(a) > 10 else 'film.html')
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=check.CHROME); pg = b.new_page(); pg.goto(page_file.as_uri())
    ims = [(n, Image.open(io.BytesIO(check.shot(pg, n))).convert('RGB').crop((box[0], box[1], box[0]+box[2], box[1]+box[3]))) for n in range(f, l + 1, st)]
    b.close()
w, h = int(box[2]*sc), int(box[3]*sc); rows = -(-len(ims)//cols)
S = Image.new('RGB', (cols*(w+6), rows*(h+6)), '#888'); d = ImageDraw.Draw(S)
for k, (n, im) in enumerate(ims):
    x, y = k % cols*(w+6), k//cols*(h+6); S.paste(im.resize((w, h), Image.LANCZOS if sc < 1 else Image.NEAREST), (x, y)); d.text((x+4, y+4), str(n), fill='black')
S.save(out)
