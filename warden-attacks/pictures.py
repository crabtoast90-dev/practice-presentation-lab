"""The picture half of check.py: every frame from both cameras, light, seam, seek, videos and contact sheets.
Used by check.py. Pictures already drawn from the very same page are kept, so an interrupted run carries on."""
import base64, hashlib, io, os, subprocess, sys, tempfile, time
from multiprocessing import Pool
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright
import check
HERE = check.HERE; FPS = 60; CAMS = ('close', 'high'); WORKERS = int(os.environ.get('WORKERS', 4)); CHROME = '/opt/pw-browsers/chromium'
JUMP = 4.0        # percent of full brightness: a patch (a 16th of the width) that jumps this much for one frame and goes back is a flash


def open_page(p, page_file):
    b = p.chromium.launch(executable_path=CHROME); g = b.new_page(viewport={'width': 640, 'height': 360}); g.goto(Path(page_file).as_uri() + '?still'); g.wait_for_selector('body.ready', timeout=300000); return b, g


def shot(g, a, n, cam): return base64.b64decode(g.evaluate("([a,t,c])=>{renderAt(a,t,c);return document.getElementById('c').toDataURL('image/png')}", [a, n / FPS, cam]).split(',')[1])


def draw(job):
    page_file, folder, jobs = job
    with sync_playwright() as p:
        b, g = open_page(p, page_file)
        for a, cam, n in jobs:
            f = Path(folder) / f'{a}_{cam}_{n:04d}.png'
            if not f.exists(): t = f.with_suffix('.tmp'); t.write_bytes(shot(g, a, n, cam)); t.rename(f)
        b.close()


def seek(job):
    """The frame drawn first on a fresh page, against the same frame after others in order. Returns how many pixels differ."""
    page_file, a, n = job; r = []
    with sync_playwright() as p:
        for before in ([], list(range(0, n, 10)) + list(range(n - 4, n))):
            b, g = open_page(p, page_file)
            for k in before: g.evaluate("([a,t])=>renderAt(a,t,'close')", [a, k / FPS])
            r.append(np.asarray(Image.open(io.BytesIO(shot(g, a, n, 'close'))))); b.close()
    return int((r[0] != r[1]).any(axis=2).sum())


def small(f): return np.asarray(Image.open(f).convert('RGB').resize((240, 135), Image.BOX)).astype(np.float32) / 2.55


def light(job):
    """Whole picture and patch brightness, frame by frame round the loop: the biggest one-frame jump that goes back; and the seam."""
    folder, a, cam, N = job; X = np.array([small(Path(folder) / f'{a}_{cam}_{n:04d}.png') for n in range(N)]); Y = X.mean(3); P = Y[:, :135].reshape(N, 9, 15, 16, 15).mean((2, 4)); out = []
    for B in (Y.mean((1, 2))[:, None], P.reshape(N, -1)):
        u, v = np.roll(B, 1, 0), np.roll(B, -1, 0); s = np.maximum(np.minimum(B - u, B - v), np.minimum(u - B, v - B)); k = np.unravel_index(s.argmax(), s.shape); out.append((float(s[k]), int(k[0])))
    d = np.abs(np.roll(X, -1, 0) - X).mean((1, 2, 3)); return a, cam, out, float(d[-1]), float(d[:-1].max())


def plan(info):
    """Which frames go on the sheets: the loop at 8 frames a second, and every second frame from the start of the strike to half a second after the hit."""
    return {a: ([int(round(i * 7.5)) for i in range(int(np.ceil(i_['N'] / 7.5))) if round(i * 7.5) < i_['N']], list(range(round(i_['start'] * FPS), round((i_['touch'] + .5) * FPS) + 1, 2))) for a, i_ in info.items()}


