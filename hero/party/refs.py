# Reference pictures for the party's new animations: the first idle frame of each Royal Squad sprite, enlarged on a clear 1024 square.
import json
from PIL import Image
S='/home/user/royal-squad-dynasty/public/sprites/'
for u,f in dict(knight='knight-drawn-pixel-blue',rogue='rogue-pixel-blue',mage='mage-pixel-blue').items():
    m=json.load(open(S+f+'.json')); im=Image.open(S+f+'.webp').convert('RGBA').crop((0,0,m['w'],m['h'])); k=7
    o=Image.new('RGBA',(1024,1024)); b=im.resize((im.width*k,im.height*k),Image.NEAREST); o.paste(b,((1024-b.width)//2,(1024-b.height)//2),b); o.save(f'hero/party/ref-{u}.png')
