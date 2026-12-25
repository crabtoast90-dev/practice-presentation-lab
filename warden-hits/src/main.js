import * as T from 'three';
import {EffectComposer} from 'three/examples/jsm/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/examples/jsm/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import {ShaderPass} from 'three/examples/jsm/postprocessing/ShaderPass.js';
import {OutputPass} from 'three/examples/jsm/postprocessing/OutputPass.js';
import './clock.js';
import {R,S,cam,M,std,capeMat,place,PIL,sunDir,sun,floorMat} from './stage.js';
import {build} from './armor.js';import {sm} from './rig.js';import {CUTS} from './moves.js';
import {record,ADV,TOUCH,LANDS,KNEE} from './tracks.js';
const C=globalThis.CLOCK,LOOP=C.loop,v=(...a)=>new T.Vector3(...a),TAU=Math.PI*2;
// ---- the two wardens: same armour, same materials. The defender wears silver trim and a blue cape ----
// the low sun can hit a polished edge square on for a single frame and white out the picture: the defender's metal is held below that
const calm=(m,top)=>{const c=m.clone(),own=m.onBeforeCompile;c.onBeforeCompile=(s,r)=>{own?.call(c,s,r);s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`{float hot=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));if(isnan(hot)||isinf(hot)||hot<0.)outgoingLight=vec3(.05);else outgoingLight*=min(1.,${top.toFixed(2)}/max(hot,.0001));}\n#include <opaque_fragment>`)};c.customProgramCacheKey=()=>'calm'+top;return c};
const M2={...M,steel:calm(M.steel,1.7),blade:calm(M.blade,.95),gold:calm(std({color:'#b9c2cc',metalness:1,roughness:.36,bumpMap:M.gold.bumpMap,bumpScale:.5}),1.6)};
const A=record('A',build(M),S,capeMat([.36,.045,.055],[.62,.40,.17])),D=record('D',build(M2),S,capeMat([.045,.115,.30],[.52,.56,.62]));
const eyes=[A,D].map(()=>{const e=new T.PointLight('#7fe9ff',.22,1.2,2);S.add(e);return e});
// ---- the place travels with them. The floor under them stays put. To close the loop it has to
// move back one loop's length: the slam's shockwave does that as it rolls outward, hidden behind its own front ----
const travel=(()=>{const k=[[0,0],[1.3,.08],[2.4,.32],[3.4,.78],[4.6,1.34],[5.6,1.60],[6.4,1.58],[LOOP,ADV]],t=k.map(a=>a[0]),y=k.map(a=>a[1]),n=k.length,d=[],m=new Array(n).fill(0);for(let i=0;i<n-1;i++)d.push((y[i+1]-y[i])/(t[i+1]-t[i]));for(let i=1;i<n-1;i++)if(d[i-1]*d[i]>0)m[i]=2*d[i-1]*d[i]/(d[i-1]+d[i]);
  return x=>{let i=0;while(i<n-2&&x>t[i+1])i++;const h=t[i+1]-t[i],s=(x-t[i])/h,s2=s*s,s3=s2*s;return(2*s3-3*s2+1)*y[i]+(s3-2*s2+s)*h*m[i]+(-2*s3+3*s2)*y[i+1]+(s3-s2)*h*m[i+1]}})();
const wave={value:new T.Vector4(0,0,0,0)},shift={value:ADV/16};
floorMat.onBeforeCompile=s=>{s.uniforms.wave=wave;s.uniforms.shift=shift;const two=(chunk,tex)=>T.ShaderChunk[chunk].replace(tex[0],tex[1]);
  s.vertexShader='varying vec3 wpos;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nwpos=(modelMatrix*vec4(transformed,1.)).xyz;');s.fragmentShader='varying vec3 wpos;uniform vec4 wave;uniform float shift;\n'+s.fragmentShader
    .replace('#include <map_fragment>','float back=1.-smoothstep(wave.z-wave.w,wave.z,distance(wpos.xz,wave.xy));\n'+two('map_fragment',['texture2D( map, vMapUv )','mix(texture2D( map, vMapUv ),texture2D( map, vMapUv-vec2(0.,shift) ),back)']))
    .replace('#include <normal_fragment_maps>',T.ShaderChunk.normal_fragment_maps.replaceAll('texture2D( normalMap, vNormalMapUv )','mix(texture2D( normalMap, vNormalMapUv ),texture2D( normalMap, vNormalMapUv-vec2(0.,shift) ),back)'))};
