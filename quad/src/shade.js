// Lighting model shared by every surface: one sun or moon with a single static shadow map,
// plus a baked 3D volume holding lamp light and how much sky each spot can see.
import * as THREE from 'three';
import { NOISE } from './textures.js';
export const U = {
  sunDir: { value: new THREE.Vector3(0, 1, 0) }, sunCol: { value: new THREE.Vector3() }, skyCol: { value: new THREE.Vector3() }, gndCol: { value: new THREE.Vector3() }, fogCol: { value: new THREE.Vector3() }, fogSun: { value: new THREE.Vector3() },
  time: { value: 0 }, night: { value: 0 }, expo: { value: 1 }, shadowMap: { value: null }, shadowMat: { value: new THREE.Matrix4() }, shPx: { value: 1 / 4096 }, vol: { value: null }, volDir: { value: null }, vmin: { value: new THREE.Vector3() }, vsize: { value: new THREE.Vector3(1, 1, 1) },
  texA: { value: null }, texB: { value: null }, atlas: { value: null }, skyDay: { value: null }, skyNight: { value: null }, fogD: { value: .00062 }, detailFar: { value: 130 }, fxP: { value: new THREE.Vector3(0, -99, 0) }, fxC: { value: new THREE.Vector3() }, flick: { value: 1 },
};
export const HEAD = `precision highp float;precision highp int;precision highp sampler2DArray;precision highp sampler3D;precision highp sampler2DShadow;
uniform vec3 fxP,fxC,sunDir,sunCol,skyCol,gndCol,fogCol,fogSun,vmin,vsize,cameraPosition;uniform float flick,time,night,expo,shPx,fogD;uniform sampler2DShadow shadowMap;uniform mat4 shadowMat;uniform sampler3D vol,volDir;uniform sampler2DArray texA,texB;uniform sampler2D atlas,skyDay,skyNight;
layout(location=0) out vec4 outC;`;
export const LIGHT = `
float shadow(vec3 p,vec3 n){vec4 q=shadowMat*vec4(p+n*(.05+.24*(1.-clamp(dot(n,sunDir),0.,1.)))+sunDir*.04,1.);vec3 s=q.xyz*.5+.5;if(s.x<.002||s.y<.002||s.x>.998||s.y>.998||s.z>1.)return 1.;
 float r=shPx*1.15,a=texture(shadowMap,s)*2.;a+=texture(shadowMap,s+vec3(r,.4*r,0.))+texture(shadowMap,s+vec3(-r,-.4*r,0.))+texture(shadowMap,s+vec3(-.4*r,r,0.))+texture(shadowMap,s+vec3(.4*r,-r,0.));return a/6.;}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
vec3 skyAt(vec3 d){vec2 u=vec2(atan(d.x,-d.z)/6.28318+.5,asin(clamp(d.y,-1.,1.))/3.14159+.5);vec3 a=textureLod(skyDay,u,2.).rgb,b=textureLod(skyNight,u,2.).rgb;return mix(a*a*1.6,b*b*.5,night);}
vec3 foggy(vec3 c,vec3 p){vec3 v=p-cameraPosition;float d=length(v);v/=d;float dens=fogD*exp(-max(0.,min(p.y,cameraPosition.y)+10.)*.004);float f=1.-exp(-d*dens);float s=pow(max(0.,dot(v,sunDir)),6.);return mix(c,mix(fogCol,fogSun,s),f);}
vec3 grade(vec3 c){c=aces(c*expo);c=pow(c,vec3(1./2.2));float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.10);c=mix(c,c*c*(3.-2.*c),.35);return c;}
// alb, rough, normal, geometric normal, vertex ao, metal, translucency
vec3 lit(vec3 p,vec3 alb,float rough,vec3 N,vec3 G,float ao,float metal,float thin){
 vec3 V=normalize(cameraPosition-p);float sh=shadow(p,G);float ndl=dot(N,sunDir);float dif=max(ndl,0.)*smoothstep(-.02,.12,dot(G,sunDir)+thin*.3);if(thin>0.)dif=mix(dif,.55*max(0.,-ndl)+max(0.,ndl)*.75+.12,thin);
 vec3 tc=(p+G*1.1-vmin)/vsize;vec4 v=texture(vol,tc);float inside=step(0.,tc.x)*step(tc.x,1.)*step(0.,tc.z)*step(tc.z,1.)*step(tc.y,1.);float sv=mix(1.,v.a,inside);vec3 lamp=v.rgb*v.rgb*3.*inside*mix(.14,1.,night)*flick;vec3 ld=texture(volDir,tc).rgb*2.-1.;
 float ll=clamp(length(ld),.0,1.);lamp*=mix(1.,.25+1.35*max(0.,dot(N,ld)/max(ll,.05)),ll*.9);
 vec3 amb=mix(gndCol,skyCol,N.y*.5+.5)*(sv*.92+.08)*ao;amb+=sunCol*.072*(1.-abs(N.y)*.6)*sv*ao*vec3(1.05,.95,.8);
 vec3 H=normalize(V+sunDir);float a=rough*rough,nh=max(0.,dot(N,H)),d=nh*nh*(a*a-1.)+1.;float D=a*a/(3.14159*d*d+1e-4);float fr=pow(1.-max(0.,dot(V,H)),5.);vec3 F0=mix(vec3(.035),alb,metal);vec3 spec=(F0+(1.-F0)*fr)*min(D,12.)*.25*max(ndl,0.);
 vec3 c=alb*(1.-metal*.75)*(sunCol*dif*sh+amb+lamp*ao)+spec*sunCol*sh;
 {vec3 fl=fxP-p;float fd=dot(fl,fl);c+=alb*fxC*max(0.,dot(N,fl*inversesqrt(fd))*.8+.2)*ao/(1.+fd*.35);}
 if(metal>.5){vec3 R=reflect(-V,N);c+=alb*skyAt(R)*(.45*sv+.1)*ao+alb*lamp*.5;}
 return c;}
vec3 bump(vec3 p,vec3 G,vec2 uv,vec2 g){vec3 dx=dFdx(p),dy=dFdy(p);vec2 a=dFdx(uv),b=dFdy(uv);vec3 r1=cross(dy,G),r2=cross(G,dx);vec3 T=r1*a.x+r2*b.x,B=r1*a.y+r2*b.y;float m=inversesqrt(max(dot(T,T),dot(B,B))+1e-20);return normalize(G+T*m*g.x+B*m*g.y);}
`;
const VERT = `precision highp float;in vec3 position;in vec4 normal;in vec2 uv;in vec4 color;in vec4 flags;
#ifdef INST
in vec4 ia;in vec4 ib;
#endif
uniform mat4 modelViewMatrix,projectionMatrix,viewMatrix,shadowMat;uniform float time;uniform vec3 cameraPosition;out vec3 P;out vec3 G;out vec2 T;out vec4 C;flat out vec4 F;out float D;
void main(){vec3 p=position;vec3 n=normal.xyz;C=color;
#ifdef INST
 float c=cos(ia.w),s=sin(ia.w);p=vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z)*ib.w;n=vec3(c*n.x+s*n.z,n.y,-s*n.x+c*n.z);p+=ia.xyz;C.rgb*=ib.rgb;
#endif
 float w=flags.z/255.;if(w>0.){float t=time*1.5+p.x*.35+p.z*.3+p.y*.2;p+=vec3(sin(t)+.4*sin(t*2.3+1.),.15*sin(t*1.7),cos(t*.83)+.4*sin(t*1.9))*w*.16;}
 P=p;G=n;T=uv;F=flags;D=distance(p,cameraPosition);
#ifdef DEPTH
 gl_Position=flags.x>31.5&&flags.x<63.?vec4(2.,2.,2.,1.):shadowMat*vec4(p,1.);
#else
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
#endif
}`;
export function materials() {
  const mk = (fs, defs, o = {}) => new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: { ...U, ...(o.u || {}) }, defines: defs, vertexShader: VERT, fragmentShader: fs, side: o.side ?? THREE.FrontSide, alphaToCoverage: !!o.a2c, transparent: false });
  const solidF = HEAD + `in vec3 P;in vec3 G;in vec2 T;in vec4 C;flat in vec4 F;in float D;` + LIGHT + `
  void main(){vec3 g=normalize(G);float l=mod(floor(F.x+.5),32.);vec4 a=texture(texA,vec3(T,l)),b=texture(texB,vec3(T,l));vec3 alb=a.rgb*a.rgb*C.rgb*2.;
   vec3 m=texture(texA,vec3((abs(g.y)>.7?P.xz:vec2(P.x+P.z,P.y))*.045,15.)).rgb;float k=(m.r-.25)*2.;vec3 N=bump(P,g,T,(b.xy*2.-1.)*(1.-smoothstep(40.,160.,D)*.6));
   bool glass=l==14.;
   if(glass){float pat=a.g*a.g;vec2 cell=floor(T*1.2*vec2(1.1,.8));float rnd=fract(sin(dot(floor(P.xz*.45)+floor(P.y*.3),vec2(12.99,78.23)))*4375.5);vec3 V=normalize(P-cameraPosition);vec3 R=reflect(V,normalize(mix(g,N,.35)));float fr=.10+.75*pow(1.-max(0.,dot(-V,g)),4.);
    vec4 v=texture(vol,(P+g*1.5-vmin)/vsize);vec3 c=C.rgb*2.*vec3(.030,.034,.040)*(.5+pat)*(sunCol*.25+skyCol)+skyAt(vec3(R.x,abs(R.y)*.8+.12,R.z))*fr*.55*(.35+.65*v.a)*step(.2,pat);
    float on=step(.22,rnd);c+=night*F.y/255.*on*C.rgb*2.*vec3(1.25,.60,.19)*(.22+pat*.95)*(.5+.65*rnd)*(1.25-.5*smoothstep(0.,1.,fract(P.y*.21)));outC=vec4(grade(foggy(c,P)),1.);return;}
   if(l<4.){alb*=.58+.62*clamp(k,0.,1.3);float str=m.b;alb*=mix(vec3(1.),vec3(.50,.47,.45)+vec3(.80,.82,.84)*str,(1.-abs(g.y))*.8);alb=mix(alb,alb*vec3(.72,.76,.84),smoothstep(.42,.62,m.g)*.55);if(l!=3.){float up=clamp(g.y,0.,1.);alb=mix(alb,alb*vec3(.62,.70,.45),up*.34*smoothstep(.5,.75,m.g));}else alb=mix(alb,vec3(.16,.17,.08),.32*smoothstep(.58,.76,m.g));}
   else if(l==4.||l==5.||l==12.)alb*=.72+.5*clamp(k,0.,1.2);
   float ao=C.a*mix(.55,1.,smoothstep(.05,.75,b.z));vec3 c=lit(P,alb,F.w>.5?a.a*.8:a.a,N,g,ao,F.w>.5?1.:0.,l==13.?.25:0.);outC=vec4(grade(foggy(c,P)),1.);}`;
  const cutF = HEAD + `in vec3 P;in vec3 G;in vec2 T;in vec4 C;flat in vec4 F;in float D;` + LIGHT + `
  void main(){vec4 a=texture(atlas,T);vec2 du=dFdx(T)*2048.,dv=dFdy(T)*2048.;float lod=max(0.,.5*log2(max(dot(du,du),dot(dv,dv))));float al=a.a*(1.+lod*.22);
   #ifdef A2C
   al=clamp((al-.42)/max(fwidth(al),.0001)+.5,0.,1.);if(al<.02)discard;
   #else
   if(al<.45)discard;al=1.;
   #endif
   vec3 g=normalize(G);vec3 alb=a.rgb*a.rgb*C.rgb*2.;float leaf=F.x;if(leaf<.5&&!gl_FrontFacing)g=-g;
   if(F.y>0.){vec3 V=normalize(P-cameraPosition);vec3 R=reflect(V,g);vec4 v=texture(vol,(P+g*1.5-vmin)/vsize);float fr=.08+.6*pow(1.-max(0.,dot(-V,g)),4.);vec3 c=alb*.40*(sunCol*.10+skyCol)+skyAt(vec3(R.x,abs(R.y),R.z))*fr*.4*(.3+.7*v.a);c+=night*(alb*2.1+alb*alb*1.4)*F.y/255.;outC=vec4(grade(foggy(c,P)),al);return;}
   vec3 c=lit(P,alb,.85,g,g,C.a,0.,leaf>.5?.5:.35);outC=vec4(grade(foggy(c,P)),al);}`;
  const terrF = HEAD + `in vec3 P;in vec3 G;in vec2 T;in vec4 C;flat in vec4 F;in float D;` + LIGHT + `
  void main(){vec3 g=normalize(G);vec3 m=texture(texA,vec3(P.xz*.021,15.)).rgb,m2=texture(texA,vec3(P.xz*.0031,15.)).rgb;{float fq=smoothstep(140.,480.,D);vec2 rq=vec2(P.x*.8-P.z*.6,P.x*.6+P.z*.8);m=mix(m,texture(texA,vec3(rq*.00137+.2,15.)).rgb,fq);m2=mix(m2,texture(texA,vec3(rq.yx*.00053+.6,15.)).rgb,fq);}float sl=1.-g.y;
   vec4 a=texture(texA,vec3(P.xz*.25,10.)),b=texture(texB,vec3(P.xz*.25,10.));vec4 a2=texture(texA,vec3(P.xz*.041,10.));vec3 gr=a.rgb*a.rgb*mix(vec3(1),a2.rgb*2.2,.55);gr*=.55*mix(vec3(.80,.90,.72),vec3(1.0,.95,.74),clamp((m2.r-.3)*2.2,0.,1.));gr=mix(gr,gr*vec3(1.2,1.05,.7),clamp((m.g-.4)*3.,0.,1.)*.5);
   vec3 w=abs(g);w=pow(w,vec3(4.));w/=w.x+w.y+w.z;vec2 ux=P.zy/9.,uz=P.xy/9.,uy=P.xz/9.;vec4 r=texture(texA,vec3(ux,11.))*w.x+texture(texA,vec3(uz,11.))*w.z+texture(texA,vec3(uy,11.))*w.y;vec4 r2=texture(texA,vec3((w.x>w.z?P.zy:P.xy)/41.+.3,11.));vec4 rb=texture(texB,vec3(w.x>w.z?ux:uz,11.));
   vec3 ro=r.rgb*r.rgb*(.55+1.9*mix(r2.g*r2.g,m2.g*m2.g,smoothstep(150.,500.,D)));ro*=mix(.75,1.15,m2.g);ro=mix(ro,ro*vec3(.7,.8,.55),smoothstep(.5,.75,m.r)*.7);
   ro*=mix(vec3(.62,.60,.60),vec3(1.12,1.08,1.0),smoothstep(.25,.7,.5+.5*sin(P.y*.55+m2.r*16.+m.g*5.))*smoothstep(.2,.6,m.b+m2.b*.4)*(1.-smoothstep(180.,420.,D))+.45*smoothstep(180.,420.,D));ro*=mix(1.,.55,smoothstep(.56,.70,r2.r+.25*m.b)*.8);
   {float nr=1.-smoothstep(260.,460.,D);ro=mix(ro,vec3(dot(ro,vec3(.33)))*vec3(.80,.84,.90),nr*.72)*mix(1.,.78,nr);}{float cr=texture(texA,vec3((w.x>w.z?P.z:P.x)*.085,P.y*.012,15.)).g;ro*=mix(1.,.45+1.1*smoothstep(.30,.62,cr),(1.-w.y)*(1.-smoothstep(300.,480.,D)));}
   float k=smoothstep(.27,.46,sl+(m.r-.45)*.34+(a.r-.45)*.1);vec3 alb=mix(gr,ro,k);vec4 d=texture(texA,vec3(P.xz/3.,12.));alb=mix(alb,d.rgb*d.rgb,C.r*smoothstep(.35,.6,m.r*.5+C.r*.55)*(1.-smoothstep(.035,.09,sl)));
   float farf=smoothstep(260.,700.,D);vec3 m3=texture(texA,vec3(P.xz*.0009,15.)).rgb;alb=mix(alb,vec3(.030,.052,.022)*(.7+.8*m2.b),farf*smoothstep(.40,.52,m3.r*.6+m2.g*.4)*(1.-smoothstep(150.,260.,P.y+m2.r*90.))*(1.-smoothstep(.35,.6,sl)));alb=mix(alb,vec3(.62,.66,.72),smoothstep(250.,330.,P.y+(m2.r-.45)*220.)*smoothstep(.62,.40,sl+(m3.g-.4)*.4));
   vec3 N=bump(P,g,w.x>w.z?P.zy*.11:P.xy*.11,(rb.xy*2.-1.)*k*(1.-smoothstep(80.,400.,D)));vec3 N2=normalize(g+vec3(b.x*2.-1.,0.,b.y*2.-1.)*.6*(1.-k)*(1.-smoothstep(10.,60.,D)));N=normalize(mix(N2,N,k));
   vec3 c=lit(P,alb*C.g*2.,.95,N,g,mix(1.,.6+.4*rb.z,k),0.,0.);outC=vec4(grade(foggy(c,P)),1.);}`;
  const waterF = HEAD + `in vec3 P;in vec3 G;in vec2 T;in vec4 C;flat in vec4 F;in float D;` + LIGHT + `
  void main(){float s=F.w>0.?4.5:.05;vec2 q=P.xz*s;vec2 n=texture(texA,vec3(q*.11+time*.012*vec2(1.,.6),15.)).rg+texture(texA,vec3(q*.17-time*.010*vec2(.7,1.),15.)).gr-vec2(.94);vec3 N=normalize(vec3(n.x*.35,1.,n.y*.35));vec3 V=normalize(P-cameraPosition);vec3 R=reflect(V,N);R.y=abs(R.y);
   vec4 v=texture(vol,(P+vec3(0,1.2,0)-vmin)/vsize);float iv=F.w>0.?1.:0.;float fr=.05+.95*pow(1.-max(0.,dot(-V,N)),4.);float sh=shadow(P,vec3(0,1,0));vec3 deep=C.rgb*2.*(sunCol*.3*sh+skyCol)*.12;vec3 c=mix(deep,skyAt(R),fr*mix(1.,.5+.5*v.a,iv));c+=sunCol*pow(max(0.,dot(R,sunDir)),300.)*4.*sh;c+=v.rgb*v.rgb*.5*iv*(.3+fr);outC=vec4(grade(foggy(c,P)),1.);}`;
  const DF = `precision mediump float;out vec4 o;void main(){o=vec4(1.);}`, DC = `precision highp float;uniform sampler2D atlas;in vec2 T;out vec4 o;void main(){if(texture(atlas,T).a<.45)discard;o=vec4(1.);}`;
  return {
    solid: mk(solidF, {}), cut: mk(cutF, { A2C: 1 }, { side: THREE.DoubleSide, a2c: true }), cutI: mk(cutF, { A2C: 1, INST: 1 }, { side: THREE.DoubleSide, a2c: true }), solidI: mk(solidF, { INST: 1 }), terrain: mk(terrF, {}), water: mk(waterF, {}, { side: THREE.DoubleSide }),
    dSolid: mk(DF, { DEPTH: 1 }, { side: THREE.DoubleSide }), dCut: mk(DC, { DEPTH: 1 }, { side: THREE.DoubleSide }), dCutI: mk(DC, { DEPTH: 1, INST: 1 }, { side: THREE.DoubleSide }), dSolidI: mk(DF, { DEPTH: 1, INST: 1 }, { side: THREE.DoubleSide }),
  };
}
const SKYF = `${NOISE}
vec3 sky(vec3 d,float nt,vec3 sd){float y=d.y;vec3 c;float s=max(0.,dot(d,sd));
 if(nt<.5){c=mix(vec3(.66,.74,.80),vec3(.22,.43,.74),smoothstep(-.02,.36,y));c=mix(c,vec3(.075,.21,.52),smoothstep(.3,1.,y));c=mix(c,vec3(1.,.83,.60),pow(s,5.)*.55*(1.-smoothstep(0.,.8,y)*.5));c=mix(c,vec3(.93,.80,.66),exp(-abs(y)*14.)*.45);}
 else{c=mix(vec3(.060,.095,.215),vec3(.010,.020,.070),smoothstep(0.,.6,y));c+=vec3(.10,.12,.17)*pow(s,14.)*.9;c+=vec3(.030,.034,.05)*exp(-abs(y)*9.);}
 if(y>.0){vec2 q=d.xz/(y+.22);float a=fb(q*.075+.21,8.,7),b=fb(q*.075+.21+sd.xz*.016,8.,7);float w=fb(q*.02+.5,8.,5);float m=smoothstep(.49,.60,a*.8+w*.27)*smoothstep(.015,.12,y);float lt=clamp((a-b)*9.+.62-(a-.6)*.9,0.,1.);
  vec3 cc=nt<.5?mix(vec3(.58,.62,.70),vec3(1.12,1.02,.90),lt)*(.9+.35*pow(s,6.)):mix(vec3(.022,.032,.075),vec3(.085,.115,.21),lt)*(.8+2.2*pow(s,8.));c=mix(c,cc,m*.9);
  float ci=smoothstep(.45,.75,fb(vec2(q.x*.02+q.y*.03,q.y*.11-q.x*.05),8.,6))*smoothstep(.1,.4,y);c=mix(c,nt<.5?vec3(1.,.96,.9):vec3(.06,.08,.15),ci*.28*(1.-m));}
 return c;}`;
