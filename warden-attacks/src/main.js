import * as T from 'three';
import {EffectComposer} from 'three/examples/jsm/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/examples/jsm/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import {ShaderPass} from 'three/examples/jsm/postprocessing/ShaderPass.js';
import {OutputPass} from 'three/examples/jsm/postprocessing/OutputPass.js';
import './clock.js';
import {R,S,cam,M,std,capeMat,PIL,sunDir,sun} from './stage.js';
import {build} from './armor.js';import {Cape} from './rig.js';
import {record} from './tracks.js';
const C=globalThis.CLOCK,NAMES=C.order,v=(...a)=>new T.Vector3(...a),TAU=Math.PI*2;
// ---- the two wardens: same armour. The one who takes the attacks wears silver trim and a blue cape ----
// the low sun can hit a polished edge square on for a single frame and white out the picture: the defender's metal is held below that
const calm=(m,top)=>{const c=m.clone(),own=m.onBeforeCompile;c.onBeforeCompile=(s,r)=>{own?.call(c,s,r);s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`{float hot=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));if(isnan(hot)||isinf(hot)||hot<0.)outgoingLight=vec3(.05);else outgoingLight*=min(1.,${top.toFixed(2)}/max(hot,.0001));}\n#include <opaque_fragment>`)};c.customProgramCacheKey=()=>'calm'+top;return c};
const M1={...M,steel:calm(M.steel,1.7),blade:calm(M.blade,1.1),gold:calm(M.gold,1.6)},M2={...M,steel:M1.steel,blade:calm(M.blade,.95),gold:calm(std({color:'#b9c2cc',metalness:1,roughness:.36,bumpMap:M.gold.bumpMap,bumpScale:.5}),1.6)};
const body=(m,cm)=>{const parts=build(m),cape=new Cape(cm);for(const n in parts)if(!['belt','rimL','rimR'].includes(n)){parts[n].matrixAutoUpdate=false;S.add(parts[n])}S.add(cape.mesh);const eye=new T.PointLight('#7fe9ff',.22,1.2,2);S.add(eye);return{parts,cape,eye}};
const BA=body(M1,capeMat([.36,.045,.055],[.62,.40,.17])),BD=body(M2,capeMat([.045,.115,.30],[.52,.56,.62])),FIGHT={};
for(const n of NAMES){const A=record('A',n,BA.parts),D=record('D',n,BD.parts,A);FIGHT[n]={A,D,len:C[n].loop,touch:C[n].touch}}
// ---- the sword's trail ----
const TN=26,tg=new T.BufferGeometry(),tp=new Float32Array(TN*6),ta=new Float32Array(TN*2);tg.setAttribute('position',new T.BufferAttribute(tp,3));tg.setAttribute('a',new T.BufferAttribute(ta,1));{const i=[];for(let k=0;k<TN-1;k++)i.push(k*2,k*2+1,k*2+2,k*2+1,k*2+3,k*2+2);tg.setIndex(i)}
const trail=new T.Mesh(tg,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,vertexShader:'attribute float a;varying float w;varying float e;void main(){w=a;e=mod(float(gl_VertexID),2.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying float w;varying float e;void main(){float q=clamp(1.-e,0.,1.),a=clamp(w,0.,1.);gl_FragColor=vec4(vec3(.40,.85,1.05)*a*a*q*q*.28+vec3(1.1,1.2,1.3)*pow(q+.0001,16.)*a*.45,1.);}'}));trail.frustumCulled=false;S.add(trail);
// ---- dust and sparks: each speck knows its birth and is worked out from there, so any moment can be drawn on its own ----
// where each blow lands, and which way the sparks fly
const FX={thrust:(F,t)=>({p:tipAt(F.A,t,1.36),w:v(0,.3,.9),k:[.09,90,.015]}),
  sweep:(F,t)=>{const p=tipAt(F.A,t,1.25),w=tipAt(F.A,t+.008,1.25).sub(tipAt(F.A,t-.008,1.25)).normalize();return{p,w,k:[.10,130,.017]}},
  ram:(F,t)=>({p:v(.10,.12,.24).applyMatrix4(F.D.at('chest',t)),w:v(.5,.7,.1),k:[.10,130,.015]})};
