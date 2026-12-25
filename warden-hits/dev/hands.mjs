// how far each hand is turned round its forearm and how fast it turns, frame by frame: node dev/hands.mjs from to
import * as T from 'three';import '../src/clock.js';import {build} from '../src/armor.js';import {record} from '../src/tracks.js';
const mk=()=>new T.MeshStandardMaterial(),M=Object.fromEntries('steel gold blade mail leather horn void glow rune'.split(' ').map(k=>[k,mk()])),S=new T.Scene(),W={A:record('A',build(M),S,null,false),D:record('D',build(M),S,null,false)};
const q=(w,n,t)=>new T.Quaternion().setFromRotationMatrix(W[w].at(n,t)),deg=180/Math.PI;
for(const w of['A','D'])for(const s of['L','R']){let top=[];for(let n=+process.argv[2];n<=+process.argv[3];n++){const r=t=>q(w,'farm'+s,t).invert().multiply(q(w,'hand'+s,t)),g=t=>q(w,'sword',t).invert().multiply(q(w,'hand'+s,t));top.push([n,r(n/60).angleTo(r((n-1)/60))*deg,g(n/60).angleTo(g((n-1)/60))*deg,q(w,'farm'+s,n/60).angleTo(q(w,'farm'+s,(n-1)/60))*deg])}
 const f=i=>top.slice().sort((a,b)=>b[i]-a[i]).slice(0,4).map(x=>x[0]+':'+x[i].toFixed(0)).join(' ');console.log(w,s,'wrist turn/frame',f(1),'| hand on grip',f(2),'| forearm',f(3))}
