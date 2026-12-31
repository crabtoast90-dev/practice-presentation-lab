// The picture of the three new sequences: one screen-wide drawing that mixes the film that goes with the film that comes. One pass over the screen, so it stays well inside a phone's budget (BUDGET in data.js).
const HEAD = /* glsl */ `#version 300 es
precision highp float; in vec2 v; out vec4 o;
uniform sampler2D uA,uB,uN,uUA,uUB; uniform vec2 uRes; uniform float uAa,uAb,uT,uFa,uFb,uZa,uZb,uHit,uFade;
float sat(float x){ return clamp(x,0.,1.); } float luma(vec3 c){ return dot(c,vec3(.3,.6,.1)); }
float h1(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); } vec2 h2(vec2 p){ float n=h1(p); return vec2(n,h1(p+n)); }
vec4 nz(vec2 p){ return texture(uN,p); }
vec2 sq(vec2 p){ return (p-.5)*uRes/min(uRes.x,uRes.y); }                  // the shorter side runs from -.5 to .5
// A film as the game lays it out: over the whole screen on a laptop; in the upper two thirds of an upright phone, melting into its own dim reflection. full: 1 breaks out of that and fills the phone.
vec3 film(sampler2D s, sampler2D u, vec2 p, float ar, float full, float zoom){
  float tall=step(uRes.x,uRes.y), yb=.34*tall*(1.-full), y=(p.y-yb)/(1.-yb), ra=uRes.x/(uRes.y*(1.-yb)); vec2 q=vec2(p.x-.5,y-.5)/zoom; if(ra>ar) q.y*=ar/ra; else q.x*=ra/ar;
  vec3 c=texture(s,1.-abs(1.-abs(vec2(q.x+.5,.5-q.y)))).rgb; if(tall<.5) return c; float m=mix(sat(y/.3),1.,full*full); if(m>=1.) return c;
  vec3 d=texture(u,vec2(.5+(p.x-.5)*uRes.x/(uRes.y*1.03),1.-(.5-p.y)/.58)).rgb*.30; return mix(d,c,m); }
`;
const ELEMENT = HEAD + /* glsl */ `
uniform float uC,uO,uMid,uPulse; uniform int uKind;   // uC: how much of the picture the element has taken; uO: how far the next film has broken through; uMid: 0 it sweeps across, 1 it breaks from the middle
float rim(vec2 p){ vec2 e=min(p,1.-p)*uRes/min(uRes.x,uRes.y); return min(e.x,e.y); }
vec3 sparks(vec2 P, float up, float amt){ vec3 c=vec3(0.); for(int i=0;i<3;i++){ float k=5.+float(i)*4.; vec2 q=P*k; q.y-=uT*up*(1.2+.5*float(i))*k*.34; q.x+=sin(q.y*.7+float(i)*2.)*.5; vec2 id=floor(q), r=h2(id+float(i)*17.); vec2 d=fract(q)-.2-.6*r; float on=step(1.-amt,h1(id+7.1)); c+=on*exp(-dot(d,d)*mix(260.,900.,r.x))*(.6+.4*sin(uT*9.+r.y*40.)); } return c; }
void main(){
  vec2 p=v, P=sq(p); float r=length(P), far=length(uRes/min(uRes.x,uRes.y))*.5; vec3 col;
  float n=nz(P*.45+.13).r, n2=nz(P*1.3-.31).g, n3=nz(P*3.7).b, no=(n-.5)*.62+(n2-.5)*.3+(n3-.5)*.13;
  if(uKind==0){ // Fire: it burns through from below, the edge glows, embers go up
    float f=p.y*.62+.2+no*1.15, a=uC*1.55-f, b=mix(uO*1.75-f-.16, uO*(far+.75)-r-.12+no*.9, uMid);
    vec2 w=vec2(nz(P*.7+vec2(.1,-uT*.16)).r,nz(P*.8-vec2(.3,uT*.21)).g)-.5; vec2 heat=w*.03*sat(uC*1.2)*(1.-uO);
    vec3 A=film(uA,uUA,p+heat,uAa,uFa,uZa), B=film(uB,uUB,p+w*.05*exp(-max(b,0.)*9.),uAb,uFb,uZb);
    float fl=nz(vec2(P.x*.75,P.y*.42-uT*.34)+w*.35).r*.62+nz(vec2(P.x*1.9,P.y*.95-uT*.8)+w*.5).g*.38; fl=sat((fl-.30)*2.1+.22*uPulse); vec3 fire=vec3(1.75*fl,1.15*fl*fl,.42*fl*fl*fl*fl)*(.55+.75*fl)+vec3(.07,.012,.004);
    float s1=smoothstep(0.,.07,a), s2=smoothstep(0.,.05,b); col=A*(1.-.75*smoothstep(-.16,.02,a)*step(.001,uC)); col=mix(col,fire,s1); col+=vec3(2.,.75,.16)*exp(-abs(a)*30.)*step(.001,uC)*(1.-s2);
    col=mix(col,B,s2); col+=vec3(2.4,1.1,.35)*exp(-abs(b)*24.)*step(.001,uO)*(1.-smoothstep(.8,1.,uO)); col+=vec3(1.9,.8,.22)*sparks(P,1.,.34*sat(max(uC*1.4,uHit)))*1.5;
  } else if(uKind==1){ // Ice: frost grows inwards over the glass, then the glass breaks
    vec2 g=P*mix(5.2,6.4,step(uRes.x,uRes.y)), gi=floor(g), gf=fract(g); float d1=9.,d2=9.; vec2 id=vec2(0.),ce=vec2(0.); for(int j=-1;j<2;j++) for(int i=-1;i<2;i++){ vec2 c=vec2(float(i),float(j)), h=h2(gi+c); vec2 q=c+h-gf; float d=dot(q,q); if(d<d1){ d2=d1; d1=d; id=gi+c; ce=q; } else if(d<d2) d2=d; }
    float eg=sqrt(d2)-sqrt(d1), rn=h1(id+3.7); vec2 cc=(g+ce)/mix(5.2,6.4,step(uRes.x,uRes.y)); 
    float needles=abs(nz(P*vec2(2.3,.8)+.2).r-.5)+abs(nz(P*vec2(.9,2.6)).g-.5), field=rim(p)*1.55+needles*.55-.12, a=uC*1.35-field; vec3 A=film(uA,uUA,p+(h2(id)-.5)*.035*smoothstep(0.,.3,a),uAa,uFa,uZa);
    float when=mix(sat((P.x*.6+P.y*.5)*.55+.42),length(cc)/far,uMid)*.62+rn*.2, k=sat((uO*1.12-when)/.24); vec2 slide=normalize(cc+.0001)*k*.05*uMid+vec2(0.,-k*k*.06);
    vec3 B=film(uB,uUB,p,uAb,uFb,uZb), blur=texture(uUA,vec2(p.x,1.-p.y)).rgb;
    mat2 tw=mat2(.8,.6,-.6,.8); float fr=.5*nz(tw*P*vec2(1.1,2.9)+id*.17).b+.5*nz(P*tw*vec2(3.1,.9)-id*.11).a; fr=mix(fr,texture(uN,P*1.7,1.).r,.35); vec3 ice=mix(blur*.55+vec3(.30,.46,.66)*(.5+.7*fr),A*.8+vec3(.10,.17,.26),.30)+vec3(.55,.72,.9)*pow(fr,3.5)*1.1; ice+=vec3(.7,.85,1.)*exp(-eg*34.)*(.15+.65*sat(uC*3.-2.)*uMid+uPulse*.3);
    float s1=smoothstep(0.,.10,a); col=mix(A,ice,s1*.93); col+=vec3(.8,.92,1.)*exp(-abs(a-.03)*46.)*.55*step(.001,uC);
    float gone=step(eg,k*1.25)*step(.001,k); if(k>=1.) gone=1.; vec3 shard=ice*(1.-.25*k)+vec3(1.)*smoothstep(.10,0.,abs(eg-k*1.25))*step(.001,k)*.9; col=mix(mix(col,shard,step(.001,k)),B,gone);
    vec3 gl=vec3(0.); { vec2 q=P*17.+vec2(0.,uT*.5+uO*3.); vec2 i2=floor(q), h=h2(i2); vec2 d=fract(q)-.2-.6*h; gl+=step(.90,h1(i2+1.3))*exp(-dot(d,d)*700.)*(.5+.5*sin(uT*7.+h.x*60.)); } col+=gl*vec3(.8,.93,1.)*1.6*sat(uC+uO*(1.-uO)*3.+uHit);
  } else if(uKind==2){ // Water: a wave goes over the picture; for the third film everything is under water first, then it pours away
    float wv=.045*sin(P.x*5.+uT*2.1)+.028*sin(P.x*11.-uT*3.3)+(n-.5)*.16, lv=uC*1.34-.14+wv, l2=mix(uO*1.5-.26+wv*1.3, 1.24-uO*1.5+wv*1.6, uMid), a=lv-p.y, b=mix(l2-p.y,p.y-l2,uMid);
    vec2 w=(vec2(nz(P*.8+vec2(uT*.06,uT*.03)).r,nz(P*.8+vec2(.5-uT*.05,uT*.04)).g)-.5); float deep=smoothstep(0.,.9,a);
    vec3 A=film(uA,uUA,p+w*.09*smoothstep(0.,.12,a),uAa,uFa,uZa); float drip=(1.-uO)*step(.001,uO); vec3 B=film(uB,uUB,p+w*.10*sat(drip*1.3)*exp(-max(b,0.)*1.6)+vec2(0.,.012*sin(p.y*40.+uT*8.))*drip*.4,uAb,uFb,uZb);
    float ca=1.; { vec2 cp=mod((P+w*.25)*7.6,6.2832)-250., ci=cp; for(int i=0;i<4;i++){ float ct=uT*.7*(1.-3.5/float(i+1)); ci=cp+vec2(cos(ct-ci.x)+sin(ct+ci.y),sin(ct-ci.y)+cos(ct+ci.x)); ca+=1./length(vec2(cp.x/(sin(ci.x+ct)*200.),cp.y/(cos(ci.y+ct)*200.))); } ca*=.25; ca=1.17-pow(ca,1.4); ca=min(1.4,pow(abs(ca),8.)); } vec3 sea=mix(A*vec3(.42,.86,.86)+vec3(0.,.05,.06),vec3(.01,.17,.21),.35+.55*deep*sat(uC*1.1))+vec3(.45,.85,.80)*ca*(.26+.25*uPulse);
    float s1=smoothstep(0.,.012,a), s2=smoothstep(0.,.012,b); col=mix(A,sea,s1); float foam=smoothstep(.38,.75,nz(P*2.6+vec2(uT*.1,-uT*.2)).b+.5*nz(P*7.).a*.8); col+=vec3(.86,1.,.98)*(foam*exp(-max(a,0.)*20.)*s1+exp(-abs(a)*150.))*step(.001,uC)*.85;
    col=mix(col,B,s2); col+=vec3(.86,1.,.98)*(foam*exp(-abs(b)*17.)+exp(-abs(b)*120.)*.7)*step(.001,uO)*(1.-smoothstep(.85,1.,uO)); 
    { vec2 q=P*vec2(13.,9.)+vec2(0.,uT*1.4); vec2 i2=floor(q), h=h2(i2); vec2 d=(fract(q)-.2-.6*h)*vec2(1.,.55); col+=step(.86,h1(i2+5.))*exp(-dot(d,d)*320.)*vec3(.7,1.,.95)*.8*sat(uHit*1.2+drip*.8); }
  } else if(uKind==3){ // Light: a blade of light goes across; for the third film it is too bright to see, then it opens
    float s=dot(P,normalize(vec2(1.,.42)))/(far*2.)+.5, a=uC*1.5-.12-mix(s,.35+r/far*.5+no*.3,uMid*.85), b=mix(uO*1.5-.42-s,uO*(far+.4)-r+no*.2,uMid); vec2 src=vec2(-.1,.62*uRes.y/min(uRes.x,uRes.y)); vec2 D=P-src; float an=atan(D.y,D.x), ray=nz(vec2(an*.9,uT*.018)).r*.6+nz(vec2(an*2.7,.5-uT*.03)).g*.4; ray=smoothstep(.34,.78,ray);
    vec3 A=film(uA,uUA,p,uAa,uFa,uZa); float ds=.075*(1.-uO)*step(.001,uO); vec3 B; B.r=film(uB,uUB,(p-.5)*(1.-ds)+.5,uAb,uFb,uZb).r; B.g=film(uB,uUB,p,uAb,uFb,uZb).g; B.b=film(uB,uUB,(p-.5)*(1.+ds)+.5,uAb,uFb,uZb).b;
    vec3 glare=vec3(1.18,1.02,.74)*(.62+.62*ray)+vec3(.10,.06,.0)*uPulse; float s1=smoothstep(0.,.34,a), s2=smoothstep(0.,.30,b); col=A*(1.+s1)+vec3(1.,.86,.55)*ray*.65*sat(uC*1.3)*(1.-r*.35); col=mix(col,glare,s1*.96); col+=vec3(1.,.9,.65)*exp(-abs(a-.06)*22.)*.6*step(.001,uC)*(1.-s2);
    col=mix(col,B+vec3(1.,.84,.5)*(1.-uO)*.7*ray,s2); float h=(b-.12)*9.; col+=(.5+.5*cos(6.283*(h*.6+vec3(0.,.33,.67))))*exp(-h*h*1.4)*.5*step(.001,uO)*(1.-uO); col+=vec3(1.,.9,.6)*sparks(P,.28,.3*uHit)*.9;
  } else { // Shadow: the dark reaches in from the edges until one ring of light is left, and the next film stands in that ring
    vec2 dn=P/max(r,.0001); vec2 sw=P*mat2(cos(.5-r),-sin(.5-r),sin(.5-r),cos(.5-r)); float t1=nz(sw*.55+uT*.012).r, t2=nz(sw*1.5-uT*.02).g, a=uC*(far+.55)-(far-r)-.18+(t1-.5)*.95+(t2-.5)*.4; float R=uO*(far+.55)*1.02, b=R-r+(nz(dn*.32+uT*.02).r-.5)*.16*(1.-uO)*min(1.,R*1.6);
    vec3 A=film(uA,uUA,p-P*.06*uC*uC,uAa,uFa,uZa), B=film(uB,uUB,p+P*.05*(1.-uO),uAb,uFb,uZb); vec3 dark=vec3(.012,.008,.022)+vec3(.30,.15,.62)*pow(sat(t2*1.3-.32),2.)*(.34+.5*uPulse)*sat(1.2-r);
    float s1=smoothstep(0.,.42,a), s2=smoothstep(0.,.035,b)*step(.0005,uO); col=mix(A,dark,s1); col+=vec3(.46,.26,.95)*exp(-abs(a-.05)*15.)*.34*step(.001,uC)*(1.-s2); col=mix(col,B,s2);
    float cr=exp(-abs(b)*38.)*1.5+exp(-abs(b)*mix(7.,16.,s2))*.45*(.4+.9*nz(dn*.5+R*.1).g); col+=vec3(.86,.72,1.25)*cr*smoothstep(0.,.05,uO)*(1.-smoothstep(.75,1.,uO));
  }
  col*=1.+uHit*.22; o=vec4(col*uFade,1.);
}`;
// The descent: the film stands in a round opening over the planet, and the opening grows until you are inside.
const IRIS = HEAD + /* glsl */ `
uniform vec2 uCe; uniform float uR,uSc,uRush,uGold;
void main(){ vec2 P=sq(v), C=sq(uCe), d=P-C; float r=length(d), e=uR-r+(texture(uN,d/max(r,.0001)*.32+uT*.03,-1.).r-.5)*.07*min(1.,uR*2.), k=sat(uR*1.1); vec2 q=(v-uCe)/uSc+mix(vec2(.5),uCe,smoothstep(.4,1.,uSc)); float lens=1.-.16*exp(-max(e,0.)*9.); vec2 m=(q-.5)*lens+.5;
  vec3 c=film(uB,uUB,m,uAb,uFb,uZb); if(uRush>.01){ for(int i=1;i<5;i++) c+=film(uB,uUB,(m-.5)*(1.-uRush*.045*float(i))+.5,uAb,uFb,uZb); c*=.2; }
  float a=smoothstep(0.,.03+.05*k,e); vec3 rimc=mix(vec3(.82,.9,1.),vec3(1.,.80,.42),uGold); float g=exp(-abs(e)*mix(46.,15.,k))*1.1+exp(-abs(e)*mix(24.,mix(12.,7.,step(e,0.)),k))*.35; g*=(1.-smoothstep(1.,1.5,uR)); c=mix(c,vec3(1.)*rimc*1.4,.75*(1.-smoothstep(.02,.16,uR)));
  c*=1.+uHit*.2; vec3 x=c*a+rimc*g; float al=clamp(a+g*.6,0.,1.); o=vec4(x*uFade,al*uFade); }`;
