// The defender's moves. Poses only: every time comes from the CLOCK. Metres and radians, he faces +Z, his left is +X.
// s: the sword's grip, x and z from the hips, y from the floor. d: blade direction.
import './clock.js';import {GUARD,GL,GR,CUTS} from './moves.js';import {curve,footTrack,breathe,sm} from './rig.js';
const C=globalThis.CLOCK,V=(...a)=>a,ADV=CUTS.adv;
export const TOUCH=C.hits.map((h,i)=>h-C.early[i]);const[T1,T2,T3]=TOUCH;
const LF=[GL[0],GL[1]-ADV,GL[2]],RF=[GR[0],GR[1]-ADV,GR[2]],RBACK=[-.26,-1.88,-.62],LMID=[.21,-.78,.30];
const POINT=V(-.72,0,.03),GRIP=V(-.38,1.02,-.82),LEN=1.37;
const K=(t,h,hr,c,hd,s,d,x={})=>({t,h,hr:[hr[0],hr[1],hr[2]||0],c:[c[0],c[1],c[2]||0],hd,s,d,...x});
const grip=(h,g=GRIP)=>V(g[0]-h[0],g[1],g[2]-h[2]),down=(g=GRIP)=>POINT.map((x,i)=>(x-g[i])/LEN);
const HB=V(-.10,.50,-1.50),HK=V(-.10,.495,-1.49),HG=V(-.10,.50,-1.48),HD=V(-.06,.64,-1.44),HU=V(-.02,.86,-1.32),GU=V(-.36,1.08,-.80);
const guard=(t,z)=>K(t,V(0,GUARD.h[1],GUARD.h[2]+z),GUARD.hr,GUARD.c,GUARD.hd,GUARD.sp,GUARD.sd);
// hit: the pose at the instant he is struck, so what follows starts at full speed. land: arrives at full speed and stops dead.
const KEYS=[guard(0,0),
 K(C.draw,V(-.02,.915,0),V(.03,-.36,.01),V(.05,-.28,-.02),V(.04,.60),V(-.16,1.48,.50),V(-.12,.93,.10)),
 K(C.brace,V(0,.885,.08),V(.07,-.50),V(.12,-.36,-.02),V(.05,.80),V(-.19,1.59,.42),V(-.24,.86,-.38)),
 // first cut: glances off the left shoulder
 K(T1,V(0,.875,.11),V(.08,-.52),V(.14,-.38,-.02),V(.05,.84),V(-.20,1.60,.42),V(-.25,.85,-.40),{hit:1}),
 K(T1+C.recoil1,V(-.055,.86,-.07),V(-.035,-.28,-.045),V(-.19,.09,-.245),V(-.02,.24),V(-.26,1.50,.40),V(-.42,.74,-.42)),
 K(T1+C.settle1,V(-.06,.845,-.09),V(.06,-.30,-.02),V(.16,-.10,-.10),V(.10,.36),V(-.26,1.40,.44),V(-.30,.85,-.32)),
 K(T1+C.regain1,V(-.04,.90,-.08),V(.04,-.30),V(.08,-.14,-.03),V(.06,.42),V(-.24,1.46,.42),V(-.16,.95,-.10)),
 K(C.giveMid,V(-.04,.93,-.28),V(.02,.05),V(.04,.04),V(.04,-.08),V(-.02,1.52,.44),V(0,.97,-.10)),
 K(C.counter,V(0,.90,-.52),V(.02,.26),V(0,.22,.04),V(.04,-.44),V(.15,1.56,.48),V(.22,.84,-.45)),
 // second cut: lands on the right of the chest as he is about to strike back
 K(T2,V(-.02,.885,-.36),V(.06,.22),V(.06,.16,.03),V(.04,-.36),V(.16,1.58,.47),V(.24,.80,-.52),{hit:1}),
 K(T2+C.recoil2,V(-.02,.84,-.55),V(-.16,-.02,.06),V(-.28,-.08,.18),V(.14,-.10),V(-.17,1.43,.74),V(.22,.92,-.10)),
 K(T2+C.fly2,V(-.04,.80,-1.02),V(-.14,-.22,.05),V(-.24,-.28,.12),V(.34,.20),V(-.18,1.14,.70),V(-.05,.75,.62)),
 K(T2+C.catch2,V(-.10,.77,-1.42),V(.24,-.42),V(.44,-.24,.02),V(0,.42),V(-.28,.90,.58),V(-.35,.05,.90)),
 K(T2+C.sag2,V(-.12,.785,-1.50),V(.22,-.42),V(.44,-.22,-.02),V(-.14,.44),V(-.32,.88,.54),V(-.45,-.35,.82)),
 K(C.lift,V(-.14,.80,-1.58),V(.14,-.38),V(.22,-.26),V(-.06,.50),V(-.32,1.08,.52),V(-.25,.55,.79)),
 K(C.raise,V(-.16,.85,-1.60),V(.14,-.36),V(.18,-.32),V(-.10,.58),V(-.22,1.42,.50),V(-.22,.93,-.05)),
 // the slam: down on the left shoulder, to one knee
 K(T3,V(-.16,.855,-1.60),V(.16,-.36),V(.20,-.34),V(-.06,.62),V(-.26,1.56,.47),V(-.46,.84,-.22),{hit:1}),
 K(T3+C.crush,V(-.15,.665,-1.57),V(.16,-.30,-.08),V(.12,-.14,-.26),V(.06,.26),V(-.38,.88,.74),V(-.52,.78,.30)),
 K(T3+C.fall,V(-.12,.545,-1.53),V(.18,-.20,-.05),V(.26,-.12,-.18),V(.10,.20),V(-.38,.95,.72),V(-.40,.30,.85)),
 K(C.knee,HB,V(.17,-.16,-.02),V(.30,-.10,-.06),V(.26,.16),grip(HB),V(-.35,-.45,.80),{land:1}),
 K(C.knee+C.kneeDip,V(-.10,.488,-1.49),V(.20,-.15,-.02),V(.42,-.09,-.06),V(.32,.14),grip(HB),V(-.40,-.72,.60)),
 K(C.kneel,HK,V(.16,-.14),V(.30,-.08,-.04),V(.26,.10),grip(HK),down()),
 // up again: he looks at the other, gathers, and the front leg lifts him over his planted sword
 K(C.gather,HG,V(.22,-.14),V(.32,-.08,-.03),V(-.15,.12),grip(HG),down()),
 K(C.drive,HD,V(.34,-.16),V(.30,-.12),V(-.10,.20),grip(HD),down()),
 K(C.up,HU,V(.16,-.22),V(.14,-.16),V(0,.34),grip(HU,GU),down(GU)),
 K(C.reguard,V(0,.92,-ADV-.06),V(.04,-.27),V(.05,-.21,-.02),V(.02,.44),V(-.10,1.24,.60),V(-.18,.66,.73)),
 guard(C.loop,-ADV)];
