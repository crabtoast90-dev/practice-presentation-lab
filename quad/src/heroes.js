// Flat illustrated heroes standing in the lit campus.
// Each hero is a camera-facing card lit by the same sun or moon, sky, shadow map and baked brazier light as the stone around it,
// with fog, a contact shadow under the feet and a cast shadow along the ground.
import * as THREE from 'three';
import { U, HEAD, LIGHT } from './shade.js';

export const HU = { heroGain: { value: 1 }, ground: { value: 12 }, fires: { value: [0, 1, 2, 3].map(() => new THREE.Vector4(0, -99, 0, 0)) } };
const L2 = LIGHT;
const UNI = `uniform vec4 fires[4];uniform float heroGain,ground;uniform sampler2D map,map2;uniform float mixK,rot,flash,glow,alpha,hop;uniform vec3 foot,glowCol;uniform vec4 dims;`;

// card corners: position.xy is (u, v) in 0..1, v = 0 at the bottom of the picture
const CARD = `vec3 cardPoint(vec2 uv,vec3 r,out float ly){float lx=(uv.x-dims.z)*dims.x,ly0=(dims.w-(1.-uv.y))*dims.y;float c=cos(rot),s=sin(rot);vec2 q=vec2(c*lx+s*ly0,-s*lx+c*ly0);ly=q.y;return foot+r*q.x+vec3(0.,q.y,0.);}
vec3 rightOf(vec3 f,vec3 cam){vec2 d=normalize(cam.xz-f.xz);return vec3(d.y,0.,-d.x);}`;

const spriteV = `precision highp float;in vec3 position;uniform mat4 projectionMatrix,viewMatrix;uniform vec3 cameraPosition;${UNI}out vec3 P;out vec2 T;out vec3 R;out float D;${CARD}
void main(){vec3 r=rightOf(foot,cameraPosition);float ly;vec3 p=cardPoint(position.xy,r,ly);P=p;T=vec2(position.x,position.y);R=r;D=distance(p,cameraPosition);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`;
const spriteF = HEAD + UNI + `in vec3 P;in vec2 T;in vec3 R;in float D;` + L2 + `
void main(){vec4 a=texture(map,T),b=texture(map2,T);vec4 t=mix(a,b,mixK);float al=smoothstep(.32,.7,t.a)*alpha;if(al<.02)discard;
 vec3 F=normalize(cross(R,vec3(0,1,0)));F=-F;if(dot(F,cameraPosition-P)<0.)F=-F;
 float d=.012,lv=3.2;float hl=textureLod(map,T-vec2(d,0),lv).a,hr=textureLod(map,T+vec2(d,0),lv).a,hd=textureLod(map,T-vec2(0,d),lv).a,hu=textureLod(map,T+vec2(0,d),lv).a;
 float edge=1.-smoothstep(.5,.95,(hl+hr+hd+hu)*.25);
 vec3 nl=normalize(vec3((hl-hr)*2.2,(hd-hu)*2.2,1.));vec3 N=normalize(R*nl.x+vec3(0,1,0)*nl.y+F*nl.z);N=normalize(N+vec3(0,.28,0));
 vec3 alb=t.rgb*t.rgb*heroGain*mix(1.,.78,night);
 vec3 c=lit(P,alb,.9,N,F,1.,0.,.3);
 c=mix(c,alb*(dot(c,vec3(.3,.59,.11))/max(dot(alb,vec3(.3,.59,.11)),.02)),.25);
 c+=alb*sunCol*vec3(1.,.82,.6)*.06*(1.-T.y)*(1.-night);
 for(int i=0;i<4;i++){vec3 l=fires[i].xyz-P;float dd=dot(l,l);vec3 ln=l*inversesqrt(dd);float w=max(0.,dot(N,ln)*.7+.3)*(1.+edge*1.6);c+=alb*vec3(1.,.5,.18)*fires[i].w*flick*mix(.12,1.,night)*w/(1.+dd*.09);}
 float lm=dot(c,vec3(.3,.59,.11));c+=(skyCol*.5+gndCol)*.06*(1.-smoothstep(0.,.08,lm));
 vec3 o=grade(foggy(c,P));float hz=clamp((D-9.)*.012,0.,.1);o=mix(o,grade(fogCol*1.25),hz);
 float ink=(1.-smoothstep(.05,.2,dot(t.rgb,vec3(.3,.59,.11))))*(.35+.65*edge);vec3 inkC=grade(mix(vec3(.16,.11,.07)*sunCol,vec3(.05,.07,.12),night)*.9+gndCol*.25);o=mix(o,max(o,inkC),ink*.85);
 o+=glowCol*glow*.22;o=mix(o*(1.+flash*2.2),vec3(dot(o,vec3(.3,.59,.11)))*(1.+flash*2.2),flash*.8);
 outC=vec4(min(o,vec3(1.)),al);}`;

