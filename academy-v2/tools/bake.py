# Bakes two helpers from the existing character art (nothing generated): closed-eye patches for blinks and smiles, and soft silhouettes for the glow behind each figure.
# Run from academy-v2/: python3 tools/bake.py
from PIL import Image, ImageDraw, ImageFilter
import json, math, os
A = {  # head centre across (0..1), then each eye in a 400-unit face box: x, y, half width, tilt (degrees)
 'sorceress-hi': (.525, [(118,157,31,9),(270,184,29,-3)]), 'knight-hi': (.494, [(134,141,30,4),(273,140,30,-4)]),
 'sorceress-release': (.442, [(110,157,31,9),(264,183,29,0)]), 'knight-guard': (.393, [(84,176,31,5),(236,163,32,-4)]),
 'sorceress-windup': (.526, [(118,159,31,9),(264,184,30,0)]), 'knight-charge': (.396, [(126,142,31,3),(270,142,31,-3)]),
 'knight-release': (.571, [(228,171,31,4),(352,180,22,-3)]), 'sorceress-idle': (.485, [(120,157,31,9),(276,182,30,-3)]),
 'knight-windup': (.547, [(208,169,31,4),(344,181,24,-3)]), 'knight-idle': (.439, [(172,143,31,3),(310,148,29,-3)]),
}
os.makedirs('assets/eyes', exist_ok=True); os.makedirs('assets/glow', exist_ok=True); boxes = {}
for k, (hx, eyes) in A.items():
    im = Image.open(f'assets/{k}.webp').convert('RGBA'); w, h = im.size; s = h * .12; x0, y0 = int(hx * w - s / 2), int(h * .045); S = int(s); q = 4
    face = im.crop((x0, y0, x0 + S, y0 + S)); big = face.resize((S * q, S * q), Image.LANCZOS); u = S * q / 400
    out = Image.new('RGBA', big.size, (0, 0, 0, 0))
    for ex, ey, hw, tilt in eyes:
        def skin(dx, dy): return big.resize((400, 400)).getpixel((int(ex + dx), int(ey + dy)))[:3]
        lo = skin(0, 27); lay = Image.new('RGBA', big.size, lo + (0,)); m = Image.new('L', big.size, 0); t = math.radians(tilt)
        pt = lambda a, b: ((ex + a * math.cos(t) - b * math.sin(t)) * u, (ey + a * math.sin(t) + b * math.cos(t)) * u)
        ImageDraw.Draw(m).polygon([pt((hw + 5) * math.cos(i / 24 * 6.283), 0 + 22 * math.sin(i / 24 * 6.283)) for i in range(24)], fill=255)
        m = m.filter(ImageFilter.GaussianBlur(2.6 * u))
        skinlay = Image.new('RGBA', big.size, lo + (255,)); shade = Image.new('L', big.size, 0)
        ImageDraw.Draw(shade).polygon([pt(-hw - 8, -24), pt(hw + 8, -24), pt(hw + 8, -7), pt(-hw - 8, -7)], fill=70); shade = shade.filter(ImageFilter.GaussianBlur(6 * u))
        skinlay.paste(tuple(int(c * .72) for c in lo) + (255,), (0, 0), shade); skinlay.putalpha(m); out.alpha_composite(skinlay)
        d = ImageDraw.Draw(out); N = 40  # the lash line: a soft downward curve, thicker in the middle, flicked at the outer end
        outer = -1 if ex < 200 or (k in ('knight-release', 'knight-windup', 'knight-idle') and (ex, ey) == eyes[0][:2]) else 1
        for i in range(N + 1):
            a = -1 + 2 * i / N; r = (1.0 + 1.7 * (1 - a * a) + (.9 if a * outer > .55 else 0)) * u; x, y = pt(a * hw, 4 + 8 * (1 - a * a)); d.ellipse((x - r, y - r, x + r, y + r), fill=(48, 30, 32, 255))
        x, y = pt(outer * hw, 4); x2, y2 = pt(outer * (hw + 6), 0); d.line((x, y, x2, y2), fill=(48, 30, 32, 230), width=int(2 * u))
    out = out.resize((S, S), Image.LANCZOS); out.save(f'assets/eyes/{k}.webp', quality=92, method=6)
    boxes[k] = [round(v, 3) for v in (x0 / w * 100, y0 / h * 100, S / w * 100, S / h * 100)]
    g = 220 / h; sm = im.resize((int(w * g), 220)).getchannel('A'); P = 40; pad = Image.new('L', (sm.width + 2 * P, 220 + 2 * P), 0); pad.paste(sm, (P, P)); b1 = pad.filter(ImageFilter.GaussianBlur(9))
    G = Image.new('RGBA', pad.size, (255, 255, 255, 0)); G.putalpha(b1); G.save(f'assets/glow/{k}.webp', quality=80, method=6)
print(json.dumps(boxes))
# The hall at the payoff: the pairing backdrop graded twice (Raven holds it, then Flame takes it), and its lights alone so they can flare.
import numpy as np
bg = Image.open('assets/bg-pair.webp').convert('RGB'); a = np.asarray(bg).astype(float) / 255; L = (a @ [.3, .59, .11]); warm = np.clip((a[..., 0] - a[..., 2]) * 2.2, 0, 1) * np.clip((L - .32) * 3, 0, 1); mx, mn = a.max(-1), a.min(-1)
glass = np.clip((mx - mn - .32) * 3.5, 0, 1) * np.clip((mx - .5) * 3, 0, 1); H, W = L.shape; yy = np.linspace(0, 1, H)[:, None]; glass = glass * (yy < .8); lit = np.clip(np.maximum(warm * (yy < .74), glass), 0, 1)
def ramp(L, stops):
    xs = [s[0] for s in stops]; return np.stack([np.interp(L, xs, [s[1][c] / 255 for s in stops]) for c in range(3)], -1)
def grade(stops, keep, gain, name):
    g = ramp(np.clip(L * gain, 0, 1), stops); o = g * (1 - keep) + a * keep * .9; k = lit[..., None] * .6; o = o * (1 - k) + np.clip(a * 1.15, 0, 1) * k
    Image.fromarray((np.clip(o, 0, 1) * 255).astype('uint8')).save(f'assets/{name}.webp', quality=82, method=6)
grade([(0, (3, 5, 22)), (.35, (18, 36, 104)), (.65, (66, 106, 214)), (1, (206, 224, 255))], .16, 1.1, 'hall-raven')
grade([(0, (16, 3, 6)), (.3, (92, 18, 18)), (.55, (206, 70, 28)), (.8, (255, 178, 92)), (1, (255, 244, 212))], .16, 1.2, 'hall-flame')
core = Image.fromarray((lit * 255).astype('uint8')); halo = np.asarray(core.filter(ImageFilter.GaussianBlur(16))).astype(float) / 255; al = np.clip(lit * .75 + halo * 1.3, 0, 1)
rgb = np.where(lit[..., None] > .2, np.clip(a * 1.35 + .12, 0, 1), np.array([1, .74, .4])); out = np.dstack([rgb, al]); Image.fromarray((out * 255).astype('uint8'), 'RGBA').resize((1280, 800), Image.LANCZOS).save('assets/hall-lights.webp', quality=78, method=4)
