// Runs both fighters through each attack once at load and keeps every part's place 120 times a second. After that, any moment can be looked up in any order.
import * as T from 'three';import {Rig,Cape,toWorld,sm} from './rig.js';import {A as ATT,B as REA,guard} from './attacks.js';
const C=globalThis.CLOCK,PI=Math.PI,R=PI/180;export const HZ=120;
export const START={A:[0,1.55,PI],D:[.0,-1.35,0]}; // facing each other, 2.9 m apart. Nobody ends anywhere but here.
// curves through the poses: smooth everywhere, except that a blow starts at full speed
function track(K,get){const n=K.length,t=K.map(k=>k.t),y=K.map(get),d=[],a=new Array(n).fill(0),b=new Array(n).fill(0);for(let i=0;i<n-1;i++)d.push((y[i+1]-y[i])/(t[i+1]-t[i]));
  for(let i=1;i<n-1;i++){if(K[i].hit){b[i]=1.5*d[i]}else if(d[i-1]*d[i]>0){const p=t[i]-t[i-1],q=t[i+1]-t[i],w1=2*q+p,w2=q+2*p;a[i]=b[i]=(w1+w2)/(w1/d[i-1]+w2/d[i])}}
  return x=>{if(x<=t[0])return y[0];if(x>=t[n-1])return y[n-1];let i=0;while(x>t[i+1])i++;const h=t[i+1]-t[i],s=(x-t[i])/h,s2=s*s,s3=s2*s;return(2*s3-3*s2+1)*y[i]+(s3-2*s2+s)*h*b[i]+(-2*s3+3*s2)*y[i+1]+(s3-s2)*h*a[i+1]}}
const near=(a,b)=>b-360*Math.round((b-a)/360);
function mover(M){const K=M.keys.map(k=>({...k,g:[...k.g],b:[...k.b]}));
  const vec=(n,m)=>{const f=[...Array(m)].map((_,i)=>track(K,k=>k[n][i]));return t=>f.map(g=>g(t))};
  return{h:vec('h',3),hr:vec('hr',3),c:vec('c',3),look:vec('look',2),g:vec('g',3),b:vec('b',2),e:track(K,k=>k.e)}}
// a foot: planted, or on its way from one print to the next, round a corner if it has to
function step(F,t){let p=F.s,lift=0,pit=0;for(const[a,b,to,h,via]of F.m){if(t>=b){p=to;continue}if(t>a){const u=(t-a)/(b-a),e=sm(0,1,u);lift=h*Math.sin(PI*Math.pow(u,.8));pit=.75*Math.sin(PI*Math.min(1,u*1.7))*(u<.6?1:0)-.22*Math.sin(PI*sm(.55,1,u));
    p=p.map((x,i)=>{const s=x+(to[i]-x)*e;return via&&i<2?s+4*e*(1-e)*(via[i]-(x+to[i])/2):s})}break}return{p,lift,pit}}
// which way the edge faces: swing the sword from straight ahead of him (edge down) to where it points by the shortest way, so it never rolls in his hands by itself; then the roll asked for
function edge(d,turn,roll){const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(Math.sin(turn),0,Math.cos(turn)),new T.Vector3(...d).normalize()),dn=new T.Vector3(0,-1,0).applyQuaternion(q),sd=new T.Vector3(Math.cos(turn),0,-Math.sin(turn)).applyQuaternion(q);return dn.multiplyScalar(Math.cos(roll)).addScaledVector(sd,Math.sin(roll)).toArray()}
const kick=(t,T0)=>{const u=(t-T0)/C.struck;return u<=0?0:u*Math.exp(1-u)};
function pose(M,V,len,t){const end=1-sm(len-.55,len-.2,t),on=sm(0,.35,t)*end,her=M.travel,
  lag=k=>on*(her?(t<M.from?0:her[k==='grip'||k==='blade'?'arms':k]):C.lead[k]),at=k=>t-lag(k);
  const hr=V.hr(at('hips')).map(x=>x*R),c=V.c(at('chest')).map(x=>x*R),lk=V.look(at('head')).map(x=>x*R),h=V.h(at('hips')),g=V.g(at('grip')),b=V.b(at('blade')),e=V.e(at('blade'))*R,ga=g[0]*R,ba=b[0]*R,el=b[1]*R;
  const s=Math.sin,k=Math.cos,d=[s(ba)*k(el),s(el),k(ba)*k(el)],ed=edge(d,ga,e),o={h,hr,c,hd:[lk[0]-hr[0]-c[0],lk[1]-hr[1]-c[1]],lp:[.35,1,.15],lg:1,w:1,sc:[0,0,.4],dc:[0,1,0],ec:[0,0,1]};
  o.sr=[h[0]+g[1]*s(ga),g[2],h[2]+g[1]*k(ga)];o.dr=d;o.er=ed;o.sole=o.lock=true;o.floor=.015;o.kw=on*(M.kw??1);o.give=M.give;
  o.L=step(M.L,t);o.R=step(M.R,t);for(const[a,z,q,m,S]of M.lift)o[S].pit+=m*sm(a,z,t)*(1-sm(q-.02,q+.1,t));
  // heavy landings send a small shudder up
  for(const[T0,,a]of M.lands){const u=t-T0;if(u>0&&u<.7){const q=a*Math.exp(-u*8)*s(u*34);o.h[1]-=q*.009;o.c[0]+=q*.022}}
  if(her){const q=kick(t,M.from);o.pk={L:[-.3*q,.1*q,-.2*q],R:[-.3*q,-.1*q,.2*q]}}
  // breath: the same at both ends of every loop
  const bt=t>len/2?t-len:t,bk=(1-sm(0,.4,t))+sm(len-.6,len,t),q=s(bt*PI*2/3.6);o.c[0]-=.028*q*bk;o.h[1]+=.006*q*bk;return o}
