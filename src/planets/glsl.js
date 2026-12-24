// The shaders for the planet reveal. BAKE_* draw a planet's maps once from its traits; the rest light it every frame.
export const NOISE = /* glsl */ `
uvec3 pcg(uvec3 v){ v=v*1664525u+1013904223u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; v^=v>>16u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; return v; }
vec3 hash3(ivec3 p){ return vec3(pcg(uvec3(p+40000)))*(1./4294967295.); }
float gn(vec3 p){ ivec3 i=ivec3(floor(p)); vec3 f=p-floor(p), u=f*f*f*(f*(f*6.-15.)+10.);
  #define G(o) dot(hash3(i+ivec3 o)*2.-1., f-vec3 o)
  return 1.15*mix(mix(mix(G((0,0,0)),G((1,0,0)),u.x),mix(G((0,1,0)),G((1,1,0)),u.x),u.y),mix(mix(G((0,0,1)),G((1,0,1)),u.x),mix(G((0,1,1)),G((1,1,1)),u.x),u.y),u.z); }
float fbm(vec3 p,int n,float g){ float a=.5,s=0.; for(int i=0;i<n;i++){ s+=a*gn(p); p=p*2.03+vec3(17.1,3.7,9.2); a*=g; } return s; }
float ridge(vec3 p,int n){ float a=.5,s=0.,w=1.; for(int i=0;i<n;i++){ float r=1.-abs(gn(p))*1.9; r=max(r,0.); r*=r*w; w=clamp(r*1.7,0.,1.); s+=a*r; p=p*2.07+vec3(5.3,11.9,2.1); a*=.5; } return s; }
vec3 warp3(vec3 p,int n){ return vec3(fbm(p+vec3(31.4,0,0),n,.5),fbm(p+vec3(0,47.2,0),n,.5),fbm(p+vec3(0,0,83.1),n,.5)); }
float cells(vec3 p){ ivec3 c=ivec3(floor(p)); float a=9.,b=9.; for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){ ivec3 q=c+ivec3(x,y,z); float d=length(p-vec3(q)-hash3(q)); if(d<a){ b=a; a=d; } else if(d<b) b=d; } return b-a; }
vec2 crater(vec3 p,float dens){ ivec3 c=ivec3(floor(p)); float h=0.,ray=0.; for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){ ivec3 q=c+ivec3(x,y,z); vec3 r=hash3(q); vec3 k=hash3(q+77); if(k.x>dens) continue; float R=mix(.16,.46,k.y*k.y); float d=length(p-vec3(q)-r)/R; if(d<2.6){ float bowl=min(d*d-1.,0.)*.85, rim=exp(-pow((d-1.)*4.2,2.))*.42, ej=exp(-d*1.6)*.1; h+=(max(bowl,-.62)+rim+ej)*R; ray+=k.z*k.z*smoothstep(2.6,.2,d)*.5; } } return vec2(h,ray); }
`;
const HEAD = /* glsl */ `precision highp float; precision highp int; precision highp samplerCube;
in vec2 vUv; out vec4 o; uniform int uFace; uniform vec3 uSeed;
vec3 dir(){ vec2 c=vUv*2.-1.; if(uFace==0) return normalize(vec3(1.,-c.y,-c.x)); if(uFace==1) return normalize(vec3(-1.,-c.y,c.x)); if(uFace==2) return normalize(vec3(c.x,1.,c.y)); if(uFace==3) return normalize(vec3(c.x,-1.,-c.y)); if(uFace==4) return normalize(vec3(c.x,-c.y,1.)); return normalize(vec3(-c.x,-c.y,-1.)); }
`;
export const BAKE_VERT = /* glsl */ `out vec2 vUv; uniform vec4 uTile; void main(){ vUv=uTile.xy+uv*uTile.zw; gl_Position=vec4(position.xy*2.,0.,1.); }`;

