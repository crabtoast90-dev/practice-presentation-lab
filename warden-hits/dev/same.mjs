// proof that the attacker is the kit's own Hollow Warden: his rig and moves from the kit against the ones used here, 7.8 s, every part
// first: cp <kit>/{rig,moves,weight}.js dev/tmp-orig/
import * as T from 'three';import * as R0 from './tmp-orig/rig.js';import * as R1 from '../src/rig.js';import {CUTS as C0} from './tmp-orig/moves.js';import {CUTS as C1} from '../src/moves.js';
const names=['hips','spine','chest','head','sword','tasL','tasR','tasBL','tasBR',...['paul','uarm','farm','hand','thigh','shin','foot','toe'].flatMap(n=>[n+'L',n+'R'])];
const run=(R,C)=>{const P=Object.fromEntries(names.map(n=>[n,new T.Object3D()])),rig=new R.Rig(P,new T.Scene()),root=[0,0,.25],out=[];rig.apply(R.toWorld(R.guardPose(0),root),root,0);
 for(let i=1;i<=936;i++){const t=i/120,o=R.toWorld(R.comboPose(t,t),root);o.kw=R.sm(0,.35,t)*(1-R.sm(C.len-.45,C.len-.05,t));o.floor=t>C.im-.25&&t<C.im+.45?-.02:.02;rig.apply(o,root,1/120);for(const n of names)out.push(...P[n].matrix.elements)}return out};
const a=run(R0,C0),b=run(R1,C1);console.log('numbers compared:',a.length,' largest difference:',a.reduce((m,x,i)=>Math.max(m,Math.abs(x-b[i])),0));