const REST={keys:[guard(-9),guard(9)],L:ATT.thrust.L,R:ATT.thrust.R,lift:[],lands:[]};
export function record(who,attack,parts,foe){
  const M=(who=='A'?ATT:REA)[attack],V=mover(M),VR=mover(REST),len=C[attack].loop,N=Math.round(len*HZ),F=Math.round(C.fade*HZ),T0=C[attack],root=START[who];
  const rig=new Rig(parts,{add(){}}),cape=new Cape(null);rig.wt.max=M.max;const names=Object.keys(parts).filter(n=>!['belt','rimL','rimR'].includes(n)),W=names.length*16,P=cape.p.length;
  let home=null;const rest=t=>{const o=pose(REST,VR,1e3,Math.min(0,t));o.kw=0;o.swing=home;return toWorld(o,root)};
  const m=new Float64Array((N+1)*W),c=new Float32Array((N+1)*P),pm=new Float64Array((F+1)*W),pc=new Float32Array((F+1)*P),keep=(M2,C2,i)=>{names.forEach((n,j)=>parts[n].matrix.toArray(M2,i*W+j*16));C2.set(cape.p,i*P)};
  {const r=new Rig(parts,{add(){}});r.apply(rest(0),root,0);home=r.stand()}
  // stand in guard for three seconds first: cloth and plates come to rest, the same for every attack
  let J=rig.apply(rest(-3),root,0);cape.reset(J.chest,J);const S0=3*HZ;for(let i=-S0;i<=0;i++){J=rig.apply(rest(i/HZ),root,1/HZ);cape.step(J.chest,J,1/HZ);if(i>=-F)keep(pm,pc,i+F)}
  keep(m,c,0);
  // once without the cloth, to find the way for his elbows; then for real
  const at=t=>{const o=toWorld(pose(M,V,len,t),root);if(foe&&T0.release&&t>T0.touch-.05&&t<T0.release)o.pin=foe.press(t);if(foe){const e=foe.at('sword',t).elements;o.avoid=[new T.Vector3(e[12],e[13],e[14]),new T.Vector3(e[4],e[5],e[6])]}return o};
  const try1=new Rig(parts,{add(){}});try1.wt.max=M.max;try1.apply(rest(0),root,0);try1.weigh={};for(let i=0;i<=N;i++)try1.apply(at(i/HZ),root,i?1/HZ:0);const way=try1.route(home);
  for(let i=1;i<=N;i++){const o=at(i/HZ);o.swing={L:way.L[i],R:way.R[i]};
    J=rig.apply(o,root,1/HZ);cape.step(J.chest,J,1/HZ);keep(m,c,i)}
  // the end eases into the standing guard that every loop begins from: no seam, whichever attack comes next
  for(let i=N-F;i<=N;i++){const w=sm(N-F,N,i),k=i-N+F,wb=sm(N-30,N,i);for(let j=0;j<W;j++)m[i*W+j]+=(pm[k*W+j]-m[i*W+j])*wb;for(let j=0;j<P;j++)c[i*P+j]+=(pc[k*P+j]-c[i*P+j])*w}
  const out={names,parts,len,lands:M.lands,
    at(n,t,o=new T.Matrix4()){const x=Math.min(N,Math.max(0,t*HZ)),i=Math.min(N-1,Math.floor(x+1e-9)),f=Math.max(0,x-i),j=names.indexOf(n)*16,e=o.elements;for(let k=0;k<16;k++){const u=m[i*W+j+k];e[k]=u+(m[(i+1)*W+j+k]-u)*f}return o},
    show(t,cloth){const x=Math.min(N,Math.max(0,t*HZ)),i=Math.min(N-1,Math.floor(x+1e-9)),f=Math.max(0,x-i);names.forEach(n=>{out.at(n,t,parts[n].matrix);parts[n].matrixWorldNeedsUpdate=true});
      if(cloth){const p=cloth.p;for(let j=0;j<P;j++){const u=c[i*P+j];p[j]=u+(c[(i+1)*P+j]-u)*f}cloth.draw()}},
    // what he presses against the other's breastplate: the point of the sword, or his leading shoulder
    press:t=>{const at=(n,x,y,z,r,allow)=>({p:new T.Vector3(x,y,z).applyMatrix4(out.at(n,t)),r,allow});return attack=='thrust'?[at('sword',0,1.37,0,0,.026)]:[at('paulL',.03,0,0,.145,.065),at('farmL',0,-.03,0,.065,.065)]}};
  return out}