// Height, a slow colour variation, the glowing-crack mask, and a spare (crater rays, or band position on a gas world).
export const BAKE_HEIGHT = HEAD + NOISE + /* glsl */ `
uniform float uFreq,uWarp,uMount,uCrater,uDune,uRift,uCrack,uCrackFreq,uBands,uTurb,uEye,uFlow,uVents,uFlat,uPlates; uniform bool uGas; uniform vec4 uSpots[5];
void main(){ vec3 d=dir(), p=d*uFreq+uSeed; 
  if(uGas){ vec3 q=d; for(int i=0;i<5;i++){ vec4 s=uSpots[i]; if(s.w<=0.) continue; vec3 c=normalize(s.xyz); vec3 e=q-c*dot(q,c); e.y*=1.7; float r=length(e)/s.w; if(dot(q,c)>0.&&r<2.2){ float a=3.6*exp(-r*r*1.3); vec3 t=q-c*dot(q,c); q=normalize(c*dot(q,c)+t*cos(a)+cross(c,t)*sin(a)); } }
    float shear=sin(q.y*uBands*2.1+gn(vec3(0.,q.y*6.,0.)+uSeed)*3.); vec3 f=q; for(int i=0;i<4;i++){ float k=float(i); float s=2.6*pow(1.9,k); vec3 g=warp3(vec3(f.x,f.y*2.6,f.z)*s+uSeed+k*7.,3); f+=cross(g,f)*uTurb*.5/pow(1.62,k)*(1.+.5*shear); f=normalize(f); }
    float band=f.y*uBands+.35*fbm(vec3(f.x*.6,f.y*5.,f.z*.6)+uSeed,4,.5); float h=.5+.5*sin(band*3.14159+2.2*gn(vec3(1.7,band*.9,3.)+uSeed)); h=mix(h,.5+gn(vec3(0.,band*2.7,0.)+uSeed.zxy)*1.1,.45); float fine=fbm(vec3(f.x,f.y*7.,f.z)*7.+uSeed,6,.6);
    float spot=0.; for(int i=0;i<5;i++){ vec4 s=uSpots[i]; if(s.w<=0.) continue; vec3 e=d-normalize(s.xyz); e.y*=1.7; float r=length(e)/s.w; spot=max(spot,smoothstep(1.05,.55,r+fine*.35)); }
    o=vec4(h+fine*.28,fine,spot,f.y); return; }
  vec3 w=warp3(p*.9,5); vec3 q=p+w*uWarp; float base=fbm(q,9,.53); float mask=smoothstep(-.12,.22,base+.25*gn(p*1.7)); float m=ridge(q*2.3+3.,9)*mask; float h=.5+base*.95*(1.-uMount*.35)+(m-.18)*uMount*.62;
  if(uFlow>0.){ float fl=fbm(q*vec3(1.6)+w*2.6,8,.6); h+=fl*uFlow; }
  if(uFlat>0.){ float sm=.5+fbm(p*.9+w*uWarp*.7,4,.42)*.7; h=mix(h,sm,uFlat*smoothstep(-.42,-.05,gn(p*.8+5.)+uFlat*.25)); } if(uEye>0.) h+=.2*smoothstep(.42,.72,d.x+.1*w.x);
  float ray=0.; if(uCrater>0.){ float s=3.1; for(int i=0;i<5;i++){ vec2 c=crater(d*s+uSeed+float(i)*9.,mix(.32,.75,float(i)/4.)); h+=c.x*uCrater*1.15/s*2.; ray+=c.y*(i<3?1.:.3); s*=2.15; } }
  float dunes=0.; if(uDune>0.){ vec3 ax=normalize(vec3(.35,1.,.2)); float z=dot(d,ax)*38.+fbm(p*1.3,3,.5)*11.+gn(d*26.)*.35; float k=fract(z), r=k<.72?k/.72:(1.-k)/.28; float where=smoothstep(.68,.5,h)*smoothstep(-.3,.05,gn(p*1.1+20.)); h+=r*.013*uDune*where; dunes=(r-.5)*where; }
  float crack=0.; if(uPlates>0.){ vec3 c=d*7.+warp3(d*4.+uSeed,3)*.35+uSeed; float e1=cells(c), e2=cells(c*2.9+4.), e3=cells(c*7.); float low=smoothstep(.62,.44,h); crack=max(smoothstep(.045,.0,e1)*.55,max(smoothstep(.06,.0,e2)*.4,smoothstep(.09,.0,e3)*.2)*low)*uPlates; h+=crack*.012; }
  if(uCrack>0.){ vec3 c=d*uCrackFreq+uSeed.yzx; c+=warp3(c*.8,4)*.6+warp3(c*3.7+3.,5)*.24; float br=smoothstep(-.18,.32,gn(c*1.9+31.)), br2=smoothstep(-.05,.35,gn(c*3.3+12.)); float a=abs(gn(c))/(.35+1.3*br),b=abs(gn(c*2.3+9.))/(.2+1.2*br2),e=abs(gn(c*6.6+4.))/(.15+br2*br); float zone=smoothstep(-.22,.3,gn(d*1.9+uSeed.zxy)+.12); crack=max(smoothstep(.030,.0,a)*zone,max(smoothstep(.028,.0,b)*zone*.8,smoothstep(.045,.0,e)*zone*.5)); float lake=smoothstep(.20,.42,gn(c*.9+50.)+.35*fbm(c*4.,5,.6))*smoothstep(.62,.42,h); crack=max(crack,lake*(.35+.75*ridge(c*7.,4))); crack+=smoothstep(.2,.0,a)*zone*.14; crack*=smoothstep(.75,.4,h); }
  if(uVents>0.){ vec2 v=crater(d*4.+uSeed*2.,.5); float vf=smoothstep(-.02,-.15,v.x+fbm(d*22.,4,.6)*.10); crack=max(crack,vf*(.35+.9*ridge(d*30.,3))); ray=max(ray,v.y*1.4); h+=v.x*.06*uVents; }
  if(uRift>0.){ float r=abs(gn(d*1.35+uSeed*3.+warp3(d*3.+uSeed,5)*.35)); h-=smoothstep(.055,.0,r)*.34*uRift*(.6+.8*ridge(q*5.,4)); }
  h-=crack*.05; o=vec4(h,.5+fbm(q*3.1+40.,7,.58)*(1.-uFlat*.35)+dunes*.55,crack,ray); }`;