// ---- the sword's trail (the attacker's own) ----
const TN=26,tg=new T.BufferGeometry(),tp=new Float32Array(TN*6),ta=new Float32Array(TN*2);tg.setAttribute('position',new T.BufferAttribute(tp,3));tg.setAttribute('a',new T.BufferAttribute(ta,1));{const i=[];for(let k=0;k<TN-1;k++)i.push(k*2,k*2+1,k*2+2,k*2+1,k*2+3,k*2+2);tg.setIndex(i)}
const trail=new T.Mesh(tg,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,vertexShader:'attribute float a;varying float w;varying float e;void main(){w=a;e=mod(float(gl_VertexID),2.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying float w;varying float e;void main(){float q=clamp(1.-e,0.,1.),a=clamp(w,0.,1.);gl_FragColor=vec4(vec3(.40,.85,1.05)*a*a*q*q*.28+vec3(1.1,1.2,1.3)*pow(q+.0001,16.)*a*.45,1.);}'}));trail.frustumCulled=false;S.add(trail);
// ---- dust and sparks: each speck knows its birth and is worked out from there, so any moment can be drawn on its own ----
let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647,R1=()=>rnd()*2-1,specks=[];
const tipAt=(t,y=1.35)=>v(0,y,0).applyMatrix4(A.at('sword',t)),footAt=(W,S,t)=>v().setFromMatrixPosition(W.at('foot'+S,t));
const emit=(n,f)=>{for(let i=0;i<n;i++)specks.push(f())};
const puff=(T0,p,k)=>emit(Math.round(5+9*k),()=>{const a=rnd()*TAU,q=(.25+rnd()*.7)*(.5+k);return{T:T0,p:v(p.x+Math.cos(a)*.1,.03,p.z+Math.sin(a)*.1),v:v(Math.cos(a)*q,.08+rnd()*.25,Math.sin(a)*q),g:-.2,d:3,l:.5+rnd()*.6,c:[.16,.12,.10],s:-(.10+rnd()*.16)}});
CUTS.hits.filter(h=>h[1]=='step').forEach(([t],i)=>puff(t,footAt(A,i==1?'L':'R',t),1));for(const[t,S,k]of LANDS)puff(t,footAt(D,S,t),k);
{const k=v(0,-.445,0).applyMatrix4(D.at('thighR',KNEE));puff(KNEE,k,1.2);k.y=.03;emit(34,()=>({T:KNEE,p:k.clone(),v:v(R1()*1.9,.5+rnd()*2.2,R1()*1.9),g:-9.5,l:.2+rnd()*.35,c:[3.6,1.8,.7],s:.017}))}
// metal on metal: sparks fly off along the cut
TOUCH.forEach((t,i)=>{const p=tipAt(t,1.27),w=tipAt(t+.008,1.27).sub(tipAt(t-.008,1.27)).normalize();emit(1,()=>({T:t,p:p.clone(),v:v(0,0,0),g:0,l:[.07,.08,.10][i],c:[2.6,1.5,.8],s:[.26,.36,.55][i]}));emit([46,64,120][i],()=>({T:t,p:p.clone(),v:w.clone().multiplyScalar(1+rnd()*3.2).add(v(R1()*1.5,R1()*1.4+.7,R1()*1.5)),g:-9.5,l:.18+rnd()*.38,c:[4.2,2.1,.8],s:[.018,.020,.024][i]}))});
const slam=C.hits[2],sp=tipAt(slam);sp.y=.03;emit(80,()=>({T:slam,p:sp.clone(),v:v(R1()*2.6,1+rnd()*4.6,R1()*2.6),g:-9.5,l:.35+rnd()*.6,c:[3.2,1.5,.5],s:.018}));
emit(28,()=>{const a=rnd()*TAU,q=.8+rnd()*2.2;return{T:slam,p:sp.clone().add(v(Math.cos(a)*.15,.04,Math.sin(a)*.15)),v:v(Math.cos(a)*q,.25+rnd()*.9,Math.sin(a)*q),g:-.35,d:2.6,l:.9+rnd()*.9,c:[.20,.15,.13],s:-(.25+rnd()*.35)}});
const embers=[...Array(64)].map(()=>{const a=rnd()*TAU,r=rnd()*5;return{T:rnd()*LOOP,p:v(Math.cos(a)*r,rnd()*.4,Math.sin(a)*r),v:v(.2+rnd()*.3,.15+rnd()*.35,R1()*.2),l:4+rnd()*3.7}});
const PN=specks.length+embers.length,pp=new Float32Array(PN*3),pc=new Float32Array(PN*4),pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(pp,3));pg.setAttribute('c',new T.BufferAttribute(pc,4));
const pts=new T.Points(pg,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{h:{value:1080*1.7}},vertexShader:'attribute vec4 c;varying vec4 k;uniform float h;void main(){k=c;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=abs(c.w)*h/-m.z;gl_Position=projectionMatrix*m;}',fragmentShader:'varying vec4 k;void main(){float r=length(gl_PointCoord-.5)*2.;float a=1.-smoothstep(0.,1.,r);if(k.w>0.)gl_FragColor=vec4(k.rgb*a,0.);else gl_FragColor=vec4(k.rgb*a*a,k.r*2.*a*a);}'}));pts.frustumCulled=false;S.add(pts);
function drawSpecks(t,s){let k=0;const put=(p,c,z,u,dz)=>{pp[k*3]=p.x;pp[k*3+1]=p.y;pp[k*3+2]=p.z+dz;const f=Math.min(1,u*8)*(1-u);pc[k*4]=c[0]*f;pc[k*4+1]=c[1]*f;pc[k*4+2]=c[2]*f;pc[k*4+3]=z<0?z*(1+u*1.8):z;k++};
  for(const q of specks)for(const[a,dz]of[[t-q.T,0],[t-q.T+LOOP,ADV]]){if(a<0||a>q.l)continue;const p=q.p.clone(),w=q.v.clone(),h=1/240;for(let i=0,n=Math.floor(a/h);i<=n;i++){const e=i<n?h:a-n*h;w.y+=q.g*e;if(q.d)w.multiplyScalar(Math.exp(-q.d*e));p.addScaledVector(w,e);if(p.y<.01){p.y=.01;w.y*=-.35;w.x*=.6;w.z*=.6}}put(p,q.c,q.s,a/q.l,dz)}
  for(const q of embers){const a=(t-q.T+LOOP)%LOOP;if(a<q.l)put(q.p.clone().addScaledVector(q.v,a).add(v(0,.015*a*a,0)),[2.2,.9,.3],.010,a/q.l,-s)}
  pg.setDrawRange(0,k);pg.attributes.position.needsUpdate=pg.attributes.c.needsUpdate=true}
