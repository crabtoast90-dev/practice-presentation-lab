# python3 dev/probe.py attack from to : where things are, frame by frame, seen from the attacker's starting place (forward, up)
import json,subprocess,sys,tempfile
from pathlib import Path
import numpy as np
n,a,b=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);d=tempfile.mkdtemp();subprocess.run(['node',str(Path(__file__).parent/'export.mjs'),d,n],check=True);D=json.load(open(f'{d}/{n}.json'))
P=lambda w,p,l:[(np.array(m[D[w]['names'].index(p)]).reshape(4,4).T@np.array([*l,1]))[:3] for m in D[w]['frames']]
X={'A hips':P('A','hips',(0,0,0)),'A grip':P('A','sword',(0,0,0)),'A tip':P('A','sword',(0,1.37,0)),'D hips':P('D','hips',(0,0,0)),'D chest front':P('D','chest',(0,.13,.21)),'D tip':P('D','sword',(0,1.37,0))}
print('frame '+' '.join(f'{k:>20s}' for k in X))
for k in range(a,b+1):print(f'{k:5d} '+' '.join(f'{-v[k][0]:6.2f} {v[k][1]:6.2f} {1.55-v[k][2]:6.2f}' for v in X.values()))
