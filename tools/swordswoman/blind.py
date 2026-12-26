"""Stills with no label and no clip, for a reviewer who knows nothing.   python3 -I blind.py framesdir outdir"""
import sys, glob, re
from PIL import Image
src, out = sys.argv[1:3]; NAMES = dict(stance='p', words='q', video='r', combo='s', hurt='t')
import os; os.makedirs(out, exist_ok=True)
for m, k in NAMES.items():
    for cam in ('close', 'high'):
        n = len(glob.glob(f'{src}/{m}_{cam}_*.jpg')); 
        if not n: continue
        fr = [round(i * (n - 1) / 19) for i in range(20)]; W, H = 480, 360; im = Image.new('RGB', (5 * W, 4 * H))
        for i, f in enumerate(fr): im.paste(Image.open(f'{src}/{m}_{cam}_{f:04d}.jpg').resize((W, H)), (i % 5 * W, i // 5 * H))
        im.save(f'{out}/{k}{1 if cam == "close" else 2}.jpg', quality=90)
