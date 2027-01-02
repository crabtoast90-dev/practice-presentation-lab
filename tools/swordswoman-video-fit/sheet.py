"""Frames of a clip on one sheet.   sheet.py in.mp4 out.jpg [from] [to] [count] [cols] [width] [crop x0,y0,x1,y1 in parts of one]"""
import sys, cv2, numpy as np
a = sys.argv; v = cv2.VideoCapture(a[1]); fps = v.get(cv2.CAP_PROP_FPS); N = int(v.get(7)); F = []
while True:
    ok, f = v.read()
    if not ok: break
    F.append(f)
t0, t1, n, cols, w = (float(a[i]) if len(a) > i else d for i, d in ((3, 0), (4, len(F) / fps), (5, 24), (6, 4), (7, 480))); C = [float(x) for x in a[8].split(',')] if len(a) > 8 else [0, 0, 1, 1]; out = []
for t in np.linspace(t0, t1, int(n)):
    f = F[min(len(F) - 1, int(round(t * fps)))]; H, W = f.shape[:2]; f = f[int(C[1] * H):int(C[3] * H), int(C[0] * W):int(C[2] * W)]; f = cv2.resize(f, (int(w), int(w * f.shape[0] / f.shape[1])), interpolation=cv2.INTER_AREA); cv2.putText(f, f'{t:.2f}', (6, 18), 0, .5, (255, 255, 255), 1, cv2.LINE_AA); out.append(f)
cols = int(cols); out += [np.zeros_like(out[0])] * (-len(out) % cols); cv2.imwrite(a[2], np.vstack([np.hstack(out[i:i + cols]) for i in range(0, len(out), cols)])); print(len(F), fps, F[0].shape)
