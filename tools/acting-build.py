# Acting tab web files from the generated sources (run once per new take or pose set).
#   python3 -I tools/acting-build.py <video-frames-cut-dir> <idle-cut.png> <windup.png> <strike.png> <recoil.png> <out-dir> <name>
# Inputs are background-removed RGBA PNGs on the same 1440x1440 canvas (tools: rembg isnet-anime;
# poses already scaled so the belt height and ground line match the idle still).
# Writes, all cropped to one box so the idle, video and poses line up exactly:
#   <name>-strike.webm / .mp4   video with its alpha stacked under the colour (drawn by src/formats/acting.js)
#   <name>-strike-alpha.webm    the same clip as a WebM with real transparency (for other tools)
#   <name>-idle/windup/strike/recoil.webp and <name>-smear-*.webp   poses and smear frames
import os, subprocess, sys, tempfile
import numpy as np
from PIL import Image, ImageChops

frames_dir, idle, windup, strike, recoil, out, name = sys.argv[1:8]
BOX = (80, 170, 1340, 1390)  # union of every frame and pose, plus a margin (1440 canvas)
W = 900  # web width; height follows the box
H = round(W * (BOX[3] - BOX[1]) / (BOX[2] - BOX[0]) / 2) * 2


def prep(path):
    return Image.open(path).convert('RGBA').crop(BOX).resize((W, H), Image.LANCZOS)


tmp = tempfile.mkdtemp()
for i, f in enumerate(sorted(os.listdir(frames_dir))):
    im = prep(f'{frames_dir}/{f}')
    a = im.split()[3]
    stacked = Image.new('RGB', (W, H * 2))
    stacked.paste(Image.composite(im.convert('RGB'), Image.new('RGB', (W, H)), a), (0, 0))  # colour on black
    stacked.paste(Image.merge('RGB', (a, a, a)), (0, H))
    stacked.save(f'{tmp}/s{i:03d}.png')
    im.save(f'{tmp}/a{i:03d}.png')
ff = ['ffmpeg', '-v', 'error', '-y', '-framerate', '24']
subprocess.run(ff + ['-i', f'{tmp}/s%03d.png', '-c:v', 'libvpx-vp9', '-crf', '30', '-b:v', '0', '-row-mt', '1', '-pix_fmt', 'yuv420p', f'{out}/{name}-strike.webm'], check=True)
subprocess.run(ff + ['-i', f'{tmp}/s%03d.png', '-c:v', 'libx264', '-crf', '20', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', f'{out}/{name}-strike.mp4'], check=True)
subprocess.run(ff + ['-i', f'{tmp}/a%03d.png', '-c:v', 'libvpx-vp9', '-crf', '30', '-b:v', '0', '-row-mt', '1', '-pix_fmt', 'yuva420p', '-auto-alt-ref', '0', f'{out}/{name}-strike-alpha.webm'], check=True)

P = {k: prep(p) for k, p in dict(idle=idle, windup=windup, strike=strike, recoil=recoil).items()}
for k, im in P.items():
    im.save(f'{out}/{name}-{k}.webp', quality=88, method=6)


def smear(a, b, t, dx):
    """In-between: a cross-dissolve of two poses streaked along the motion (dx px, + = right)."""
    mix = Image.blend(a, b, t)
    arr = np.asarray(mix).astype(float)
    pm = arr.copy(); pm[..., :3] *= pm[..., 3:] / 255  # premultiply before streaking
    steps = 9
    acc = np.zeros_like(pm)
    for i in range(steps):
        acc += np.roll(pm, int(round(dx * i / (steps - 1))), axis=1)
    acc /= steps
    al = acc[..., 3:]
    rgb = np.where(al > 0, acc[..., :3] * 255 / np.maximum(al, 1e-6), 0)
    al = np.minimum(255, al * 2.2)  # a smear is a solid drawing, not a ghost: lift the averaged opacity
    return Image.fromarray(np.concatenate([rgb, al], 2).clip(0, 255).astype(np.uint8), 'RGBA')


S = W / 900
for label, a, b, t, dx in [('idle-windup', 'idle', 'windup', 0.5, 24), ('windup-strike-1', 'windup', 'strike', 0.35, -70), ('windup-strike-2', 'windup', 'strike', 0.7, -70),
                           ('strike-recoil', 'strike', 'recoil', 0.5, 30), ('recoil-idle', 'recoil', 'idle', 0.5, 0)]:
    smear(P[a], P[b], t, dx * S).save(f'{out}/{name}-smear-{label}.webp', quality=85, method=6)
print('box', BOX, 'web size', W, H)
for f in sorted(os.listdir(out)):
    if f.startswith(name):
        print(f, os.path.getsize(f'{out}/{f}') // 1024, 'KB')