let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647,R1=()=>rnd()*2-1;
const tipAt=(A,t,y=1.35)=>v(0,y,0).applyMatrix4(A.at('sword',Math.max(0,t))),footAt=(W,S,t)=>v().setFromMatrixPosition(W.at('foot'+S,t));
for(const n of NAMES){const F=FIGHT[n],L=F.specks=[],T0=F.touch,emit=(k,f)=>{for(let i=0;i<k;i++)L.push(f())};
  const puff=(T1,p,k)=>emit(Math.round(5+9*k),()=>{const a=rnd()*TAU,q=(.25+rnd()*.7)*(.5+k);return{T:T1,p:v(p.x+Math.cos(a)*.1,.05,p.z+Math.sin(a)*.1),v:v(Math.cos(a)*q,.08+rnd()*.25,Math.sin(a)*q),g:-.2,d:3,l:.5+rnd()*.6,c:[.16,.12,.10],s:-(.08+rnd()*.10)}});
  for(const W of[F.A,F.D])for(const[t,S,k]of W.lands)puff(t,footAt(W,S,t),k);
  const E=FX[n](F,T0);F.at=E.p;const[big,many,size]=E.k;
  emit(1,()=>({T:T0,p:E.p.clone(),v:v(),g:0,l:.10,c:[4,2.6,1.5],s:big}));
  emit(many,()=>({T:T0,p:E.p.clone(),v:E.w.clone().multiplyScalar(.6+rnd()*2.6).add(v(R1()*1.6,R1()*1.4+.7,R1()*1.6)),g:-9.5,l:.18+rnd()*.38,c:[4.2,2.1,.8],s:size,tail:1}));
  // embers drift through every loop and are the same at both ends of it
  F.embers=[...Array(26)].map(()=>{const a=rnd()*TAU,r=rnd()*5;return{T:rnd()*F.len,p:v(Math.cos(a)*r,rnd()*.4,Math.sin(a)*r),v:v(.2+rnd()*.3,.15+rnd()*.35,R1()*.2),l:4+rnd()*3}})}
const PN=2600,pp=new Float32Array(PN*3),pc=new Float32Array(PN*4),pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(pp,3));pg.setAttribute('c',new T.BufferAttribute(pc,4));
const pts=new T.Points(pg,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{h:{value:1080*1.7}},vertexShader:'attribute vec4 c;varying vec4 k;uniform float h;void main(){k=c;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=abs(c.w)*h/-m.z;gl_Position=projectionMatrix*m;}',fragmentShader:'varying vec4 k;void main(){float r=length(gl_PointCoord-.5)*2.;float a=1.-smoothstep(0.,1.,r);if(k.w>0.)gl_FragColor=vec4(k.rgb*a,0.);else gl_FragColor=vec4(k.rgb*a*a,k.r*2.*a*a);}'}));pts.frustumCulled=false;S.add(pts);
function drawSpecks(F,t){let k=0;const put=(p,c,z,u)=>{pp[k*3]=p.x;pp[k*3+1]=p.y;pp[k*3+2]=p.z;const f=Math.min(1,u*8)*(1-u);pc[k*4]=c[0]*f;pc[k*4+1]=c[1]*f;pc[k*4+2]=c[2]*f;pc[k*4+3]=z<0?z*(1+u*1.8):z;k++};
  for(const q of F.specks){const a=t-q.T;if(a<0||a>q.l)continue;const p=q.p.clone(),w=q.v.clone(),h=1/240,way=[];for(let i=0,n=Math.floor(a/h);i<=n;i++){const e=i<n?h:a-n*h;w.y+=q.g*e;if(q.d)w.multiplyScalar(Math.exp(-q.d*e));p.addScaledVector(w,e);if(p.y<.01){p.y=.01;w.y*=-.35;w.x*=.6;w.z*=.6}way.push(p.clone())}
    // a spark is a short streak: the last hundredth of a second of its way
    if(q.tail){const l=way.length,m=Math.min((l-1)*4,12);for(let i=0;i<=m;i++){const j=l-1-Math.floor(i/4);put(i%4?way[j].clone().lerp(way[j-1],i%4/4):way[j],q.c.map(x=>x*.45),q.s*(1-i*.06),a/q.l)}}else put(p,q.c,q.s,a/q.l)}
  for(const q of F.embers)for(let a=((t-q.T)%F.len+F.len)%F.len;a<q.l;a+=F.len)put(q.p.clone().addScaledVector(q.v,a).add(v(0,.015*a*a,0)),[2.2,.9,.3],.010,a/q.l);
  pg.setDrawRange(0,k);pg.attributes.position.needsUpdate=pg.attributes.c.needsUpdate=true}
