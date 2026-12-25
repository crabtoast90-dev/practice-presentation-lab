# python3 dev/arms.py attack who : frames where a limb is off its length or a wrist turns fast, and which way each elbow points
import json,subprocess,sys,tempfile
from pathlib import Path
import numpy as np
sys.path.insert(0,str(Path(__file__).resolve().parent.parent));import check
n,w=sys.argv[1:3];d=tempfile.mkdtemp();subprocess.run(['node',str(Path(__file__).parent/'export.mjs'),d,n],check=True);D=json.load(open(f'{d}/{n}.json'))[w];B=check.Body(D,False);W=check.wrists(B)
for k,M in enumerate(B.m):
    j=B.joints(M);t=[]
    for s in('left','right'):
        e=j[f'{s} elbow']-j[f'{s} shoulder'];f=j[f'{s} wrist']-j[f'{s} elbow'];c=M[B.ix['chest']][:3,:3].T@(j[f'{s} elbow']-(j[f'{s} shoulder']+j[f'{s} wrist'])/2);c/=max(1e-6,np.linalg.norm(c))
        t.append(f"{s} wrist turn {W[s][0][k-1] if k else 0:5.1f}  upper {np.linalg.norm(e)*1e3-300:+6.1f} fore {np.linalg.norm(f)*1e3-300:+6.1f} mm  reach {np.linalg.norm(j[f'{s} wrist']-j[f'{s} shoulder']):.3f} elbow "+' '.join(f'{x:+.2f}' for x in c))
    print(k,' | '.join(t))
