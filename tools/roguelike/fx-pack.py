# Cuts the signature effects into strips of 8 frames -> public/roguelike/fx, and adds them to fx.json   python3 tools/roguelike/fx-pack.py
# hit = the frame that must be on screen at the moment of the press: the ones before it are played on the way in
import json
import numpy as np
from PIL import Image
HIT = dict(sword=2, thunder=1, banner=3, blades=3, shadow=3, coins=1, meteor=2, soulfire=2, firerain=2, wolf=3, arrows=2, snare=3, howl=2, blood=1, comet=3, phoenix=3, bell=3, wings=3, spear=2, shatter=2, crosscut=3, charge=3, cleave=2, riposte=3, fangs=3, needle=3, flurry=3, knives=3, vanish=3, crescent=2, fireflower=2, candle=2, hearth=3, arrowhit=2, pin=2, hammer=2, forge=2, heart=2, chimes=3, sunrise=3, pages=3, dome=3, giant=3, crown=2, butterfly=3, petals=3, dragon=3, nova=3, stag=3, falcon=2, fist=2, lion=3, angel=3, stars=3)
HUE = dict(goldbolt=('thunder', 'gold'), bluespear=('spear', 'blue'), redbolt=('thunder', 'red'), goldflower=('fireflower', 'gold'), redarrow=('arrowhit', 'red'), bluechimes=('chimes', 'blue'), bluedome=('dome', 'blue'), stormcuts=('flurry', 'violet'), goldshield=('riposte', 'gold'),
           bluesword=('sword', 'blue'), moonblade=('crescent', 'violet'), violetbolt=('thunder', 'violet'), violetfalcon=('falcon', 'violet'), redcomet=('comet', 'red'), bluewings=('wings', 'blue'))
S = 128; kinds = json.load(open('hero/roguelike/fx-kinds.json')); p = 'public/roguelike/fx/fx.json'; F = json.load(open(p))
RAMP = dict(violet=[(30, 14, 80), (96, 60, 210), (170, 160, 255), (246, 244, 255)], gold=[(90, 40, 10), (230, 140, 30), (255, 215, 100), (255, 253, 230)], red=[(60, 6, 20), (190, 24, 44), (255, 110, 90), (255, 240, 225)], blue=[(14, 30, 90), (50, 110, 230), (140, 205, 255), (245, 252, 255)])


def cells(k):
    a = np.asarray(Image.open(f'hero/roguelike/fx-{k}-a1.webp').convert('RGBA').resize((S * 4, S * 2), Image.NEAREST if False else Image.BOX)).astype(float)
    a[..., 3] = np.where(a[..., 3] < 70, 0, np.minimum(255, a[..., 3] * 1.25)); return [a[r * S:(r + 1) * S, c * S:(c + 1) * S].copy() for r in range(2) for c in range(4)]


def save(k, cs, kind, hit):
    if kind == 'G':   # every frame's ground line is the lowest solid row of the impact frame of its own row
        A = [np.nonzero((c[..., 3] > 120).sum(1) > 3)[0] for c in cs]; foot = max(int(a.max()) for i, a in enumerate(A) if len(a) and i in (hit, hit + 1)) + 1
    else: foot = S // 2
    W = Image.fromarray(np.concatenate(cs, 1).astype('uint8')); al = W.getchannel('A'); q = W.convert('RGB').quantize(48, dither=0).convert('RGB'); q.putalpha(al); q.save(f'public/roguelike/fx/{k}.webp', lossless=True, quality=100, method=6)
    F[k] = dict(size=S, frames=8, foot=foot, hit=hit); print(k, foot, len(open(f'public/roguelike/fx/{k}.webp', 'rb').read()) // 1024, 'KB')


for k, kind in kinds.items(): save(k, cells(k), kind, HIT[k])
for k, (src, ramp) in HUE.items():
    cs = cells(src); R = np.array(RAMP[ramp], float)
    for c in cs:
        l = np.clip((c[..., :3] @ [0.3, 0.55, 0.15]) / 255, 0, 1); l = l ** 0.8 * 3
        for i in range(3): c[..., i] = np.interp(l, range(4), R[:, i])
    save(k, cs, kinds[src], HIT[src])
F['pillar']['hit'], F['quake']['hit'], F['ice']['hit'] = 3, 2, 3   # older sheets, used as whole hits too
json.dump(F, open(p, 'w'))
