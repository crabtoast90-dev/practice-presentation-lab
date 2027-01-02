// Her finished moves for the fight: bodies only, small numbers, one file. Cloak and hair are left out, the page works them out live.   node tools/swordswoman-fight/pack.mjs
import fs from 'fs';
const A = 'public/swordswoman-video-fit/', B = 'public/video-fit-scaling/', OUT = 'public/swordswoman-fight/', NB = 29, N = NB * 7 + 21;
// name: where her body comes from, where the blows were measured (when, where, and where the robot stood)
const LIST = { stance: [A + 'stance'], combo: [B + 'r-combo'], 'combo-1': [A + 'a-combo-1'], 'combo-2': [A + 'a-combo-2'], 'combo-3': [A + 'a-combo-3'], slash: [B + 'r-slash'], cuts: [A + 'u-cuts', B + 'r-cuts'], 'cuts-1': [A + 'a-cuts-1'], thrust: [B + 'c-thrust'], sweep: [B + 'c-sweep'], low: [B + 'c-low'], light: [B + 'h-light'], heavy: [B + 'h-heavy'], fall: [B + 'h-fall'] };
const read = (f) => { const m = JSON.parse(fs.readFileSync(f + '.json')), b = fs.readFileSync(f + '.bin'); return { m, a: new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + m.frames * m.width * 4)), b }; }, parts = [], info = {}; let at = 0;
for (const [name, [f, g]] of Object.entries(LIST)) {
  if (!fs.existsSync(f + '.json')) { console.log('missing', name); continue; } const { m, a, b } = read(f), w = m.width, o = new Int16Array(m.frames * N), h = g ? read(g) : { m, a }; for (let i = 0; i < m.frames; i++) for (let k = 0; k < N; k++) { const q = k < NB * 3 || (k >= NB * 7 && (k - NB * 7) % 7 < 3); o[i * N + k] = Math.round(a[i * w + k] * (q ? 5000 : 32000)); }
  const hits = (h.m.hits ?? []).filter((x) => x.kind !== 'land').map((x) => { const i = Math.max(0, Math.round(x.t * 60) - 1) * h.m.width + N; return { t: +x.t.toFixed(4), kind: x.kind, at: x.at, dir: x.dir, robot: [h.a[i], h.a[i + 2]].map((v) => +v.toFixed(3)) }; });
  info[name] = { at, frames: m.frames, hits, stops: m.stops }; parts.push(Buffer.from(o.buffer)); at += o.length;
  if (name === 'stance') { const c = new Int16Array(b.buffer.slice(b.byteOffset + m.frames * w * 4, b.byteOffset + m.frames * w * 4 + m.cloth * 14)); info.cloak = Array.from({ length: m.cloth }, (_, i) => [0, 1, 2].map((k) => c[i * 7 + k] / 5000)).flat(); }
}
fs.mkdirSync(OUT, { recursive: true }); fs.writeFileSync(OUT + 'moves.bin', Buffer.concat(parts)); fs.writeFileSync(OUT + 'moves.json', JSON.stringify(info)); console.log(Object.keys(info).join(' '), (at * 2 / 1024 | 0) + ' KB');