// The rule: a trait that fights cuts the picture in two, a trait that earns lifts the next picture up in columns; the name of the unique trait is a window you go through.
const CUT = HEAD + /* glsl */ `
uniform sampler2D uM; uniform float uP,uStrike,uJolt,uRise,uMask,uZoom; uniform vec2 uFo; uniform vec3 uCol;
void main(){ vec2 P=sq(v); vec3 col;
  if(uMask>.001){ vec2 m=(v-uFo)/uZoom+uFo; float t=texture(uM,vec2(m.x,1.-m.y)).r; t=smoothstep(.36,.64,t); t=max(t,smoothstep(14.,30.,uZoom)); float gl=0.; if(uZoom<3.) gl=texture(uM,vec2(m.x,1.-m.y),4.5).r; vec3 B=film(uB,uUB,v,uAb,uFb,uZb); col=B*(1.25-.25*smoothstep(2.,20.,uZoom))*t*uMask+(uCol*.34*gl+vec3(.012,.013,.022))*(1.-t)*uMask; col+=vec3(.05)*t*uMask; o=vec4(col*uFade,1.); return; }
  if(uStrike>.5){ vec2 N=normalize(vec2(.36,1.)), Tn=vec2(N.y,-N.x); float s=dot(P,N), side=sign(s), x=dot(P,Tn), far=length(uRes/min(uRes.x,uRes.y)); float op=sat((uP-.14)/.86); op=op*op*(3.-2.*op); float gap=op*far*.62+uJolt*.012; vec2 mv=(N*side*gap+Tn*side*(op*.22+uJolt*.045))/uRes*min(uRes.x,uRes.y);
    float inA=step(gap,abs(s)); vec3 A=film(uA,uUA,v-mv,uAa,uFa,uZa), B=film(uB,uUB,v,uAb,uFb,uZb*(1.+.06*(1.-op))); col=mix(B,A,uP>0.?inA:1.); if(uP>=1.) col=B; float run=smoothstep(0.,.14,uP)*far*1.3-far*.62, on=step(x,run)*step(.0001,uP)+uJolt; float ed=abs(abs(s)-gap); vec3 hot=mix(uCol,vec3(1.),.55); col+=hot*(exp(-ed*170.)*2.2+exp(-ed*26.)*.55)*on*(1.-smoothstep(.55,1.,uP));
  } else { float k=uRes.x<uRes.y?11.:22., c=floor(v.x*k), r=h1(vec2(c,3.)), top=uP*1.75-.3-r*.42-.1*abs(v.x-.5), e=top-v.y; vec3 A=film(uA,uUA,v,uAa,uFa,uZa), B=film(uB,uUB,v-vec2(0.,.10*(1.-uP)*step(0.,e)),uAb,uFb,uZb); float s=smoothstep(0.,.004,e); col=mix(A,B,uP>0.?s:0.); if(uP>=1.) col=B; float on=step(.0001,uP)*(1.-smoothstep(.85,1.,uP)); col+=(uCol*.7+.3)*(exp(-abs(e)*120.)*1.3+exp(-max(e,0.)*9.)*.30*s)*on;
  }
  if(uRise>.001){ for(int i=0;i<2;i++){ vec2 q=P*(8.+6.*float(i)); q.y-=uT*(3.+float(i)); vec2 id=floor(q), h=h2(id); vec2 d=(fract(q)-.2-.6*h)*vec2(1.,.35); col+=uCol*step(.80,h1(id+2.))*exp(-dot(d,d)*180.)*uRise*1.1*smoothstep(.62,.1,v.y); } }
  col*=1.+uHit*.2; o=vec4(col*uFade,1.); }`;

