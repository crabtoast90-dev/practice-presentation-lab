"""Web copies of the reference clips, retimed so that they run in step with her: frame N of the clip at the moment she matches it. (No frame is redrawn; frames are only held or skipped.)"""
import json, re, subprocess, os, tempfile, numpy as np
H = 'hero/swordswoman/'; show = open('src/swordswoman/show.js').read(); mv = {i: m for i, m in re.findall(r"id: '(\w+)', move: '(\w+)'", show)}
WARP = {  # her time (s) -> frame of the 24 fps clip
  'video': [(0, 10), (1.08, 45), (1.54, 56), (1.90, 84), (2.73, 110), (2.9, 114)],
  'combo': [(0, 12), (.43, 24), (.81, 33), (1.16, 44), (1.41, 51), (1.66, 57), (1.90, 70), (2.59, 90), (2.8, 96)],
  'words': [(0, 12), (.46, 26), (.80, 45), (.96, 54), (1.16, 60), (1.52, 84), (2.16, 110), (2.3, 112)] }
for sid, m in mv.items():
    if m not in WARP: continue
    src = H + ('clip-combo.mp4' if m == 'combo' else 'clip-slash.mp4'); d = tempfile.mkdtemp(); subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-vf', 'crop=960:720,scale=800:600', '-q:v', '2', d + '/%03d.jpg'], check=True)
    w = WARP[m]; n = round(w[-1][0] * 30); os.makedirs(d + '/o')
    for i in range(n + 1): f = int(round(np.interp(i / 30, [a for a, _ in w], [b for _, b in w]))); os.link(f'{d}/{f + 1:03d}.jpg', f'{d}/o/{i:03d}.jpg')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '30', '-i', d + '/o/%03d.jpg', '-an', '-c:v', 'libx264', '-crf', '24', '-g', '6', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', f'public/swordswoman/clip-{sid}.mp4'], check=True)
    print(sid, os.path.getsize(f'public/swordswoman/clip-{sid}.mp4') // 1024, 'KB')
