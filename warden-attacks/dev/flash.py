# python3 dev/flash.py attack:from-to ...   the light check on a few stretches of the close camera only; WHERE shows the patch (column, row of 16 x 9)
import sys,tempfile
from pathlib import Path
from multiprocessing import Pool
import numpy as np
R=Path(__file__).resolve().parent.parent;sys.path.insert(0,str(R));import pictures as p
if __name__=='__main__':
    d=Path(tempfile.mkdtemp());J=[]
    for a in sys.argv[1:]:
        n,r=a.split(':');x,y=map(int,r.split('-'));J+=[(n,'close',k) for k in range(x,y+1)]
    with Pool(4) as q:q.map(p.draw,[(R/'warden-attacks.html',d,J[k::4]) for k in range(4)])
    for a in sys.argv[1:]:
        n,r=a.split(':');x,y=map(int,r.split('-'));P=np.array([p.small(d/f'{n}_close_{k:04d}.png') for k in range(x,y+1)]).mean(3)[:,:135].reshape(-1,9,15,16,15).mean((2,4));u,v,B=P[:-2],P[2:],P[1:-1]
        s=np.maximum(np.minimum(B-u,B-v),np.minimum(u-B,v-B))
        for i in np.argsort(-s.ravel())[:3]:k=np.unravel_index(i,s.shape);print(n,'frame',x+1+k[0],'patch',k[2],k[1],f'{s[k]:.1f}%')
