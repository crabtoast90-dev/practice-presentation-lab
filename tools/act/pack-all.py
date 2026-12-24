# Cuts the act's wind-up sheets into sprite units with tools/sprites/pack.py.   python3 tools/act/pack-all.py
import json, os, subprocess
O = 'public/act/sprites'; os.makedirs(O, exist_ok=True); os.makedirs('hero/act/pack', exist_ok=True)
for n, (pitch, stand) in {'knight-wind': (4, 92), 'rogue-wind': (4.1, 99), 'mage-wind': (4.8, 88)}.items():
    c = dict(unit=n, stand=stand, pixel=True, colours=48, anims={'wind': dict(sheets=[f'hero/act/{n}-a1.webp'], cols=4, rows=2, ms=100, height=stand * pitch, pitch=pitch, align='feet')})
    p = f'hero/act/pack/{n}.json'; json.dump(c, open(p, 'w'), indent=1); subprocess.run(['python3', '-I', 'tools/sprites/pack.py', p, O], check=True)
