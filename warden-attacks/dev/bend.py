# how far each wrist is bent (angle from the forearm to the back of the hand), per attack and fighter
import json,subprocess,sys,tempfile
from pathlib import Path
import numpy as np
R=Path(__file__).resolve().parent.parent;sys.path.insert(0,str(R));import check
d=tempfile.mkdtemp();[p.wait() for p in[subprocess.Popen(['node',str(R/'dev/export.mjs'),d,n]) for n in check.ATTACKS]]
for n in check.ATTACKS:
    for w in'AD':
        B=check.Body(json.load(open(f'{d}/{n}.json'))[w],False);o=[]
        for S,s in(('L','left'),('R','right')):
            J=[B.joints(M) for M in B.m];f=np.array([j[s+' wrist']-j[s+' elbow'] for j in J]);f/=np.linalg.norm(f,axis=1)[:,None];b=np.degrees(np.arccos(np.clip((f*B.m[:,B.ix['hand'+S],:3,2]).sum(1),-1,1)));k=int(b.argmax());o.append(f'{s} guard {b[0]:.0f} mean {b.mean():.0f} most {b.max():.0f} at {k}, over 65 deg on {(b>65).sum()} frames')
        W=check.wrists(B);print(n,w,'|'.join(o),'| fifth',round(max(np.convolve(t,np.ones(12),'valid').max() for t,h in W.values())))