// One film melting into another, and nothing else.
const MIX = HEAD + /* glsl */ `
uniform float uO; void main(){ vec3 c=film(uA,uUA,v,uAa,uFa,uZa); if(uO>.001) c=mix(c,film(uB,uUB,v,uAb,uFb,uZb),uO); c*=1.+uHit*.2; o=vec4(c*uFade,1.); }`;
// The slow descent: a film with an edge as soft as a cloud. uP is the picture before the newest one, uK how far the time between the two has passed.
const CALM = HEAD + /* glsl */ `
uniform sampler2D uP; uniform vec2 uCe; uniform float uR,uSc,uO,uK,uDim,uPow,uWave,uTop,uShine; uniform vec3 uTint; uniform vec2 uFo;
void main(){ vec2 d=sq(v)-sq(uCe); float r=length(d), soft=min(.62,uR*.95), cl=(texture(uN,sq(v)*.35+uT*.004).r-.5)*min(.3,uR*.45); float a=1.-smoothstep(uR-soft,uR,r+cl); a=uR>8.?1.:a; vec2 q=(v-uCe)/uSc+uCe;
  vec3 c=film(uA,uUA,q,uAa,uFa,uZa); if(uK<.995) c=mix(film(uP,uUA,q,uAa,uFa,uZa),c,uK); if(uO>.001) c=mix(c,film(uB,uUB,q,uAb,uFa,uZb),uO);
  if(uPow>.004){ vec2 f=uFo; vec3 g=vec3(0.); float j=h1(v*uRes)*.9; for(int i=0;i<12;i++){ float s=(float(i)+j)/12.; vec3 b=film(uA,uUA,mix(q,f,s*.62),uAa,uFa,uZa); g+=b*smoothstep(.36,.98,max(b.r,max(b.g,b.b))/uTop)*(1.-s*.75); } g/=6.2*uTop; float w=exp(-pow((length(sq(v)-sq(f))-uWave)*3.2,2.)); vec3 l=(g*uTint*(1.25+1.1*w)+c*(.18+.5*w)/uTop)*uPow*uShine*mix(.5,1.,smoothstep(.1,.45,v.y)); c=1.-(1.-min(c,1.))*exp(-l); }
  c*=uDim*mix(vec3(1.),min(c*1.7,1.),(1.-uDim)*.8*step(.3,uDim)); a*=uFade; o=vec4(c*a,a); }`;
