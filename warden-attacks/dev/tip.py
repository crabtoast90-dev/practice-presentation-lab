# where the thrust's point sits on the target's breastplate, frame by frame (his left, up, out)
import json,subprocess,sys,tempfile
from pathlib import Path
import numpy as np
R=Path(__file__).resolve().parent.parent;sys.path.insert(0,str(R));import check
d=tempfile.mkdtemp();subprocess.run(['node',str(R/'dev/export.mjs'),d,'thrust'],check=True)
D=json.load(open(f'{d}/thrust.json'));B=check.Body(D['D'],False);A=check.Body(D['A'],False)
for k in map(int,sys.argv[1].split(',')):
    m=B.m[k,B.ix['chest']];a=A.m[k,A.ix['sword']];t=a[:3,:3]@[0,1.37,0]+a[:3,3];print(k,np.round((t-m[:3,3])@m[:3,:3],3),'height %.2f'%t[1])
