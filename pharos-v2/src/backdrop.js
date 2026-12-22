// The backdrop: eroded peaks placed to frame the gate, the quad and the Hall steps, clouds marched once into
// sky maps, and birds. Techniques studied from Evenfall v2 (fine height map for slope detail and long mountain
// shadows, volumetric clouds painted at load, birds flown entirely in the vertex shader), rewritten for this project.
import * as THREE from 'three';
import { fbm, noise2, smooth, lerp, clamp, rng } from './core.js';
const D2R = Math.PI / 180;
// [bearing from due north (the Great Hall's axis), clockwise, distance, height, reach]
const PEAKS = [[-31, 1480, 640, 620, 1.55], [-50, 1560, 480, 560, 1.0], [31, 1540, 700, 740, .35], [50, 1420, 460, 600], [-3, 2050, 640, 700], [78, 1800, 460, 620], [-82, 1850, 480, 640], [112, 1950, 400, 640], [-118, 1950, 430, 640], [151, 1500, 560, 700, .35], [180, 2050, 520, 640], [205, 1560, 620, 640, .35]]
  .map(([a, d, h, r, k = .2]) => [Math.sin(a * D2R) * d, -Math.cos(a * D2R) * d, h, r, k]); // k = how much of it is a peak in its own right
// eroded ridges: later octaves fade where the slope is already steep, so gullies gather and crests stay sharp
function eroded(x, y, o) { let s = 0, a = .55, w = 1; for (let i = 0; i < o; i++) { let n = Math.max(0, 1 - Math.abs(noise2(x, y)) * 1.25); n *= n * w; w = Math.min(1, n * 1.9); s += n * a; a *= .48; const X = x * 1.66 + y * 1.24 + 13.7; y = y * 1.66 - x * 1.24 + 29.1; x = X; } return s; }
export function hills(x, z, o = 7) {
  const R = Math.hypot(x, z); let h = -30 + fbm(x * .0042 + 5, z * .0042, 5) * 75 * smooth(230, 700, R);
  const t = smooth(620, 1500, R); if (t <= 0) return h;
  let e = 0, own = 0; for (const [px, pz, H, r, k] of PEAKS) { const d = Math.hypot(x - px, z - pz) / r; if (d < 1.5) { const v = H * Math.exp(-d * d * 3.1) * (1 - smooth(1.1, 1.5, d)); e += v; own += k * H * Math.max(0, 1 - d * 1.25) ** 1.35 + H * .09 * Math.max(0, 1 - d * 4.2) ** 1.2; } }
  const wx = x + fbm(x * .002 + 3, z * .002, 3) * 150, wz = z + fbm(x * .002, z * .002 + 11, 3) * 150, n = eroded(wx * .00165 + 4.3, wz * .00165 + 7.1, o);
  const amp = 230 * t + e; const n2 = eroded(wx * .0062 + 1.7, wz * .0062 + 3.9, o - 3); h += amp * (.06 + .86 * Math.pow(n, 1.45)) + own * (.72 + .5 * n) + (n2 - .42) * (40 * t + e * .30) + fbm(x * .0021, z * .0021, 3) * 90 * t; return h;
}
// slope and long shadows for the far country, finer than its mesh: rg = normal, b = sun, a = moon
export const FARS = 5200;
export function farMap(height, q, dirs) {
  const n = q > 1 ? 1024 : 640, c = FARS / n, F = new Float32Array(n * n), o = new Uint8Array(n * n * 4), o0 = -FARS / 2;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = o0 + (i + .5) * c, z = o0 + (j + .5) * c, R = Math.hypot(x, z); F[j * n + i] = R < 260 ? 0 : R > 470 ? hills(x, z) : height(x, z); }
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const k = j * n + i, l = F[k - (i > 0)], r = F[k + (i < n - 1)], u = F[k - (j > 0 ? n : 0)], d = F[k + (j < n - 1 ? n : 0)], X = l - r, Z = u - d, L = Math.hypot(X, 2 * c, Z); o[k * 4] = (X / L * .5 + .5) * 255; o[k * 4 + 1] = (Z / L * .5 + .5) * 255; }
  dirs.forEach((s, w) => { const m = Math.max(Math.abs(s.x), Math.abs(s.z)), dx = s.x / m, dz = s.z / m, up = s.y / m * c; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const k = j * n + i, h = F[k]; let v = 1; if (h > -40) for (let t = 2; t < 140; t += 1 + (t >> 3)) { const X = i + dx * t, Y = j + dz * t; if (X < 0 || Y < 0 || X >= n - 1 || Y >= n - 1) break; const a = h + up * t; if (a > 1000) break; const g = F[(Y | 0) * n + (X | 0)] - a; if (g > 0) { v = Math.min(v, Math.exp(-g * .07)); if (v < .05) break; } } const B = 5, i0 = Math.max(0, i - B), i1 = Math.min(n - 1, i + B), j0 = Math.max(0, j - B), j1 = Math.min(n - 1, j + B), cav = (h - (F[j * n + i0] + F[j * n + i1] + F[j0 * n + i] + F[j1 * n + i]) / 4) / (B * c); o[k * 4 + 2 + w] = Math.max(0, Math.min(1, v * clamp(.72 + cav * 1.25, .30, 1))) * 255; } });
  const t = new THREE.DataTexture(o, n, n); t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 4; t.needsUpdate = true; return t;
}
// colour and light of the far country; used by the far mesh and by the outer edge of the near ground so they meet
export const FARG = `
uniform sampler2D farT;
vec4 nq(vec2 u){vec4 t=texture(nz,u);return t*t;} // the weather map is stored square-rooted
vec4 tri(vec3 p,vec3 w){return nq(p.zy)*w.x+nq(p.xz)*w.y+nq(p.xy)*w.z;}
vec3 dent(vec3 p,vec3 n,vec3 w,float k){float e=.0045;vec3 c=(nq(p.zy).rgb*w.x+nq(p.xz).rgb*w.y+nq(p.xy).rgb*w.z);float h=c.r,hx=tri(p+vec3(e,0.,0.),w).r-h,hy=tri(p+vec3(0.,e,0.),w).r-h,hz=tri(p+vec3(0.,0.,e),w).r-h;vec3 g=vec3(hx,hy,hz);g-=n*dot(g,n);return normalize(n-g*k);}
vec2 dom(vec3 p,vec3 w){return w.x>w.z&&w.x>w.y?p.zy:w.z>w.y?p.xy:p.xz;}
vec3 dent1(vec3 p,vec3 n,vec3 w,float k){float e=.0045;bool X=w.x>w.z&&w.x>w.y,Z=!X&&w.z>w.y;vec2 u=dom(p,w);float h=nq(u).r,a=nq(u+vec2(e,0.)).r-h,b=nq(u+vec2(0.,e)).r-h;vec3 g=X?vec3(0.,b,a):Z?vec3(a,b,0.):vec3(a,0.,b);g-=n*dot(g,n);return normalize(n-g*k);}
vec3 farShade(vec3 P,out float fogless){vec4 H=texture(farT,P.xz/${FARS.toFixed(1)}+.5);vec2 q=H.rg*2.-1.;vec3 n=vec3(q.x,sqrt(max(.02,1.-dot(q,q))),q.y);float sh=mix(H.b,H.a,step(.5,night));vec3 g=n;
 vec3 a=nq(P.xz*.0016).rgb,b=nq(P.xz*.0091+.3).rgb,f=nq(P.xz*.036).rgb;vec3 w=pow(abs(n),vec3(4.));w/=w.x+w.y+w.z;
 float st=smoothstep(.86,.66,n.y+(a.b-.47)*.22);n=dent(P*.0031,n,w,mix(2.,9.,st));n=dent1(P*.0143+.2,n,w,mix(1.2,6.,st));
 float hi=P.y+(a.r-.47)*150.+(b.g-.47)*60.;
 vec3 gr=mix(vec3(.082,.102,.040),vec3(.190,.178,.085),smoothstep(.38,.60,a.g*.55+b.r*.45))*(.65+.7*b.b);
 float wood=smoothstep(.40,.47,a.b*.50+b.g*.34+f.r*.16+.05*smoothstep(-10.,60.,P.y))*(1.-smoothstep(150.,215.,hi))*smoothstep(.60,.74,g.y);
 vec3 fr=mix(vec3(.018,.034,.020),vec3(.050,.066,.026),smoothstep(.36,.62,f.g))*(.45+1.1*f.b);gr=mix(gr,mix(vec3(.115,.110,.075),vec3(.17,.155,.115),b.r),smoothstep(150.,260.,hi));gr=mix(gr,fr,wood);
 float k3=nq(dom(P*.021+.1,w)).g,ch=nq(dom(P*.0095+.6,w)).b;float gu=nq(vec2((P.x*.8+P.z*.6)*.0072,P.y*.0013)).g,bd=nq(vec2(P.y*.0105+a.r*.35,.7)).r,k1=tri(P*.0043+.4,w).g;
 vec3 rk=mix(vec3(.034,.037,.050),vec3(.168,.138,.112),clamp((a.r*.25+k1*.5+bd*.35-.33)*2.4,0.,1.))*mix(.42,1.28,smoothstep(.36,.58,gu))*mix(.55,1.35,smoothstep(.34,.60,k3))*mix(.60,1.15,smoothstep(.33,.50,ch));
 vec3 c=mix(gr,rk,max(st,smoothstep(250.,350.,hi)));
 float sn=smoothstep(235.,350.,hi+(g.y-.7)*160.)*smoothstep(.54,.66,mix(g.y,n.y,.62)+(gu-.47)*.55+(k3-.47)*.35+smoothstep(480.,850.,hi)*.13);c=mix(c,vec3(.72,.75,.82),sn);
 float nl=max(dot(n,sunDir),0.);fogless=0.;vec3 L=sunCol*sh*mix(1.6,2.3,night)*(nl*.96+.03)+mix(gndCol,skyCol,n.y*.5+.5)*mix(.55,.92,sh)*(.70+.3*n.y);return c*L*mix(1.,mix(.78,1.,smoothstep(.35,.6,f.b)),wood);}
`;
// ---------- clouds
function cloudNoise() {
  const N = 48, d = new Uint8Array(N ** 3), R = rng(9), S = t => t * t * (3 - 2 * t);
  const lat = P => { const a = new Float32Array(P ** 3).map(() => R()); return (x, y, z) => { x *= P; y *= P; z *= P; const X = x | 0, Y = y | 0, Z = z | 0, u = S(x - X), v = S(y - Y), w = S(z - Z), g = (i, j, k) => a[((Z + k) % P * P + (Y + j) % P) * P + (X + i) % P]; return lerp(lerp(lerp(g(0, 0, 0), g(1, 0, 0), u), lerp(g(0, 1, 0), g(1, 1, 0), u), v), lerp(lerp(g(0, 0, 1), g(1, 0, 1), u), lerp(g(0, 1, 1), g(1, 1, 1), u), v), w); }; };
  const wor = P => { const a = Array.from({ length: P ** 3 }, () => [R(), R(), R()]); return (x, y, z) => { x *= P; y *= P; z *= P; const X = x | 0, Y = y | 0, Z = z | 0; let m = 9; for (let k = -1; k < 2; k++) for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const c = a[((Z + k + P) % P * P + (Y + j + P) % P) * P + (X + i + P) % P], e = (X + i + c[0] - x) ** 2 + (Y + j + c[1] - y) ** 2 + (Z + k + c[2] - z) ** 2; if (e < m) m = e; } return 1 - Math.min(1, Math.sqrt(m)); }; };
  const w1 = wor(4), w2 = wor(9), l1 = lat(5), l2 = lat(11); let q = 0; for (let k = 0; k < N; k++) for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = i / N, y = j / N, z = k / N; d[q++] = clamp((w1(x, y, z) * .5 + w2(x, y, z) * .25 + l1(x, y, z) * .35 + l2(x, y, z) * .14 - .32) * 1.55) * 255; }
  const t = new THREE.Data3DTexture(d, N, N, N); t.format = THREE.RedFormat; t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.minFilter = t.magFilter = THREE.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; return t;
}
const CLOUDF = `precision highp float;precision highp sampler3D;in vec2 v;out vec4 o;uniform sampler3D t3;uniform sampler2D nz;uniform vec3 L;uniform float steps,cover;const float R0=70000.,H0=1050.,H1=3200.;
vec4 nq(vec2 u){vec4 t=textureLod(nz,u,0.);return t*t;}
float prof(float h,float ty){return smoothstep(0.,.10,h)*(1.-smoothstep(mix(.28,.8,ty),mix(.45,1.,ty),h));}
float dens(vec3 p,float h,bool hi){vec3 w=textureLod(nz,p.xz/23000.+vec2(.33,.18),3.).rgb,w2=textureLod(nz,p.xz/8200.+.7,4.).rgb;w*=w;w2*=w2;float cv=w.g*.70+w2.r*.38+cover;float d=smoothstep(.485,.70,cv)*prof(h,smoothstep(.35,.6,w2.b));if(d<=0.)return 0.;
 float b=textureLod(t3,p/3100.,0.).r;d-=(1.-b)*.60;if(d<=0.)return 0.;if(hi){d-=(1.-textureLod(t3,p/830.+.4,0.).r)*.30;d-=(1.-textureLod(t3,p/260.,0.).r)*.14;}return clamp(d*2.6,0.,1.);}
float bay(vec2 p){p=mod(p,2.);return p.x*.5+abs(p.x-p.y)*.25;}
void main(){float a=(v.x-.5)*6.2831853,y=v.y*v.y,c=sqrt(max(0.,1.-y*y));vec3 d=vec3(sin(a)*c,y,-cos(a)*c);float b=R0*d.y,t0=sqrt(b*b+2.*R0*H0+H0*H0)-b,t1=sqrt(b*b+2.*R0*H1+H1*H1)-b,dt=min((t1-t0)/steps,430.),t=t0+dt*(bay(gl_FragCoord.xy)*.25+bay(floor(gl_FragCoord.xy*.5)));
 float T=1.,sun=0.,amb=0.,mu=dot(d,L),ph=mix(.62,1.,.5+.5*mu)*.85+.55*pow(max(mu,0.),6.)+1.6*pow(max(mu,0.),40.);
 for(int i=0;i<96;i++){if(float(i)>=steps||T<.02||t>t1)break;vec3 p=d*t;float hh=(length(p+vec3(0.,R0,0.))-R0-H0)/(H1-H0),q=dens(p,hh,true);
  if(q>.001){float od=0.,ls=70.;vec3 lp=p;for(int j=0;j<5;j++){lp+=L*ls;od+=dens(lp,(length(lp+vec3(0.,R0,0.))-R0-H0)/(H1-H0),j<2)*ls;ls*=1.75;}
   float be=exp(-od*.0045)*.85+exp(-od*.0011)*.20,pw=1.-exp(-q*9.)*.75,e=exp(-q*.0068*dt),w=T*(1.-e);sun+=w*be*pw*ph;amb+=w*mix(.45,1.15,clamp(hh,0.,1.));T*=e;}
  t+=dt;}
 float tc=sqrt(b*b+2.*R0*7000.+49e6)-b;vec2 q=d.xz*tc,wv=(nq(q/60000.).rg-.47)*2600.;float ci=nq((q+wv)*vec2(1./34000.,1./8200.)).r,c2=nq((q+wv*1.6)*vec2(1./9000.,1./2600.)+.4).r,big=nq(q/70000.+.15).g,cc=smoothstep(.46,.78,ci*.72+c2*.33)*smoothstep(.44,.62,big)*.55*smoothstep(.02,.12,y);
 sun+=T*cc*(.70+.7*pow(max(mu,0.),8.));amb+=T*cc*.5;T*=1.-cc*.75;o=vec4(sqrt(clamp(vec2(sun,amb)/vec2(4.,1.5),0.,1.))+(fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583))))-.5)/255.,0.,T);}`;