const ring=new T.Mesh(new T.RingGeometry(.02,1,64,1),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{k:{value:1}},vertexShader:'varying vec2 u;void main(){u=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform float k;void main(){float r=length(u);float a=smoothstep(.55,.97,r)*(1.-smoothstep(.97,1.,r))*(1.-k)*(1.-k);gl_FragColor=vec4(vec3(.8,.5,.3)*a*.42,1.);}'}));ring.rotation.x=-Math.PI/2;ring.position.set(sp.x,.022,sp.z);S.add(ring);
// ---- two cameras: close from the side, and high like a grid fight ----
const VIEW={close:{az:1.571-.10,el:.055,d:5.6,y:1.20},high:{az:1.12,el:.64,d:7.6,y:.80}};
function aim(name,t,s){const V=VIEW[name]||VIEW.close,look=v(0,V.y,-s);cam.position.set(Math.sin(V.az)*Math.cos(V.el)*V.d,look.y+Math.sin(V.el)*V.d,look.z+Math.cos(V.az)*Math.cos(V.el)*V.d);
  let x=0,y=0;TOUCH.forEach((T0,i)=>{const u=t-T0;if(u<0||u>.8)return;const q=[.30,.62,1][i]**2*Math.exp(-u*12)*.035;x+=q*Math.sin(u*171+i);y+=q*Math.sin(u*213+2*i)});if(t>KNEE){const u=t-KNEE;y-=.012*Math.exp(-u*9)*Math.sin(u*60)}
  cam.position.x+=x;cam.position.y+=y;cam.lookAt(look.x+x,look.y+y,look.z);
  for(const[m,b]of PIL){const ax=-cam.position.x,az=look.z-cam.position.z,L=ax*ax+az*az,px=m.position.x-cam.position.x,pz=m.position.z-s-cam.position.z,u=(px*ax+pz*az)/L,q=Math.hypot(px-ax*Math.max(0,u),pz-az*Math.max(0,u));m.visible=b.visible=!(u<.95&&u>-.2&&q<1.6)}
  sun.target.position.set(0,.8,-s);sun.position.copy(sun.target.position).addScaledVector(sunDir,12);if(sun.position.y<4.2)sun.position.y=4.2}