// Colour, and how wet or glassy the ground is.
export const BAKE_COLOR = HEAD + NOISE + /* glsl */ `
uniform samplerCube tH; uniform vec3 uC0,uC1,uC2,uC3,uC4,uDeep,uShallow,uIce,uSpotC; uniform float uSea,uCap,uCapRough,uEye,uGloss,uRays,uVar,uPools; uniform bool uGas;
vec3 ramp(float t){ t=clamp(t,0.,1.)*4.; vec3 c=mix(uC0,uC1,smoothstep(0.,1.,t)); c=mix(c,uC2,smoothstep(1.,2.,t)); c=mix(c,uC3,smoothstep(2.,3.,t)); return mix(c,uC4,smoothstep(3.,4.,t)); }
void main(){ vec3 d=dir(); vec4 H=textureLod(tH,d,0.); float e=.004; vec3 t=normalize(cross(d,abs(d.y)<.9?vec3(0,1,0):vec3(1,0,0))),b=cross(d,t);
  if(uGas){ vec3 c=ramp(H.x*.8+.1+H.y*uVar); c=mix(c,uSpotC*(1.+H.y*.6),H.z*.85); c=mix(c,uC0*.8,smoothstep(.72,1.,abs(d.y))*.55); o=vec4(c,0.); return; }
  float h=H.x, slope=length(vec2(textureLod(tH,d+t*e,0.).x-textureLod(tH,d-t*e,0.).x,textureLod(tH,d+b*e,0.).x-textureLod(tH,d-b*e,0.).x))/(2.*e);
  float land=(h-uSea)/(1.-min(uSea,.9)); vec3 c=ramp((uSea>0.?land*1.25+.05:(h-.2)*1.5)+(H.y-.5)*uVar); c*=.82+.36*H.y; c=mix(c,c*vec3(.62,.6,.6),smoothstep(1.2,4.5,slope)*.6); c+=H.w*max(uRays,0.)*vec3(.22,.21,.2);
  if(uRays<0.) c=mix(c,vec3(.035,.028,.02),clamp(H.w*-uRays*(.4+H.y),0.,.9)); float wet=uGloss*smoothstep(.55,.3,h);
  if(uEye>0.){ float x=d.x+.12*fbm(d*5.+uSeed,6,.55)+.05*(H.y-.5); vec3 hot=mix(uC3,uC4,H.y); float green=smoothstep(.16,.30,x)*smoothstep(.62,.46,x); c=mix(c,mix(vec3(.05,.10,.03),vec3(.14,.17,.06),H.y),green*.85); c=mix(c,hot*(.55+.6*H.y),smoothstep(.48,.66,x)); c=mix(c,vec3(.10,.045,.03)*(.6+H.y),smoothstep(.80,.95,x)*.75); }
  if(uSea>0.&&h<uSea){ float dp=clamp((uSea-h)*7.,0.,1.); c=mix(uShallow,uDeep,smoothstep(0.,.75,dp)); c*=.9+.25*H.y; wet=1.; }
  if(uPools>0.){ float pl=smoothstep(uPools,uPools-.03,h); c=mix(c,mix(uShallow,uDeep,smoothstep(uPools,uPools-.16,h)),pl); wet=max(wet,pl*.9); }
  float cap=abs(d.y)+(H.y-.5)*uCapRough+(h-.5)*.18; float ice=smoothstep(uCap,uCap+.025,cap); if(uEye>0.) ice=smoothstep(.20,.12,d.x+.20*fbm(d*4.+uSeed,7,.55)+(h-.5)*.15);
  c=mix(c,uIce*(.8+.35*H.y),ice); wet*=1.-ice*.75; c=mix(c,c*.35,min(1.,H.z*1.6)); o=vec4(c,wet); }`;

