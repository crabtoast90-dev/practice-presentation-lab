// do the two blades pass through each other? smallest gap between them, frame by frame: node dev/swords.mjs
import * as T from 'three';import '../src/clock.js';import {build} from '../src/armor.js';import {record} from '../src/tracks.js';
const mk=()=>new T.MeshStandardMaterial(),M=Object.fromEntries('steel gold blade mail leather horn void glow rune'.split(' ').map(k=>[k,mk()])),S=new T.Scene(),A=record('A',build(M),S,null,false),D=record('D',build(M),S,null,false);
const seg=(W,t)=>[0,1.37].map(y=>new T.Vector3(0,y,0).applyMatrix4(W.at('sword',t)));let last=0;
for(let n=0;n<468;n+=.5){const[a,b]=seg(A,n/60),[c,d]=seg(D,n/60);let m=9,pu,pw;for(let i=0;i<=60;i++){const p=a.clone().lerp(b,i/60),e=d.clone().sub(c),w=Math.min(1,Math.max(0,p.clone().sub(c).dot(e)/e.lengthSq())),q=p.distanceTo(c.clone().addScaledVector(e,w));if(q<m){m=q;pu=i/60;pw=w}}
 // which side one line passes the other: a flip while they are close means they went through each other
 const s=Math.sign(b.clone().sub(a).cross(d.clone().sub(c)).dot(c.clone().sub(a))),flip=last&&s!=last&&m<.15;last=s;if(m<.05||flip)console.log(n,(m*100).toFixed(1)+' cm','along his',pu.toFixed(2),'along mine',pw.toFixed(2),flip?'CROSSES':'')}
