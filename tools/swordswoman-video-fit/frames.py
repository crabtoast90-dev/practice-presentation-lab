"""A clip cut into frames, its empty background, and a cut-out of the robot in each frame for the pose reader.   frames.py clip.mp4 folder"""
import sys, os, cv2, numpy as np
src, out = sys.argv[1:3]; os.makedirs(out, exist_ok=True); v = cv2.VideoCapture(src); F = []
while True:
    ok, f = v.read()
    if not ok: break
    F.append(f)
fps = v.get(cv2.CAP_PROP_FPS); bg = np.median(np.stack(F[::6]), 0).astype(np.uint8); cv2.imwrite(out + '/bg.png', bg); print(len(F), fps, F[0].shape)
for i, f in enumerate(F): cv2.imwrite(f'{out}/{i:03d}.jpg', f, [1, 95])