const VERT = '#version 300 es\nin vec2 p; out vec2 v; void main(){ v=p*.5+.5; gl_Position=vec4(p,0.,1.); }', PROGRAMS = { element: ELEMENT, iris: IRIS, cut: CUT, mix: MIX, calm: CALM };
function noise(gl) { // a small cloud picture that repeats without a seam: four different ones in its four channels
  const S = 256, d = new Uint8Array(S * S * 4); let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let c = 0; c < 4; c++) { const f = new Float32Array(S * S); let amp = 1; for (let g = c < 2 ? 4 : 8, k = 0; k < 5; k++, g *= 2, amp *= .55) { const v = Array.from({ length: g * g }, rnd); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const X = x * g / S, Y = y * g / S, i = X | 0, j = Y | 0; let u = X - i, w = Y - j; u = u * u * (3 - 2 * u); w = w * w * (3 - 2 * w); const a = v[j * g + i], b = v[j * g + (i + 1) % g], e = v[((j + 1) % g) * g + i], h = v[((j + 1) % g) * g + (i + 1) % g]; f[y * S + x] += amp * ((a + (b - a) * u) * (1 - w) + (e + (h - e) * u) * w); } } let lo = 9, hi = -9; for (const q of f) { lo = Math.min(lo, q); hi = Math.max(hi, q); } for (let i = 0; i < f.length; i++) d[i * 4 + c] = 255 * (f[i] - lo) / (hi - lo); }
  const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, S, S, 0, gl.RGBA, gl.UNSIGNED_BYTE, d); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); return t;
}

