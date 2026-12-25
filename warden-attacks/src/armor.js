import * as T from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
const cr=(a,b,c,d,t)=>.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t);
const sg=(v,p)=>Math.sign(v)*Math.pow(Math.abs(v),p);
// A plate: cross-sections lofted along y, bent round an arc (0 = front), with real thickness and a rolled edge.
export function plate(sec,{a0=-Math.PI,a1=Math.PI,nu=40,sub=5,th=.007,ridge=0,scallop=0,trim=['b'],tr=.0065}={}){
  const keys=['y','rx','zf','zb','ox','oz','n'],S=sec.map(s=>({y:s[0],rx:s[1],zf:s[2],zb:s[3]??s[2],ox:s[4]??0,oz:s[5]??0,n:s[6]??2}));
  const rows=[];const N=S.length;
  for(let i=0;i<N-1;i++)for(let k=0;k<(i==N-2?sub+1:sub);k++){const t=k/sub,g=j=>S[Math.max(0,Math.min(N-1,j))],o={};for(const q of keys)o[q]=cr(g(i-1)[q],g(i)[q],g(i+1)[q],g(i+2)[q],t);rows.push(o)}
  const full=a1-a0>6.28,P=(r,u,off,v)=>{const a=a0+(a1-a0)*u,s=Math.sin(a),c=Math.cos(a),rx=r.rx-off,z=(c>0?r.zf:r.zb)-off;let x=rx*sg(s,2/r.n),zz=z*sg(c,2/r.n);if(ridge&&c>0){zz+=ridge*Math.pow(Math.max(0,1-Math.abs(a)/.55),1.6)}
    let y=r.y;if(scallop){const w=v;y-=scallop*w*Math.pow(Math.cos(a-(a0+a1)/2),2)}return[x+r.ox,y,zz+r.oz]};
  const M=rows.length,pos=[],uv=[],idx=[];
  for(const off of[0,th])for(let j=0;j<M;j++)for(let i=0;i<=nu;i++){const p=P(rows[j],i/nu,off,j/(M-1));pos.push(...p);uv.push((a0+(a1-a0)*i/nu)*rows[j].rx*2.2,rows[j].y*2.2)}
  const W=nu+1,B=M*W,up=rows[0].y<rows[M-1].y;const q=(a,b,c,d,f)=>f?idx.push(a,b,c,b,d,c):idx.push(a,c,b,b,c,d);
  for(let j=0;j<M-1;j++)for(let i=0;i<nu;i++){const a=j*W+i;q(a,a+1,a+W,a+W+1,up);q(B+a,B+a+1,B+a+W,B+a+W+1,!up)}
  for(let i=0;i<nu;i++){q(i,i+1,B+i,B+i+1,!up);const a=(M-1)*W+i;q(a,a+1,B+a,B+a+1,up)}
  if(!full)for(let j=0;j<M-1;j++){const a=j*W;q(a,a+W,B+a,B+a+W,up);const b=j*W+nu;q(b,b+W,B+b,B+b+W,!up)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
  if(full){const n=g.attributes.normal;for(const o of[0,B])for(let j=0;j<M;j++){const a=o+j*W,b=a+nu,v=new T.Vector3().fromBufferAttribute(n,a).add(new T.Vector3().fromBufferAttribute(n,b)).normalize();n.setXYZ(a,v.x,v.y,v.z);n.setXYZ(b,v.x,v.y,v.z)}}
  const line=(pts,closed)=>new T.TubeGeometry(new T.CatmullRomCurve3(pts,closed),pts.length*2,tr,7,closed),out=[];
  const edge=j=>{const a=[];for(let i=0;i<=nu-(full?1:0);i++)a.push(new T.Vector3(...P(rows[j],i/nu,th*.3,j/(M-1))));return a};
  if(trim.includes('t'))out.push(line(edge(0),full));if(trim.includes('b'))out.push(line(edge(M-1),full));
  if(trim.includes('s')&&!full)for(const u of[0,1])out.push(line(rows.map((r,j)=>new T.Vector3(...P(r,u,th*.3,j/(M-1)))),false));
  return{g,trim:out.length?mergeGeometries(out.map(x=>x.toNonIndexed())):null};
}
// rows go from the top of the part to the bottom; a limb hangs along -y from its joint
const xf=(p,[x,y,z]=[0,0,0],[rx,ry,rz]=[0,0,0],s=[1,1,1])=>{const m=new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(...s));p.g.applyMatrix4(m);p.trim?.applyMatrix4(m);
  if(s[0]*s[1]*s[2]<0){for(const g of[p.g]){const i=g.index.array;for(let k=0;k<i.length;k+=3){const t=i[k];i[k]=i[k+1];i[k+1]=t}}if(p.trim){const a=p.trim.attributes;for(const n of['position','normal','uv']){const A=a[n],z=A.itemSize;for(let k=0;k<A.count;k+=3)for(let c=0;c<z;c++){const t=A.array[k*z+c];A.array[k*z+c]=A.array[(k+1)*z+c];A.array[(k+1)*z+c]=t}}}}return p};