const unit=a=>{const l=Math.hypot(...a);return a.map(x=>x/l)};
// a curve like the attacker's, except that a blow starts at full speed and a landing stops dead
function track(get){const n=KEYS.length,t=KEYS.map(k=>k.t),y=KEYS.map(get),d=[],a=new Array(n).fill(0),b=new Array(n).fill(0);
  for(let i=0;i<n-1;i++)d.push((y[i+1]-y[i])/(t[i+1]-t[i]));
  for(let i=1;i<n-1;i++){const k=KEYS[i];if(k.hit){a[i]=0;b[i]=1.8*d[i]}else if(k.land){a[i]=1.9*d[i-1];b[i]=0}
    else if(d[i-1]*d[i]>0){const p=t[i]-t[i-1],q=t[i+1]-t[i],w1=2*q+p,w2=q+2*p;a[i]=b[i]=(w1+w2)/(w1/d[i-1]+w2/d[i])}}
  return x=>{if(x<=t[0])return y[0];if(x>=t[n-1])return y[n-1];let i=0;while(x>t[i+1])i++;const h=t[i+1]-t[i],s=(x-t[i])/h,s2=s*s,s3=s2*s;
    return(2*s3-3*s2+1)*y[i]+(s3-2*s2+s)*h*b[i]+(-2*s3+3*s2)*y[i+1]+(s3-s2)*h*a[i+1]}}
const vec=(get,n=3)=>{const f=[...Array(n)].map((_,i)=>track(k=>get(k)[i]));return t=>f.map(g=>g(t))};
const H=vec(k=>k.h),HR=vec(k=>k.hr),CH=vec(k=>k.c),
 // the head is posed in the room, not on the neck: when the chest is knocked away, the head is left behind for a moment
 HEAD=vec(k=>[k.hr[0]+k.c[0]+k.hd[0],k.hr[1]+k.c[1]+k.hd[1]],2),
 SP=vec(k=>[k.s[0]+k.h[0],k.s[1],k.s[2]+k.h[2]]),SD=vec(k=>unit(k.d));
