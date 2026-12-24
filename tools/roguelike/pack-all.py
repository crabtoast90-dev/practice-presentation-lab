# Cuts the drawn sheets into sprite units with tools/sprites/pack.py and shrinks the backdrops.   python3 tools/roguelike/pack-all.py [name...]
import json, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
O, H = 'public/roguelike/sprites', 'hero/roguelike/'
HERO = {'hunter-wind': (5.07, 82), 'hunter-heavy': (5.04, 82), 'hunter-finisher': (4.84, 82), 'paladin-wind': (4, 93), 'paladin-heavy': (4.27, 80), 'paladin-finisher': (4, 92),
        'priest-wind': (4.96, 89), 'priest-heavy': (4.0, 103), 'priest-finisher': (4.2, 92)}
FOE = {'moth': 4.0, 'hound': 4.0, 'hollow': 4.1, 'mire': 5.12, 'thorn': 5.12, 'stump': 4.1, 'wisp': 5.12, 'ferryman': 4.1, 'antler': 4.27, 'cinder': 4, 'seer': 4.1, 'gargoyle': 3.41, 'duelist': 5.12, 'headsman': 4.1, 'queen': 4, 'cutpurse': 5.85, 'archer': 4, 'mender': 4.1, 'hexer': 4, 'boar': 4.1, 'gilded': 5.12, 'warden': 4.1, 'drummer': 4.27, 'brother': 4.1, 'shepherd': 4.1, 'snapper': 4.1, 'clockwork': 4.1}
TALL = {'moth': 412, 'hound': 344, 'hollow': 365, 'mire': 345, 'thorn': 350, 'stump': 350, 'wisp': 392, 'ferryman': 372, 'antler': 422, 'cinder': 400, 'seer': 425, 'gargoyle': 396, 'duelist': 385, 'headsman': 370, 'queen': 409, 'cutpurse': 385, 'archer': 432, 'mender': 340, 'hexer': 385, 'boar': 390, 'gilded': 363, 'warden': 422, 'drummer': 393, 'brother': 360, 'shepherd': 397, 'snapper': 393, 'clockwork': 438}
CUT = dict(idle=([0, 1], 520, None, True), attack=([2, 3, 4, 5], 90, 2, False), special=([6, 7, 5], 90, 1, False), cast=([8, 9], 200, 1, False), flinch=([10, 11], 130, None, False), defeat=([12, 13, 14, 15], 130, None, False))


def one(n):
    if n in HERO:
        pitch, stand = HERO[n]; an = {'wind': 'wind', 'heavy': 'heavy', 'finisher': 'finisher'}[n.split('-')[1]]
        c = dict(unit=n, stand=stand, pixel=True, colours=56, anims={an: dict(sheets=[f'{H}{n}-a1.webp'], cols=4, rows=4 if an == 'finisher' else 2, ms=100, height=stand * pitch, pitch=pitch, align='feet')})
    else:
        pitch = FOE[n]; stand = round(TALL[n] / pitch)
        c = dict(unit=n, stand=stand, pixel=True, colours=56, anims={a: dict(sheets=[f'{H}{n}-a1.webp'], cols=4, rows=4, cells=cells, ms=ms, hit=hit, loop=loop, height=stand * pitch, pitch=pitch, align='mass' if a in ('defeat', 'cast') or n in ('wisp', 'hound') else 'feet') for a, (cells, ms, hit, loop) in CUT.items()})
    p = f'{H}pack/{n}.json'; json.dump(c, open(p, 'w'), indent=1); r = subprocess.run(['python3', '-I', 'tools/sprites/pack.py', p, O], capture_output=True, text=True); return r.stdout + r.stderr[-600:]


names = sys.argv[1:] or [*HERO, *FOE]
with ThreadPoolExecutor(4) as ex:
    for r in ex.map(one, names): print(r, end='', flush=True)
for b in 'marsh wood ferry antlers ashfield gate gallery throne'.split():
    im = Image.open(f'{H}bg-{b}.webp').convert('RGB'); im.thumbnail((1920, 1920)); im.save(f'public/roguelike/bg/{b}.webp', quality=80, method=6); print(b, im.size, os.path.getsize(f'public/roguelike/bg/{b}.webp') // 1024)