export function build(M){
  const parts={};const add=(name,list)=>{const g=parts[name]=new T.Group();g.name=name;const pl=[],tr=[];for(const p of list){pl.push(p.g.index?p.g.toNonIndexed():p.g);if(p.trim)tr.push(p.trim)}
    if(pl.length){const m=new T.Mesh(mergeGeometries(pl),M.steel);m.castShadow=m.receiveShadow=true;g.add(m)}if(tr.length){const m=new T.Mesh(mergeGeometries(tr),M.gold);m.castShadow=true;g.add(m)}return g};
  const under=(g,r1,r2,len,y=0,z=0)=>{const c=new T.CylinderGeometry(r1,r2,len,18,1);c.translate(0,y-len/2,z);const m=new T.Mesh(c,M.mail);m.castShadow=m.receiveShadow=true;g.add(m);const s=new T.Mesh(new T.SphereGeometry(r1*1.03,16,12),M.mail);s.position.set(0,y,z);s.castShadow=true;g.add(s)};
  const pi=Math.PI;
  // --- torso ---
  add('hips',[plate([[.13,.158,.125,.12],[.05,.172,.140,.135],[-.03,.186,.155,.150]],{th:.008}),
    plate([[.0,.180,.150,.145],[-.05,.200,.168,.160],[-.105,.212,.180,.172]],{th:.008}),
    plate([[-.075,.206,.176,.166],[-.12,.224,.190,.184],[-.175,.234,.200,.194]],{th:.008})]);
  under(parts.hips,.135,.14,.16,.08);
  const belt=plate([[.075,.178,.146,.142],[.045,.186,.154,.150],[.015,.182,.150,.146]],{trim:['t','b'],th:.012});add('belt',[belt]);parts.hips.add(parts.belt);
  const buckle=new T.Mesh(new T.CylinderGeometry(.043,.043,.02,6),M.gold);buckle.rotation.set(pi/2,0,0);buckle.position.set(0,.045,.162);parts.hips.add(buckle);
  const tasset=()=>[plate([[.0,.105,.050],[-.09,.115,.058],[-.18,.108,.060],[-.265,.070,.050]],{a0:-1.25,a1:1.25,nu:20,ridge:.016,scallop:.045,trim:['b','s']})];
  add('tasL',tasset());add('tasR',tasset());add('tasBL',tasset());add('tasBR',tasset());
  add('spine',[plate([[.17,.150,.118,.112],[.08,.152,.122,.114],[.0,.160,.128,.120]],{trim:['b']}),plate([[.115,.155,.124,.116],[.05,.160,.130,.122],[-.02,.166,.134,.126]],{trim:['b']})]);
  under(parts.spine,.13,.135,.2,.14);
  add('chest',[plate([[.385,.090,.075,.080,0,-.02],[.355,.165,.108,.112,0,-.012,2.3],[.29,.222,.140,.138,0,-.005,2.5],[.19,.232,.172,.150,0,.0,2.4],[.09,.206,.165,.138,0,.002,2.2],[.0,.170,.138,.122],[-.04,.162,.128,.118]],{nu:56,ridge:.026,th:.01,trim:['b']}),
    // second chest plate over the first
    plate([[.215,.165,.166,.1,0,.030,2.3],[.13,.200,.178,.1,0,.028,2.3],[.03,.186,.158,.1,0,.026,2.2],[-.05,.130,.142,.1,0,.022]],{a0:-1.12,a1:1.12,nu:34,ridge:.030,scallop:-.05,trim:['t','b','s'],th:.008}),
    // gorget
    plate([[.485,.088,.088,.084,0,-.004],[.44,.082,.082,.080,0,-.008],[.40,.104,.098,.098,0,-.012],[.355,.150,.128,.128,0,-.012]],{trim:['t','b']})]);
  under(parts.chest,.075,.10,.16,.47,-.01);
  const gem=new T.Mesh(new T.OctahedronGeometry(.026,0),M.glow);gem.scale.set(1,1.5,.6);gem.position.set(0,.155,.247);parts.chest.add(gem);const bez=new T.Mesh(new T.TorusGeometry(.034,.007,8,24),M.gold);bez.scale.y=1.35;bez.position.set(0,.155,.238);parts.chest.add(bez);
  // --- helm: skull, face and neck lames with a gap left for the eyes ---
  add('head',[plate([[.300,.012,.014,.014,0,-.02],[.285,.055,.062,.066,0,-.016],[.235,.098,.108,.114,0,-.008],[.165,.110,.126,.124],[.140,.112,.130,.125]],{nu:44,ridge:.022,trim:['b'],th:.008}),
    plate([[.116,.111,.134,.12],[.07,.108,.140,.12],[.01,.094,.128,.11,0,.004],[-.045,.072,.098,.09,0,.008]],{a0:-1.75,a1:1.75,nu:36,ridge:.034,trim:['t','b','s'],th:.008}),
    plate([[.150,.110,.1,.124],[.08,.112,.1,.126],[.02,.108,.1,.128],[-.03,.112,.1,.142],[-.07,.126,.1,.162]],{a0:1.35,a1:2*pi-1.35,nu:30,trim:['b','s'],th:.008})]);
  under(parts.head,.055,.06,.12,.02,-.01);
  const dark=new T.Mesh(new T.SphereGeometry(.095,20,14),M.void);dark.position.set(0,.12,.0);parts.head.add(dark);
  for(const s of[-1,1])for(let i=0;i<4;i++){const t=.30+i*.17,m=new T.Mesh(new T.BoxGeometry(.0075,.052-i*.006,.014),M.void);m.position.set(s*.101*Math.sin(t)*1.02,.028-i*.002,.004+.131*Math.cos(t)+(t<.55?.034*Math.pow(1-t/.55,1.6):0));m.rotation.set(.12,s*t,s*.10);parts.head.add(m)}
  {const c=new T.CatmullRomCurve3([[0,.298,-.018],[0,.268,.050],[0,.225,.105],[0,.142,.132+.022]].map(p=>new T.Vector3(...p))),m=new T.Mesh(new T.TubeGeometry(c,20,.0085,8),M.gold);m.castShadow=true;parts.head.add(m)}
  for(const s of[-1,1]){const e=new T.Mesh(new T.SphereGeometry(.013,12,8),M.glow);e.scale.set(1.7,.62,.7);e.position.set(s*.038,.128,.098);e.rotation.z=s*.22;parts.head.add(e);
    // swept horns
    const c=new T.CatmullRomCurve3([[.085,.20,.03],[.135,.235,.0],[.165,.30,-.055],[.150,.385,-.115],[.105,.455,-.150]].map(p=>new T.Vector3(p[0]*s,p[1],p[2]))),g=new T.TubeGeometry(c,36,.024,10,false),P=g.attributes.position,q=new T.Vector3();
    for(let j=0;j<=36;j++){c.getPointAt(j/36,q);const k=Math.pow(1-j/36,.75)*(1+.07*Math.sin(j*2.1));for(let i=0;i<=10;i++){const n=j*11+i;P.setXYZ(n,q.x+(P.getX(n)-q.x)*k,q.y+(P.getY(n)-q.y)*k,q.z+(P.getZ(n)-q.z)*k)}}g.computeVertexNormals();const h=new T.Mesh(g,M.horn);h.castShadow=true;parts.head.add(h);
    const r=new T.Mesh(new T.TorusGeometry(.027,.008,8,20),M.gold);r.position.set(s*.092,.205,.026);r.rotation.set(.3,s*1.1,0);parts.head.add(r)}
  // --- limbs ---
  for(const S of['L','R']){const s=S=='L'?1:-1;
    // shoulder: four overlapping lames that ride on the upper arm
    add('paul'+S,[0,1,2,3].map(i=>{const k=1-i*.075;return xf(plate([[.105*k,.018,.02],[.092*k,.070*k,.080*k],[.045*k,.124*k,.128*k],[-.015,.140*k,.142*k],[-.045,.140*k,.142*k]],{a0:-1.9,a1:1.9,nu:30,trim:['b'],th:.007}),[s*(.012+i*.012),.03-i*.043,0],[0,s*pi/2,0])}));
    const rim=plate([[.10,.050,.056],[.06,.088,.096],[.03,.098,.106]],{a0:-1.5,a1:1.5,nu:24,trim:['t','b']});xf(rim,[s*.005,.075,0],[0,s*pi/2,s*-.25]);add('rim'+S,[rim]);parts['paul'+S].add(parts['rim'+S]);
    add('uarm'+S,[plate([[-.08,.062,.064],[-.16,.066,.068],[-.25,.058,.060]],{trim:['t','b']})]);under(parts['uarm'+S],.050,.044,.33);
    add('farm'+S,[plate([[.045,.052,.056],[.0,.066,.068],[-.045,.056,.058]],{trim:['t','b']}),
      xf(plate([[.055,.012,.014],[.045,.045,.050],[.0,.075,.066],[-.055,.030,.03]],{a0:-1.4,a1:1.4,nu:20,ridge:.018,trim:['b']}),[0,0,-.012],[0,pi,0]),
      plate([[-.055,.058,.060],[-.12,.064,.066],[-.22,.050,.052],[-.285,.046,.048]],{ridge:.0,trim:['t']}),plate([[-.215,.052,.054],[-.255,.057,.059],[-.295,.064,.066]],{trim:['b']})]);under(parts['farm'+S],.045,.036,.31);
    add('thigh'+S,[plate([[-.05,.098,.100],[-.14,.102,.108],[-.28,.086,.092],[-.39,.072,.078]],{ridge:.014,trim:['b']})]);under(parts['thigh'+S],.085,.062,.48);
    add('shin'+S,[plate([[.075,.066,.074],[.035,.076,.090,.07],[-.01,.080,.098,.07],[-.055,.072,.086,.07]],{a0:-1.9,a1:1.9,ridge:.022,trim:['t','b','s']}),
      xf(plate([[.05,.015,.012],[.03,.045,.022],[-.02,.052,.026],[-.055,.02,.016]],{a0:-1.4,a1:1.4,nu:16,trim:['b','s']}),[s*.078,0,.01],[0,s*1.45,0]),
      plate([[-.05,.070,.078,.076],[-.13,.076,.082,.094],[-.27,.063,.068,.076],[-.40,.056,.062,.060],[-.445,.062,.070,.066]],{ridge:.016,trim:['t','b']})]);under(parts['shin'+S],.062,.04,.45);
    const F=(z,y,r,h,l)=>xf(plate([[0,.012,.012],[-.006,r*.55,l*.5],[-h*.5,r*.95,l*.9],[-h,r,l]],{nu:26,trim:['b'],th:.006,tr:.0045}),[0,y,z]);
    add('foot'+S,[F(-.012,.030,.058,.118,.082),F(.055,.012,.058,.10,.075),F(.105,-.008,.057,.080,.062)]);
    add('toe'+S,[F(.012,-.012+.03,.055,.062,.055),xf(plate([[0,.010,.01],[-.010,.030,.030],[-.032,.048,.080],[-.046,.052,.100]],{nu:26,ridge:.03,trim:['b'],th:.006,tr:.0045}),[0,.004+.0,.045])]);
    // fist, built around the grip (grip runs along y)
    const hd=add('hand'+S,[xf(plate([[.0,.030,.018],[-.012,.040,.026],[-.055,.042,.028],[-.075,.040,.027]],{trim:['b'],tr:.004,th:.005}),[0,0,-.012],[pi/2,0,0])]);
    for(let i=0;i<4;i++){const y=.036-i*.0235,c=new T.CatmullRomCurve3([[.030*s,y,-.012],[.036*s,y,.020],[.018*s,y,.041],[-.012*s,y,.038],[-.030*s,y,.018],[-.026*s,y,-.004]].map(p=>new T.Vector3(...p))),f=new T.Mesh(new T.TubeGeometry(c,18,.0118,8,false),M.steel);f.castShadow=true;hd.add(f)}
    const th=new T.Mesh(new T.CapsuleGeometry(.012,.045,4,8),M.steel);th.position.set(-.024*s,.046,.012);th.rotation.set(.9,0,.5*s);hd.add(th)}
  // --- greatsword: y is the blade, z is the edge ---
  const sw=parts.sword=new T.Group(),bl=1.16,sh=[];
  {const pos=[],idx=[],n=40,prof=[[0,1],[.30,.55],[.34,.30],[0,.24],[-.34,.30],[-.30,.55],[0,-1]];
    const ring=[[0,.5],[.5,.17],[.38,.0],[.5,-.17],[0,-.5],[-.5,-.17],[-.38,0],[-.5,.17]];
    for(let j=0;j<=n;j++){const t=j/n,w=(t<.05?.088+.02*(1-t/.05):.088-.026*t)*(t>.87?Math.pow((1-t)/.13,.72):1)+.0005,h=.0115*(1-.35*t)*(t>.87?.25+.75*(1-t)/.13:1);for(const[a,b]of ring)pos.push(a*2*h,.21+t*bl,b*w)}
    const r=ring.length;for(let j=0;j<n;j++)for(let i=0;i<r;i++){const a=j*r+i,b=j*r+(i+1)%r;idx.push(a,b,a+r,b,b+r,a+r)}let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g=g.toNonIndexed();g.computeVertexNormals();const uv=new Float32Array(g.attributes.position.count*2);for(let i=0;i<uv.length/2;i++){uv[2*i]=g.attributes.position.getZ(i)*4;uv[2*i+1]=g.attributes.position.getY(i)*2}g.setAttribute('uv',new T.BufferAttribute(uv,2));
    const m=new T.Mesh(g,M.blade);m.castShadow=true;sw.add(m)}
  const rune=new T.Mesh(new T.BoxGeometry(.0105,.70,.0075),M.rune);rune.position.y=.62;sw.add(rune);
  const gr=new T.Mesh(new T.CylinderGeometry(.0165,.0155,.40,12),M.leather);gr.castShadow=true;sw.add(gr);
  for(let i=0;i<7;i++){const t=new T.Mesh(new T.TorusGeometry(.0170,.0028,6,14),M.gold);t.rotation.x=pi/2;t.position.y=-.18+i*.06;sw.add(t)}
  const po=new T.Mesh(new T.OctahedronGeometry(.036,1),M.gold);po.position.y=-.225;po.castShadow=true;sw.add(po);
  for(const s of[-1,1]){const c=new T.CatmullRomCurve3([[0,.205,0],[0,.212,.06*s],[0,.232,.125*s],[0,.275,.165*s]].map(p=>new T.Vector3(...p))),g=new T.TubeGeometry(c,16,.014,8,false),m=new T.Mesh(g,M.gold);m.castShadow=true;sw.add(m);const k=new T.Mesh(new T.OctahedronGeometry(.02,0),M.gold);k.position.set(0,.285,.170*s);sw.add(k)}
  const cb=new T.Mesh(new T.BoxGeometry(.040,.042,.062),M.gold);cb.position.y=.208;cb.castShadow=true;sw.add(cb);
  return parts;
}
