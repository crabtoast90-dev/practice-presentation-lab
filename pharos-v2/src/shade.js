// Lighting model shared by every surface: one sun or moon with a single static shadow map,
// plus a baked 3D volume holding lamp light and how much sky each spot can see.
import * as THREE from 'three';
import { NOISE } from './textures.js';
import { FARG, CLOUDG, BIRDV, birds } from './backdrop.js';
export const U = {
  sunDir: { value: new THREE.Vector3(0, 1, 0) }, sunCol: { value: new THREE.Vector3() }, skyCol: { value: new THREE.Vector3() }, gndCol: { value: new THREE.Vector3() }, fogCol: { value: new THREE.Vector3() }, fogSun: { value: new THREE.Vector3() },
  time: { value: 0 }, night: { value: 0 }, expo: { value: 1 }, shadowMap: { value: null }, shadowMat: { value: new THREE.Matrix4() }, shPx: { value: 1 / 4096 }, vol: { value: null }, volDir: { value: null }, vmin: { value: new THREE.Vector3() }, vsize: { value: new THREE.Vector3(1, 1, 1) },
  texA: { value: null }, texB: { value: null }, atlas: { value: null }, nz: { value: null }, farT: { value: null }, clDay: { value: null }, clNight: { value: null }, skyDay: { value: null }, skyNight: { value: null }, fogD: { value: .00050 }, detailFar: { value: 130 }, bounce: { value: .072 }, hq: { value: 1 },
};
export const HEAD = `precision highp float;precision highp int;precision highp sampler2DArray;precision highp sampler3D;precision highp sampler2DShadow;
uniform vec3 sunDir,sunCol,skyCol,gndCol,fogCol,fogSun,vmin,vsize,cameraPosition;uniform float time,night,expo,shPx,fogD,bounce,hq;uniform sampler2DShadow shadowMap;uniform mat4 shadowMat;uniform sampler3D vol,volDir;uniform sampler2DArray texA,texB;uniform sampler2D atlas,skyDay,skyNight,nz;
layout(location=0) out vec4 outC;`;
export const LIGHT = `
#define TS vec2(textureSize(texB,0).xy)
float shadow(vec3 p,vec3 n){vec4 q=shadowMat*vec4(p+n*(.05+.24*(1.-clamp(dot(n,sunDir),0.,1.)))+sunDir*.04,1.);vec3 s=q.xyz*.5+.5;if(s.x<.002||s.y<.002||s.x>.998||s.y>.998||s.z>1.)return 1.;
 float r=shPx*1.15,a=texture(shadowMap,s+vec3(r,.4*r,0.))+texture(shadowMap,s+vec3(-r,-.4*r,0.))+texture(shadowMap,s+vec3(-.4*r,r,0.))+texture(shadowMap,s+vec3(.4*r,-r,0.));return a*.25;}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
vec3 skyAt(vec3 d){vec2 u=vec2(atan(d.x,-d.z)/6.28318+.5,asin(clamp(d.y,-1.,1.))/3.14159+.5);vec3 a=textureLod(skyDay,u,2.).rgb,b=textureLod(skyNight,u,2.).rgb;return mix(a*a*1.6,b*b*.5,night);}
vec3 foggy(vec3 c,vec3 p){vec3 v=p-cameraPosition;float d=length(v);v/=d;float fa=max(0.,cameraPosition.y+10.)*.0030,fb=max(0.,p.y+10.)*.0030,fd=fb-fa;float dens=fogD*(abs(fd)<.02?exp(-fa):(exp(-fa)-exp(-fb))/fd);float f=1.-exp(-d*dens);float s=max(0.,dot(v,sunDir));s*=s;s=s*s*s;return mix(c,mix(fogCol,fogSun,s),f);}
vec3 grade(vec3 c){c=aces(c*expo);vec3 q=sqrt(c),q2=sqrt(q);c=max(.585122*q+.783140*q2-.368263*sqrt(q2),0.);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.10);c=mix(c,c*c*(3.-2.*c),.35);return c;}
// baked air: a = lamp light + sky seen, b = lamp direction + height above the ground
void air(vec3 p,vec3 G,out vec4 v,out vec4 w){vec3 tc=(p+G*1.1-vmin)/vsize;v=texture(vol,tc);w=texture(volDir,tc);float inside=step(0.,tc.x)*step(tc.x,1.)*step(0.,tc.z)*step(tc.z,1.)*step(tc.y,1.);v=mix(vec4(0.,0.,0.,1.),v,inside);w=mix(vec4(.5,.5,.5,1.),w,inside);}
// alb, rough, normal, geometric normal, ao, metal, translucency, extra sun occlusion
vec3 lit(vec3 p,vec3 alb,float rough,vec3 N,vec3 G,float ao,float metal,float thin,vec4 v,vec4 w,float occ){
 vec3 V=normalize(cameraPosition-p);float ndl=dot(N,sunDir);float dif=max(ndl,0.)*smoothstep(-.02,.12,dot(G,sunDir)+thin*.3);if(thin>0.)dif=mix(dif,.55*max(0.,-ndl)+max(0.,ndl)*.75+.12,thin);
 float sh=0.;if(dif>.003)sh=shadow(p,G)*occ;
 float sv=v.a;vec3 lamp=v.rgb*v.rgb*3.*mix(.20,1.,night);vec3 ld=w.rgb*2.-1.;
 float ll=clamp(length(ld),.0,1.);lamp*=mix(1.,.25+1.35*max(0.,dot(N,ld)/max(ll,.05)),ll*.9);
 vec3 amb=mix(gndCol,skyCol,N.y*.5+.5)*(sv*.92+.08)*ao;amb+=sunCol*bounce*(1.-abs(N.y)*.6)*sv*ao*vec3(1.,.95,.88);
 vec3 H=normalize(V+sunDir);float a=rough*rough,nh=max(0.,dot(N,H)),d=nh*nh*(a*a-1.)+1.;float D=a*a/(3.14159*d*d+1e-4);float fr=1.-max(0.,dot(V,H));fr*=fr*fr*fr*fr;vec3 F0=mix(vec3(.035),alb,metal);vec3 spec=(F0+(1.-F0)*fr)*min(D,12.)*.25*max(ndl,0.);
 vec3 c=alb*(1.-metal*.75)*(sunCol*dif*sh+amb+lamp*ao)+spec*sunCol*sh;
#ifdef SHINE
 if(metal>.5){vec3 R=reflect(-V,N);c+=alb*skyAt(R)*(.45*sv+.1)*ao+alb*lamp*.5;}
#endif
 return c;}
// world directions in which u and v grow, per metre
void uvFrame(vec3 G,vec3 dx,vec3 dy,vec2 a,vec2 b,out vec3 gu,out vec3 gv){vec3 r1=cross(dy,G),r2=cross(G,dx);float det=dot(dx,r1);det=abs(det)<1e-12?1e-12:det;gu=(r1*a.x+r2*b.x)/det;gv=(r1*a.y+r2*b.y)/det;}
vec3 bump(vec3 p,vec3 G,vec2 uv,vec2 g){vec3 dx=dFdx(p),dy=dFdy(p);vec2 a=dFdx(uv),b=dFdy(uv);vec3 r1=cross(dy,G),r2=cross(G,dx);vec3 T=r1*a.x+r2*b.x,B=r1*a.y+r2*b.y;float m=inversesqrt(max(dot(T,T),dot(B,B))+1e-20);return normalize(G+T*m*g.x+B*m*g.y);}
`;
const VERT = `precision highp float;in vec3 position;in vec4 normal;in vec2 uv;in vec4 color;in vec4 flags;
#ifdef INST
in vec4 ia;in vec4 ib;
#endif
uniform mat4 modelViewMatrix,projectionMatrix,viewMatrix,shadowMat;uniform float time;uniform vec3 cameraPosition;out vec3 P;out vec3 G;out vec2 T;out vec4 C;flat out vec4 F;out float D;
void main(){vec3 p=position;vec3 n=normal.xyz;C=color;
#ifdef INST
 float c=cos(ia.w),s=sin(ia.w);p=vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z)*ib.w;n=vec3(c*n.x+s*n.z,n.y,-s*n.x+c*n.z);
#ifdef SHRINK
 p*=1.-smoothstep(20.,38.,distance(ia.xyz,cameraPosition));
#endif
 p+=ia.xyz;C.rgb*=ib.rgb;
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
  void main(){vec3 g=normalize(G);float l=mod(floor(F.x+.5),32.);vec2 uv=T,ux=dFdx(T),uy=dFdy(T);vec3 V=P-cameraPosition;V/=D;float occ=1.;vec2 lx=ux*TS,ly=uy*TS;float l1=dot(lx,lx),l2=dot(ly,ly),lodH=max(0.,.25*log2(max(l1*l2,1e-6))+.15*log2(max(l1,l2)/max(min(l1,l2),1e-6)+1.));
#ifdef SHINE
   vec3 gu,gv;uvFrame(g,dFdx(P),dFdy(P),ux,uy,gu,gv);vec4 a=texture(texA,vec3(uv,l)),b=texture(texB,vec3(uv,l));vec4 v,w;air(P,g,v,w);vec2 nm=(b.xy*2.-1.)*(1.-smoothstep(40.,160.,D)*.6);
   if(l==14.){vec3 N=normalize(g+normalize(gu)*nm.x+normalize(gv)*nm.y);float pat=a.g*a.g;float rnd=fract(F.w*.61803);vec3 R=reflect(V,normalize(mix(g,N,.35)));float fr=.10+.75*pow(1.-max(0.,dot(-V,g)),4.);
    vec3 c=vec3(.030,.034,.040)*(.5+pat)*(sunCol*.25+skyCol)+skyAt(vec3(R.x,abs(R.y)*.8+.12,R.z))*fr*.55*(.35+.65*v.a)*step(.2,pat);
float on=step(.24,rnd),in2=texture(nz,T*1.15+rnd*7.).g,low=C.g*2.;vec3 hue=mix(vec3(1.20,.44,.10),vec3(1.22,.66,.26),fract(rnd*7.3));c+=night*F.y/255.*on*hue*low*low*(.16+pat*.95)*(.34+.62*fract(rnd*3.7))*mix(.50,1.25,smoothstep(.30,.58,in2));outC=vec4(grade(foggy(c,P)),1.);return;}
   vec3 alb=a.rgb*a.rgb*C.rgb*2.;alb*=.86+.28*texture(nz,vec2(P.x+P.z,P.y)*.19).g;vec3 N=normalize(g+normalize(gu)*nm.x+normalize(gv)*nm.y);
   vec3 c=lit(P,alb,a.a*.8,N,g,C.a*mix(.5,1.,smoothstep(.05,.7,b.z)),1.,0.,v,w,1.);if(F.y>0.)c+=C.rgb*C.rgb*F.y/255.*mix(.05,1.35,night)*(.8+.2*sin(time*.9-length(P.xz)*.7));outC=vec4(grade(foggy(c,P)),1.);
#else
   bool cut=l<1.5||l==4.||l==5.,stone=l<2.5||l==4.||l==5.||l==12.||l==16.;vec3 gu,gv;uvFrame(g,dFdx(P),dFdy(P),ux,uy,gu,gv);
#ifdef NEAR
   if((cut||l==3.)&&D<9.){ // close up the joints are really sunk: slide the picture by its own height, then let the stones shade the gaps
     float k=smoothstep(9.,5.,D),dp=(l==3.?.030:l==5.?.040:.034)*k;vec3 dn=V/max(.38,-dot(V,g));float h=textureLod(texB,vec3(uv,l),lodH).z;uv+=vec2(dot(gu,dn),dot(gv,dn))*dp*(.75-h);
     float sl=dot(sunDir,g);if(sl>.05&&hq>.5&&D<7.){vec3 sd=(sunDir-g*sl)/max(sl,.35);float h2=textureLod(texB,vec3(uv+vec2(dot(gu,sd),dot(gv,sd))*dp*.45,l),lodH).z;occ=1.-.75*k*clamp((h2-h-.06)*4.,0.,1.);}}
#endif
   vec4 a=texture(texA,vec3(uv,l)),b=textureLod(texB,vec3(uv,l),lodH);
   vec3 alb=a.rgb*a.rgb*C.rgb*2.;vec4 v,w;air(P,g,v,w);
   vec2 nm=(b.xy*2.-1.)*(1.-smoothstep(40.,160.,D)*.6);
   float up=clamp(g.y,0.,1.),wallK=1.-abs(g.y),ha=max((w.a-.25)*12.-1.1*g.y,0.);
   vec3 m=texture(nz,(up>.7?P.xz:vec2(P.x+P.z,P.y))*.045).rgb,m2=texture(nz,up>.7?P.xz*.19:vec2((P.x+P.z)*.23,P.y*.055)).rgb;float k=(m.r-.25)*2.,rough=a.a,ao=C.a;
   if(l<5.5||l==16.||l==12.){
    // no two blocks alike, and no block alike twice: the block's own number drifts with a slow map of the site
    float t=b.w*6.2832+m.g*9.+m.r*5.;if(cut||l==3.){vec2 z=abs(fract(vec2(t*.159,t*.27+.16))*2.-1.)*2.-1.;alb*=(1.+.19*z.x)*(vec3(1.)+vec3(.05,.0,-.05)*z.y);}
    alb*=.70+.46*clamp(k,0.,1.3);
    if(l==3.){alb=mix(alb,vec3(dot(alb,vec3(.36))),night*.62);alb=mix(alb,vec3(.118,.122,.078)*(.5+a.g),.34*smoothstep(.64,.82,m2.g*.55+m.g*.55+(.5-b.z)*.25));alb*=mix(1.08,.72,smoothstep(.46,.66,m2.r));}
    else{ // rain: dark runs down walls; damp and green at the foot; moss where water sits; lichen in the light
     float run=smoothstep(.45,.66,m2.r+.10*(a.r-.5))*wallK*mix(.55,1.,v.a);alb*=mix(vec3(1.),vec3(.50,.49,.50),run*.72);
     float foot=exp(-ha*1.15)*wallK,damp=smoothstep(.36,.86,foot+.55*(m2.g-.42)+.16*(.5-b.z));alb*=mix(vec3(1.),vec3(.52,.50,.46),damp*.70);rough-=.12*damp;
     float sit=up*.40+foot*.56+(.55-b.z)*(cut?.75:.35)+(m.g-.46)*1.5+(m2.g-.45)*.9-(l==5.||l==4.||l==12.?.56:.36);float keep=step(F.y,.5);float moss=smoothstep(.34,.74,sit)*keep;alb=mix(alb,mix(l==4.||l==5.?vec3(.060,.056,.036):vec3(.050,.056,.030),l==4.||l==5.?vec3(.118,.112,.070):vec3(.100,.106,.062),a.g)*(.75+.5*m2.b),moss*(l==4.||l==5.?.66:.78));
     float li=smoothstep(.60,.68,m2.g*.62+a.r*.42+(m.b-.5)*.2)*(1.-damp)*(l==4.||l==5.?.25:.55);alb=mix(alb,mix(vec3(.38,.375,.33),vec3(.38,.31,.19),step(.60,m.r))*(.6+.6*a.r),li*.45*keep);
     if(up>.7){alb*=mix(.80,1.06,smoothstep(.30,.60,m2.r));if(l==4.||l==5.){float tr=smoothstep(3.4,.8,abs(P.x+(m.b-.5)*2.5));alb*=1.+.16*tr;rough-=.10*tr;alb*=mix(vec3(.62,.57,.48),vec3(1.),smoothstep(.40,.74,v.a+(m2.g-.45)*.5));}}
    }
    ao*=mix(1.,.62+.38*smoothstep(0.,1.1,ha),wallK);
   }else if(l==7.){alb*=.78+.34*clamp(k,0.,1.2);float run=smoothstep(.42,.64,m2.r);alb*=mix(vec3(1.),vec3(.62,.56,.48),run*.5);alb*=mix(vec3(1.),vec3(.66,.62,.50),smoothstep(.5,.75,m2.g)*.5);}
   else if(l==6.){float t=b.w*6.2832+m.r*8.;alb*=1.+.16*sin(t);alb*=mix(.80,1.12,smoothstep(.32,.62,m2.r));alb=mix(alb,vec3(dot(alb,vec3(.4)))*vec3(1.02,1.,.94),.35*smoothstep(.40,.62,m.g)*v.a);}
#ifdef NEAR
   if(D<5.5&&(stone||l==7.||l==6.||l==3.)){float n=smoothstep(5.5,2.2,D);vec3 gr=texture(texA,vec3(uv*5.3+.21,17.)).rgb;vec2 gn=(gr.rb-.62)*2.2;alb*=mix(1.,gr.g*gr.g*2.1+.10,n*.80);nm+=gn*n*.55;}
#endif
   vec3 N=normalize(g+normalize(gu)*nm.x+normalize(gv)*nm.y);
   ao*=mix(.46,1.,smoothstep(.06,.62,b.z));vec3 c=lit(P,alb,rough,N,g,ao,0.,l==13.?.25:0.,v,w,occ);outC=vec4(grade(foggy(c,P)),1.);
#endif
  }`;
  const cutF = HEAD + `in vec3 P;in vec3 G;in vec2 T;in vec4 C;flat in vec4 F;in float D;` + LIGHT + `
  void main(){vec4 a=texture(atlas,T);vec2 du=dFdx(T)*2048.,dv=dFdy(T)*2048.;float lod=max(0.,.5*log2(max(dot(du,du),dot(dv,dv))));float al=a.a*(1.+lod*.22);
   #ifdef A2C
   al=clamp((al-.42)/max(fwidth(al),.0001)+.5,0.,1.);if(al<.02)discard;
   #else
   if(al<.45)discard;al=1.;
   #endif
   vec3 g=normalize(G);vec3 alb=a.rgb*a.rgb*C.rgb*2.;float leaf=F.x;if(leaf<.5&&!gl_FrontFacing)g=-g;
   if(leaf>.5){float bk=max(0.,dot(P-cameraPosition,sunDir)/D);alb*=mix(vec3(1.),vec3(1.7,1.5,.75),bk*bk*(1.-night*.8));alb*=.70+.75*texture(nz,(P.xz+P.y*.7)*.11).g;}
#ifdef SHINE
   if(F.y>0.){vec3 V=normalize(P-cameraPosition);vec3 R=reflect(V,g);vec4 v=texture(vol,(P+g*1.5-vmin)/vsize);float fr=.08+.6*pow(1.-max(0.,dot(-V,g)),4.);vec3 c=alb*.40*(sunCol*.10+skyCol)+skyAt(vec3(R.x,abs(R.y),R.z))*fr*.4*(.3+.7*v.a);c+=night*(alb*2.1+alb*alb*1.4)*F.y/255.;outC=vec4(grade(foggy(c,P)),al);return;}
#endif
   vec4 v,w;air(P,g,v,w);vec3 c=lit(P,alb,.85,g,g,C.a,0.,leaf>.5?.5:.35,v,w,1.);outC=vec4(grade(foggy(c,P)),al);}`;
  const farF = HEAD + `in vec3 P;in vec3 G;in vec2 T;in vec4 C;flat in vec4 F;in float D;` + LIGHT + FARG + `
  void main(){float z;outC=vec4(grade(foggy(farShade(P,z),P)),1.);}`;
  const terrF = HEAD + `in vec3 P;in vec3 G;in vec2 T;in vec4 C;flat in vec4 F;in float D;` + LIGHT + FARG + `
  void main(){float rim=smoothstep(300.,405.,length(P.xz));if(rim>=1.){float z;outC=vec4(grade(foggy(farShade(P,z),P)),1.);return;}vec3 g=normalize(G);vec3 m=texture(nz,P.xz*.021).rgb,m2=texture(nz,P.xz*.0031).rgb;if(D>140.){float fq=smoothstep(140.,480.,D);vec2 rq=vec2(P.x*.8-P.z*.6,P.x*.6+P.z*.8);m=mix(m,texture(nz,rq*.00137+.2).rgb,fq);m2=mix(m2,texture(nz,rq.yx*.00053+.6).rgb,fq);}float sl=1.-g.y;
   vec4 a=texture(texA,vec3(P.xz*.52,10.)),b=texture(texB,vec3(P.xz*.52,10.));vec4 a2=texture(texA,vec3(P.xz*.041,10.));vec3 gr=a.rgb*a.rgb*mix(vec3(1),a2.rgb*2.2,.55);gr*=.55*mix(vec3(.80,.90,.72),vec3(1.0,.95,.74),clamp((m2.r-.3)*2.2,0.,1.));gr=mix(gr,gr*vec3(1.2,1.05,.7),clamp((m.g-.4)*3.,0.,1.)*.5);
   vec3 w=abs(g);w=pow(w,vec3(4.));w/=w.x+w.y+w.z;vec2 ux=P.zy/9.,uz=P.xy/9.,uy=P.xz/9.;vec4 r=texture(texA,vec3(ux,11.))*w.x+texture(texA,vec3(uz,11.))*w.z+texture(texA,vec3(uy,11.))*w.y;vec4 r2=texture(texA,vec3((w.x>w.z?P.zy:P.xy)/41.+.3,11.));vec4 rb=texture(texB,vec3(w.x>w.z?ux:uz,11.)),rB=texture(texB,vec3((w.x>w.z?P.zy:P.xy)/37.+.17,11.));
   vec3 ro=r.rgb*r.rgb*(.55+1.9*mix(r2.g*r2.g,m2.g*m2.g,smoothstep(150.,500.,D)));ro*=mix(.75,1.15,m2.g);
   ro*=mix(vec3(.62,.60,.60),vec3(1.12,1.08,1.0),smoothstep(.25,.7,.5+.5*sin(P.y*.55+m2.r*16.+m.g*5.))*smoothstep(.2,.6,m.b+m2.b*.4)*(1.-smoothstep(180.,420.,D))+.45*smoothstep(180.,420.,D));ro*=mix(1.,.55,smoothstep(.56,.70,r2.r+.25*m.b)*.8);
   {float nr=1.-smoothstep(260.,460.,D);ro=mix(ro,vec3(dot(ro,vec3(.33)))*vec3(.80,.84,.90),nr*.72)*mix(1.,.78,nr);}{float cr=texture(nz,vec2((w.x>w.z?P.z:P.x)*.085,P.y*.012)).g;ro*=mix(1.,.45+1.1*smoothstep(.30,.62,cr),(1.-w.y)*(1.-smoothstep(300.,480.,D)));}
   ro*=mix(.42,1.02,smoothstep(.28,.62,rB.z+.25*(r2.g-.4)));float k=smoothstep(.27,.46,sl+(m.r-.45)*.34+(a.r-.45)*.1);vec3 alb=mix(gr,ro,k);vec4 d=texture(texA,vec3(P.xz/3.,12.));alb=mix(alb,d.rgb*d.rgb,C.r*smoothstep(.35,.6,m.r*.5+C.r*.55)*(1.-smoothstep(.035,.09,sl)));
   alb=mix(alb,ro*mix(1.,.66,smoothstep(150.,260.,D)),k);
   vec3 N=bump(P,g,w.x>w.z?P.zy*.11:P.xy*.11,((rb.xy*2.-1.)*(1.-smoothstep(60.,260.,D))+(rB.xy*2.-1.)*1.25*(1.-smoothstep(300.,600.,D)))*k);vec3 N2=normalize(g+vec3(b.x*2.-1.,0.,b.y*2.-1.)*.6*(1.-k)*(1.-smoothstep(10.,60.,D)));N=normalize(mix(N2,N,k));
   vec4 v,wd;air(P,g,v,wd);vec3 c=lit(P,alb*C.g*2.,.95,N,g,mix(1.,.6+.4*rb.z,k),0.,0.,v,wd,1.);if(rim>0.){float z;c=mix(c,farShade(P,z),rim);}outC=vec4(grade(foggy(c,P)),1.);}`;
  const waterF = HEAD + `in vec3 P;in vec3 G;in vec2 T;in vec4 C;flat in vec4 F;in float D;` + LIGHT + `
  void main(){float s=F.w>0.?4.5:.05;vec2 q=P.xz*s;vec2 n=texture(texA,vec3(q*.11+time*.012*vec2(1.,.6),15.)).rg+texture(texA,vec3(q*.17-time*.010*vec2(.7,1.),15.)).gr-vec2(.94);vec3 N=normalize(vec3(n.x*.35,1.,n.y*.35));vec3 V=normalize(P-cameraPosition);vec3 R=reflect(V,N);R.y=abs(R.y);
   vec4 v=texture(vol,(P+vec3(0,1.2,0)-vmin)/vsize);float iv=F.w>0.?1.:0.;float fr=.05+.95*pow(1.-max(0.,dot(-V,N)),4.);float sh=shadow(P,vec3(0,1,0));vec3 deep=C.rgb*2.*(sunCol*.3*sh+skyCol)*.12;vec3 c=mix(deep,skyAt(R),fr*mix(1.,.5+.5*v.a,iv));c+=sunCol*pow(max(0.,dot(R,sunDir)),300.)*4.*sh;c+=v.rgb*v.rgb*.5*iv*(.3+fr);outC=vec4(grade(foggy(c,P)),1.);}`;
  const DF = `precision mediump float;out vec4 o;void main(){o=vec4(1.);}`, DC = `precision highp float;uniform sampler2D atlas;in vec2 T;out vec4 o;void main(){if(texture(atlas,T).a<.45)discard;o=vec4(1.);}`;
  const pre = mk('precision mediump float;out vec4 o;void main(){o=vec4(1.);}', {}); pre.colorWrite = false;
  return {
    pre, solid: mk(solidF, {}), near: mk(solidF, { NEAR: 1 }), shine: mk(solidF, { SHINE: 1 }), win: mk(cutF, { A2C: 1, SHINE: 1 }, { side: THREE.DoubleSide, a2c: true }), cut: mk(cutF, { A2C: 1 }, { side: THREE.DoubleSide, a2c: true }), cutI: mk(cutF, { A2C: 1, INST: 1 }, { side: THREE.DoubleSide, a2c: true }), cutS: mk(cutF, { A2C: 1, INST: 1, SHRINK: 1 }, { side: THREE.DoubleSide, a2c: true }), solidI: mk(solidF, { INST: 1 }), terrain: mk(terrF, {}), far: mk(farF, {}), water: mk(waterF, {}, { side: THREE.DoubleSide }),
    dSolid: mk(DF, { DEPTH: 1 }, { side: THREE.DoubleSide }), dCut: mk(DC, { DEPTH: 1 }, { side: THREE.DoubleSide }), dCutI: mk(DC, { DEPTH: 1, INST: 1 }, { side: THREE.DoubleSide }), dSolidI: mk(DF, { DEPTH: 1, INST: 1 }, { side: THREE.DoubleSide }),
  };
}
const SKYF = `${NOISE}
vec3 sky(vec3 d,float nt,vec3 sd){float y=d.y,az=.5+.5*dot(normalize(d.xz+1e-5),normalize(sd.xz));vec3 c;float s=max(0.,dot(d,sd));
 if(nt<.5){vec3 hor=mix(vec3(.56,.55,.63),vec3(1.10,.72,.40),az*az*az);c=mix(hor,vec3(.255,.385,.615)*(1.+.25*az),smoothstep(0.,.34,y));c=mix(c,vec3(.070,.165,.400),smoothstep(.18,.92,y));float s8=pow(s,8.);c+=vec3(1.,.62,.30)*(s8*.30+pow(s8,8.)*.45);}
 else{c=mix(vec3(.060,.095,.215),vec3(.010,.020,.070),smoothstep(0.,.6,y));c+=vec3(.10,.12,.17)*pow(s,14.)*.9;c+=vec3(.030,.034,.05)*exp(-abs(y)*9.);}
 return c;}`;
