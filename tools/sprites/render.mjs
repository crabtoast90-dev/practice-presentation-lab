// node tools/sprites/render.mjs <unit.json> <out-dir> [--kit=/path/to/game-kit/assets]
// Renders every frame listed in the unit file; writes <anim>-<n>-{c,n,i}.png and frames.json.
import { createServer } from 'vite';
import { chromium } from 'playwright-core';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const [, , unitFile, out] = process.argv;
const KIT = process.argv.find((a) => a.startsWith('--kit='))?.slice(6) || '/home/user/KellyNToast1/game-kit/assets';
const only = process.argv.find((a) => a.startsWith('--only='))?.slice(7).split(',');
const unit = JSON.parse(readFileSync(unitFile)); mkdirSync(out, { recursive: true });
const server = await createServer({ configFile: false, root: process.cwd(), server: { port: 4500, strictPort: false, fs: { allow: ['/'] } }, logLevel: 'error' }); await server.listen();
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage(); p.on('pageerror', (e) => console.log('ERR', e.message)); p.on('console', (m) => m.type() === 'error' && console.log(m.text()));
await p.addInitScript((k) => { window.__KIT = k; }, KIT);
await p.goto(server.resolvedUrls.local[0] + 'tools/sprites/render.html'); await p.waitForFunction(() => window.__ready);
const info = await p.evaluate((s) => window.setup(s), unit); if (process.argv.includes('--info')) console.log(JSON.stringify(info, null, 1));
const meta = { size: unit.size || 1024, ground: await p.evaluate(() => window.ground()), names: info.names, cloth: unit.cloth || {}, tint: unit.tint || [], anims: {} };
const lerpF = (a, b, k) => ({ ...b, turn: (a.turn || 0) * (1 - k) + (b.turn || 0) * k, move: [0, 1, 2].map((i) => (a.move?.[i] || 0) * (1 - k) + (b.move?.[i] || 0) * k),
  mix: b.mix.length === 1 && a.mix.length === 1 && a.mix[0][0] === b.mix[0][0] ? [[b.mix[0][0], a.mix[0][1] * (1 - k) + b.mix[0][1] * k]] : b.mix });
for (const [name, a] of Object.entries(unit.anims)) {
  meta.anims[name] = { loop: !!a.loop, hit: a.hit, frames: [] };
  for (let i = 0; i < a.frames.length; i++) {
    const f = a.frames[i], trail = [];
    if (f.smear) { const prev = f.from !== undefined ? { ...f, mix: [[f.mix[0][0], f.from]] } : a.frames[i - 1]; for (let k = 0; k <= 16; k++) trail.push(await p.evaluate((q) => window.tip(q), lerpF(prev, f, k / 16))); }
    if (!only || only.includes(name)) { const im = await p.evaluate((q) => window.shoot(q), f);
      im.forEach((d, k) => writeFileSync(`${out}/${name}-${i}-${'cni'[k]}.png`, Buffer.from(d.split(',')[1], 'base64'))); }
    meta.anims[name].frames.push({ ms: f.ms, smear: f.smear || 0, trail });
  }
}
writeFileSync(`${out}/frames.json`, JSON.stringify(meta)); await b.close(); await server.close(); console.log('ok', out);
