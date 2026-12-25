// every part's place on every frame, worked out without drawing: node dev/export.mjs out-folder [attack ...]
import * as T from 'three';import fs from 'fs';import '../src/clock.js';import {build} from '../src/armor.js';import {record} from '../src/tracks.js';
const mk=(m,r)=>new T.MeshStandardMaterial({metalness:m,roughness:r}),M={steel:mk(1,.86),gold:mk(1,.42),blade:mk(1,.55),mail:mk(.8,.6),leather:mk(0,.75),horn:mk(.1,.42),void:mk(0,1),glow:mk(0,1),rune:mk(0,1)};
import {A as PA,B as PB} from '../src/attacks.js';
// SET='A.thrust.3.e=20,...' tries other poses; ALONE=1 leaves the target out
for(const x of(process.env.SET||'').split(',').filter(Boolean)){const[k,v]=x.split('='),[w,n,i,f,j]=k.split('.'),K=(w=='A'?PA:PB)[n].keys[i];if(j==null)K[f]=+v;else K[f][j]=+v}
const[,,dir,...only]=process.argv,C=globalThis.CLOCK;
const shape=W=>Object.fromEntries(W.names.map(n=>{const list=[],root=W.parts[n];root.updateMatrixWorld(true);const inv=root.matrixWorld.clone().invert();root.traverse(m=>{if(!m.isMesh)return;const g=m.geometry.index?m.geometry.toNonIndexed():m.geometry,a=g.attributes.position,X=inv.clone().multiply(m.matrixWorld),v=new T.Vector3(),p=[];
  for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i).applyMatrix4(X);p.push(+v.x.toFixed(5),+v.y.toFixed(5),+v.z.toFixed(5))}list.push({p,metal:m.material.metalness,rough:m.material.roughness})});return[n,list]}));
for(const n of only.length?only:C.order){const A=record('A',n,build(M)),D=process.env.ALONE?null:record('D',n,build(M),A),o={touch:C[n].touch,len:C[n].loop};
  for(const[w,W]of[['A',A],['D',D]]){if(!W)continue;const at=t=>W.names.map(k=>Array.from(W.at(k,t).elements,x=>+x.toFixed(6))),F=Math.round(W.len*60);o[w]={names:W.names,parts:shape(W),frames:Array.from({length:F},(_,i)=>at(i/60)),fine:Array.from({length:61},(_,i)=>at(C[n].touch-.125+i/240))}}
  fs.writeFileSync(`${dir}/${n}.json`,JSON.stringify(o))}