export function makeSky(renderer, size, dayDir, nightDir, cl) { U.clDay.value = cl[0]; U.clNight.value = cl[1];
  const out = []; for (const [n, d] of [[0, dayDir], [1, nightDir]]) {
    const rt = new THREE.WebGLRenderTarget(size, size / 2, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, depthBuffer: false }); rt.texture.wrapS = THREE.RepeatWrapping;
    const m = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, depthTest: false, uniforms: { nt: { value: n }, sd: { value: d }, cl: { value: cl[n] } }, vertexShader: `in vec3 position;out vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position,1.);}`, fragmentShader: `precision highp float;in vec2 v;out vec4 o;uniform float nt;uniform vec3 sd;uniform sampler2D cl;${SKYF}${CLOUDG}void main(){float a=(v.x-.5)*6.28318,e=(v.y-.5)*3.14159;vec3 d=vec3(sin(a)*cos(e),sin(e),-cos(a)*cos(e));o=vec4(sqrt(clamp(cloudy(sky(d,nt,sd),d,nt,sd,cl)/1.6*(nt>.5?3.2:1.),0.,1.)),1.);}` });
    const s = new THREE.Scene(), q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); q.frustumCulled = false; s.add(q); renderer.setRenderTarget(rt); renderer.render(s, new THREE.Camera()); renderer.setRenderTarget(null); out.push(rt.texture);
  }
  U.skyDay.value = out[0]; U.skyNight.value = out[1];
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.BackSide, depthWrite: false, uniforms: { ...U, dDir: { value: dayDir }, nDir: { value: nightDir } }, vertexShader: `precision highp float;in vec3 position;uniform mat4 projectionMatrix,viewMatrix;out vec3 d;void main(){d=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}`,
    fragmentShader: `precision highp float;in vec3 d;out vec4 o;uniform sampler2D clDay,clNight;uniform float night,time,expo;uniform vec3 sunDir,dDir,nDir;${SKYF}${CLOUDG}
    void main(){vec3 v=normalize(d),c=vec3(0.);float cv=1.;if(night<1.)c=cloudy(sky(v,0.,dDir),v,0.,dDir,clDay)*(1.-night);if(night>0.){vec3 z=sky(v,1.,nDir);c+=cloudy(z,v,1.,nDir,clNight)*night;cv=v.y>.002?textureLod(clNight,vec2(atan(v.x,-v.z)/6.2831853+.5,sqrt(v.y)),0.).a:1.;}float s=dot(v,sunDir);
     if(night<.5)c+=vec3(1.,.80,.50)*(smoothstep(.9993,.9997,s)*2.+pow(max(s,0.),260.)*.5)*(1.-night*2.);
     else{float k=night*2.-1.;vec3 q=v*90.;vec2 g=abs(v.y)>.7?q.xz/abs(v.y):vec2(atan(v.x,v.z)*90.,v.y*100.);vec2 i=floor(g);vec2 r=h2(i);float br=r.y*r.y*r.y;float st=smoothstep(.07+.12*br,.0,length(fract(g)-.2-.6*h2(i+31.)))*step(.76,r.x)*(.14+1.5*br);vec3 mn=normalize(vec3(.62,.34,.70));float mb=exp(-pow(dot(v,mn)*4.2,2.));mb*=fb(vec2(dot(v,vec3(.7,.1,-.7)),dot(v,vec3(.1,.9,.2)))*.22+.5,8.,6);c+=vec3(.075,.085,.135)*mb*mb*1.7*k*smoothstep(.02,.3,v.y)*cv;c+=mix(vec3(1.,.86,.70),vec3(.75,.86,1.),fract(r.x*37.))*st*k*smoothstep(.02,.2,v.y)*cv*cv;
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
     float core=smoothstep(w*.75,0.,x)*(1.-smoothstep(.1,.95,p.y));vec3 c=mix(vec3(1.,.30,.05),vec3(1.,.74,.26),core+.25)*f*1.05;c=mix(c,c.bgr*vec3(.9,.8,1.),step(1.5,k));float gl=exp(-dot(vec2(v.x,(v.y-.95)*.85),vec2(v.x,(v.y-.95)*.85))*3.4);gl*=smoothstep(1.,.55,abs(v.x))*smoothstep(0.,.5,v.y)*smoothstep(2.6,1.9,v.y);vec3 gc=k>1.5?vec3(.5,.35,1.):vec3(1.,.48,.14);c+=gc*gl*(.06+.34*night);c*=exp(-dd*fogD*.8);c*=mix(vec3(.92,.86,.80),vec3(1.),night);o=vec4(min(c,vec3(1.)),clamp(f*mix(.58,.8,night),0.,1.)*exp(-dd*fogD*.8));}` }));
  m.frustumCulled = false; m.renderOrder = 10; return m;
}

export function birdMesh() {
  const m = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide, uniforms: U, vertexShader: BIRDV, fragmentShader: HEAD + `in vec3 P,G;in float K;` + LIGHT + `void main(){vec3 n=normalize(G);if(!gl_FrontFacing)n=-n;vec3 c=mix(vec3(.030,.030,.036),vec3(.060,.056,.056),smoothstep(.2,1.2,K))*(sunCol*max(0.,dot(n,sunDir))*.8+mix(gndCol,skyCol,n.y*.5+.5));outC=vec4(grade(foggy(c,P)),1.);}` });
  const o = new THREE.Mesh(birds(), m); o.frustumCulled = false; o.renderOrder = 3; return o;
}
