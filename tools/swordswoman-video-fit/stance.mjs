// Her resting stance, one whole breath of it at 30 a second, from the scored page's own rules.   node tools/swordswoman-video-fit/stance.mjs out.json
import fs from 'fs'; import { makeRig, LENGTH } from '../../src/swordswoman/pose.js';
const info = JSON.parse(fs.readFileSync('public/swordswoman/her.json')), rig = makeRig(info), out = { bones: info.bones, rest: info.rest, frames: [] }, n = Math.round(LENGTH.stance * 60);
for (let i = 0; i < n; i++) { const P = rig.pose('stance', i / 60); out.frames.push({ pos: info.bones.map((b) => P.pos[b].toArray()), rot: info.bones.map((b) => P.rot[b].toArray()), sword: [...P.sword.pos.toArray(), ...P.sword.rot.toArray()], hands: ['L', 'R'].map((s) => [...P.hands[s].pos.toArray(), ...P.hands[s].rot.toArray()]) }); }
fs.writeFileSync(process.argv[2], JSON.stringify(out));
