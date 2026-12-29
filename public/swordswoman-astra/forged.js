import * as T from './three.js'
import {v,landmarks,rows,smooth} from './model.js'

// A second figure drawn from cross-sections, with separate plates on the same pivots.
// All coordinates are in bind space, except sword and glove details in grip space.
const steel=0x536070,bright=0x9ca6ac,edge=0xc6aa74,brass=0xb58246,dark=0x242734,
 hide=0x392928,strap=0x60392a,lining=0x421a21,mantle=0x932e26,red=0xb9412c,
 skin=0xc3876d,flax=0xb78a55,gold=0xe2bd7b,shade=0x392621
const tau=Math.PI*2
export function forge(actor,scene){
 const figure=new T.Group(),links=[],bones=[],names=[]
 scene.add(figure)
 const groups=[[],[],[]],points=[],colors=[],weights=[],indices=[]
 let pivot='base',finish=0
 function bone(name){
  if(!names.includes(name)){
   const b=new T.Bone();b.matrixAutoUpdate=false;figure.add(b)
   names.push(name);bones.push(b)
   links.push([b,actor.rig[name]||actor[name]])
  }
  return names.indexOf(name)
 }
 function attach(name,metal=0){pivot=name;finish=metal}
 function point(p,color,level=1){
  const n=points.length/3
  points.push(...p.toArray())
  colors.push(...new T.Color(color).multiplyScalar(level).toArray())
  if(typeof pivot==='string'){
   indices.push(bone(pivot),0,0,0);weights.push(1,0,0,0)
  }else{
   const [a,b,t]=pivot(p)
   indices.push(bone(a),bone(b),0,0);weights.push(1-t,t,0,0)
  }
  return n
 }
 function quad(a,b,c,d){groups[finish].push(a,b,c,a,c,d)}
 // Closed oval sections, running bottom to top, looking down the local axis.
 function form(color,rings,count=16,origin=v(),q=new T.Quaternion(),shape){
  let first
  rings.forEach(([y,rx,rz=rx,z=0,x=0,level=1],i)=>{
   for(let j=0;j<count;j++){
    const t=tau*j/count,p=v(x+rx*Math.sin(t),y,z+rz*Math.cos(t))
    shape?.(p,t,i)
    const id=point(p.applyQuaternion(q).add(origin),color,level*(.93+.07*Math.cos(t)))
    if(!j&&!i)first=id
    if(i){
     const next=j===count-1?id-count+1:id+1
     quad(id-count,next-count,next,id)
    }
   }
  })
  const end=first+(rings.length-1)*count
  for(let j=1;j<count-1;j++)groups[finish].push(first,first+j+1,first+j,end,end+j,end+j+1)
 }
 function oval(c,x,y,z,a,b,d,n=12){
  const rings=[]
  for(let i=0;i<=8;i++){const t=(i/8-.5)*3.134;rings.push([y+b*Math.sin(t),a*Math.cos(t),d*Math.cos(t),z,x])}
  form(c,rings,n)
 }
 function shaft(c,a,b,r,d=r,n=10){
  form(c,[[0,r],[a.distanceTo(b),d]],n,a,new T.Quaternion().setFromUnitVectors(v(0,1,0),b.clone().sub(a).normalize()))
 }
 function line(c,p,r,n=7){
  for(let i=1;i<p.length;i++)shaft(c,v(...p[i-1]),v(...p[i]),r[i-1],r[i],n)
 }
 function band(c,y,w,a,d,z=0){form(c,[[y-w/2,a,d,z],[y+w/2,a,d,z]],24)}
 attach('base')
 form(dark,[[.783,.15,.105],[.895,.179,.13],[1.054,.13,.104]])
 attach('plate')
 form(dark,[[1.016,.133,.101],[1.19,.144,.105],[1.365,.198,.11],[1.423,.111,.082]])
 attach('plate',1)
 form(steel,[[1.05,.136,.116],[1.125,.133,.115],[1.212,.152,.137,.008],[1.284,.176,.155,.013],[1.323,.18,.142,.009],[1.398,.148,.104],[1.42,.098,.082]],24,v(),undefined,(p,t)=>{p.z+=.012*Math.pow(Math.max(0,Math.cos(t)),32)})
 line(bright,[[0,1.067,.129],[0,1.21,.158],[0,1.284,.182],[0,1.33,.162],[0,1.4,.119]],[.002,.003,.004,.003,.002])
 attach('base',1)
 for(let j=0;j<4;j++){
  const y=.918+.048*j,a=.19-j*.014,d=.151-j*.01
  form(j%2?steel:0x465262,[[y,a,d],[y+.012,a,d],[y+.069,a-.021,d-.013]],24)
  band(j===0?edge:bright,y+.005,.007,a+.001,d+.002)
 }
 attach('base')
 band(hide,1.018,.052,.166,.137)
 band(strap,1.024,.027,.168,.14)
 attach('base',1)
 for(let s of [-1,1]){
  shaft(brass,v(s*.034,1,.14),v(s*.034,1.046,.14),.006)
  shaft(edge,v(-.034,1.023+s*.023,.14),v(.034,1.023+s*.023,.14),.005)
  for(let i=1;i<4;i++)oval(brass,s*.169*Math.sin(i*.4),1.02,.142*Math.cos(i*.4),.006,.006,.006,7)
 }
 for(let s of [-1,1]){
  const {shoulder,elbow,wrist,hip,knee,ankle}=landmarks(s)
  function limb(c,a,b,rings,n=16){
   const axis=b.clone().sub(a)
   form(c,rings.map(([f,r,d])=>[axis.length()*f,r,d]),n,a,new T.Quaternion().setFromUnitVectors(v(0,1,0),axis.normalize()))
  }
  attach('thigh'+s)
  limb(0x332a2b,hip,knee,[[-.16,.072],[0,.09,.109],[.27,.097,.1],[.55,.084,.086],[.76,.068],[.84,.075],[.88,.065],[.93,.068],[1.02,.057]])
  attach('thigh'+s,1)
  limb(steel,hip,knee,[[.01,.111,.13],[.24,.11,.124],[.265,.113,.125]])
  limb(brass,hip,knee,[[.256,.114,.127],[.27,.115,.128]])
  // Leather tassets hang over the outside of each thigh.
  attach('thigh'+s)
  for(let j=0;j<3;j++){
   let theta=(j-1)*.55+s*.63
   const loc=hip.clone().lerp(knee,.13),axis=knee.clone().sub(hip).normalize()
   const q=new T.Quaternion().setFromUnitVectors(v(0,1,0),axis).multiply(new T.Quaternion().setFromAxisAngle(v(0,1,0),theta))
   form(j===1?strap:hide,[[0,.031,.012,.126],[.097,.033,.01,.109],[.132,.028,.009,.099]],10,loc,q)
   const pin=v(0,.014,.138).applyQuaternion(q).add(loc)
   oval(brass,pin.x,pin.y,pin.z,.005,.005,.005,7)
  }
  attach('shin'+s)
  oval(hide,knee.x,knee.y,knee.z,.068,.07,.07)
  limb(hide,knee,ankle,[[0,.066],[.2,.072],[.39,.067],[.77,.047],[1.08,.054]])
  attach('shin'+s,1)
  limb(steel,knee,ankle,[[.05,.072],[.21,.074],[.36,.07],[.77,.052],[.88,.055]])
  oval(steel,knee.x,knee.y,knee.z+.035,.072,.081,.058)
  oval(brass,knee.x+s*.07,knee.y,knee.z+.035,.008,.014,.014)
  for(const f of [.13,.75,.865])limb(f===.75?dark:edge,knee,ankle,[[f,.076-.023*f],[f+.022,.076-.023*f]])
  attach('boot'+s)
  const a=ankle.x
  form(hide,[[.012,.061,.129,.019,a],[.049,.062,.13,.018,a],[.074,.059,.106,0,a],[.098,.053,.074,-.027,a],[.145,.049,.059,-.041,a]])
  form(0x211c1c,[[0,.062,.131,.018,a],[.02,.064,.133,.018,a]])
  form(strap,[[.074,.061,.092,-.014,a],[.1,.061,.086,-.017,a]])
  attach('boot'+s,1)
  oval(steel,a,.047,.091,.054,.027,.062)
  attach('upper'+s)
  limb(dark,shoulder,elbow,[[-.17,.068],[.08,.078],[.48,.069],[.77,.06],[.86,.065],[1,.054]])
  attach('upper'+s,1)
  for(let i=2;i>=0;i--){
   let f=.27*i,r=.091-i*.009
   limb(steel,shoulder,elbow,[[f-.16,r-.022],[f,r],[f+.21,r+.001]])
   limb(i===0?edge:bright,shoulder,elbow,[[f+.18,r+.003],[f+.218,r+.003]])
  }
  oval(steel,shoulder.x,shoulder.y,shoulder.z,.094,.089,.093)
  for(let k=0;k<3;k++){
   const point=shoulder.clone().lerp(elbow,.12+k*.225).add(v(s*(.081-.007*k),.037,.02))
   oval(brass,point.x,point.y,point.z,.009,.009,.009,8)
  }
  attach('fore'+s)
  oval(dark,elbow.x,elbow.y,elbow.z,.063,.064,.065)
  limb(hide,elbow,wrist,[[0,.053],[.22,.057],[.71,.043],[1.08,.039]])
  attach('fore'+s,1)
  limb(steel,elbow,wrist,[[.13,.067],[.24,.064],[.8,.044],[.93,.047]])
  for(const [f,r] of [[.13,.069],[.86,.048]])limb(edge,elbow,wrist,[[f,r],[f+.04,r]])
  attach(s<0?'fist':'left')
  oval(hide,.018,0,0,.048,.054,.045)
  for(let j=0;j<4;j++)oval(0x52372e,-.013,.032-.022*j,.012,.029,.013,.035)
  shaft(strap,v(.022,.035,.029),v(-.027,.013,.039),.017,.014)
  oval(hide,.061,-.021,0,.044,.046,.041)
  shaft(hide,v(.045,-.011,0),v(.069,-.045,0),.043,.038)
 }
 // Folded wool, narrowing into a raised collar.
 attach('plate')
 form(mantle,[[1.374,.19,.136],[1.405,.219,.147],[1.447,.142,.116],[1.495,.098,.095]],28,v(),undefined,(p,t)=>{p.y-=.067*Math.max(0,Math.cos(t))**3;p.z+=.041*Math.max(0,Math.cos(t))})
 form(red,[[1.415,.156,.134],[1.436,.151,.123],[1.47,.11,.108],[1.497,.093,.099]],24,v(),undefined,(p,t)=>{p.y-=.03*Math.sin(2*t);p.z+=.017*Math.cos(t)})
 attach('plate',1)
 for(let s of [-1,1])oval(edge,s*.133,1.406,.107,.026,.026,.012)
 attach(p=>{const x=rows*Math.max(0,Math.min(1,(1.385-p.y)/1.08)),j=Math.floor(x);return j?['c'+j,'c'+Math.min(rows,j+1),x-j]:['plate','c1',smooth(1.404,1.31,p.y)]})
 const cols=40
 for(let i=0;i<=42;i++)for(let j=0;j<=cols;j++){
  const u=i/42,t=j/cols*2-1,w=Math.sin(t*15+.6*u)
  const id=point(v(t*(.176+.172*u),1.461-u*1.144+.041*t*t*u+.012*w*u,-.177-.029*w*(.3+u)-.017*u+.034*t*t+.081*Math.exp(-u*14)),i===41||j===1||j===39?0xb96a39:mantle,.8+.21*w)
  if(i*j)quad(id-cols-2,id-1,id,id-cols-1)
 }
 attach('plate')
 oval(dark,0,1.467,0,.066,.108,.068)
 attach('face',2)
 form(skin,[[1.484,.024,.037,.054],[1.494,.046,.062,.039],[1.531,.069,.084,.021],[1.568,.083,.089,.017],[1.609,.086,.092,.009],[1.663,.083,.089,.005],[1.703,.063,.071],[1.728,.029,.038]],24)
 form(0xca8c6e,[[1.54,.013,.01,.104],[1.551,.016,.014,.114],[1.566,.011,.012,.109],[1.611,.008,.009,.093]],10)
 for(let s of [-1,1]){
  oval(skin,s*.083,1.566,.001,.016,.027,.018)
  oval(0x885542,s*.036,1.589,.097,.024,.011,.006)
  oval(0xd8bd9b,s*.035,1.588,.099,.017,.004,.003)
  oval(0x302c27,s*.032,1.588,.102,.005,.005,.003)
  line(shade,[[s*.012,1.601,.103],[s*.046,1.61,.094],[s*.064,1.606,.078]],[.004,.005,.001])
  oval(brass,s*.086,1.539,.008,.006,.008,.006)
 }
 line(0x833f38,[[-.025,1.517,.101],[0,1.519,.111],[.025,1.517,.101]],[.001,.004,.001])
 oval(0xaf6155,0,1.513,.107,.015,.004,.004)
 form(0x9a7044,[[1.53,.081,.093],[1.585,.094,.111],[1.635,.097,.109],[1.676,.091,.097],[1.717,.068,.077],[1.738,.021,.035]],32,v(),undefined,(p,t,i)=>{
  p.y+=Math.max(0,Math.cos(t))**2*.126*(1-i/5)
  p.z-=.012
 })
 for(let j=-6;j<=6;j++){
  const t=j/6
  line(j%2?0xc49b60:0xaa7c48,[[t*.084,1.663-.061*t*t,.099-.065*t*t],[t*.091,1.714-.074*t*t,.053-.032*t*t],[t*.093,1.734-.075*t*t,-.012],[t*.079,1.697-.064*t*t,-.086+.024*t*t],[t*.039,1.601,-.116]],[.004,.011,.013,.016,.008])
 }
 attach('bun',2)
 oval(0x967047,0,1.569,-.112,.067,.057,.058)
 for(let j=-2;j<=2;j++)oval(flax,j*.021,1.565,-.127,.021,.054-.003*j*j,.048-.003*j*j)
 // A narrow fuller, a brass-bound quillon, and a leather wrap.
 attach('sword',1)
 form(bright,[[.14,.033,.009],[.22,.034,.01],[.95,.021,.007],[1.1,.0005,.001]],4)
 form(steel,[[.17,.009,.011],[.94,.004,.008],[1.018,.001,.004]],6)
 shaft(brass,v(-.157,.14,0),v(.157,.14,0),.015,.015,8)
 for(let s of [-1,1])oval(edge,s*.151,.14,0,.014,.022,.015)
 oval(edge,0,.14,0,.031,.027,.021)
 shaft(hide,v(0,-.175,0),v(0,.13,0),.016)
 oval(brass,0,-.183,0,.029,.033,.029)
 const geo=new T.BufferGeometry()
 for(const [name,arr,n] of [['position',points,3],['color',colors,3],['skinWeight',weights,4]])geo.setAttribute(name,new T.Float32BufferAttribute(arr,n))
 geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(indices,4))
 geo.setIndex(groups.flat());geo.computeVertexNormals()
 let start=0
 groups.forEach((g,i)=>{geo.addGroup(start,g.length,i);start+=g.length})
 const materials=[[.08,.76],[.66,.39],[0,.63]].map(([metalness,roughness])=>new T.MeshStandardMaterial({metalness,roughness,vertexColors:true,side:T.DoubleSide}))
 const mesh=new T.SkinnedMesh(geo,materials)
 mesh.bind(new T.Skeleton(bones));mesh.castShadow=true;mesh.frustumCulled=false;figure.add(mesh)
 return {figure,sync(){
  for(const [b,source] of links){
   if(source.matrixAutoUpdate)source.updateMatrix()
   b.matrix.copy(source.matrix);b.matrixWorldNeedsUpdate=true
  }
 }}
}
