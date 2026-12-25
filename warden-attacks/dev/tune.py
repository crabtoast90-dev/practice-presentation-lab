# WHO=D for the target. The best poses are written to src/tuned.js.
# python3 dev/tune.py attack seconds key.prop[.index]:lo:hi ...   looks for poses with calmer wrists and no plate through plate 
import json,os,random,subprocess,sys,tempfile,time
from multiprocessing.pool import ThreadPool
from pathlib import Path
import numpy as np
R=Path(__file__).resolve().parent.parent;sys.path.insert(0,str(R));import check
WHO=os.environ.get('WHO','A');w='B' if WHO=='D' else 'A'
n,sec=sys.argv[1],float(sys.argv[2]);V=[a.split(':') for a in sys.argv[3:]];V=[(k,float(a),float(b)) for k,a,b in V]
base=json.loads(subprocess.run(['node','--input-type=module','-e',f"import {{A,B}} from './src/attacks.js';console.log(JSON.stringify({w}.{n}.keys))"],cwd=R,capture_output=True,text=True,check=True).stdout)
def get(k):
    i,*r=k.split('.');x=base[int(i)]
    for q in r:x=x[int(q) if q.isdigit() else q]
    return x
P=[p for p in check.pairs() if p[0][:4] in('swor','farm','uarm')]
code='''import json,sys
sys.path.insert(0,%r);import check,numpy as np
B=check.Body(json.load(open(sys.argv[1]))[sys.argv[2]]);W=check.wrists(B);P=[p for p in check.pairs() if p[0][:4] in('swor','farm','uarm')]
run=max(np.convolve(t,np.ones(12),'valid').max() for t,h in W.values());one=max(t.max() for t,h in W.values());tot=sum(t.sum() for t,h in W.values())
J=[B.joints(M) for M in B.m];bend=0
for S,q in(('L','left'),('R','right')):
    f=np.array([j[q+' wrist']-j[q+' elbow'] for j in J]);f/=np.linalg.norm(f,axis=1)[:,None];x=np.degrees(np.arccos(np.clip((f*B.m[:,B.ix['hand'+S],:3,2]).sum(1),-1,1)));bend+=np.maximum(0,x-50).sum()*.03+max(0,x.max()-70)*2
deep=0;w=0;o=''
for a,b in P:
    d=max(-B.signed(b,M,B.world(a,M,B.pts[a]),.001).min() for M in B.m[::2])
    if d>.0085:deep+=d-.0085
    if d>w:w=d;o=a+' in '+b
J=[B.joints(M) for M in B.m];X=np.array([[j[q] for q in j] for j in J]);st=np.linalg.norm(np.roll(X,-1,0)-X,axis=2);pop=float(np.where(st>.02,st/np.maximum(np.maximum(np.roll(st,1,0),np.roll(st,-1,0)),1e-9),0).max())
L=0
for M in B.m[::2]:
    j=B.joints(M)
    for s in('left','right'):L=max(L,abs(np.linalg.norm(j[s+' shoulder']-j[s+' elbow'])-.3),abs(np.linalg.norm(j[s+' wrist']-j[s+' elbow'])-.3))
print(json.dumps([bend+2*max(0,run-100)+4*max(0,one-18)+tot*.03+deep*4000+max(0,L-.0009)*20000+30*max(0,pop-2.7),round(bend),round(run),round(one),round(tot),round(w*100,1),o,round(L*1000,1),round(pop,1)]))'''%str(R)
def score(x):
    d=tempfile.mkdtemp();e=dict(os.environ,ALONE='1' if WHO=='A' else '',SET=','.join(f'{w}.{n}.{k}={v:.3f}' for k,v in x.items()),OPENBLAS_NUM_THREADS='1')
    r=subprocess.run(['node',str(R/'dev/export.mjs'),d,n],env=e,capture_output=True,text=True)
    if r.returncode:return[1e9,r.stderr[-300:]]
    r=subprocess.run([sys.executable,'-c',code,f'{d}/{n}.json',WHO],env=e,capture_output=True,text=True);subprocess.run(['rm','-r',d]);return json.loads(r.stdout) if r.stdout else[1e9,r.stderr[-300:]]
best={k:float(get(k)) for k,_,_ in V};sb=score(best);print('start',sb,flush=True);t0=time.time();sig=.35;random.seed(1)
def cand():
    x=dict(best)
    for k,a,b in random.sample(V,min(len(V),random.choice([1,2,3,5]))):x[k]=min(b,max(a,x[k]+random.gauss(0,sig)*(b-a)))
    return x
with ThreadPool(int(os.environ.get('JOBS',4))) as p:
    while time.time()-t0<sec:
        C=[cand() for _ in range(4)];S=p.map(score,C);i=min(range(4),key=lambda i:S[i][0])
        if S[i][0]<sb[0]:best,sb=C[i],S[i];print(f'{time.time()-t0:.0f}s',sb,flush=True)
        else:sig=max(.08,sig*.96)
import re
b={k:round(v,2) for k,v in best.items()};print(json.dumps(b));f=R/'src/tuned.js';q=f.read_text();i=q.index('{\n');T=json.loads(q[i:].rstrip().rstrip(';'))
T.setdefault(f'{w}.{n}',{}).update(b);f.write_text(q[:i]+'{\n'+',\n'.join(f'"{k}":'+json.dumps(v) for k,v in T.items())+'\n};\n')