// the edge leads the way the blade is going; in between it keeps to the last way, turned smoothly
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const EDGE=(()=>{let e=GUARD.se,out=[],N=780;for(let i=0;i<=N;i++){const d=unit(SD(i/N*C.loop)),q=dot(e,d);e=unit(e.map((x,j)=>x-d[j]*q));out.push(e)}
  // carried round once, it ends turned by some angle; share that angle out over the loop so that it closes
  const d=unit(SD(C.loop)),q=dot(GUARD.se,d),g=unit(GUARD.se.map((x,j)=>x-d[j]*q)),an=Math.atan2(dot(cross(out[N],g),d),dot(out[N],g));
  return t=>{const i=Math.min(N,Math.max(0,Math.round(t/C.loop*N))),d=unit(SD(i/N*C.loop)),p=out[i],y=cross(d,p),w=an*i/N;return p.map((x,j)=>x*Math.cos(w)+y[j]*Math.sin(w))}})();
const FEET={L:{s:GL,m:[[...C.giveGround,LMID,.13],[...C.drag,LF,.035]]},R:{s:GR,m:[[T2+C.stagger[0],T2+C.stagger[1],RBACK,.13],[...C.stepUp,RF,.09]]}};
export const KNEE=C.knee+C.travel.hips; // the knee follows the hips
export const LANDS=[[C.giveGround[1],'L',.6],[C.drag[1],'L',.4],[T2+C.stagger[1],'R',1],[C.stepUp[1],'R',.6]];
const kick=(t,T)=>{const u=(t-T)/C.struck;return u<=0?0:u*Math.exp(1-u)};
export function defPose(t,bt,only=3){ // only: how many of the three blows are felt (the checks use it)
  const g=sm(C.riseFrom,C.riseBy,t)*(1-sm(C.travelFrom-.2,C.travelFrom,t)),end=sm(C.travelFrom-.2,C.loop,t),lag=k=>(C.travel[k]*(1-g)+C.rise[k]*g)*sm(0,.4,t)*(1-end);
  const at=(f,k)=>f(t-lag(k)),h=at(H,'hips'),hr=at(HR,'hips'),c=at(CH,'chest'),hw=at(HEAD,'head'),o={h,hr,c,lp:[.35,1,.15],lg:1,w:1,sc:[0,0,.4],dc:[0,1,0],ec:[0,0,1]};
  let p=at(SP,'arms'),d=unit(at(SD,'arms'));const pl=sm(C.plant[0],C.plant[1],t)*(1-sm(C.plant[2],C.plant[3],t));
  if(pl>0){const q=unit(POINT.map((x,i)=>x-p[i]));d=unit(d.map((x,i)=>x+(q[i]-x)*pl));const y=-LEN*d[1];p=[p[0]+(POINT[0]-LEN*d[0]-p[0])*pl,p[1]+(y-p[1])*pl,p[2]+(POINT[2]-LEN*d[2]-p[2])*pl]}
  o.sr=p;o.dr=d;o.er=EDGE(t-lag('arms'));o.kw=1-pl;o.sole=true;o.floor=.015;
  o.L=footTrack(FEET.L,t);o.R=footTrack(FEET.R,t);o.R.pit+=.95*sm(C.heelUp[0],C.heelUp[0]+.3,t)*(1-sm(C.heelUp[1]-.3,C.heelUp[1],t));
  // the struck part itself gives at once: shoulder and shoulder plate
  const k1=kick(t,T1),k2=kick(t,T2),k3=kick(t,T3);
  o.sho={L:[-.012*k1,-.022*k1-.095*k3,-.030*k1-.020*k3],R:[.010*k2,-.020*k2,-.050*k2]};o.pk={L:[-.35*k1-.2*k3,.2*k1,-.30*k1+.35*k3],R:[-.45*k2,-.2*k2,.30*k2]};
  // heavy feet and the knee send a small shudder up
  for(const[T,a]of[[T2+C.stagger[1],1],[KNEE,1.6]]){const u=t-T;if(u>0&&u<.7){const q=a*Math.exp(-u*8)*Math.sin(u*34);o.h[1]-=q*.010;o.c[0]+=q*.03}}
  o.hd=[hw[0]-hr[0]-c[0],hw[1]-hr[1]-c[1]];return breathe(o,bt,.8)}
