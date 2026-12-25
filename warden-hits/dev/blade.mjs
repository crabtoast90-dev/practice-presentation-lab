// prints where the attacker's real (physics) blade is around each hit
import * as T from 'three';import {Rig,comboPose,guardPose,toWorld,sm} from '../src/rig.js';import {CUTS} from '../src/moves.js';
const names=['hips','spine','chest','head','sword','belt','tasL','tasR','tasBL','tasBR',...['paul','rim','uarm','farm','hand','thigh','shin','foot','toe'].flatMap(n=>[n+'L',n+'R'])];
const P={};for(const n of names)P[n]=new T.Object3D();const S=new T.Scene();const rig=new Rig(P,S);let id=0,root=[0,0,0];rig.apply(toWorld(guardPose(0),root),root,0);
const H=1/120;for(let i=1;i<=936;i++){const t=i*H;id=t;const o=toWorld(comboPose(t,id),root);o.kw=sm(0,.35,t)*(1-sm(CUTS.len-.45,CUTS.len-.05,t));o.floor=t>CUTS.im-.25&&t<CUTS.im+.45?-.02:.02;const J=rig.apply(o,root,H);
 for(const h of[1.49,3.49,5.47])if(t>h-.14&&t<h+.16){const e=P.sword.matrix.elements,g=[12,13,14].map(k=>e[k].toFixed(2)),tip=[J.tip.x,J.tip.y,J.tip.z].map(x=>x.toFixed(2)),b=[4,5,6].map(k=>(e[k-4+4]*.21+e[k+8]).toFixed(2));console.log(t.toFixed(3),'grip',g.join(' '),'tip',tip.join(' '),i%2?'':'*')}}
