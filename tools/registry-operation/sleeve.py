"""How light and how thick the arm is on its way down from the shoulder joint: where skin ends and glove or sleeve begins (for `arms` in fit.py).   python3 tools/registry-operation/sleeve.py kaya"""
import os, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from glb import load, tint
from fit import FIT
import forge
c = sys.argv[1]; J = FIT[c]; b = load(forge.D + f'raw-{c}-body.glb'); C = tint(b); P = forge.unit(b['P']); k = (np.abs(P[:, 0]) > J['armpit']) & (P[:, 1] < .82) & (P[:, 1] > .45); u, _, v, _ = forge.along(J, P[k]); L = C[k] @ forge.LUM; r = np.linalg.norm(v, axis=1)
for a in np.arange(0, .34, .01): m = (u > a) & (u < a + .01) & (r < .062); print(round(a, 2), 'light', np.round(np.median(L[m]), 2), 'share of light points', np.round((L[m] > .35).mean(), 2), 'thickness', np.round(r[m].mean(), 3))
