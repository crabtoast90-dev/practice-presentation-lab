import * as T from './three.js'
import {v,rot,at,landmarks,waist,pelvis,neck,smooth,rows,sat,rad} from './model.js'
import {pose,step,historyAt} from './score.js'
const sub=(p,q)=>p.clone().sub(q)
const unit=d=>d.clone().normalize()
const up=v(0,1,0)
const basis=(x,y)=>new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,v().crossVectors(x,y)))
function joint(a,b,pole,u,l){
 const d=sub(b,a),r=d.length(),n=d.normalize()
 const mid=(r*r+u*u-l*l)/(2*r)
 const d2=u*u-mid*mid
 const rise=Math.sqrt(.0006+.5*(d2+Math.hypot(d2,.003)))
 return a.clone().addScaledVector(n,mid).addScaledVector(pole.projectOnPlane(n).normalize(),rise)
}
function place(b,src,dst,q){
 b.matrix.makeRotationFromQuaternion(q).setPosition(sub(dst,src.clone().applyQuaternion(q)))
 b.matrixWorldNeedsUpdate=true
}
// Map a bind segment to the solved endpoints. A second axis controls twist.
function segment(b,src,end,a,z,ref,target){
 const d=sub(end,src),dir=sub(z,a)
 const k=dir.length()/d.length()
 d.normalize();dir.normalize()
 const frame=(y,x)=>basis(x.projectOnPlane(y).normalize(),y)
 const q=frame(dir,target).multiply(frame(d,ref).invert())
 place(b,src,a,q)
 const e=b.matrix.elements
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)e[i*4+j]+=(k-1)*d.getComponent(i)*dir.getComponent(j)
 b.matrix.setPosition(sub(a,src.clone().applyMatrix4(b.matrix.clone().setPosition(0,0,0))))
}
export function animate(m,move,f,breath=0){
 const {rig}=m,p=pose(move,f,breath)
 const {root,base,plate,face,belt,chin,grip,blade}=p
 place(rig.base,pelvis,root,base)
 place(rig.plate,waist,belt,plate)
 place(rig.face,neck,chin,face)
 const prev=pose(move,f-2,breath)
 const bun=v(0,1.57,-.085)
 place(rig.bun,bun,at(chin,face,sub(bun,neck)),face.clone().multiply(rot((prev.c-p.c)*.31,(prev.b-p.b)*.82+breath*1.5,0)))
 m.sword.position.copy(grip);m.sword.quaternion.copy(blade)
 const axis=up.clone().applyQuaternion(blade)
 // The guard hand sets the edge, then the pommel hand rotates and
 // takes up the remaining space. Both grips are firm before push-off.
 const combo=move==='pair'
 const lock=combo?smooth(1,10,f)-smooth(61,78,f):smooth(24,31,f)-smooth(53,68,f)
 const foreSet=combo?smooth(25,32,f)-smooth(60,69,f):0
 const rearSet=combo?smooth(29,37,f)-smooth(60,69,f):0
 const feet=[]
 for(const s of [-1,1]){
  const {hip,knee,ankle,shoulder,elbow,wrist}=landmarks(s)
  const {p:heel,q}=step(move,f,s),socket=at(root,base,sub(hip,pelvis))
  const forward=v(s*.36,0,1).applyQuaternion(base).lerp(v(0,0,1).applyQuaternion(q),.48)
  const bend=joint(socket,heel,forward,.418,.383)
  const across=v(1,0,0).applyQuaternion(base).lerp(v(1,0,0).applyQuaternion(q),.48)
  segment(rig['thigh'+s],hip,knee,socket,bend,v(1,0,0),across.clone())
  segment(rig['shin'+s],knee,ankle,bend,heel,v(1,0,0),across)
  place(rig['boot'+s],ankle,heel,q)
  feet.push(at(heel,q,v(0,-.092,.053)))
  const hand=grip.clone().addScaledVector(axis,-(.062+(combo?.009:0)*lock+(s<0?.002*foreSet:.01*rearSet))*s)
  const anchor=at(belt,plate,sub(shoulder,waist))
  const high=smooth(.03,.48,hand.y-anchor.y)
  const reach=smooth(.46,.68,anchor.distanceTo(hand))
  anchor.addScaledVector(unit(sub(hand,anchor)),.064*reach).y+=high*.046
  const pole=v(s*(.82+high*.7),-.93+high*.97,-.14+.48*high).applyQuaternion(plate)
  const guess=joint(anchor,hand,pole.clone(),.265,.354)
  const along=unit(sub(guess,hand))
  const cross=along.clone().projectOnPlane(axis).normalize()
  if(lock>0){
   const phi=(combo?(s<0?-102-36*foreSet:72-23*rearSet):(s<0?-67:67))*rad
   const fixed=v(Math.cos(phi),0,Math.sin(phi)).applyQuaternion(blade)
   cross.lerp(fixed,lock).normalize()
  }
  const flex=Math.asin(along.dot(axis))
  const angle=Math.max(-1.14,Math.min(.83,flex*1.22+.15))
  const cs=Math.cos(angle),sn=Math.sin(angle)
  // Offset the wrist from the shaft even at full extension.
  const cuff=hand.clone().addScaledVector(cross,.044+.059*cs+.019*sn).addScaledVector(axis,.059*sn-.019*cs)
  const crook=joint(anchor,cuff,pole,.265,.254)
  const out=v(0,0,1).applyQuaternion(plate)
  const twist=v(s,0,0).applyQuaternion(plate)
  const lateral=v(s*.84,.54,0)
  segment(rig['upper'+s],shoulder,elbow,anchor,crook,lateral.clone(),twist.clone().addScaledVector(out,-.62))
  segment(rig['fore'+s],elbow,wrist,crook,cuff,lateral,twist.addScaledVector(out,-.13).addScaledVector(v(0,1,0),.37))
  const fist=s<0?m.fist:m.left
  fist.position.copy(hand)
  fist.quaternion.copy(basis(cross,axis))
  fist.scale.z=s
  // Bend just the leather gauntlet toward the sleeve, keeping the fingers rigid.
  if(!fist.userData.original){
   fist.geometry=fist.geometry.clone()
   fist.userData.original=fist.geometry.attributes.position.array.slice()
  }
  const a=fist.geometry.attributes.position,b=fist.userData.original
  for(let i=0;i<a.count;i++){
   const k=i*3,w=smooth(.042,.109,b[k]),x=b[k]-.044,y=b[k+1]
   a.setXY(i,b[k]+w*(x*(cs-1)-y*sn),y+w*(x*sn+y*(cs-1)))
  }
  a.needsUpdate=true
 }
 // Sample the motion at successively older times down the mantle. Integrate the
 // curved centreline by arc length so the lower edge rises as it swings out.
 const top=v(0,1.385,-.15),center=at(belt,plate,sub(top,waist))
 for(let i=0;i<=rows;i++){
  const k=i/rows,t=historyAt(move,f-7*k),d=historyAt(move,f-12*k)
  const lag=(t.c-p.c)*rad,flare=t.flare
  const angle=.045+.23*Math.exp(-k*6)+flare*(.93+1.1*k)+.045*Math.sin(8*k+breath*1.6)+.018*breath
  const heading=p.c+(t.c-p.c)*.75+(p.h-p.c)*k*.6
  const q=rot(heading,angle/rad,Math.max(-31,Math.min(31,lag*20)))
  if(i)center.add(v(0,-1.08/rows,0).applyQuaternion(q))
  const target=center.clone()
  target.x+=sat(k*2)*(d.x-root.x)*.38
  target.z+=sat(k*2)*(d.z-root.z)*.56
  const roll=(p.c-d.c)*.15*k+3*Math.sin(6*k+breath)
  place(rig['c'+i],v(0,1.385-k*1.08,-.15-.009*k),target,rot(heading+lag*12,0,roll))
 }
 return feet
}
