"""Small copies of the paid files, so all of them fit in the repository: raw models as .npz with their colour picture (.webp), picture sheets as .webp. The big originals stay beside them on this machine only (.gitignore).   python3 tools/registry-operation/archive.py"""
import glob, os, sys
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from glb import load
d = 'hero/registry-operation/'
for f in sorted(glob.glob(d + 'raw-*.glb')):
    m = load(f, turn=False); b = f[:-4]; np.savez_compressed(b + '.npz', P=m['P'].astype('f4'), N=np.round(m['N'] * 127).astype('i1'), UV=m['UV'].astype('f4'), F=m['F'].astype('u4')); m['color'].resize((2048, 2048), 1).save(b + '.webp', quality=88, method=4); q = np.load(b + '.npz'); assert len(q['F']) == len(m['F']) and np.allclose(q['P'], m['P'], atol=1e-5)
for f in sorted(glob.glob(d + '*.png')):
    if not f[:-4].endswith(('-front', '-back', '-left')): Image.open(f).convert('RGB').save(f[:-4] + '.webp', quality=90, method=4)
