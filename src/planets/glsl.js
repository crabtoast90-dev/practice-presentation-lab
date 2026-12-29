// The shaders that light a planet every frame. They only look things up in finished pictures (see glsl-bake.js for how those were made).

// Height, a slow colour variation, the glowing-crack mask, and a spare (crater rays, or band position on a gas world).

// Colour, and how wet or glassy the ground is.

// The way the ground faces, and the glow mask.

// Clouds: thick and thin.


const LIT = /* glsl */ `precision highp float; precision highp int; precision highp samplerCube; uniform vec3 uSun; uniform vec3 uCam;
float night(float x){ return smoothstep(.12,-.16,x); }
`;
export const BODY_VERT = /* glsl */ `out vec3 vO; out vec3 vW; out vec3 vN; void main(){ vO=position; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*normalize(position)); gl_Position=projectionMatrix*viewMatrix*w; }`;
export const SURFACE_FRAG = LIT + /* glsl */ `
in vec3 vO,vW,vN; out vec4 o; uniform samplerCube tC,tN,tCl; uniform mat3 uRot,uCloudInv; uniform vec3 uGlow,uAir,uSpecC,uSunC; uniform float uGlowDay,uGlowNight,uThick,uCloudOn,uTime,uPulse,uFlicker; uniform vec4 uRingN; uniform vec2 uRingR; uniform float uRingOn,uHaveCloud;
void main(){ vec3 d=normalize(vO); vec4 c=texture(tC,d); c.rgb*=c.rgb; vec4 nt=texture(tN,d); vec3 n=normalize(uRot*(nt.xyz*2.-1.)), g=normalize(vN), v=normalize(uCam-vW), l=uSun; float gl=dot(g,l), nl=max(dot(n,l),0.)*smoothstep(-.06,.1,gl);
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
export const RING_FRAG = LIT + /* glsl */ `
in vec3 vO,vW,vN; out vec4 o; uniform vec2 uR; uniform vec3 uA,uB,uSunC; uniform sampler2D tR; uniform float uDense,uPulse; uniform vec3 uN;
void main(){ float r=length(vO.xy), x=(r-uR.x)/(uR.y-uR.x); if(x<0.||x>1.) discard; vec2 st=texture(tR,vec2(x,.5)).xy; float n=st.x*3.-1.; float gap=smoothstep(.012,.03,abs(x-.63))*smoothstep(.006,.014,abs(x-.86)); float a=clamp(n,0.,1.)*gap*smoothstep(0.,.07,x)*smoothstep(1.,.95,x)*uDense;
  float b=dot(vW,uSun); float per=length(vW-uSun*b); float sh=b<0.?smoothstep(.985,1.03,per):1.; vec3 v=normalize(uCam-vW); float same=sign(dot(v,uN)*dot(uSun,uN)); float fw=pow(max(dot(-v,uSun),0.),6.); float lit=((same>0.?1.05:.34)+fw*1.1)*(1.+uPulse*.9); vec3 c=mix(uA,uB,st.y)*lit*(.03+.97*sh)*uSunC; o=vec4(c*a,a); }`;
// The same ring for pages whose worlds say softRing (the open galaxy's fourth version, 2026-12-29): when the star or the viewer crosses the plane of the ring, its light turns over smoothly instead of in one picture.
export const RING_SOFT = RING_FRAG.replace('float same=sign(dot(v,uN)*dot(uSun,uN));', 'float ls=smoothstep(-.13,.13,dot(uSun,uN)), lv=smoothstep(-.07,.07,dot(v,uN)), same=ls*lv+(1.-ls)*(1.-lv);').replace('(same>0.?1.05:.34)', 'mix(.34,1.05,same)');
export const MOON_FRAG = LIT + /* glsl */ `
in vec3 vO,vW,vN; out vec4 o; uniform vec3 uCol,uSunC; uniform samplerCube tM;
void main(){ vec4 m=texture(tM,normalize(vO)); vec3 n=normalize(m.xyz*2.-1.); float h=m.a*2.-1.; float pb=dot(vW,uSun); float sh=pb<0.?smoothstep(.98,1.02,length(vW-uSun*pb)):1.; o=vec4(uCol*(.7+.7*h)*(max(dot(n,uSun),0.)*smoothstep(-.05,.1,dot(normalize(vN),uSun))*sh+.002)*uSunC,1.); }`;