export function makeSky(renderer, size, dayDir, nightDir) {
  const out = []; for (const [n, d] of [[0, dayDir], [1, nightDir]]) {
    const rt = new THREE.WebGLRenderTarget(size, size / 2, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, depthBuffer: false }); rt.texture.wrapS = THREE.RepeatWrapping;
    const m = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, depthTest: false, uniforms: { nt: { value: n }, sd: { value: d } }, vertexShader: `in vec3 position;out vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position,1.);}`, fragmentShader: `precision highp float;in vec2 v;out vec4 o;uniform float nt;uniform vec3 sd;${SKYF}void main(){float a=(v.x-.5)*6.28318,e=(v.y-.5)*3.14159;vec3 d=vec3(sin(a)*cos(e),sin(e),-cos(a)*cos(e));o=vec4(sqrt(clamp(sky(d,nt,sd)/1.6*(nt>.5?3.2:1.),0.,1.)),1.);}` });
    const s = new THREE.Scene(), q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); q.frustumCulled = false; s.add(q); renderer.setRenderTarget(rt); renderer.render(s, new THREE.Camera()); renderer.setRenderTarget(null); out.push(rt.texture);
  }
  U.skyDay.value = out[0]; U.skyNight.value = out[1];
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.BackSide, depthWrite: false, uniforms: { ...U }, vertexShader: `precision highp float;in vec3 position;uniform mat4 projectionMatrix,viewMatrix;out vec3 d;void main(){d=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}`,
    fragmentShader: `precision highp float;in vec3 d;out vec4 o;uniform sampler2D skyDay,skyNight;uniform float night,time,expo;uniform vec3 sunDir;${NOISE}
    void main(){vec3 v=normalize(d);vec2 u=vec2(atan(v.x,-v.z)/6.28318+.5,asin(clamp(v.y,-1.,1.))/3.14159+.5);vec3 a=textureLod(skyDay,u,0.).rgb,b=textureLod(skyNight,u,0.).rgb;a*=a*1.6;b*=b*.5;vec3 c=mix(a,b,night);float s=dot(v,sunDir);
     if(night<.5)c+=vec3(1.,.85,.6)*(smoothstep(.9993,.9997,s)*2.+pow(max(s,0.),260.)*.5)*(1.-night*2.);
     else{float k=night*2.-1.;vec3 q=v*90.;vec2 g=abs(v.y)>.7?q.xz/abs(v.y):vec2(atan(v.x,v.z)*90.,v.y*100.);vec2 i=floor(g);vec2 r=h2(i);float st=smoothstep(.16,.0,length(fract(g)-.2-.6*r))*step(.80,r.x)*(.3+r.y);c+=vec3(.8,.88,1.)*st*k*smoothstep(.02,.2,v.y)*clamp(1.-(b.b-.06)*14.,0.,1.);
      float md=smoothstep(.99925,.99945,s);vec2 mu=vec2(dot(v,normalize(cross(sunDir,vec3(0,1,0)))),v.y-sunDir.y)*30.;c=mix(c,vec3(.95,.95,.88)*(.7+.4*vn(mu*4.+20.,64.)),md*k);c+=vec3(.35,.4,.55)*pow(max(s,0.),700.)*.5*k;}
     c=pow(clamp(c,0.,1.),vec3(1./2.2));o=vec4(c+(h1(gl_FragCoord.xy)-.5)/255.,1.);}` }));
  dome.frustumCulled = false; dome.renderOrder = 5; return dome;
}
// flames: camera-facing cards with animated noise
export function flameMesh(list) {
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, 0, 0, 1, 0, 0, 1, 2.6, 0, -1, 2.6, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const a = new Float32Array(list.length * 4), b = new Float32Array(list.length); list.forEach((f, i) => { a.set(f.slice(0, 4), i * 4); b[i] = f[4]; }); g.setAttribute('ia', new THREE.InstancedBufferAttribute(a, 4)); g.setAttribute('ib', new THREE.InstancedBufferAttribute(b, 1)); g.instanceCount = list.length;
  const m = new THREE.Mesh(g, new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { ...U }, vertexShader: `precision highp float;in vec3 position;in vec4 ia;in float ib;uniform mat4 projectionMatrix,viewMatrix;uniform vec3 cameraPosition;out vec2 v;out float k,h;out float dd;void main(){v=vec2(position.x,position.y);k=ib;h=fract(ia.x*.37+ia.z*.71);vec3 f=ia.xyz-cameraPosition;dd=length(f);vec3 r=normalize(vec3(-f.z,0.,f.x));vec3 p=ia.xyz+r*position.x*ia.w*1.35+vec3(0.,position.y-.55,0.)*ia.w*1.0-normalize(f)*.12*ia.w;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    fragmentShader: `precision highp float;in vec2 v;in float k,h,dd;out vec4 o;uniform float time,night,fogD;${NOISE}
    void main(){vec2 p=vec2(v.x*1.35,v.y-.55);float t=time*1.5+h*20.;float n=vn(vec2(p.x*2.2+h*9.,p.y*2.-t*1.7)+30.,64.)*.65+vn(vec2(p.x*5.,p.y*4.-t*3.)+30.,64.)*.35;float w=.48*(1.-smoothstep(.2,1.75,p.y))*smoothstep(-.18,.18,p.y);float x=abs(p.x+(n-.5)*.7*max(0.,p.y));float f=smoothstep(w,w*.35,x+(n-.42)*.45*smoothstep(.0,1.,p.y));f*=step(.001,w);
     float core=smoothstep(w*.75,0.,x)*(1.-smoothstep(.1,.95,p.y));vec3 c=mix(vec3(1.,.30,.05),vec3(1.,.74,.26),core+.25)*f*1.05;c=mix(c,c.bgr*vec3(.9,.8,1.),step(1.5,k));float gl=exp(-dot(vec2(v.x,(v.y-.95)*.85),vec2(v.x,(v.y-.95)*.85))*3.4);gl*=smoothstep(1.,.55,abs(v.x))*smoothstep(0.,.5,v.y)*smoothstep(2.6,1.9,v.y);vec3 gc=k>1.5?vec3(.5,.35,1.):vec3(1.,.48,.14);c+=gc*gl*(.06+.34*night);c*=exp(-dd*fogD*.8);o=vec4(min(c,vec3(1.)),clamp(f*.8,0.,1.)*exp(-dd*fogD*.8));}` }));
  m.frustumCulled = false; m.renderOrder = 10; return m;
}
