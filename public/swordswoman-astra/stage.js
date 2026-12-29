import * as T from './three.js'
import {v,rad,model} from './model.js'
import {animate} from './rig.js'
import {forge} from './forged.js'
import {wake} from './wake.js'
export async function stage(canvas){
 const scene=new T.Scene(),actor=model(scene)
 function viewport(){
  const w=canvas.clientWidth,h=canvas.clientHeight
  const density=Math.min(window.devicePixelRatio,1.8,Math.sqrt(2000000/(w*h)))
  return [Math.round(w*density),Math.round(h*density)]
 }
 const [width,height]=viewport()
 canvas.width=width;canvas.height=height
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'})
 renderer.setClearColor(0x11141a)
 renderer.toneMapping=T.ACESFilmicToneMapping
 renderer.toneMappingExposure=1.12
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFShadowMap
 const iso=new T.OrthographicCamera(),close=new T.PerspectiveCamera(31,1,.1,50)
 function light(c,p,x,y,z){
  const l=new T.DirectionalLight(c,p)
  l.position.set(x,y,z);scene.add(l);return l
 }
 scene.add(new T.HemisphereLight(0xdfe9ff,0xc9a18a,1.14))
 const key=light(0xffe5c4,2.55,-3,5,4)
 key.castShadow=true
 key.shadow.mapSize.set(1024,1024)
 Object.assign(key.shadow.camera,{left:-2.3,right:2.3,top:2.6,bottom:-1.9,near:1,far:12})
 key.shadow.normalBias=.008;key.shadow.bias=-.00028;key.shadow.radius=3
 light(0xd4e6ff,3.1,1,2,-3)
 light(0xffefd8,.92,4,1,2)
 const tex=document.createElement('canvas');tex.width=tex.height=512
 const ctx=tex.getContext('2d')
 function glow(stops){
  const g=ctx.createRadialGradient(256,256,0,256,256,256)
  for(const [r,c] of stops)g.addColorStop(r,c)
  ctx.fillStyle=g;ctx.fillRect(0,0,512,512)
  const t=new T.CanvasTexture(tex.cloneNode());t.image.getContext('2d').drawImage(tex,0,0);t.colorSpace=T.SRGBColorSpace;return t
 }
 function plane(size,mat){
  const m=new T.Mesh(new T.PlaneGeometry(size,size),mat)
  m.rotation.x=-Math.PI/2;scene.add(m);return m
 }
 const floor=plane(60,new T.MeshBasicMaterial({map:glow([[0,'#444950'],[.053,'#333840'],[.14,'#1c2028'],[.28,'#11141a'],[1,'#11141a']]),toneMapped:false}))
 floor.position.y=-.004
 const shadow=plane(12,new T.ShadowMaterial({opacity:.46}))
 shadow.receiveShadow=true
 const shade=glow([[0,'#ffffff'],[.37,'#bcbcbc'],[1,'#000']])
 const contacts=[0,1,2].map(()=>plane(1,new T.MeshBasicMaterial({color:0x000000,alphaMap:shade,transparent:true,depthWrite:false})))
 const trace=wake(scene)
 const woman=await actor
 function resize(){
  const [w,h]=viewport(),a=w/h
  if(canvas.width!==w||canvas.height!==h)renderer.setSize(w,h,false)
  const span=Math.max(3.28,4.25/a)
  Object.assign(iso,{left:-span*a/2,right:span*a/2,top:span/2,bottom:-span/2,near:.1,far:40})
  iso.position.copy(v(.04,.91,.4)).add(v(5.2,5.3,2.97));iso.lookAt(.04,.91,.4)
  close.aspect=a;close.fov=2*Math.atan(Math.max(1.49,2.21/a)/4.45)/rad
  close.position.set(4.18,1.03,2.05);close.lookAt(.01,1.175,.35)
  iso.updateProjectionMatrix();close.updateProjectionMatrix()
 }
 resize();window.addEventListener('resize',resize)
 let second
 function render(move,f,cam,breath=0,custom=false){
  if(custom&&!second)second=forge(woman,scene)
  if(second){
   second.figure.visible=custom
   for(const m of Object.values(woman))if(m.isMesh)m.visible=!custom
  }
  const feet=animate(woman,move,f,breath)
  if(custom)second.sync()
  trace(move,f)
  contacts.forEach((o,i)=>{
   const p=feet[i]||feet[0].clone().lerp(feet[1],.5)
   o.position.set(p.x,.001,p.z)
   o.scale.setScalar(i===2?1.22:.44)
   o.material.opacity=i===2?.34:.93*Math.max(0,1-p.y*6)
  })
  renderer.render(scene,cam==='iso'?iso:close)
 }
 return {render,scene,woman,iso,close,renderer}
}