// The way the ground faces, and the glow mask.
export const BAKE_NORMAL = HEAD + NOISE + /* glsl */ `
uniform samplerCube tH; uniform float uBump,uSea,uPx,uGlowSea,uCrack; uniform bool uGas; uniform vec4 uRing,uTrench;
void main(){ vec3 d=dir(), t=normalize(cross(d,abs(d.y)<.95?vec3(0,1,0):vec3(1,0,0))), b=cross(d,t); float e=uPx*1.1; vec4 H=textureLod(tH,d,0.);
  #define S(v) max(textureLod(tH,normalize(v),0.).x,uSea)
  float dx=S(d+t*e)-S(d-t*e), dy=S(d+b*e)-S(d-b*e); vec3 n=normalize(d-(t*dx+b*dy)/(2.*e)*uBump*(uGas?.2:1.)); float g=uGas?0.:H.z;
  if(uGlowSea>0.){ float wet=smoothstep(uSea+.004,uSea-.01,H.x); vec3 p=d*2.1+uSeed.zxy; vec3 w=warp3(p,5); vec3 q=p+w*2.2; float s=pow(ridge(q*1.3,8),1.6)*1.7+.18*smoothstep(.0,.5,fbm(q*5.,5,.6)); float shore=smoothstep(uSea-.06,uSea-.003,H.x); g=wet*clamp(s*.75*smoothstep(-.35,.35,gn(p*.8))+shore*.42,0.,1.); }
  if(uRing.w>0.){ float a=acos(clamp(dot(d,normalize(uRing.xyz)),-1.,1.)); float an=atan(dot(d-uRing.xyz,t),dot(d-uRing.xyz,b)); float br=smoothstep(-.25,.1,sin(an*3.+1.)+.75); g=max(g,(smoothstep(.0055,.0015,abs(a-uRing.w))*br+smoothstep(.0035,.001,abs(a-uRing.w*.62))*.5)*1.); }
  if(uTrench.w>0.){ vec3 ax=normalize(uTrench.xyz), m=normalize(cross(ax,vec3(0,1,0))); float x=dot(d,ax)+.018*gn(d*5.+uSeed)+.006*gn(d*19.), al=dot(d,m); float seg=smoothstep(uTrench.w,uTrench.w-.12,abs(al))*step(0.,dot(d,cross(m,ax)))*step(H.x,uSea+.02); float w=.007*seg; g=mix(g,.0,smoothstep(w+.002,w*.6,abs(x))*seg); g=max(g,smoothstep(.0035,.0008,abs(abs(x)-w))*seg*.8); }
  o=vec4(n*.5+.5,clamp(g,0.,1.)); }`;

// Clouds: thick and thin.
export const BAKE_CLOUD = HEAD + NOISE + /* glsl */ `
uniform float uCover,uCloudFreq,uSwirl,uStreak; uniform vec4 uSpots[5];
void main(){ vec3 d=dir(), q=d; for(int i=0;i<5;i++){ vec4 s=uSpots[i]; if(s.w<=0.) continue; vec3 c=normalize(s.xyz); float dt=dot(q,c); vec3 t=q-c*dt; float r=length(t)/s.w; if(dt>0.&&r<3.){ float a=5.5*uSwirl*exp(-r*1.15)*smoothstep(3.,1.8,r); q=normalize(c*dt+t*cos(a)+cross(c,t)*sin(a)); } }
  vec3 p=q*uCloudFreq*vec3(1.,1.+uStreak,1.)+uSeed.yxz; vec3 w=warp3(p*.8,5); vec3 r=p+w*1.5+warp3(p*2.6+w,3)*.35; float big=fbm(r*.75,9,.6), det=fbm(r*3.6,7,.62); float lat=.12*cos(d.y*9.)+.05*sin(d.y*17.+1.);
  float v=big*1.25+det*.3+lat+(uCover-.5)*1.15; float eye=0.; for(int i=0;i<5;i++){ vec4 s=uSpots[i]; if(s.w<=0.) continue; float rr=length(d-normalize(s.xyz))/s.w; v+=smoothstep(1.9,.3,rr)*(.30+.35*det); eye=max(eye,smoothstep(.13,.07,rr)); } v=mix(v,-1.,eye);
  float thick=smoothstep(.0,.42,v); float thin=smoothstep(-.18,.35,v+.28*fbm(r*vec3(1.4,5.,1.4),5,.6))*.42; o=vec4(thick,thin,clamp(.5+det*.8+big*.35,0.,1.),1.); }`;

