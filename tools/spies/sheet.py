# Contact sheet: python3 tools/spies/sheet.py out.jpg cols cellwidth a.png b.png ...   (each cell labelled with its file name)
import sys, os; from PIL import Image, ImageDraw, ImageFont
out, c, w, fs = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4:]; h = round(w * 9 / 16); r = -(-len(fs) // c)
S = Image.new('RGB', (c * w, r * (h + 26)), '#111'); d = ImageDraw.Draw(S); f = ImageFont.load_default(18)
for i, p in enumerate(fs):
    im = Image.open(p).convert('RGB'); im.thumbnail((w - 6, h)); x, y = i % c * w, i // c * (h + 26); S.paste(im, (x, y)); d.text((x + 6, y + h + 2), os.path.basename(p).rsplit('.', 1)[0], '#fff', f)
S.save(out, quality=90)