// ---- two cameras, the same as in the hit reactions: close from the side, and high like a grid fight ----
const VIEW={close:{az:1.571-.10,el:.055,d:5.6,y:1.20},high:{az:1.12,el:.64,d:7.6,y:.80}};
function aim(name,F,t){const V=VIEW[name]||VIEW.close,look=v(0,V.y,0);cam.position.set(Math.sin(V.az)*Math.cos(V.el)*V.d,look.y+Math.sin(V.el)*V.d,Math.cos(V.az)*Math.cos(V.el)*V.d);
  let x=0,y=0;const u=t-F.touch;if(u>0&&u<.8){const q=.7*Math.exp(-u*12)*.035*Math.min(1,u*60);x=q*Math.sin(u*171);y=q*Math.sin(u*213+1)}
  cam.position.x+=x;cam.position.y+=y;cam.lookAt(look.x+x,look.y+y,look.z);
  for(const[m,b]of PIL){const ax=-cam.position.x,az=look.z-cam.position.z,L=ax*ax+az*az,px=m.position.x-cam.position.x,pz=m.position.z-cam.position.z,w=(px*ax+pz*az)/L,q=Math.hypot(px-ax*Math.max(0,w),pz-az*Math.max(0,w));m.visible=b.visible=!(w<.95&&w>-.2&&q<1.6)}
  sun.target.position.set(0,.8,0);sun.position.copy(sun.target.position).addScaledVector(sunDir,12);if(sun.position.y<4.2)sun.position.y=4.2}
const W=1920,HH=1080;R.setPixelRatio(1);R.setSize(W,HH,false);cam.aspect=W/HH;cam.updateProjectionMatrix();
const comp=new EffectComposer(R,new T.WebGLRenderTarget(W,HH,{type:T.HalfFloatType,samples:4}));comp.setPixelRatio(1);comp.setSize(W,HH);comp.addPass(new RenderPass(S,cam));
// a single broken pixel would be smeared over the whole picture by the glow: any such pixel is painted dark first
comp.addPass(new ShaderPass({uniforms:{tDiffuse:{value:null}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D tDiffuse;varying vec2 u;void main(){vec4 c=texture2D(tDiffuse,u);float q=c.r+c.g+c.b;if(isnan(q)||isinf(q))c=vec4(.02,.02,.03,1.);gl_FragColor=min(c,vec4(60.));}'}));comp.addPass(new UnrealBloomPass(new T.Vector2(W,HH),.30,.5,1.9));comp.addPass(new OutputPass());
function renderAt(attack,time,camera='close'){const n=typeof attack=='number'?NAMES[attack]:attack,F=FIGHT[n],t=((time%F.len)+F.len)%F.len;
  for(const[W,B]of[[F.A,BA],[F.D,BD]]){W.show(t,B.cape);B.eye.position.set(0,.12,.17).applyMatrix4(W.at('head',t))}
  const tr=C[n].trail;for(let i=0;i<TN;i++){const u=Math.max(0,t-i/120),on=tr&&u>=tr[0]&&u<=tr[1];tipAt(F.A,u).toArray(tp,i*6);tipAt(F.A,u,.55).toArray(tp,i*6+3);ta[i*2]=ta[i*2+1]=on?(1-i/(TN-1))*Math.min(1,(u-tr[0])*12,(tr[1]-u)*12):0}tg.attributes.position.needsUpdate=tg.attributes.a.needsUpdate=true;
  drawSpecks(F,t);aim(camera,F,t);comp.render()}
window.renderAt=renderAt;window.FIGHT=FIGHT;
// playing by itself: each attack twice, then the next. ?attack=ram stays on one, ?cam=high for the high camera, a click changes camera
const Q=new URLSearchParams(location.search),only=Q.get('attack');let view=Q.get('cam')=='high'?'high':'close';renderAt(only||NAMES[0],0,view);document.body.classList.add('ready');
if(!Q.has('still')){document.querySelector('#c').addEventListener('click',()=>view=view=='close'?'high':'close');let t0=0;const list=only?[only]:NAMES.flatMap(n=>[n,n]),all=list.reduce((s,n)=>s+C[n].loop,0);
  const go=n=>{t0||=n;let t=((n-t0)/1000)%all,i=0;while(t>=C[list[i]].loop)t-=C[list[i++]].loop;renderAt(list[i],t,view);requestAnimationFrame(go)};requestAnimationFrame(go)}