export const BAKE_SKY = HEAD + NOISE + /* glsl */ `
void main(){ vec3 d=dir(); vec3 ax=normalize(vec3(.35,.86,.36)); float l=dot(d,ax); vec3 w=warp3(d*2.4+uSeed,5); float band=exp(-pow((l+w.x*.22)*3.4,2.)); float c=fbm(d*3.+w*1.1+uSeed,8,.58); float dust=smoothstep(.02,.42,ridge(d*3.4+w*.9+5.,7)*exp(-pow((l+w.y*.16)*5.5,2.))*1.35);
  vec3 col=band*(.5+1.1*c)*mix(vec3(.022,.026,.045),vec3(.055,.040,.034),smoothstep(-.2,.7,dot(d,normalize(vec3(.6,-.2,.7)))))*1.5; col*=1.-dust*.82; col+=vec3(.004,.006,.012)*(1.+c); float neb=smoothstep(.12,.65,fbm(d*1.7+w*.8+11.,7,.55)+.1); col+=neb*mix(vec3(.014,.007,.02),vec3(.004,.015,.021),.5+.5*sin(d.x*3.))*.8; o=vec4(max(col,0.),1.); }`;

const LIT = /* glsl */ `precision highp float; precision highp int; precision highp samplerCube; uniform vec3 uSun; uniform vec3 uCam;
float night(float x){ return smoothstep(.12,-.16,x); }
`;
export const BODY_VERT = /* glsl */ `out vec3 vO; out vec3 vW; out vec3 vN; void main(){ vO=position; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*normalize(position)); gl_Position=projectionMatrix*viewMatrix*w; }`;
export const SURFACE_FRAG = LIT + /* glsl */ `
in vec3 vO,vW,vN; out vec4 o; uniform samplerCube tC,tN,tCl; uniform mat3 uRot,uCloudInv; uniform vec3 uGlow,uAir,uSpecC,uSunC; uniform float uGlowDay,uGlowNight,uThick,uCloudOn,uTime,uPulse,uFlicker; uniform vec4 uRingN; uniform vec2 uRingR; uniform float uRingOn,uHaveCloud;
void main(){ vec3 d=normalize(vO); vec4 c=texture(tC,d), nt=texture(tN,d); vec3 n=normalize(uRot*(nt.xyz*2.-1.)), g=normalize(vN), v=normalize(uCam-vW), l=uSun; float gl=dot(g,l), nl=max(dot(n,l),0.)*smoothstep(-.06,.1,gl);
  vec3 tint=mix(vec3(1.),exp(-uAir*uThick*1.1/(max(gl,0.)*3.+.14)),.9);
  float sh=1.; if(uHaveCloud>.5){ vec3 cd=uCloudInv*normalize(g+(l-g*gl)*.014); vec2 q=texture(tCl,cd).xy; sh=1.-clamp(q.x*.8+q.y*.2,0.,1.)*.62*uCloudOn; }
  if(uRingOn>.5){ float k=dot(l,uRingN.xyz); float t=-dot(vW,uRingN.xyz)/k; if(t>0.){ float r=length(vW+l*t); float a=smoothstep(uRingR.x,uRingR.x+.04,r)*smoothstep(uRingR.y,uRingR.y-.04,r); sh*=1.-a*(.45+.25*sin(r*47.)*sin(r*19.)); } }
  vec3 col=c.rgb*(nl*sh*uSunC*tint*1.12+.0035*uAir+vec3(.0012)); col+=c.rgb*uAir*uThick*.10*smoothstep(-.12,.35,gl);
  vec3 h=normalize(l+v); float rough=.16; float nh=max(dot(mix(g,n,.35),h),0.); float fr=.02+.98*pow(1.-max(dot(g,v),0.),5.); float sp=(pow(nh,360.)*1.1+pow(nh,46.)*.10)*(1.+uPulse*2.5)+pow(nh,9.)*.10*uPulse; col+=c.a*sp*sh*smoothstep(-.02,.12,gl)*uSunC*tint*uSpecC*(.5+fr*2.);
  float gw=nt.a; float nn=mix(uGlowDay,uGlowNight,night(gl))+uPulse*.35; float fl=1.+uFlicker*sin(uTime*1.7+d.x*23.+d.z*17.)*.25; col+=uGlow*(gw*gw*1.6+gw*.25)*nn*fl*(1.+uPulse); col+=mix(uGlow,uGlow.r>uGlow.b?vec3(1.,.55,.12):vec3(.7,1.,1.),.6)*pow(gw,4.)*nn*1.1*(1.+uPulse); o=vec4(col,1.); }`;
