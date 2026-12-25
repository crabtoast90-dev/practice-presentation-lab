# enlarged crops that follow one fighter's hands, from pictures already drawn: python3 dev/hands.py folder out.png who attack:frame,frame ... (needs node for where the hands are)
import json,subprocess,sys,tempfile,os
from pathlib import Path
import numpy as np
from PIL import Image,ImageDraw
folder,out,who=sys.argv[1:4];cam='high' if os.environ.get('CAM')=='high' else 'close';half=int(os.environ.get('HALF',230));tiles=[]
az,el,dist,y0=(1.471,.055,5.6,1.20) if cam=='close' else (1.12,.64,7.6,.80)
P=np.array([np.sin(az)*np.cos(el)*dist,y0+np.sin(el)*dist,np.cos(az)*np.cos(el)*dist]);F=np.array([0,y0,0])-P;F/=np.linalg.norm(F);X=np.cross(F,[0,1,0]);X/=np.linalg.norm(X);Y=np.cross(X,F);f=540/np.tan(np.radians(16))
d=tempfile.mkdtemp();subprocess.run(['node',str(Path(__file__).parent/'export.mjs'),d,*{a.split(':')[0] for a in sys.argv[4:]}],check=True)
for a in sys.argv[4:]:
    n,fr=a.split(':');D=json.load(open(f'{d}/{n}.json'))[who];i=D['names'].index('sword')
    for k in map(int,fr.split(',')):
        p=Path(folder)/f'{n}_{cam}_{k:04d}.png'
        if not p.exists():print('not drawn yet',p.name);continue
        q=np.array(D['frames'][k][i][12:15])-P;z=q@F;x,y=960+f*(q@X)/z,540-f*(q@Y)/z;im=Image.open(p).convert('RGB').crop((int(x-half),int(y-half),int(x+half),int(y+half))).resize((420,420),Image.LANCZOS);ImageDraw.Draw(im).text((6,6),f'{n} {k}',fill='white');tiles.append(im)
c=6;o=Image.new('RGB',(420*c,420*-(-len(tiles)//c)))
for k,t in enumerate(tiles):o.paste(t,(k%c*420,k//c*420))
o.save(out)
