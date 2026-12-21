// All surface textures, written in GLSL and rendered once at load into texture arrays.
import * as THREE from 'three';
const NOISE = `
float h1(vec2 p){p=fract(p*vec2(.1031,.1030)+.013);p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
vec2 h2(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float vn(vec2 p,float w){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 a=mod(i,w),b=mod(i+1.,w);return mix(mix(h1(a),h1(vec2(b.x,a.y)),f.x),mix(h1(vec2(a.x,b.y)),h1(b),f.x),f.y);}
float fb(vec2 u,float w,int o){float s=0.,a=.5;for(int i=0;i<o;i++){s+=a*vn(u*w,w);w*=2.;a*=.5;u+=.137;}return s;}
vec3 vor(vec2 u,float w){vec2 p=u*w,i=floor(p),f=p-i;float d1=9.,d2=9.;vec2 id=vec2(0);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,w);vec2 r=g+.12+.76*h2(c+3.)-f;float d=dot(r,r);if(d<d1){d2=d1;d1=d;id=c;}else if(d<d2)d2=d;}return vec3(sqrt(d2)-sqrt(d1),h1(id+7.),sqrt(d1));}
`;
const SURF = `
struct S{vec3 c;float h;float r;};
// irregular courses: rows x n blocks. returns edge distance (m-ish), block id hash, row fraction
vec3 blocks(vec2 u,float rows,float n,float jit){float y=u.y*rows,r=floor(y),fy=y-r;float rr=mod(r,rows);float x=u.x*n+h1(vec2(rr,3.))*1.;x=mod(x,n);float c=floor(x);float a=c+jit*(h1(vec2(c,rr))-.5),b=c+1.+jit*(h1(vec2(mod(c+1.,n),rr))-.5);float id=c;
 if(x<a){id=mod(c-1.+n,n);b=a;a=c-1.+jit*(h1(vec2(id,rr))-.5);}else if(x>b){id=mod(c+1.,n);a=b;b=c+2.+jit*(h1(vec2(mod(c+2.,n),rr))-.5);}
 float ex=min(x-a,b-x)/n,ey=min(fy,1.-fy)/rows;return vec3(min(ex,ey),h1(vec2(id+11.,rr+5.)),fy);}
S surf(int l,vec2 u){S s;s.r=.85;s.h=0.;float n=fb(u,8.,5),f=fb(u+.31,32.,4);
 if(l==0){vec3 b=blocks(u+vec2(0.,(n-.5)*.004),8.,5.,.55);float e=smoothstep(.0008,.0045,b.x);float t=b.y;vec3 w=mix(vec3(.47,.435,.375),vec3(.57,.535,.47),t);w=mix(w,vec3(.46,.45,.435),step(.8,fract(t*7.3))*.75);w*=.8+.4*n;w*=.88+.24*f;float pit=smoothstep(.63,.78,fb(u+t,64.,3));w*=1.-.3*pit;s.c=mix(vec3(.30,.275,.24),w,e);s.h=e*.75+.25*t*e-.18*pit+.22*f;s.r=.88;}
 else if(l==1){vec2 q=u+vec2(n-.5,f-.5)*.02;vec3 v=vor(q*vec2(1.,1.),9.);vec3 v2=vor(q+.37,18.);float k=step(.72,v.y);float e=mix(smoothstep(.03,.16,v.x),smoothstep(.04,.16,v2.x),k);float t=mix(v.y,v2.y,k);vec3 w=mix(vec3(.36,.345,.32),vec3(.52,.49,.43),fract(t*5.7));w*=.75+.5*n;w*=.85+.3*f;s.c=mix(vec3(.29,.27,.24),w,e);s.h=e*(.7+.5*fract(t*3.1))+.25*f;s.r=.92;}
 else if(l==2){float st=fb(vec2(u.x,u.y*.25)+.2,16.,4);vec3 w=vec3(.56,.53,.475)*(.8+.35*n)*(.9+.2*f)*(.85+.3*st);float ch=smoothstep(.66,.8,fb(u+.5,24.,4));s.c=w*(1.-.22*ch);s.h=.5*f+.2*n-.35*ch;s.r=.8;}
 else if(l==3){float rows=16.;float y=u.y*rows,r=floor(y),fy=y-r;float cols=12.;float rr=mod(r,rows);float x=mod(u.x*cols+mod(rr,2.)*.5+(h1(vec2(rr,1.))-.5)*.3,cols);float c=floor(x),fx=x-c;float t=h1(vec2(c,rr+2.));float gap=min(fx,1.-fx);float e=smoothstep(.01,.05,gap);float ch=.04+.06*t+.05*(f-.5);float low=smoothstep(ch,ch+.05,fy);vec3 w=mix(vec3(.105,.125,.16),vec3(.19,.205,.235),t);w=mix(w,vec3(.17,.145,.185),step(.82,fract(t*9.1))*.7);w=mix(w,vec3(.16,.175,.14),step(.86,fract(t*5.3))*.6);w*=.75+.5*fb(vec2(u.x,u.y*.3),24.,4);w*=.8+.4*n;s.c=w*mix(.42,1.,e*low);s.h=(1.-fy)*.9*low+.1*t+e*.35+.12*f;s.r=.55+.25*f;}
 else if(l==4){vec3 b=blocks(u+vec2(0.,(n-.5)*.004),5.,4.,.5);float e=smoothstep(.001,.006,b.x);float t=b.y;vec3 w=mix(vec3(.40,.375,.335),vec3(.52,.49,.435),t);w=mix(w,vec3(.37,.375,.38),step(.7,fract(t*8.7))*.8);w*=.76+.48*n;w*=.88+.24*f;vec3 j=mix(vec3(.22,.2,.17),vec3(.17,.2,.09),smoothstep(.4,.6,n));s.c=mix(j,w,e);s.h=e*.7+.12*t+.2*n+.12*f;s.r=.8-.12*n;}
 else if(l==5){vec3 v=vor(u+vec2(n-.5,f-.5)*.012,14.);float e=smoothstep(.02,.28,v.x);vec3 w=mix(vec3(.34,.325,.30),vec3(.50,.465,.41),v.y);w*=.75+.5*f;s.c=mix(vec3(.19,.18,.145),w,smoothstep(.02,.14,v.x));s.h=e*1.2+.2*v.y;s.r=.8;}
 else if(l==6){float c=8.;float x=u.x*c,i=floor(x),fx=x-i;float t=h1(vec2(i,9.));float g=fb(vec2(u.x*6.+t,u.y*.5+t),8.,5);float gr=.5+.5*sin((u.x*60.+g*9.)*6.2831/1.);float e=smoothstep(.02,.07,min(fx,1.-fx));vec3 w=mix(vec3(.33,.245,.17),vec3(.47,.36,.25),t);w*=.7+.6*g;w*=.86+.2*gr;s.c=w*mix(.3,1.,e);s.h=e*.8+.18*gr+.2*g;s.r=.8;}
 else if(l==7){vec3 w=vec3(.70,.645,.54)*(.82+.3*n)*(.93+.14*f);float cr=smoothstep(.02,.0,abs(fb(u+.7,5.,5)-.5))*.35;s.c=w*(1.-cr*.6);s.h=.6*n+.5*f-cr;s.r=.95;}
 else if(l==8){float d=smoothstep(.3,.7,n);s.c=vec3(.5)*(.7+.5*f)*(.85+.3*d);float ham=vor(u,16.).z;s.h=ham*.5+.15*f;s.r=.42+.25*n;}
 else if(l==9){float g=fb(vec2(u.x*1.,u.y*.25)+.0,24.,5);float rd=abs(fb(vec2(u.x,u.y*.25)+vec2(n*.05,0.),16.,3)-.45)*3.;s.c=mix(vec3(.15,.12,.09),vec3(.34,.29,.235),clamp(rd,0.,1.))*(.7+.6*g);s.h=clamp(rd,0.,1.);s.r=.95;}
 else if(l==10){float a=fb(u,64.,3),b=fb(u+.6,6.,4);vec3 w=mix(vec3(.075,.115,.035),vec3(.19,.235,.08),a);w=mix(w,vec3(.25,.25,.11),smoothstep(.5,.72,b)*.45);s.c=w*(.7+.55*n);s.h=a*1.3+.3*n;s.r=.95;}
 else if(l==11){vec2 q=u+vec2(n-.5,fb(u+.4,8.,5)-.5)*.09;vec3 v=vor(q*vec2(1.,1.),5.),v2=vor(q+.2,13.);float st=fb(vec2(q.x*.35,q.y*1.),20.,4);float cr=smoothstep(0.,.10,v.x)*smoothstep(0.,.08,v2.x);vec3 w=mix(vec3(.33,.31,.285),vec3(.52,.485,.43),st);w*=.8+.35*v.y;w*=.8+.4*f;s.c=w*mix(.5,1.,cr);s.h=v.y*1.1+v2.y*.5+cr*.6+st*.7+.2*f;s.r=.92;}
 else if(l==12){vec3 v=vor(u,38.),v2=vor(u+.4,20.);vec3 w=mix(vec3(.36,.32,.255),vec3(.50,.455,.375),v.y)*(.72+.55*n);s.c=w*mix(.6,1.,smoothstep(0.,.25,v.x));s.h=.6*smoothstep(0.,.4,v.x)+.3*v2.y;s.r=.95;}
 else if(l==13){vec3 v=vor(u,22.),v2=vor(u+.53,34.);float lf=1.-v.z;vec3 w=mix(vec3(.06,.11,.03),vec3(.19,.27,.075),v.y*.6+lf*.4);w=mix(w*.45,w,smoothstep(.0,.2,v.x));w*=.7+.6*n;s.c=w;s.h=lf*1.2+v2.y*.6;s.r=.8;}
 else if(l==14){vec2 q=vec2(u.x+u.y*.62,u.x-u.y*.62)*8.;q=vec2(u.x*8.+u.y*5.,u.x*8.-u.y*5.);vec2 i=floor(q),g=abs(fract(q)-.5);float e=smoothstep(.44,.41,max(g.x,g.y));float t=h1(mod(i,40.));s.c=mix(vec3(.05),vec3(.65+.35*t),e);s.h=(1.-e)*1.2+t*.35;s.r=.12+.1*t;}
 else {s.c=vec3(fb(u,4.,6),fb(u+.3,8.,6),fb(vec2(u.x,u.y*.12)+.6,24.,5));s.h=.5;s.r=.5;}
 return s;}`;