export const CLOUD_FRAG = LIT + /* glsl */ `
in vec3 vO,vW,vN; out vec4 o; uniform samplerCube tCl,tN; uniform vec3 uCloudC,uAir,uSunC,uGlow; uniform mat3 uRot,uInv,uSurfInv; uniform float uThick,uCloudOn,uGlowNight,uFlash,uTime,uHaze,uPulse;
float den(vec3 d){ vec2 q=texture(tCl,d).xy; return clamp(q.x+q.y*(1.-q.x),0.,1.); }
void main(){ vec3 d=normalize(vO), g=normalize(vN), v=normalize(uCam-vW); vec3 lo=uInv*uSun; float gl=dot(g,uSun); float a=den(d); vec3 tan=normalize(lo-d*dot(lo,d)+1e-5); float s1=den(normalize(d+tan*.006)), s2=den(normalize(d+tan*.018)), s3=den(normalize(d+tan*.04)); float occ=max(s1-a*.55,0.)*.55+max(s2-a*.5,0.)*.4+s3*.12; float lit=smoothstep(-.10,.32,gl)*max(.0,.32+.68*max(gl,0.)); float shade=exp(-occ*2.3)*(1.-.18*a);
  vec3 tint=exp(-uAir*uThick*.85/(max(gl,0.)*3.+.13)); float dz=texture(tCl,d).z, dz1=texture(tCl,normalize(d+tan*.005)).z; float relief=clamp(1.+(dz-dz1)*3.2,.55,1.5); vec3 col=uCloudC*(lit*shade*relief*(.72+.62*dz)*uSunC*tint*1.75+.0016); col+=uCloudC*uAir*lit*.06; if(uHaze>0.) col*=mix(vec3(1.),vec3(.62,.50,.42)+vec3(.38,.5,.58)*smoothstep(-.8,.7,sin(d.y*9.+(dz-.5)*2.6)+.35*sin(d.y*23.+1.)),uHaze)*(1.-uHaze*.55*smoothstep(.70,.95,d.y)); vec3 sd=uSurfInv*g; float under=textureLod(tN,sd,4.5).a; col+=uGlow*under*night(gl)*uGlowNight*.55*a;
  if(uFlash+uPulse>0.){ vec3 q=floor(d*7.); float k=fract(sin(dot(q,vec3(12.9,78.2,37.7)))*43758.5); float t=fract(uTime*.23+k*7.); float f=k>.55?exp(-t*22.)+.6*exp(-abs(t-.09)*60.):0.; vec3 c=(q+.5)/7.; float ld=length(d*7.-(q+.5)); col+=vec3(.6,.72,1.)*f*smoothstep(.5,.0,ld)*smoothstep(.5,.0,ld)*2.2*(uFlash+uPulse*1.5)*night(gl-.05)*(.25+a)*(.5+dz); }
  float edge=max(dot(g,v),0.); a=mix(a,1.-pow(1.-a,1./max(edge,.25)),.55)*uCloudOn; o=vec4(col*a,a); }`;
