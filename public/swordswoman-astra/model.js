import * as T from './three.js'
export const v=(...a)=>new T.Vector3(...a), rad=Math.PI/180
export const sat=x=>Math.min(1,Math.max(0,x))
export function smooth(a,b,x){const f=sat((x-a)/(b-a));return f*f*(3-2*f)}
export const rot=(yaw=0,pitch=0,bank=0)=>new T.Quaternion().setFromEuler(new T.Euler(pitch*rad,yaw*rad,bank*rad,'YXZ'))
export const at=(p,q,d)=>d.clone().applyQuaternion(q).add(p)
const asset=name=>new URL('../swordswoman/'+name,import.meta.url)
const request=async name=>{const r=await fetch(asset(name));if(!r.ok)throw Error(name);return r}
const loader=new T.TextureLoader()
function surface(name,ready){
 const [map,normalMap,orm]=['color','normal','orm'].map(k=>{
  let texture
  ready.push(new Promise((resolve,reject)=>{texture=loader.load(asset(name+'-'+k+'.webp').href,()=>resolve(),undefined,reject)}))
  return texture
 })
 map.colorSpace=T.SRGBColorSpace
 for(const t of [map,normalMap,orm]){t.flipY=false;t.anisotropy=4}
 return new T.MeshStandardMaterial({map,normalMap,metalnessMap:orm,roughnessMap:orm,metalness:.62,roughness:.89,side:T.DoubleSide})
}
// Decode only the four geometry streams. Build a fresh influence field on the bind mesh.
function geometry(buffer,m){
 const g=new T.BufferGeometry(),read=([i,n,k])=>new ({u2:Uint16Array,i1:Int8Array,u4:Uint32Array}[k])(buffer,i,n)
 g.setAttribute('position',new T.BufferAttribute(Float32Array.from(read(m.pos),(x,i)=>m.lo[i%3]+m.size[i%3]*x/65535),3))
 g.setAttribute('normal',new T.BufferAttribute(read(m.nor),3,true))
 g.setAttribute('uv',new T.BufferAttribute(read(m.uv),2,true))
 g.setIndex(new T.BufferAttribute(read(m.idx),1))
 return g
}
export const pelvis=v(0,.909,-.016), waist=v(0,1.095,-.012), neck=v(0,1.482,-.012)
export function landmarks(s){
 return {hip:v(.098*s,.89,-.017),knee:v(.116*s,.473,-.021),ankle:v(.138*s,.095,-.046),
 shoulder:v(.173*s,1.374,-.033),elbow:v(.304*s,1.157,-.05),wrist:v(.43*s,.968,-.012)}
}
const bindSides={'-1':landmarks(-1),1:landmarks(1)}
function bodyField(x,y,z){
 const side=x<0?-1:1,a=Math.abs(x),b=bindSides[side]
 if(y<.92){
  const foot=smooth(.177,.087,y),leg=smooth(.55,.405,y)
  return {base:smooth(.762,.916,y),['thigh'+side]:smooth(.916,.762,y)*(1-leg),['shin'+side]:leg-foot,['boot'+side]:foot}
 }
 // The sleeve opens away from the armpit. Keep the hard breastplate in one piece.
 const outer=smooth(.133,.215,a-.18*Math.max(0,1.29-y))
 const arm=y<1.19?+(a>.17+(1.19-y)*.75):outer*smooth(1.477,1.377,y)
 const lower=smooth(-.066,.055,(a-Math.abs(b.elbow.x))*.54+(b.elbow.y-y)*.84)
 const chest=smooth(1.008,1.178,y),collar=smooth(1.407,1.546,y)*smooth(.14,.07,a)
 return {base:(1-chest)*(1-arm),plate:(chest-collar)*(1-arm),face:collar*(1-arm),['upper'+side]:arm*(1-lower),['fore'+side]:arm*lower}
}
function headField(x,y,z){
 const bun=smooth(-.069,-.121,z)*smooth(1.636,1.572,y)*smooth(1.47,1.534,y)
 const face=smooth(1.407,1.493,y)
 return {plate:1-face,face:face-bun,bun}
}
export const rows=14
function cloakField(x,y,z){
 const f=rows*sat((1.385-y)/1.08),i=Math.floor(f)
 const k=smooth(1.407,1.316,y)
 return {plate:1-k,['c'+i]:k*(1+i-f),['c'+(i+1)]:k*(f-i)}
}
function skin(g,mat,field,rig){
 const p=g.attributes.position,ids=[],weights=[],bones=[],names=[]
 function index(name){
  if(!rig[name]){const b=rig[name]=new T.Bone();b.name=name;b.matrixAutoUpdate=false}
  if(!names.includes(name)){names.push(name);bones.push(rig[name])}
  return names.indexOf(name)
 }
 for(let i=0;i<p.count;i++){
  const w=Object.entries(field(p.getX(i),p.getY(i),p.getZ(i))).filter(e=>e[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,4)
  let sum=w.reduce((s,e)=>s+e[1],0)
  for(let j=0;j<4;j++){ids.push(w[j]?index(w[j][0]):0);weights.push(w[j]?w[j][1]/sum:0)}
 }
 g.setAttribute('skinIndex',new T.Uint16BufferAttribute(ids,4))
 g.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4))
 const mesh=new T.SkinnedMesh(g,mat)
 mesh.bind(new T.Skeleton(bones))
 return mesh
}
export async function model(scene){
 const rig={},pieces={},names=['body','head','cloak','fist','sword']
 const ready=[],mats=names.map(n=>surface(n,ready))
 const [meta,buf]=await Promise.all([request('her.json').then(r=>r.json()),request('her.bin').then(r=>r.arrayBuffer()),...ready])

 names.forEach((n,i)=>{
  const g=geometry(buf,meta.parts[n]),field=({body:bodyField,head:headField,cloak:cloakField})[n]
  // Identity weights on rigid parts share one shader with the deforming mesh.
  pieces[n]=skin(g,mats[i],field||(()=>({fixed:1})),rig)
  if(!field)pieces[n].bindMode='detached'
 })
 pieces.left=pieces.fist.clone()
 for(const m of Object.values(pieces)){m.castShadow=true;m.frustumCulled=false;scene.add(m)}
 for(const b of Object.values(rig))scene.add(b)
 return {rig,...pieces}
}