export function makeSurfaceTextures(renderer, size, aniso) {
  const mk = () => { const r = new THREE.WebGLArrayRenderTarget(size, size, 16, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false }); r.texture.wrapS = r.texture.wrapT = THREE.RepeatWrapping; r.texture.anisotropy = aniso; return r; };
  const A = mk(), B = mk(); const sc = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const mat = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, depthTest: false, uniforms: { l: { value: 0 }, pass: { value: 0 }, px: { value: 1 / size } }, vertexShader: `in vec3 position;out vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position,1.);}`,
    fragmentShader: `precision highp float;precision highp int;in vec2 v;out vec4 o;uniform int l,pass;uniform float px;${NOISE}${SURF}
    void main(){S s=surf(l,v);if(pass==0){o=vec4(sqrt(clamp(s.c,0.,1.)),s.r);}else{float e=max(px,1./1024.);float hx=surf(l,v+vec2(e,0.)).h,hy=surf(l,v+vec2(0.,e)).h;vec2 g=vec2(s.h-hx,s.h-hy)/(e*1024.);float k=l==3?1.5:l==14?.5:l==2?.7:l==7?.6:1.35;vec3 n=normalize(vec3(g*k*1.6,1.));o=vec4(n.xy*.5+.5,clamp(s.h,0.,1.),1.);}}` });
  sc.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat)); sc.children[0].frustumCulled = false; const old = renderer.getRenderTarget();
  for (const [p, rt] of [[0, A], [1, B]]) { rt.texture.generateMipmaps = false; for (let l = 0; l < 16; l++) { if (l === 15) rt.texture.generateMipmaps = true; mat.uniforms.l.value = l; mat.uniforms.pass.value = p; renderer.setRenderTarget(rt, l); renderer.render(sc, cam); } }
  renderer.setRenderTarget(old); mat.dispose(); return [A.texture, B.texture];
}
export { NOISE };
