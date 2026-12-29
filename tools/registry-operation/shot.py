"""Pictures of a raw model from the service, lit, at full detail: front, her left, back.   python3 tools/registry-operation/shot.py kaya body out.png [span middle-height] [plain]"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from glb import load
import bl
c, p, out = sys.argv[1:4]; span, mid = (float(sys.argv[4]), float(sys.argv[5])) if len(sys.argv) > 5 else (1.05, .5); m = load(f'hero/registry-operation/raw-{c}-{p}.glb'); P = m['P']; P[:, 1] -= P[:, 1].min(); P /= P[:, 1].max(); bl.clear(); o = bl.mesh('raw', P, m['F'], m['UV'], m['N'])
if 'plain' not in sys.argv: bl.paint(o, bl.image(m['color'], 'c'), bl.image(m['normal'], 'n', True))
bl.shoot(out, [0, 90, 180], (800, 1200) if p == 'body' else (900, 900), (0, mid, 0), span)