export const AIR_FRAG = LIT + /* glsl */ `
in vec3 vO,vW,vN; out vec4 o; uniform vec3 uScat,uAbs,uSunC; uniform float uTop,uDense,uMie,uAirOn;
float chap(float X,float h,float c){ float k=sqrt(X+h); if(c>=0.) return k/(k*c+1.)*exp(-h); float x0=sqrt(max(1.-c*c,0.))*(X+h), c0=sqrt(x0); return min(2.*c0*exp(min(X-x0,20.))-k/(1.-k*c)*exp(-h),1e4); }
void main(){ vec3 ro=uCam, rd=normalize(vW-uCam); float b=dot(ro,rd), R=1.+uTop, q=dot(ro,ro), D=b*b-q+R*R; if(D<=0.) discard; float s=sqrt(D), t0=max(-b-s,0.), t1=-b+s; float P=b*b-q+1.; if(P>0.&&-b-sqrt(P)>0.) t1=-b-sqrt(P);
  float Hs=uTop/5.2; const int N=14; float dt=(t1-t0)/float(N), od=0.; vec3 S=vec3(0.); vec3 ext=(uScat+uAbs)*uDense/Hs*.11; for(int i=0;i<N;i++){ vec3 p=ro+rd*(t0+(float(i)+.5)*dt); float r=length(p), h=max(r-1.,0.)/Hs, dn=exp(-h); float c=dot(p,uSun)/r; float su=chap(1./Hs,h,c)*Hs; od+=dn*dt*.5; S+=exp(-ext*(od+su*.55))*dn*dt; od+=dn*dt*.5; }
  float mu=dot(rd,uSun), ray=.75*(1.+mu*mu), g=.78, mie=.12*(1.-g*g)/pow(1.+g*g-2.*g*mu,1.5); vec3 col=S*uScat*uDense/Hs*.11*(ray*1.3+mie*uMie)*uSunC*.62; vec3 T=exp(-ext*od); float a=1.-dot(T,vec3(.3333)); o=vec4(col,a*.92)*uAirOn; }`;
export const RING_FRAG = LIT + NOISE + /* glsl */ `
in vec3 vO,vW,vN; out vec4 o; uniform vec2 uR; uniform vec3 uA,uB,uSunC; uniform float uDense,uGapSeed,uPulse; uniform vec3 uN;
void main(){ float r=length(vO.xy), x=(r-uR.x)/(uR.y-uR.x); if(x<0.||x>1.) discard; float n=.58+.85*gn(vec3(x*7.,uGapSeed,1.))+.30*gn(vec3(x*31.,uGapSeed,5.))*smoothstep(.06,.0,fwidth(x)*2.)+.16*gn(vec3(x*120.,uGapSeed,9.))*smoothstep(.02,.0,fwidth(x)*3.); float gap=smoothstep(.012,.03,abs(x-.63))*smoothstep(.006,.014,abs(x-.86)); float a=clamp(n,0.,1.)*gap*smoothstep(0.,.07,x)*smoothstep(1.,.95,x)*uDense;
  float b=dot(vW,uSun); float per=length(vW-uSun*b); float sh=b<0.?smoothstep(.985,1.03,per):1.; vec3 v=normalize(uCam-vW); float same=sign(dot(v,uN)*dot(uSun,uN)); float fw=pow(max(dot(-v,uSun),0.),6.); float lit=((same>0.?1.05:.34)+fw*1.1)*(1.+uPulse*.9); vec3 c=mix(uA,uB,clamp(.5+gn(vec3(x*21.,uGapSeed,3.))*1.4,0.,1.))*lit*(.03+.97*sh)*uSunC; o=vec4(c*a,a); }`;
export const MOON_FRAG = LIT + NOISE + /* glsl */ `
in vec3 vO,vW,vN; out vec4 o; uniform vec3 uCol,uSunC; uniform float uS,uR;
float H(vec3 d){ return fbm(d*2.2+uS,5,.55)*.5+crater(d*2.6+uS,.6).x*.5+crater(d*6.+uS,.6).x*.25; }
void main(){ vec3 d=normalize(vO); vec3 t=normalize(cross(d,vec3(.1,1.,.2))), b=cross(d,t); float e=.012,h=H(d); vec3 n=normalize(normalize(vN)-(t*(H(normalize(d+t*e))-h)+b*(H(normalize(d+b*e))-h))/e*.42); float pb=dot(vW,uSun); float sh=pb<0.?smoothstep(.98,1.02,length(vW-uSun*pb)):1.; o=vec4(uCol*(.7+.7*h)*(max(dot(n,uSun),0.)*smoothstep(-.05,.1,dot(normalize(vN),uSun))*sh+.002)*uSunC,1.); }`;
