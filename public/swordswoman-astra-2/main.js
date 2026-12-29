import {stage} from './stage.js'
import {length} from './score.js'
import {smooth} from './model.js'
const $=id=>document.getElementById(id)
async function start(){
 const {render}=await stage(document.querySelector('canvas'))
 const seek=$('seek'),toggle=$('toggle'),output=document.querySelector('output')
 let custom=false,move='heavy',camera='iso',frame=0,playing=false,slow=false,idle=true,time=0,last=performance.now()
 const pressed=(id,b)=>$(id).setAttribute('aria-pressed',b)
 function update(){
  toggle.innerHTML='<svg viewBox="0 0 24 24"><path d="'+(playing?'M5 3h5v18H5zM14 3h5v18h-5z':'M5 2v20L21 12z')+'"/></svg>'
  toggle.setAttribute('aria-label',playing?'Pause':idle?'Play '+$(move).textContent:'Resume')
  for(const m of ['heavy','pair'])$(m).classList.toggle('active',!idle&&move===m)
  seek.max=length(move)
  pressed('slow',slow);pressed('iso',camera==='iso');pressed('close',camera==='close')
 }
 for(const m of ['heavy','pair'])$(m).onclick=()=>{
  move=m;frame=0;playing=true;idle=false;update()
 }
 for(const c of ['iso','close'])$(c).onclick=()=>{camera=c;update()}
 $('body').onclick=()=>{
  custom=!custom
  pressed('body',custom)
  $('body').textContent=custom?'Code model':'Generated model'
 }
 $('slow').onclick=()=>{slow=!slow;update()}
 toggle.onclick=()=>{if(frame>=length(move))frame=0;playing=!playing;idle=false;update()}
 seek.oninput=()=>{playing=false;idle=false;frame=+seek.value;update()}
 document.addEventListener('keydown',e=>{
  if(e.code==='Space'&&e.target===document.body){e.preventDefault();toggle.click()}
 })
 function tick(now){
  const dt=Math.min(.08,(now-last)/1000)*(slow?.25:1);last=now
  if(playing||idle)time+=dt
  if(playing){
   frame+=24*dt
   if(frame>=length(move)){frame=length(move);idle=true;playing=false;update()}
  }
  const breath=Math.sin(time*1.77)*(1-smooth(0,6,frame)+smooth(length(move)-7,length(move),frame))
  render(move,frame,camera,breath,custom)
  seek.value=frame
  output.textContent=idle?'Guard':(frame/24).toFixed(2)+' s'
  requestAnimationFrame(tick)
 }
 update();tick(last)
 $('status').hidden=true;document.querySelector('footer').hidden=false
}
start().catch(e=>{console.error(e);$('status').textContent='Could not load the scene. Check WebGL 2 and reload.'})
