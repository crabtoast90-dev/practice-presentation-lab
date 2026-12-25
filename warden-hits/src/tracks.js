// Runs both fighters once at load and keeps every part's place 120 times a second. After that, any moment can be looked up in any order.
import * as T from 'three';import {Rig,Cape,comboPose,guardPose,toWorld,sm} from './rig.js';import {CUTS} from './moves.js';import {defPose,TOUCH,LANDS,KNEE} from './defender.js';
const C=globalThis.CLOCK;export const HZ=120,N=Math.round(C.loop*HZ),ADV=CUTS.adv;const PI=Math.PI;
// they travel along -z. A: the attacker, exactly his own attack. D: the defender, facing him.
export const START={A:[0,1.6,PI],D:[.10,1.6-3.08,0]};
const poseA=(t,bt,root)=>{const o=toWorld(comboPose(t,bt),root);o.kw=sm(0,.35,t)*(1-sm(CUTS.len-.45,CUTS.len-.05,t));o.floor=t>CUTS.im-.25&&t<CUTS.im+.45?-.02:.02;return o};
const poseD=(t,bt,root)=>toWorld(defPose(t,bt),root);
export function record(who,parts,scene,capeMat,cloth=true){
  const rig=new Rig(parts,scene),cape=cloth?new Cape(capeMat):null;if(cape)scene.add(cape.mesh);const pose=who=='A'?poseA:poseD;
  const names=Object.keys(parts).filter(n=>!['belt','rimL','rimR'].includes(n)),M=names.length*16,P=cape?cape.p.length:0,run=[0,1].map(()=>({m:new Float64Array((N+1)*M),c:new Float32Array((N+1)*P)}));
  const root=k=>[START[who][0],START[who][1]+(1-k)*ADV,START[who][2]];
  const o=pose(0,0,root(0)),J=rig.apply(o,root(0),0);rig.hv.set(0,0,0);rig.ha.set(0,0,0);if(cape){cape.reset(J.chest,J);for(let i=0;i<240;i++)cape.step(J.chest,J,1/HZ)}
  const keep=(k,i)=>{names.forEach((n,j)=>parts[n].matrix.toArray(run[k].m,i*M+j*16));if(cape)run[k].c.set(cape.p,i*P)};
  // twice round: the first gets cloth and springs going, the second is kept
  for(const k of[0,1]){keep(k,0);for(let i=1;i<=N;i++){const J=rig.apply(pose(i/HZ,k*C.loop+i/HZ,root(k)),root(k),1/HZ);if(cape)cape.step(J.chest,J,1/HZ);keep(k,i)}}
  // the last half second eases into the end of the first round, which is where the second began: no seam
  const F=60,a=run[1],b=run[0];for(let i=N-F;i<=N;i++){const w=sm(N-F,N,i);for(let j=0;j<M;j++){const z=j%16==14?ADV:0,q=i*M+j;a.m[q]+=(b.m[q]-z-a.m[q])*w}for(let j=0;j<P;j++){const z=j%3==2?ADV:0,q=i*P+j;a.c[q]+=(b.c[q]-z-a.c[q])*w}}
  return{names,parts,cape,m:a.m,c:a.c,M,P,
    // the matrix of one part at time t
    at(n,t,out=new T.Matrix4()){const x=Math.min(N,Math.max(0,t*HZ)),i=Math.min(N-1,Math.floor(x)),f=x-i,j=names.indexOf(n)*16,e=out.elements;for(let k=0;k<16;k++){const u=a.m[i*M+j+k];e[k]=u+(a.m[(i+1)*M+j+k]-u)*f}return out},
    show(t){const x=Math.min(N,Math.max(0,t*HZ)),i=Math.min(N-1,Math.floor(x)),f=x-i;names.forEach(n=>{this.at(n,t,parts[n].matrix);parts[n].matrixWorldNeedsUpdate=true});
      if(cape){const p=cape.p;for(let j=0;j<P;j++){const u=a.c[i*P+j];p[j]=u+(a.c[(i+1)*P+j]-u)*f}cape.draw()}}}}
export {TOUCH,LANDS,KNEE};