const TEST = new URLSearchParams(location.search).has('test'), v0 = (c) => TEST || !c.v || c.v.paused;
export class Film {
  constructor(canvas) {
    this.c = canvas; const gl = this.gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, powerPreference: 'high-performance', preserveDrawingBuffer: new URLSearchParams(location.search).has('test') }); if (!gl) return;
    this.P = {}; for (const [k, src] of Object.entries(PROGRAMS)) { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, src]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); gl.attachShader(p, h); this.P[k] ??= { p, bad: [] }; this.P[k].bad.push(h); } gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p); }
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    this.n = noise(gl); this.tex = new Map(); this.small = new Map(); this.step = 0; this.ups = 0; this.draws = 0;
  }
  // The programs are finished off while nobody waits for them.
  warm() { const gl = this.gl; for (const [k, q] of Object.entries(this.P)) if (!q.u) { if (!gl.getProgramParameter(q.p, gl.LINK_STATUS)) throw new Error(`${k}: ${gl.getProgramInfoLog(q.p)} ${q.bad.map((h) => gl.getShaderInfoLog(h)).join(' ')}`); q.u = {}; for (let i = 0, n = gl.getProgramParameter(q.p, gl.ACTIVE_UNIFORMS); i < n; i++) { const a = gl.getActiveUniform(q.p, i); q.u[a.name] = [gl.getUniformLocation(q.p, a.name), a.type]; } } }
  size() { const touch = matchMedia('(pointer: coarse)').matches || innerWidth < innerHeight, top = [1.5, 1.15, .85][this.step], k = Math.min(devicePixelRatio, touch ? top : Math.min(top, Math.sqrt(2.1e6 / (innerWidth * innerHeight)))), w = Math.round(innerWidth * k), h = Math.round(innerHeight * k); if (this.c.width !== w || this.c.height !== h) { this.c.width = w; this.c.height = h; } }
  blank(gl, w = 1, h = 1) { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t; }
  // A film's newest picture on the card; only sent when there is a new one.
  of(clip) {
    const gl = this.gl, v = clip.v; let o = this.tex.get(clip); if (!o) { o = { t: this.blank(gl), at: -1, ar: 1.78, fresh: true }; this.tex.set(clip, o); if (v.requestVideoFrameCallback) { o.cb = true; const f = () => { o.fresh = true; if (this.tex.get(clip) === o) v.requestVideoFrameCallback(f); }; v.requestVideoFrameCallback(f); } }
    const src = v.readyState >= 2 && v.videoWidth ? v : clip.pic?.complete && clip.pic.naturalWidth ? clip.pic : null; if (!src) return o; const now = src === v ? v.currentTime : -.5;
    if (now !== o.at && (o.fresh || !o.cb || v.paused)) { if (clip.blend && src === v) { const p = o.p ?? this.blank(gl); if (o.at >= 0) o.p = o.t, o.t = p; else o.p = p; o.step = (now - o.at) / (v.playbackRate || 1); o.when = performance.now(); } gl.bindTexture(gl.TEXTURE_2D, o.t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src); o.at = now; o.fresh = false; o.ar = (src.videoWidth || src.naturalWidth) / (src.videoHeight || src.naturalHeight); this.ups++; } return o;
  }
  // The same film's still, so small that it is a soft wash of its colours.
  wash(clip) { const gl = this.gl; let t = this.small.get(clip); if (t) return t; const im = clip.pic; if (!im?.complete || !im.naturalWidth) return this.none ??= (() => { const e = this.blank(gl); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([20, 20, 28])); return e; })(); const c = document.createElement('canvas'); c.width = 14; c.height = 9; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, 14, 9); this.bright(clip, x); t = this.blank(gl); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, c); this.small.set(clip, t); return t; }
  // How bright a film's brightest part is and where it lies: from there the light of the grand descent comes, so that a dark place lights up as well as a bright one.
  bright(clip, x) { const d = x.getImageData(0, 0, 14, 9).data, L = []; for (let i = 0; i < 126; i++) L.push([Math.max(d[i * 4], d[i * 4 + 1], d[i * 4 + 2]) / 255, (i % 14 + .5) / 14, 1 - ((i / 14 | 0) + .5) / 9]); L.sort((a, b) => b[0] - a[0]); const T = L.slice(0, 9), mid = (k) => T.reduce((a, q) => a + q[k], 0) / 9; const all = L.reduce((a, q) => a + q[0], 0) / 126; clip.glow = { k: Math.max(.5, Math.min(1, 1.35 - 1.5 * all)) /* a picture that is bright all over needs less of it, or it is washed out */, top: Math.max(.4, Math.min(1, mid(0))), at: [Math.max(.3, Math.min(.7, mid(1))), Math.max(.42, Math.min(.72, mid(2)))] }; }
  mask(canvas) { const gl = this.gl; this.m ??= this.blank(gl); gl.bindTexture(gl.TEXTURE_2D, this.m); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, canvas); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); }
  // kind: element, iris or cut; a, b: the film that goes and the film that comes; the rest are the numbers named in the drawings above.
  draw(kind, a, b, set) {
    const gl = this.gl; if (!gl || gl.isContextLost() || this.idle /* only in ?test: moments nobody looks at are not drawn */) return; this.warm(); this.size(); const q = this.P[kind], A = this.of(a), B = b === a ? A : this.of(b); gl.viewport(0, 0, this.c.width, this.c.height); gl.useProgram(q.p); const vals = { uA: A.t, uB: B.t, uN: this.n, uUA: this.wash(a), uUB: this.wash(b), uM: this.m ?? this.n, uRes: [this.c.width, this.c.height], uAa: A.ar, uAb: B.ar, uFa: 0, uFb: 0, uZa: 1, uZb: 1, uHit: 0, uFade: 1, uDim: 1, uShine: a.glow?.k ?? 1, uTop: a.glow?.top ?? 1, uFo: a.glow?.at ?? [.5, .56], uP: A.p ?? A.t, uK: a.blend && A.p && !v0(a) && A.step > 0 && A.step < .15 ? Math.min(1, (performance.now() - A.when) / 1000 / A.step) : 1, ...set }; let unit = 0;
    for (const [k, [l, type]] of Object.entries(q.u)) { const x = vals[k] ?? (type === gl.FLOAT_VEC2 ? [0, 0] : type === gl.FLOAT_VEC3 ? [0, 0, 0] : 0); if (type === gl.SAMPLER_2D) { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, x); gl.uniform1i(l, unit++); } else if (type === gl.FLOAT_VEC2) gl.uniform2fv(l, x); else if (type === gl.FLOAT_VEC3) gl.uniform3fv(l, x); else if (type === gl.INT) gl.uniform1i(l, x); else gl.uniform1f(l, x); }
    gl.activeTexture(gl.TEXTURE0); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3); this.draws++;
  }
  // Megabytes on the graphics card, for the budget.
  get bytes() { let n = this.c.width * this.c.height * 4 * 2 + 256 * 256 * 5.4 + (this.maskBytes ?? 0); for (const o of this.tex.values()) n += (o.px ?? 1280 * 720 * 4) * (o.p ? 2 : 1); return n; }
  drop() { const gl = this.gl; for (const o of this.tex.values()) { gl.deleteTexture(o.t); if (o.p) gl.deleteTexture(o.p); } for (const t of this.small.values()) gl.deleteTexture(t); this.tex.clear(); this.small.clear(); }
}
