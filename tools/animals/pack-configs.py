# Which drawn sheet, which frames in which order, how long each is held, and small moves (dx forward, up: percent of the animal's height). -> hero/animals/pack/*.json
#   python3 -I tools/animals/pack-configs.py
import json, os
D = 'hero/animals/sheets/'; os.makedirs('hero/animals/pack', exist_ok=True)
def save(a, stand, anims, **k):
    for an, A in anims.items():
        A.setdefault('sheets', [f'{D}{a}-{an}-a{A.pop("t", 1)}.webp']); A.setdefault('cols', 4); A.setdefault('rows', 2); A.setdefault('align', 'cell'); A.setdefault('pitch', 4); A.setdefault('height', stand * 4 if k.get('pixel', True) else 316)
        if an in ('idle', 'move'): A['loop'] = 1
    json.dump(dict(unit=a, stand=stand, pixel=k.pop('pixel', True), colours=k.pop('colours', 48), anims=anims, **k), open(f'hero/animals/pack/{a}.json', 'w'), indent=1)
def cheetah(a, stand, **k):
    save(a, stand, dict(idle=dict(rows=1, ms=[260, 220, 260, 220]), move=dict(ms=62),
        attack=dict(hit=3, ms=[110, 90, 70, 60, 140, 90, 80, 80], dx=[-6, -12, 10, 26, 30, 20, 8, 0], up=[0, 0, 8, 6, 0, 0, 0, 0]),
        flinch=dict(rows=1, ms=[50, 130, 80, 70], dx=[-5, -14, -8, 0]), defeat=dict(t=2, ms=[90, 90, 110, 130, 120, 100, 90, 400], dx=[-8, -8, -6, -6, -6, -4, -4, -4])), **k)
cheetah('cheetah', 79); cheetah('cheetah-smooth', 240, pixel=False)
save('elephant', 90, dict(idle=dict(rows=1, ms=[420, 340, 420, 340]),
    move=dict(sheets=[f'{D}elephant-move-a1.webp', f'{D}elephant-move-a2.webp'], rows=2, cells=[15, 12, 10, 13, 8, 0], ms=[150, 150, 140, 80, 100, 150]),
    attack=dict(hit=3, ms=[120, 130, 260, 60, 240, 130, 110, 100], dx=[-4, -8, -4, 14, 16, 12, 6, 0]),
    flinch=dict(rows=1, ms=[60, 140, 90, 70], dx=[-2, -5, -3, 0]), defeat=dict(t=2, ms=[120, 130, 150, 150, 130, 130, 110, 400], dx=[-3, -3, 0, 0, 0, 0, 0, 0])))
G = 1.08
save('eagle', 80, dict(idle=dict(groundAt=G, ms=[90, 70, 70, 70, 80, 70, 70, 70]), move=dict(groundAt=G, ms=65),
    attack=dict(groundAt=G, hit=3, ms=[150, 110, 90, 60, 170, 130, 110, 100], dx=[-16, -8, 22, 46, 48, 34, 14, 0], up=[14, 12, -8, -24, -24, -12, -3, 0]),
    flinch=dict(rows=1, groundAt=G, ms=[50, 130, 80, 70], dx=[-6, -16, -8, 0], up=[0, 4, 0, 0]),
    defeat=dict(cells=[0, 1, 3, 3, 4, 6, 7, 7], groundAt=[G, G, G, G, 'own', 'own', 'own', 'own'], ms=[80, 90, 90, 90, 110, 110, 100, 400], dx=[-10, -16, -16, -14, -12, -10, -10, -10], up=[0, 2, -14, -32, 0, 0, 0, 0])))
save('cobra', 77, dict(idle=dict(rows=1, ms=[300, 260, 300, 260]), move=dict(sheets=[D + 'cobra-move-code.webp'], ms=85),
    attack=dict(hit=3, ms=[110, 190, 110, 60, 210, 120, 110, 90], dx=[-2, -4, 0, 4, 4, 2, 0, 0]),
    flinch=dict(rows=1, ms=[50, 130, 80, 70], dx=[-3, -7, -3, 0]), defeat=dict(ms=[90, 110, 110, 110, 100, 100, 90, 400])))
save('frog', 72, dict(idle=dict(rows=1, ms=[380, 160, 260, 200]), move=dict(groundAt=.884, ms=[70, 70, 60, 80, 90, 80, 60, 70], up=[0, 0, 0, 22, 32, 16, 0, 0]),
    attack=dict(hit=3, ms=[80, 130, 60, 50, 110, 60, 110, 80], dx=[-8, -12, 6, 10, 10, 8, 2, 0]),
    flinch=dict(rows=1, ms=[50, 130, 80, 70], dx=[-8, -20, -10, 0], up=[0, 6, 0, 0]), defeat=dict(ms=[80, 80, 110, 90, 90, 90, 100, 400], dx=[-10, -20, -34, -40, -42, -42, -42, -42], up=[0, 4, 22, 0, 4, 0, 0, 0])))
