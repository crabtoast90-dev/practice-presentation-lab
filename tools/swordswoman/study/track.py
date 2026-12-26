import sys,json,cv2,numpy as np,mediapipe as mp
from mediapipe.tasks import python as P
from mediapipe.tasks.python import vision as Vv
S='/tmp/claude-0/s/768263852769/scratchpad/'; c=sys.argv[1]
fr=[cv2.imread(f'{S}{c}-{i:03d}.jpg') for i in range(1,121)]
L=Vv.PoseLandmarker.create_from_options(Vv.PoseLandmarkerOptions(base_options=P.BaseOptions(model_asset_path=S+'mp/pose.task'),running_mode=Vv.RunningMode.VIDEO))
out=[];x0,y0,w=230,60,600
vis=[]
for i,f in enumerate(fr):
    k=cv2.resize(f[y0:y0+640,x0:x0+w],None,fx=1.6,fy=1.6)
    k=cv2.convertScaleAbs(k,alpha=1.5,beta=20)
    r=L.detect_for_video(mp.Image(image_format=mp.ImageFormat.SRGB,data=cv2.cvtColor(k,cv2.COLOR_BGR2RGB)),int(i*1000/24))
    if not r.pose_landmarks: out.append(None);print('none',i);continue
    p=[(x0+l.x*w,y0+l.y*640,l.visibility) for l in r.pose_landmarks[0]];q=[(l.x,l.y,l.z) for l in r.pose_world_landmarks[0]]
    out.append(dict(p=p,q=q))
    if i%4==0:
        g=f.copy()
        for a,b in [(11,13),(13,15),(12,14),(14,16),(23,25),(25,27),(24,26),(26,28),(11,12),(23,24),(27,31),(28,32)]:
            cv2.line(g,tuple(int(v) for v in p[a][:2]),tuple(int(v) for v in p[b][:2]),(0,255,0) if a%2 else (0,160,255),2)
        cv2.putText(g,str(i),(240,60),0,1,(255,255,255),2);vis.append(g[:,200:760])
json.dump(out,open(S+c+'-lm.json','w'))
rows=[np.hstack(vis[i:i+10]) for i in range(0,30,10)];cv2.imwrite(S+c+'-lm.jpg',cv2.resize(np.vstack(rows),None,fx=.45,fy=.45))
