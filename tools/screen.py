# Screen a draft clip shot on the flat grey background: per-frame figure box, foot line, background drift.
#   python3 -I tools/screen.py <clip.mp4> [bg r,g,b]
# Prints worst cases: height change (scale/depth drift), lowest-point movement (feet sliding/lifting),
# background change far from the figure (should stay ~0), and first/last vs each other.
import subprocess, sys, numpy as np
clip = sys.argv[1]; bg = np.array([int(v) for v in (sys.argv[2] if len(sys.argv) > 2 else '128,132,140').split(',')])
w, h = [int(v) for v in subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', clip], capture_output=True, text=True).stdout.strip().split(',')]
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', clip, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout
fr = np.frombuffer(raw, np.uint8).reshape(-1, h, w, 3).astype(np.int16)
rows = []
for i, f in enumerate(fr):
    m = np.abs(f - bg).sum(2) > 45
    ys, xs = np.nonzero(m)
    top, bot, left, right = ys.min(), ys.max(), xs.min(), xs.max()
    # feet: columns of the figure in the bottom 4% of its height
    foot = m[int(bot - (bot - top) * 0.04):bot + 1]
    fx = np.nonzero(foot.any(0))[0]
    edge = np.concatenate([f[:, :int(w * .06)].reshape(-1, 3), f[:, -int(w * .06):].reshape(-1, 3)])
    rows.append((i, top, bot, left, right, fx.mean(), np.abs(edge - bg).mean()))
r = np.array(rows, float)
H0 = r[0, 2] - r[0, 1]
print(f'{clip}: {len(r)} frames {w}x{h}')
print(f'  height change   max {100 * np.abs((r[:, 2] - r[:, 1]) / H0 - 1).max():.1f}% (frame {int(np.abs((r[:, 2] - r[:, 1]) / H0 - 1).argmax())})')
print(f'  foot line moves max {np.abs(r[:, 2] - r[0, 2]).max():.0f}px up/down, feet centre {np.abs(r[:, 5] - r[0, 5]).max():.0f}px sideways  (frame size {w}x{h})')
print(f'  head top moves  max {np.abs(r[:, 1] - r[0, 1]).max():.0f}px; reach left {r[0,3]-r[:,3].min():.0f}px right {r[:,4].max()-r[0,4]:.0f}px')
print(f'  background edge drift max {r[:, 6].max():.1f}/255')
for i in range(0, len(r), max(1, len(r) // 12)):
    print('   f%3d top %4d bot %4d feetx %5.0f' % (r[i, 0], r[i, 1], r[i, 2], r[i, 5]))
