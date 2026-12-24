"""Renders film.html frame by frame, encodes film.mp4, prints PASS or FAIL with the number for each check,
then makes contact-sheet.png at 4 frames per second.   python3 check.py [page.html] [video.mp4] [sheet.png]"""
import base64, io, subprocess, sys, tempfile, time
from multiprocessing import Pool
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
ARGS = (sys.argv[1:] if __name__ == '__main__' else []) + [None] * 3
PAGE = HERE / (ARGS[0] or 'film.html')
VIDEO = HERE / (ARGS[1] or 'film.mp4')
SHEET = HERE / (ARGS[2] or 'contact-sheet.png')
FPS, SECONDS, WORKERS = 60, 6, 4
FRAMES = FPS * SECONDS
CHROME = '/opt/pw-browsers/chromium'

FREEZE_LIMIT = 0.4        # seconds
VISIBLE, FEW = 8, 200     # "nothing changes": fewer than 200 pixels move by more than 8 levels out of 255
POP = 3                   # a jump fails if it is over 3 times the bigger of the steps either side of it
MARGIN = 60               # pixels
SEEK = 200


def shot(page, n):
    url = page.evaluate("t => { renderAt(t); return document.getElementById('c').toDataURL('image/png'); }", n / FPS)
    return base64.b64decode(url.split(',')[1])


def render(job):
    folder, frames = job
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=CHROME)
        page = browser.new_page(viewport={'width': 1920, 'height': 1080})
        page.goto(PAGE.as_uri())
        for n in frames:
            (Path(folder) / f'{n:04d}.png').write_bytes(shot(page, n))
        browser.close()


def pixels(data):
    return np.asarray(Image.open(io.BytesIO(data)).convert('RGB')).astype(np.int16)


def seek_test(_=None):
    """Frame 200 first on a fresh page, against frame 200 after drawing 0 to 199 in order."""
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=CHROME)
        page = browser.new_page(); page.goto(PAGE.as_uri())
        first = shot(page, SEEK)
        page = browser.new_page(); page.goto(PAGE.as_uri())
        page.evaluate("([n, f]) => { for (let i = 0; i < n; i++) renderAt(i / f); }", [SEEK, FPS])
        ordered = shot(page, SEEK)
        browser.close()
    return pixels(first), pixels(ordered)


def measure(job):
    """Change from frame n to the next one (the last wraps to the first), and frame n's distance to the edge."""
    folder, n = job
    a = pixels((Path(folder) / f'{n:04d}.png').read_bytes())
    b = pixels((Path(folder) / f'{(n + 1) % FRAMES:04d}.png').read_bytes())
    d = np.abs(a - b).max(axis=2)
    orange = (a[:, :, 0] - a[:, :, 2]) > 60
    ys, xs = np.where(orange)
    edge = min(xs.min(), ys.min(), a.shape[1] - 1 - xs.max(), a.shape[0] - 1 - ys.max()) if len(xs) else -1
    return float(np.abs(a - b).mean() / 255 * 100), int((d > VISIBLE).sum()), int(edge)


def sheet(folder):
    w, h, pad, cols = 640, 360, 14, 4
    times = [i / 4 for i in range(SECONDS * 4)]
    rows = -(-len(times) // cols)
    out = Image.new('RGB', (cols * (w + pad) + pad, rows * (h + 34 + pad) + pad), '#8A8A8A')
    font = ImageFont.load_default(20); draw = ImageDraw.Draw(out)
    for k, t in enumerate(times):
        x, y = pad + k % cols * (w + pad), pad + k // cols * (h + 34 + pad)
        out.paste(Image.open(Path(folder) / f'{round(t * FPS):04d}.png').convert('RGB').resize((w, h), Image.LANCZOS), (x, y + 30))
        draw.text((x, y), f'{t:.2f} s   frame {round(t * FPS)}', fill='white', font=font)
    out.save(SHEET)


def main():
    start = time.time()
    with tempfile.TemporaryDirectory() as folder, Pool(WORKERS) as pool:
        size = FRAMES // WORKERS
        pool.map(render, [(folder, range(k * size, (k + 1) * size)) for k in range(WORKERS)])
        print(f'{FRAMES} frames rendered in {time.time() - start:.0f} s')

        cmd = ['ffmpeg', '-y', '-loglevel', 'error', '-framerate', str(FPS), '-i', f'{folder}/%04d.png',
               '-c:v', 'libx264', '-crf', '14', '-preset', 'slow', '-pix_fmt', 'yuv420p',
               '-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-colorspace', 'bt709', '-color_primaries', 'bt709',
               '-color_trc', 'bt709', '-movflags', '+faststart', str(VIDEO)]
        encoder = subprocess.Popen(cmd)                       # encoding, measuring, seek test and sheet run side by side
        seek = pool.apply_async(seek_test); made = pool.apply_async(sheet, (folder,))

        rows = pool.map(measure, [(folder, n) for n in range(FRAMES)], chunksize=10)
        change = [r[0] for r in rows]; moved = [r[1] for r in rows]; edges = [r[2] for r in rows]
        made.get(); first, ordered = seek.get()
        if encoder.wait(timeout=180): sys.exit('encoder failed')

    longest = run = 0; where = 0                              # twice round, so a freeze across the loop counts
    for n in range(2 * FRAMES):
        run = run + 1 if moved[n % FRAMES] < FEW else 0
        if run > longest: longest, where = run, (n - run + 1) % FRAMES
    steps = change[:-1]; big = int(np.argmax(steps))
    beside = max(change[big - 1], change[(big + 1) % FRAMES])
    near = int(np.argmin(edges)); diff = int((first != ordered).any(axis=2).sum())

    def say(ok, text): print(('PASS  ' if ok else 'FAIL  ') + text); return ok
    results = [
        say(longest / FPS <= FREEZE_LIMIT, f'1. longest freeze: {longest / FPS:.3f} s, from frame {where} (limit {FREEZE_LIMIT} s)'),
        say(steps[big] <= POP * beside, f'2. biggest jump: {steps[big]:.2f}% of the picture, frame {big} to {big + 1} '
            f'(the bigger step beside it is {beside:.2f}%, limit {POP} times that)'),
        say(edges[near] >= MARGIN, f'3. margin: {edges[near]} px at frame {near} (limit {MARGIN} px)'),
        say(change[-1] < steps[big], f'4. seam: last to first frame changes {change[-1]:.3f}% (biggest normal step {steps[big]:.2f}%)'),
        say(diff == 0, f'5. seek: {diff} pixels differ at frame {SEEK}, drawn first against drawn in order'),
    ]
    top = sorted(range(FRAMES - 1), key=lambda n: -steps[n])[:6]
    print('largest steps: ' + ', '.join(f'{n} ({steps[n]:.2f}%)' for n in top))
    print(f'{sum(results)} of 5 pass, {time.time() - start:.0f} s')


if __name__ == '__main__':
    main()
