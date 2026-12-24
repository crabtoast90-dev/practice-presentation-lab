// Heavy: these work a planet out from its traits. Only the workbench (planet-lab.html) runs them, to make the pictures in public/planets/maps. Never load them on the player's page: they can lock up a real graphics card.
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

export const BAKE_COLOR = HEAD + NOISE + /* glsl */ `
uniform samplerCube tH; uniform vec3 uC0,uC1,uC2,uC3,uC4,uDeep,uShallow,uIce,uSpotC; uniform float uSea,uCap,uCapRough,uEye,uGloss,uRays,uVar,uPools; uniform bool uGas;
vec3 ramp(float t){ t=clamp(t,0.,1.)*4.; vec3 c=mix(uC0,uC1,smoothstep(0.,1.,t)); c=mix(c,uC2,smoothstep(1.,2.,t)); c=mix(c,uC3,smoothstep(2.,3.,t)); return mix(c,uC4,smoothstep(3.,4.,t)); }
void main(){ vec3 d=dir(); vec4 H=textureLod(tH,d,0.); float e=.004; vec3 t=normalize(cross(d,abs(d.y)<.9?vec3(0,1,0):vec3(1,0,0))),b=cross(d,t);
  if(uGas){ vec3 c=ramp(H.x*.8+.1+H.y*uVar); c=mix(c,uSpotC*(1.+H.y*.6),H.z*.85); c=mix(c,uC0*.8,smoothstep(.72,1.,abs(d.y))*.55); o=vec4(sqrt(max(c,0.)),0.); return; }
  float h=H.x, slope=length(vec2(textureLod(tH,d+t*e,0.).x-textureLod(tH,d-t*e,0.).x,textureLod(tH,d+b*e,0.).x-textureLod(tH,d-b*e,0.).x))/(2.*e);
  float land=(h-uSea)/(1.-min(uSea,.9)); vec3 c=ramp((uSea>0.?land*1.25+.05:(h-.2)*1.5)+(H.y-.5)*uVar); c*=.82+.36*H.y; c=mix(c,c*vec3(.62,.6,.6),smoothstep(1.2,4.5,slope)*.6); c+=H.w*max(uRays,0.)*vec3(.22,.21,.2);
  if(uRays<0.) c=mix(c,vec3(.035,.028,.02),clamp(H.w*-uRays*(.4+H.y),0.,.9)); float wet=uGloss*smoothstep(.55,.3,h);
  if(uEye>0.){ float x=d.x+.12*fbm(d*5.+uSeed,6,.55)+.05*(H.y-.5); vec3 hot=mix(uC3,uC4,H.y); float green=smoothstep(.16,.30,x)*smoothstep(.62,.46,x); c=mix(c,mix(vec3(.05,.10,.03),vec3(.14,.17,.06),H.y),green*.85); c=mix(c,hot*(.55+.6*H.y),smoothstep(.48,.66,x)); c=mix(c,vec3(.10,.045,.03)*(.6+H.y),smoothstep(.80,.95,x)*.75); }
  if(uSea>0.&&h<uSea){ float dp=clamp((uSea-h)*7.,0.,1.); c=mix(uShallow,uDeep,smoothstep(0.,.75,dp)); c*=.9+.25*H.y; wet=1.; }
  if(uPools>0.){ float pl=smoothstep(uPools,uPools-.03,h); c=mix(c,mix(uShallow,uDeep,smoothstep(uPools,uPools-.16,h)),pl); wet=max(wet,pl*.9); }
  float cap=abs(d.y)+(H.y-.5)*uCapRough+(h-.5)*.18; float ice=smoothstep(uCap,uCap+.025,cap); if(uEye>0.) ice=smoothstep(.20,.12,d.x+.20*fbm(d*4.+uSeed,7,.55)+(h-.5)*.15);
  c=mix(c,uIce*(.8+.35*H.y),ice); wet*=1.-ice*.75; c=mix(c,c*.35,min(1.,H.z*1.6)); o=vec4(sqrt(max(c,0.)),wet); }`;

