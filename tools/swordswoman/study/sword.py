import sys,json,cv2,numpy as np
S='/tmp/claude-0/s/768263852769/scratchpad/'; c=sys.argv[1]
fr=np.stack([cv2.imread(f'{S}{c}-{i:03d}.jpg') for i in range(1,121)]).astype(np.float32)
other=np.stack([cv2.imread(f'{S}{"combo" if c=="slash" else "slash"}-{i:03d}.jpg') for i in range(1,121,3)]).astype(np.float32)
plate=np.median(np.concatenate([fr[::3],other]),0); plate=np.repeat(np.median(plate[:,:200],1,keepdims=True),960,1)
lm=json.load(open(S+c+'-lm.json'));out=[];vis=[]
def samp(im,x,y):
    x=np.clip(x.round().astype(int),0,959);y=np.clip(y.round().astype(int),0,719);return im[y,x]
for i in range(120):
    d=np.abs(fr[i]-plate).max(2); m=np.clip((cv2.GaussianBlur(d,(3,3),0)-9)/25,0,1)
    p=np.array(lm[i]['p']);h=(p[15,:2]+p[16,:2])/2*.5+(p[19,:2]+p[20,:2])/2*.5
    best=None;r=np.arange(30,310,3.)
    for a in np.arange(0,360,1.5):
        u=np.array([np.cos(np.radians(a)),np.sin(np.radians(a))]);n=np.array([-u[1],u[0]])
        for o in np.arange(-24,25,4):
            q=h+n*o; X=q[0]+u[0]*r;Y=q[1]+u[1]*r
            on=samp(m,X,Y);off=np.maximum(samp(m,X+n[0]*9,Y+n[1]*9),samp(m,X-n[0]*9,Y-n[1]*9))
            s=np.cumsum(on-off*1.3-.3);k=s.argmax()
            if best is None or s[k]>best[0]: best=(s[k],a,o,r[k],q,u)
    s,a,o,L,q,u=best;tip=q+u*L
    out.append(dict(score=float(s),angle=float(a),grip=q.tolist(),tip=tip.tolist(),len=float(L)))
    if 10<=i<112 and i%2==0:
        g=np.clip(fr[i]*1.6,0,255).astype(np.uint8);cv2.line(g,tuple(int(v) for v in q),tuple(int(v) for v in tip),(0,255,255),1);cv2.circle(g,tuple(int(v) for v in tip),5,(0,0,255),1)
        cv2.putText(g,f'{i} {s:.0f}',(150,60),0,1.1,(255,255,255),2);vis.append(g[20:700,120:840])
json.dump(out,open(S+c+'-sw.json','w'));rows=[np.hstack(vis[i:i+10]) for i in range(0,50,10)];cv2.imwrite(S+c+'-sw.jpg',cv2.resize(np.vstack(rows),None,fx=.36,fy=.36,interpolation=cv2.INTER_AREA))
