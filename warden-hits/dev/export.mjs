// the same data check.py takes from the page, worked out here without drawing (no cape): node dev/export.mjs > data.json
import * as T from 'three';import fs from 'fs';import '../src/clock.js';import {build} from '../src/armor.js';import {record,ADV} from '../src/tracks.js';
const mk=(m,r)=>new T.MeshStandardMaterial({metalness:m,roughness:r});
const M={steel:mk(1,.86),gold:mk(1,.42),blade:mk(1,.55),mail:mk(.8,.6),leather:mk(0,.75),horn:mk(.1,.42),void:mk(0,1),glow:mk(0,1),rune:mk(0,1)};
const S=new T.Scene(),W={A:record('A',build(M),S,null,false),D:record('D',build(M),S,null,false)};globalThis.FIGHT=W;
const src=fs.readFileSync(new URL('../check.py',import.meta.url),'utf8').match(/COLLECT = """([\s\S]*?)"""/)[1];
const out=(0,eval)(src)([468,60,[1.490,3.490,5.470]]);out.ADV=ADV;fs.writeFileSync(process.argv[2],JSON.stringify(out));
