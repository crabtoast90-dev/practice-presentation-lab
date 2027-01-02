"""The clip cut to the page's own timing (double speed, shortened holds), for the view that shows both.   clip.py frames_folder name"""
import sys, json, subprocess, cv2
folder, name = sys.argv[1:]; m = json.load(open(f'public/swordswoman-video-fit/{name}.json'))['map']; out = f'public/swordswoman-video-fit/clip-{name}'; W, H = 1152, 480
for ext, a in (('mp4', ['-c:v', 'libx264', '-crf', '23', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-g', '15', '-movflags', '+faststart']), ('webm', ['-c:v', 'libvpx-vp9', '-crf', '34', '-b:v', '0', '-g', '15', '-row-mt', '1', '-cpu-used', '4', '-pix_fmt', 'yuv420p'])):
    p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', '60', '-i', '-', *a, f'{out}.{ext}'], stdin=subprocess.PIPE); last = None
    for f in m:
        k = int(f)
        if k != last: im = cv2.resize(cv2.imread(f'{folder}/{k:03d}.jpg')[200:1000], (W, H), interpolation=cv2.INTER_AREA); last = k
        p.stdin.write(im.tobytes())
    p.stdin.close(); p.wait()