const CV = typeof location !== 'undefined' && +new URLSearchParams(location.search).get('cv') || -.015;
// one map per light, painted in tiles so no single draw holds the graphics chip for long
export async function clouds(renderer, nz, dirs, sizes, tick) {
  const t3 = cloudNoise(), out = [], cam = new THREE.Camera(), sc = new THREE.Scene(); for (let k = 0; k < 2; k++) {
    const [w, h, st] = sizes[k], rt = new THREE.WebGLRenderTarget(w, h, { depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }); rt.texture.wrapS = THREE.RepeatWrapping;
    const m = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, uniforms: { t3: { value: t3 }, nz: { value: nz }, L: { value: dirs[k] }, steps: { value: st }, cover: { value: (k ? -.035 : 0) + CV } }, vertexShader: 'in vec3 position;out vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position,1.);}', fragmentShader: CLOUDF }), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); quad.frustumCulled = false; sc.clear(); sc.add(quad);
    rt.scissorTest = true; const N = 8; for (let j = 0; j < 2; j++) for (let i = 0; i < N; i++) { rt.scissor.set(i * w / N, j * h / 2, w / N, h / 2); renderer.setRenderTarget(rt); renderer.render(sc, cam); renderer.getContext().flush(); if (i % 2) await tick(); } renderer.setRenderTarget(null); rt.scissorTest = false; m.dispose(); out.push(rt.texture);
  } t3.dispose(); return out;
}
// how the marched light is coloured; m = cos of the angle to the sun or moon
export const CLOUDG = `
vec3 cloudy(vec3 c,vec3 d,float nt,vec3 sd,sampler2D t){if(d.y<=.002)return c;vec2 u=vec2(atan(d.x,-d.z)/6.2831853+.5,sqrt(d.y)),e=1./vec2(textureSize(t,0));vec4 q=(textureLod(t,u+e,0.)+textureLod(t,u-e,0.)+textureLod(t,u+vec2(e.x,-e.y),0.)+textureLod(t,u-vec2(e.x,-e.y),0.))*.25;q.rg*=q.rg*vec2(4.,1.5);float m=dot(d,sd),s=max(m,0.);
 vec3 sl=nt<.5?mix(vec3(1.62,1.02,.70),vec3(2.0,1.22,.62),s*s*s):vec3(.135,.180,.300),al=nt<.5?mix(vec3(.36,.38,.52),vec3(.52,.42,.46),.5+.5*m):vec3(.018,.030,.070);float hz=smoothstep(.012,.10,d.y);return mix(c,c*q.a+sl*q.r+al*q.g*1.1,hz);}`;