const W=1920,HH=1080;R.setPixelRatio(1);R.setSize(W,HH,false);cam.aspect=W/HH;cam.updateProjectionMatrix();
const comp=new EffectComposer(R,new T.WebGLRenderTarget(W,HH,{type:T.HalfFloatType,samples:4}));comp.setPixelRatio(1);comp.setSize(W,HH);comp.addPass(new RenderPass(S,cam));
// a single broken pixel would be smeared over the whole picture by the glow: any such pixel is painted dark first
comp.addPass(new ShaderPass({uniforms:{tDiffuse:{value:null}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D tDiffuse;varying vec2 u;void main(){vec4 c=texture2D(tDiffuse,u);float q=c.r+c.g+c.b;if(isnan(q)||isinf(q))c=vec4(.02,.02,.03,1.);gl_FragColor=min(c,vec4(60.));}'}));comp.addPass(new UnrealBloomPass(new T.Vector2(W,HH),.30,.5,1.9));comp.addPass(new OutputPass());
function renderAt(time,camera='close'){const t=((time%LOOP)+LOOP)%LOOP,s=travel(t);A.show(t);D.show(t);[A,D].forEach((W,i)=>eyes[i].position.set(0,.12,.17).applyMatrix4(W.at('head',t)));
  place.position.z=-s;const off=s/16;for(const m of[floorMat.map,floorMat.normalMap])m.offset.y=off;{const u=t-C.hits[2],front=x=>.3+3.4*(1-Math.pow(1-x/.55,3));wave.value.set(sp.x,sp.z,u<=0?-1:u<C.wave?front(u)*.97:front(C.wave)*.97+14*(u-C.wave),.12)}
  for(let i=0;i<TN;i++){const u=Math.max(0,t-i/120),on=CUTS.trails.some(([a,b])=>u>=a&&u<=b);tipAt(u).toArray(tp,i*6);tipAt(u,.55).toArray(tp,i*6+3);ta[i*2]=ta[i*2+1]=on?1-i/(TN-1):0}tg.attributes.position.needsUpdate=tg.attributes.a.needsUpdate=true;
  const r=t-slam;ring.visible=r>=0&&r<.55;if(ring.visible){ring.scale.setScalar(.3+3.4*(1-Math.pow(1-r/.55,3)));ring.material.uniforms.k.value=r/.55}
  drawSpecks(t,s);aim(camera,t,s);comp.render()}
window.renderAt=renderAt;window.FIGHT={A,D,TOUCH,LANDS,ADV};
// playing by itself: ?cam=high for the high camera, a click changes camera
const Q=new URLSearchParams(location.search);let view=Q.get('cam')=='high'?'high':'close';renderAt(0,view);document.body.classList.add('ready');
if(!Q.has('still')){document.querySelector('#c').addEventListener('click',()=>view=view=='close'?'high':'close');let t0=0;const go=n=>{t0||=n;renderAt((n-t0)/1000,view);requestAnimationFrame(go)};requestAnimationFrame(go)}
