# Cuts the party's new sheets into sprite units with tools/sprites/pack.py, and copies the Royal Squad sprites the page reuses.   python3 tools/party/pack-all.py
import json, os, shutil, subprocess
S='/home/user/royal-squad-dynasty/public/sprites/'; O='public/party/sprites'; os.makedirs(O,exist_ok=True); os.makedirs('hero/party/pack',exist_ok=True)
for a in ['knight-drawn-pixel-blue','rogue-pixel-blue','mage-pixel-blue','paladin-pixel-red','hunter-pixel-red','priest-pixel-red','knight-drawn-pixel-red','rogue-pixel-red','mage-pixel-red']:
    if os.path.exists(S):
        for e in ('.webp','.json'): shutil.copy(S+a+e,f'{O}/{a}{e}')
# each sheet came back with its own pixel size (pitch) and figure height (stand, in those pixels)
for n,(pitch,stand,rows) in {'knight-heavy':(4,84,2),'knight-finisher':(4,86,4),'rogue-heavy':(4,95,2),'rogue-finisher':(5.12,77,4),'mage-heal':(5.12,85,2),'mage-finisher':(5.12,74,4)}.items():
    c=dict(unit=n,stand=stand,pixel=True,colours=48,anims={n.split('-')[1]:dict(sheets=[f'hero/party/{n}-a1.webp'],cols=4,rows=rows,ms=100,height=stand*pitch,pitch=pitch)})
    p=f'hero/party/pack/{n}.json'; json.dump(c,open(p,'w'),indent=1); subprocess.run(['python3','-I','tools/sprites/pack.py',p,O],check=True)