export const BAKE_NORMAL = HEAD + NOISE + /* glsl */ `
uniform samplerCube tH; uniform float uBump,uSea,uPx,uGlowSea,uCrack; uniform bool uGas; uniform vec4 uRing,uTrench;
void main(){ vec3 d=dir(), t=normalize(cross(d,abs(d.y)<.95?vec3(0,1,0):vec3(1,0,0))), b=cross(d,t); float e=uPx*1.1; vec4 H=textureLod(tH,d,0.);
  #define S(v) max(textureLod(tH,normalize(v),0.).x,uSea)
  float dx=S(d+t*e)-S(d-t*e), dy=S(d+b*e)-S(d-b*e); vec3 n=normalize(d-(t*dx+b*dy)/(2.*e)*uBump*(uGas?.2:1.)); float g=uGas?0.:H.z;
  if(uGlowSea>0.){ float wet=smoothstep(uSea+.004,uSea-.01,H.x); vec3 p=d*2.1+uSeed.zxy; vec3 w=warp3(p,5); vec3 q=p+w*2.2; float s=pow(ridge(q*1.3,8),1.6)*1.7+.18*smoothstep(.0,.5,fbm(q*5.,5,.6)); float shore=smoothstep(uSea-.06,uSea-.003,H.x); g=wet*clamp(s*.75*smoothstep(-.35,.35,gn(p*.8))+shore*.42,0.,1.); }
  if(uRing.w>0.){ float a=acos(clamp(dot(d,normalize(uRing.xyz)),-1.,1.)); float an=atan(dot(d-uRing.xyz,t),dot(d-uRing.xyz,b)); float br=smoothstep(-.25,.1,sin(an*3.+1.)+.75); g=max(g,(smoothstep(.0055,.0015,abs(a-uRing.w))*br+smoothstep(.0035,.001,abs(a-uRing.w*.62))*.5)*1.); }
  if(uTrench.w>0.){ vec3 ax=normalize(uTrench.xyz), m=normalize(cross(ax,vec3(0,1,0))); float x=dot(d,ax)+.018*gn(d*5.+uSeed)+.006*gn(d*19.), al=dot(d,m); float seg=smoothstep(uTrench.w,uTrench.w-.12,abs(al))*step(0.,dot(d,cross(m,ax)))*step(H.x,uSea+.02); float w=.007*seg; g=mix(g,.0,smoothstep(w+.002,w*.6,abs(x))*seg); g=max(g,smoothstep(.0035,.0008,abs(abs(x)-w))*seg*.8); }
  o=vec4(n*.5+.5,clamp(g,0.,1.)); }`;

export const BAKE_CLOUD = HEAD + NOISE + /* glsl */ `
uniform float uCover,uCloudFreq,uSwirl,uStreak; uniform vec4 uSpots[5];
void main(){ vec3 d=dir(), q=d; for(int i=0;i<5;i++){ vec4 s=uSpots[i]; if(s.w<=0.) continue; vec3 c=normalize(s.xyz); float dt=dot(q,c); vec3 t=q-c*dt; float r=length(t)/s.w; if(dt>0.&&r<3.){ float a=5.5*uSwirl*exp(-r*1.15)*smoothstep(3.,1.8,r); q=normalize(c*dt+t*cos(a)+cross(c,t)*sin(a)); } }
  vec3 p=q*uCloudFreq*vec3(1.,1.+uStreak,1.)+uSeed.yxz; vec3 w=warp3(p*.8,5); vec3 r=p+w*1.5+warp3(p*2.6+w,3)*.35; float big=fbm(r*.75,9,.6), det=fbm(r*3.6,7,.62); float lat=.12*cos(d.y*9.)+.05*sin(d.y*17.+1.);
  float v=big*1.25+det*.3+lat+(uCover-.5)*1.15; float eye=0.; for(int i=0;i<5;i++){ vec4 s=uSpots[i]; if(s.w<=0.) continue; float rr=length(d-normalize(s.xyz))/s.w; v+=smoothstep(1.9,.3,rr)*(.30+.35*det); eye=max(eye,smoothstep(.13,.07,rr)); } v=mix(v,-1.,eye);
  float thick=smoothstep(.0,.42,v); float thin=smoothstep(-.18,.35,v+.28*fbm(r*vec3(1.4,5.,1.4),5,.6))*.42; o=vec4(thick,thin,clamp(.5+det*.8+big*.35,0.,1.),1.); }`;

export const BAKE_SKY = HEAD + NOISE + /* glsl */ `
void main(){ vec3 d=dir(); vec3 ax=normalize(vec3(.35,.86,.36)); float l=dot(d,ax); vec3 w=warp3(d*2.4+uSeed,5); float band=exp(-pow((l+w.x*.22)*3.4,2.)); float c=fbm(d*3.+w*1.1+uSeed,8,.58); float dust=smoothstep(.02,.42,ridge(d*3.4+w*.9+5.,7)*exp(-pow((l+w.y*.16)*5.5,2.))*1.35);
  vec3 col=band*(.5+1.1*c)*mix(vec3(.022,.026,.045),vec3(.055,.040,.034),smoothstep(-.2,.7,dot(d,normalize(vec3(.6,-.2,.7)))))*1.5; col*=1.-dust*.82; col+=vec3(.004,.006,.012)*(1.+c); float neb=smoothstep(.12,.65,fbm(d*1.7+w*.8+11.,7,.55)+.1); col+=neb*mix(vec3(.014,.007,.02),vec3(.004,.015,.021),.5+.5*sin(d.x*3.))*.8; o=vec4(sqrt(max(col,0.)),1.); }`;
export const BAKE_MOON = HEAD + NOISE + /* glsl */ `
float H(vec3 d){ return fbm(d*2.2+uSeed.x,5,.55)*.5+crater(d*2.6+uSeed.x,.6).x*.5+crater(d*6.+uSeed.x,.6).x*.25; }
void main(){ vec3 d=dir(); vec3 t=normalize(cross(d,vec3(.1,1.,.2))), b=cross(d,t); float e=.012,h=H(d); vec3 n=normalize(d-(t*(H(normalize(d+t*e))-h)+b*(H(normalize(d+b*e))-h))/e*.42); o=vec4(n*.5+.5,clamp(.5+h*.5,0.,1.)); }`;