// ---------- birds: every wingbeat happens in the vertex shader. at = [x, y, z, radius], sp = seconds per lap
const FLOCKS = [
  { n: 15, at: [0, 74, -66, 34], up: 13, laps: 46, size: 1.25, spread: 1 }, // jackdaws round the Great Hall spires
  { n: 9, at: [58, 52, -78, 17], up: 9, laps: 25, size: 1.5, spread: 1, night: 1 }, // ravens at the Raven tower
  { n: 11, at: [6, 40, 104, 40], up: 9, laps: 52, size: 1.1, spread: .5 }, // a loose flock over the gate and the lower way
  { n: 11, at: [30, 150, -120, 330], up: 5, laps: 190, size: 2.2, spread: 0 }, // geese in a V, far up
  { n: 3, at: [-60, 105, -30, 90], up: 16, laps: 80, size: 2.6, spread: 1, glide: 1 }]; // eagles on the updraught
export function birds(q) {
  const g = new THREE.InstancedBufferGeometry(), P = [0, 0, .50, .10, .02, .10, 0, .05, -.05, -.10, .02, .10, .07, 0, -.34, -.07, 0, -.34, .13, 0, -.62, -.13, 0, -.62, .52, 0, .20, .46, 0, -.14, .92, 0, .10, .84, 0, -.17, 1.32, 0, -.20, -.52, 0, .20, -.46, 0, -.14, -.92, 0, .10, -.84, 0, -.17, -1.32, 0, -.20];
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P), 3)); g.setIndex([0, 1, 2, 0, 2, 3, 1, 4, 2, 3, 2, 5, 2, 4, 5, 4, 6, 7, 4, 7, 5, 1, 8, 9, 1, 9, 4, 8, 10, 11, 8, 11, 9, 10, 12, 11, 3, 5, 14, 3, 14, 13, 13, 14, 16, 13, 16, 15, 15, 16, 17]);
  const a = [], b = [], c = [], r = rng(31); for (const f of FLOCKS) for (let i = 0; i < f.n; i++) { const k = (i + 1 >> 1) * (i % 2 ? 1 : -1), R = f.spread ? f.at[3] * (.55 + r() * .75) : f.at[3] + k * 5.5, ph = f.spread ? f.spread === 1 ? r() * 6.28 : r() * 1.5 : -Math.abs(k) * 6.5 / f.at[3]; a.push(...f.at.slice(0, 3).map((v, j) => j === 1 ? v + (f.spread ? (r() - .5) * f.up * 1.6 : 0) : v), R); b.push(ph, 6.283 / f.laps * (f.spread ? (.85 + r() * .3) * (f.spread === 1 && r() < .18 ? -1 : 1) : 1), f.spread ? f.up * .35 : 2, f.size * (.85 + r() * .3)); c.push(r(), f.glide ? .12 : f.spread ? .55 : 1, f.night ? 1 : 0, f.glide ? 3 : 6 + r() * 2); }
  for (const [n, v] of [['ia', a], ['ib', b], ['ic', c]]) g.setAttribute(n, new THREE.InstancedBufferAttribute(new Float32Array(v), 4)); g.instanceCount = a.length / 4; return g;
}
export const BIRDV = `precision highp float;in vec3 position;in vec4 ia,ib,ic;uniform mat4 projectionMatrix,viewMatrix;uniform float time,night;out vec3 P,G;out float K;
void main(){float s=sign(ib.y),t=time*ib.y+ib.x,w=t*2.3+ic.x*9.;vec3 c=ia.xyz+vec3(cos(t)*ia.w,sin(w)*ib.z,sin(t)*ia.w*.85);vec3 f=normalize(vec3(-sin(t)*ia.w,cos(w)*2.3*ib.z*.6,cos(t)*ia.w*.85)*s),r=normalize(cross(f,vec3(0.,1.,0.)));float bank=s*.38;r=normalize(r+vec3(0.,-bank*.9,0.));vec3 u=cross(r,f);
 float beat=mix(smoothstep(-.35,.45,sin(time*.42+ic.x*30.)),1.,step(.9,ic.y))*step(.2,ic.y)+step(ic.y,.2)*.10,ax=abs(position.x),fl=sin(time*ic.w+ic.x*50.)*beat*.72+.16,tip=max(0.,ax-.5)*sin(time*ic.w+ic.x*50.-1.1)*beat*.8;
 float sz=ib.w*mix(1.,ic.z,smoothstep(.4,.9,night));vec3 p=position*sz,q=c+f*p.z+r*p.x*cos(fl)+u*(p.y+ax*sz*sin(fl)+tip*sz);P=q;G=normalize(u-r*sign(position.x)*sin(fl)*step(.2,ax));K=ax;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}`;
