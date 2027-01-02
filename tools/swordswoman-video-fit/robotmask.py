"""Cut-outs of the robot for the pose reader, by color against the empty background.   robotmask.py folder from to step floor_line on_feet_before left_edge wall_x0,x1 frame:top,... rear_from"""
import sys,cv2,numpy as np
out,a,b,st,FL,DOWN=sys.argv[1],*map(int,sys.argv[2:7]);L=int(sys.argv[7]) if len(sys.argv)>7 else 1150;bg=cv2.imread(out+'/bg.png').astype(int);res=[]
TOPS=dict(x.split(':') for x in sys.argv[9].split(',')) if len(sys.argv)>9 else {};TOP=lambda i:int(TOPS.get(str(i),0));REAR=int(sys.argv[10]) if len(sys.argv)>10 else 999
# the empty background still shows the robot where it stood for most of the clip: take the bare wall beside it instead
if len(sys.argv)>8: x0,x1=map(int,sys.argv[8].split(','));w=np.linspace(0,1,x1-x0)[None,:,None];bg[:,x0:x1]=(bg[:,x0-1:x0]*(1-w)+bg[:,x1:x1+1]*w).astype(int)
for i in [2]*(a>8)+list(range(a,b,st)):
    f=cv2.imread(f'{out}/{i:03d}.jpg').astype(int);lum=f.mean(2);sat=f.max(2)-f.min(2);d=lum-bg.mean(2)
    sh=((d>16)&(sat<30)).astype(np.uint8);sh=cv2.morphologyEx(sh,cv2.MORPH_OPEN,cv2.getStructuringElement(2,(13,13)));dk=((d<-45)&(sat<24)&(lum<130)).astype(np.uint8);dk=cv2.morphologyEx(dk,cv2.MORPH_OPEN,cv2.getStructuringElement(2,(11,11)))
    M=sh|(dk&cv2.dilate(sh,np.ones((31,31),np.uint8)));M[:,:L]=0;M[:TOP(i)]=0;J=cv2.dilate(M,np.ones((45,45),np.uint8));n,lab,s,c=cv2.connectedComponentsWithStats(J);k=1+int(np.argmax([(M[lab==q]).sum() for q in range(1,n)]));M=M&(lab==k).astype(np.uint8)
    p=np.stack(np.nonzero(M)[::-1],1).astype(np.int32)
    if i<DOWN:m=np.median(p[:,0]);p=np.vstack([p,[[m-70,FL],[m+70,FL]]]).astype(np.int32)
    if i>=REAR:
        lo=p[p[:,1]>np.percentile(p[:,1],85)];p=np.vstack([p,[[lo[:,0].min()-5,FL-12],[lo[:,0].max()+105,FL-12],[lo[:,0].max()+110,FL-90]]]).astype(np.int32)
    H=cv2.fillConvexPoly(np.zeros_like(M),cv2.convexHull(p),1);H=cv2.dilate(H,np.ones((31,31),np.uint8));cv2.imwrite(f'{out}/r{i:03d}.png',H*255);res.append((i,int(H.sum())//1000))
print(res)
