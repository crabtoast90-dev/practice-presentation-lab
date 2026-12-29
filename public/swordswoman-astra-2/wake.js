import * as T from './three.js'
import {pose} from './score.js'
import {v,at,smooth} from './model.js'
// A short shutter trace on the two fast beats, as in the combo footage.
// Sample the actual edge. The bright rim fades first at the guard.
export function wake(scene){
 const n=16,m=7,g=new T.BufferGeometry(),idx=[],col=[],pos=new T.Float32BufferAttribute(new Float32Array(n*m*3),3)
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){
  const k=i*m+j,t=j/(m-1),a=(1-i/(n-1))**1.6*(.07*t+.12*t*t+(j===m-1?.24:0))
  col.push(a*.86,a*.91,a)
  if(i*j)idx.push(k-m-1,k-m,k,k-m-1,k,k-1)
 }
 g.setAttribute('position',pos);g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(idx)
 const mat=new T.MeshBasicMaterial({vertexColors:true,transparent:true,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false})
 mat.forceSinglePass=true
 const mesh=new T.Mesh(g,mat);mesh.frustumCulled=false;scene.add(mesh)
 return (move,f)=>{
  const fade=smooth(13,15,f)-smooth(17,20,f)+smooth(41,44,f)-smooth(46,49,f)
  mesh.visible=move==='pair'&&fade>0
  if(!mesh.visible)return
  mat.opacity=.39*fade
  for(let i=0;i<n;i++){
   const {grip,blade}=pose(move,f-i*1.65/(n-1))
   for(let j=0;j<m;j++){
    const p=at(grip,blade,v(0,.22+.88*j/(m-1),0))
    pos.setXYZ(i*m+j,p.x,p.y,p.z)
   }
  }
  pos.needsUpdate=true
 }
}