// cast shadow: the same card laid on the ground along the sun, darkening only where the ground is sunlit
const castV = `precision highp float;in vec3 position;uniform mat4 projectionMatrix,viewMatrix;uniform vec3 cameraPosition,sunDir;${UNI}out vec3 P;out vec2 T;out float H;${CARD}
void main(){vec3 s=sunDir;if(s.y<.25)s=normalize(vec3(s.x,.25,s.z));vec3 r=normalize(vec3(-s.z,0.,s.x));float ly;vec3 p=cardPoint(position.xy,r,ly);vec3 g=p-s*(p.y-ground)/s.y;g.y=ground+.035;P=g;T=position.xy;H=max(0.,p.y-ground);gl_Position=projectionMatrix*viewMatrix*vec4(g,1.);}`;
const castF = HEAD + UNI + `in vec3 P;in vec2 T;in float H;` + L2 + `
void main(){float a=texture(map,T,.3+H*1.2).a;if(a<.01)discard;float sh=shadow(P,vec3(0,1,0));
 vec3 tc=(P+vec3(0,1.1,0)-vmin)/vsize;vec4 v=texture(vol,tc);float lamp=dot(v.rgb*v.rgb*3.*mix(.14,1.,night),vec3(.33));
 float sun=dot(sunCol,vec3(.3,.59,.11))*max(sunDir.y,0.),amb=dot(skyCol,vec3(.3,.59,.11))*v.a+lamp;float m=pow(amb/(amb+sun),.7);
 float k=smoothstep(.15,.55,a)*sh*(1.-smoothstep(.8,2.4,H)*.4);outC=vec4(vec3(mix(1.,m,k*.97)),1.);}`;
// contact shadow: a soft dark pool right under the feet, in any light
const blobV = `precision highp float;in vec3 position;uniform mat4 projectionMatrix,viewMatrix;${UNI}out vec2 T;void main(){T=position.xy*2.-1.;vec3 g=vec3(foot.x,ground+.04,foot.z)+vec3(T.x*dims.x*.27,0.,T.y*dims.x*.12);gl_Position=projectionMatrix*viewMatrix*vec4(g,1.);}`;
const blobF = `precision highp float;${UNI}in vec2 T;out vec4 o;void main(){float r=dot(T,T);if(r>1.)discard;float k=((1.-smoothstep(.0,1.,r))*.55+(1.-smoothstep(.0,.25,r))*.3)*clamp(1.-(foot.y-ground)*.8,0.,1.);o=vec4(vec3(1.-k),1.);}`;
// aura: additive glow behind the hero while charging or guarding
const auraV = `precision highp float;in vec3 position;uniform mat4 projectionMatrix,viewMatrix;uniform vec3 cameraPosition;${UNI}out vec2 T;void main(){vec2 d=normalize(cameraPosition.xz-foot.xz);vec3 r=vec3(d.y,0.,-d.x);T=position.xy*2.-1.;vec3 c=foot+vec3(0.,dims.y*dims.w*.5,0.)-vec3(d.x,0.,d.y)*.12;vec3 g=c+r*T.x*dims.y*.42+vec3(0.,T.y*dims.y*.55,0.);gl_Position=projectionMatrix*viewMatrix*vec4(g,1.);}`;
const auraF = `precision highp float;${UNI}in vec2 T;out vec4 o;void main(){float r=dot(T,T);float k=max(0.,1.-r);k*=k*glow*.85;o=vec4(glowCol*k,0.);}`;

const quad = new THREE.BufferGeometry(); quad.setAttribute('position', new THREE.BufferAttribute(new Float32Array([0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0]), 3)); quad.setIndex([0, 1, 2, 0, 2, 3]);
const multiply = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.DstColorFactor, blendDst: THREE.ZeroFactor, blendEquation: THREE.AddEquation };

export function makeHero(scene, opts) {
  const u = {
    map: { value: opts.tex }, map2: { value: opts.tex }, mixK: { value: 0 }, rot: { value: 0 }, flash: { value: 0 }, glow: { value: 0 }, alpha: { value: 1 }, hop: { value: 0 },
    foot: { value: new THREE.Vector3() }, glowCol: { value: new THREE.Color(opts.glow) }, dims: { value: new THREE.Vector4(opts.w, opts.h, opts.ax, opts.gy) },
  };
  const uni = { ...U, ...HU, ...u }, mat = (v, f, o) => new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: uni, vertexShader: v, fragmentShader: f, side: THREE.DoubleSide, ...o });
  const mk = (m, order) => { const o = new THREE.Mesh(quad, m); o.frustumCulled = false; o.renderOrder = order; o.matrixAutoUpdate = false; scene.add(o); return o; };
  const sprite = mk(mat(spriteV, spriteF, { transparent: true, depthWrite: true }), 20);
  const cast = mk(mat(castV, castF, { ...multiply, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), 6);
  const blob = mk(mat(blobV, blobF, { ...multiply, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }), 7);
  const aura = mk(mat(auraV, auraF, { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }), 19);
  return { u, sprite, cast, blob, aura, place() { sprite.position.copy(u.foot.value); sprite.position.y += opts.h * .4; sprite.updateMatrixWorld(); } };
}
