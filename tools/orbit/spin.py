# Packs the photographed frames into one sheet per world: 9 across, 8 down, 176 px each, black turned into clear glass outside the disc.
#   python3 tools/orbit/spin.py <raw dir>
import sys, glob, os
import numpy as np
from PIL import Image
SRC, OUT, CELL, COLS, DISC = sys.argv[1], 'public/orbit/worlds', 176, 9, 155.5 / 360   # DISC: the globe's radius as a share of the photograph
os.makedirs(OUT, exist_ok=True)
y, x = np.mgrid[0:360, 0:360]
r = np.hypot(x - 179.5, y - 179.5) / (DISC * 360)
for w in sorted({os.path.basename(f)[:-8] for f in glob.glob(SRC + '/*.png')}):
    fs = sorted(glob.glob(f'{SRC}/{w}-???.png')); sheet = Image.new('RGBA', (CELL * COLS, CELL * -(-len(fs) // COLS)))
    for i, f in enumerate(fs):
        a = np.asarray(Image.open(f).convert('RGB')).astype(np.float32) / 255
        glow = a.max(2); rim = np.clip((1.09 - r) / .08, 0, 1)
        alpha = np.where(r < .995, 1, np.clip(glow * 1.15, 0, 1) * rim)
        rgb = np.where((r < .995)[..., None], a, a / np.maximum(glow, .02)[..., None])
        im = Image.fromarray((np.dstack([np.clip(rgb, 0, 1), alpha]) * 255).astype(np.uint8), 'RGBA').resize((CELL, CELL), Image.LANCZOS)
        sheet.paste(im, (i % COLS * CELL, i // COLS * CELL))
    sheet.save(f'{OUT}/{w}.webp', quality=68, method=6)
    print(w, len(fs), os.path.getsize(f'{OUT}/{w}.webp') // 1024, 'KB')