def sheet(job):
    folder, cam, a, kind, frames, touch, name = job; w, h = (640, 360) if kind == 'loop' else (480, 270); cols = 6 if kind == 'loop' else 8; pad = 8; rows = -(-len(frames) // cols)
    im = Image.new('RGB', (cols * (w + pad) + pad, rows * (h + 28 + pad) + pad), '#777777'); d = ImageDraw.Draw(im); font = ImageFont.load_default(18)
    for k, n in enumerate(frames):
        x, y = pad + k % cols * (w + pad), pad + k // cols * (h + 28 + pad); im.paste(Image.open(Path(folder) / f'{a}_{cam}_{n:04d}.png').convert('RGB').resize((w, h), Image.LANCZOS), (x, y + 24)); d.text((x, y), f'{a}  {n / FPS:.2f} s  frame {n}  ({n / FPS - touch:+.2f} s from the hit)', fill='white', font=font)
    f = HERE / f'sheet-{a}-{kind}-{cam}{name}.png'; im.save(f); return f.name


def facts(page_file):
    with sync_playwright() as p:
        b, g = open_page(p, page_file); r = g.evaluate("()=>Object.fromEntries(CLOCK.order.map(n=>[n,{N:Math.round(CLOCK[n].loop*60),touch:CLOCK[n].touch,start:CLOCK[n].push||CLOCK[n].coil}]))"); b.close(); return r


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]; page_file = HERE / (args[0] if args else 'warden-attacks.html'); name = args[1] if len(args) > 1 else ''; t0 = time.time(); ok = []
    def say(good, text): ok.append(good); print(('PASS  ' if good else 'FAIL  ') + text, flush=True)
    folder = Path(tempfile.gettempdir()) / ('warden-attacks-' + hashlib.md5(page_file.read_bytes()).hexdigest()[:10]); folder.mkdir(exist_ok=True); print('pictures in', folder, flush=True)
    info = facts(page_file); P = plan(info)
    # the frames for the sheets first, then the rest
    order = [(a, c, n) for c in CAMS for a in info for n in sorted(set(P[a][0] + P[a][1]))]; order += sorted({(a, c, n) for a in info for c in CAMS for n in range(info[a]['N'])} - set(order))
    sheets = [(folder, c, a, k, P[a][i], info[a]['touch'], name) for c in CAMS for a in info for i, k in enumerate(('loop', 'strike'))]
    with Pool(WORKERS) as pool:
        first = len({x for x in order[:sum(len(set(P[a][0] + P[a][1])) for a in info) * 2]})
        pool.map(draw, [(page_file, folder, order[:first][k::WORKERS]) for k in range(WORKERS)], chunksize=1); print('sheets:', *pool.map(sheet, sheets, chunksize=1), f'({time.time() - t0:.0f} s)', flush=True)
        if '--sheets' in sys.argv: return
        pool.map(draw, [(page_file, folder, order[first:][k::WORKERS]) for k in range(WORKERS)], chunksize=1); print(f'{len(order)} pictures by {time.time() - t0:.0f} s', flush=True)
        for a, cam, (whole, patch), seam, most in pool.map(light, [(folder, a, c, info[a]['N']) for a in info for c in CAMS], chunksize=1):
            say(whole[0] < .5 and patch[0] < JUMP, f'9. {a}, {cam}: light, biggest one-frame flash {whole[0]:.2f}% of the picture (frame {whole[1]}), {patch[0]:.1f}% in one patch (frame {patch[1]}; limit {JUMP})'); say(seam < most, f'8. {a}, {cam}: seam in the picture {seam:.2f}% (biggest normal step {most:.2f}%)')
        for a, d in zip(info, pool.map(seek, [(page_file, a, round((info[a]['touch'] + .1) * FPS)) for a in info], chunksize=1)): say(d == 0, f'8. {a}: seek, {d} pixels differ')
        def video(c):
            txt = folder / f'{c}{name}.txt'; txt.write_text(''.join(f"file '{folder}/{a}_{c}_{n:04d}.png'\nduration {1 / FPS:.8f}\n" for a in info for _ in range(2) for n in range(info[a]['N'])))
            return subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-r', '60', '-f', 'concat', '-safe', '0', '-i', str(txt), '-r', '60', '-fps_mode', 'cfr', '-c:v', 'libx264', '-crf', '17', '-preset', 'medium', '-threads', '2', '-pix_fmt', 'yuv420p', '-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart', str(HERE / f'warden-attacks-{c}{name}.mp4')])
        if any(v.wait() for v in [video(c) for c in CAMS]): sys.exit('encoder failed')
    print(f'{sum(ok)} of {len(ok)} picture checks pass, {time.time() - t0:.0f} s')
