// how near the defender's blade comes to the attacker's body: node dev/tip.mjs
import * as T from 'three';import '../src/clock.js';import {build} from '../src/armor.js';import {record} from '../src/tracks.js';
const mk=()=>new T.MeshStandardMaterial(),M=Object.fromEntries('steel gold blade mail leather horn void glow rune'.split(' ').map(k=>[k,mk()])),S=new T.Scene(),PA=build(M),A=record('A',PA,S,null,false),D=record('D',build(M),S,null,false),R=new T.Raycaster();
for(let n=0;n<468;n++){const t=n/60,a=new T.Vector3(0,.1,0).applyMatrix4(D.at('sword',t)),b=new T.Vector3(0,1.37,0).applyMatrix4(D.at('sword',t));A.show(t);S.updateMatrixWorld(true);for(const k in PA){PA[k].matrixWorld?.copy(PA[k].matrix);}
 const d=b.clone().sub(a),L=d.length();R.set(a,d.normalize());R.far=L;const hit=[];for(const k of A.names){if(k=='sword')continue;PA[k].updateMatrixWorld(true);if(R.intersectObject(PA[k],true).length)hit.push(k)}
 const h=new T.Vector3(0,.1,0).applyMatrix4(A.at('head',t)),q=h.distanceTo(b);if(hit.length)console.log(n,'through',hit.join(),'tip to head',q.toFixed(2))}
