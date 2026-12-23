# Writes hero/sprites/pack/*.json: which sheet, which frames, how long each is held, and small forward/up moves.
# usage: python3 -I tools/sprites/pack-configs.py <work-dir>   (work-dir holds the smear-free 3D frames the guides came from)
import json, sys
W = sys.argv[1]; H = 'hero/sprites/'; BLUE = [200, 240, 354, .33, 1.02]
save = lambda n, d: json.dump(d, open(f'{H}pack/{n}.json', 'w'), indent=1)
one = lambda s, **k: dict(sheets=[H + s], cols=4, rows=k.pop('rows', 2), **k)
for fin in ('smooth', 'pixel'):
    f = lambda a, t=1: f'drawn/{fin}-{a}-a{t}.webp'
    save(f'knight-drawn-{fin}', dict(unit='knight-drawn', stand=232 if fin == 'smooth' else 77, pixel=fin == 'pixel', red=BLUE, anims=dict(
        idle=one(f('idle'), rows=1, loop=1, ms=190, align='feet'),
        walk=one(f('walk', 2 if fin == 'smooth' else 1), loop=1, ms=140, standing=2, cells=[0, 2, 1, 3]),   # the model draws a full stride but out of order
        attack=one(f('attack'), hit=3, standing=7, ms=[110, 80, 170, 45, 60, 180, 90, 80], dx=[-4, -6, -12, 16, 24, 22, 8, 0], up=[0, 2, 5, 0, 0, 0, 0, 0]),
        flinch=one(f('flinch'), rows=1, standing=3, ms=[50, 130, 80, 70], dx=[-6, -16, -8, 0]),
        defeat=one(f('defeat', 2 if fin == 'pixel' else 1), standing=0, ms=[90, 90, 70, 70, 80, 70, 80, 400], dx=[-6, -8, -14, -18, -20, -20, -20, -20], up=[0, 0, 6, 0, 0, 0, 0, 0]))))
    def rep(folder, name, d, tries, atk_ms, atk_idx, stand):
        g = lambda a, idx, **k: one(f'{folder}{"" if folder.endswith("/") else "-"}{a}-a{tries.get(a, 1)}.webp', guide=f'{H}{"repaint" if name == "knight" else "mage"}/guide-{a}.webp', ns=f'{W}/ns/{name}-3d-smooth-blue.json', frames3d=f'{W}/{d}/frames.json', idx3d=idx, **k)
        save(f'{name}-repaint-{fin}', dict(unit=f'{name}-repaint', stand=stand if fin == 'smooth' else round(stand * .285), pixel=fin == 'pixel', red=BLUE, anims=dict(
            idle=g('idle', [0, 2, 4, 6], rows=1, loop=1, ms=230), walk=g('walk', [0, 1, 2, 4, 5, 6, 7, 9], loop=1, ms=95),
            run=g('run', list(range(8)), loop=1, ms=70), attack=g('attack', atk_idx, hit=3, ms=atk_ms),
            flinch=g('flinch', [0, 1, 2, 4], rows=1, ms=[45, 120, 90, 80]), defeat=g('defeat', list(range(1, 9)), ms=[60, 55, 55, 55, 120, 70, 70, 400]))))
    rep('repaint/smooth', 'knight', 'k3', dict(idle=2, walk=2, attack=2, defeat=3), [90, 60, 240, 45, 130, 90, 80, 80], [1, 2, 4, 5, 6, 7, 8, 9], 232)
    rep('mage/', 'mage', 'm3', dict(walk=2, defeat=2), [110, 80, 260, 50, 150, 90, 80, 80], [1, 3, 4, 5, 6, 7, 8, 9], 254)
save('swordswoman-drawn-pixel', dict(unit='swordswoman-drawn', stand=85, pixel=True, colours=40, blue=[165, 215, 216, .3, 1.18], red=[165, 215, 350, .3, 1.18], anims=dict(
    idle=one('anime/idle-a1.webp', rows=1, loop=1, ms=190, align='feet'),
    walk=one('anime/walk-a1.webp', loop=1, ms=140, standing=2, cells=[0, 2, 1, 3]),
    run=one('anime/run-g1.webp', loop=1, ms=95, height=427, cells=[3, 1, 2, 0], up=[4, 0, 0, 4]),
    attack=one('anime/attack-a1.webp', rows=4, hit=7, standing=15, ms=[90, 260, 60, 60, 70, 190, 40, 70, 260, 130, 90, 80, 80, 80, 80, 80],
        dx=[-3, -8, 6, 14, 22, 26, 44, 58, 60, 60, 52, 42, 32, 18, 6, 0], up=[0, 0, 10, 26, 36, 40, 20, 0, 0, 0, 0, 0, 0, 6, 0, 0]),
    flinch=one('anime/flinch-a1.webp', rows=1, standing=3, ms=[50, 140, 90, 70], dx=[-6, -14, -9, -2]),
    defeat=one('anime/defeat-a1.webp', standing=0, standScale=.97, ms=[90, 110, 170, 220, 110, 90, 90, 400], dx=[-8, -8, -6, -6, 0, 2, 4, 4]))))

# the drawn route's mages: every sheet kept on its first try
MAGE = lambda f: dict(idle=one(f('idle'), rows=1, loop=1, ms=200, align='feet'), walk=one(f('walk'), loop=1, ms=140, standing=2, cells=[0, 1, 3, 4, 6, 7]),
    attack=one(f('attack'), hit=3, standing=7, ms=[110, 130, 220, 60, 170, 100, 90, 80], dx=[-4, -6, -4, 8, 8, 6, 2, 0]),
    flinch=one(f('flinch'), rows=1, standing=3, ms=[50, 130, 80, 70], dx=[-6, -14, -8, 0]),
    defeat=one(f('defeat'), standing=0, ms=[90, 100, 150, 200, 100, 80, 80, 400], dx=[-8, -8, -6, -6, 0, 2, 4, 4]))
for fin in ('smooth', 'pixel'): save(f'mage-drawn-{fin}', dict(unit='mage-drawn', stand=254 if fin == 'smooth' else 84, pixel=fin == 'pixel', red=BLUE, anims=MAGE(lambda a: f'drawn-mage/{fin}-{a}-a1.webp')))
save('animemage-drawn-pixel', dict(unit='animemage-drawn', stand=86, pixel=True, colours=40, red=[195, 235, 350, .3, 1.1], anims=MAGE(lambda a: f'anime-mage/{a}-a1.webp')))
