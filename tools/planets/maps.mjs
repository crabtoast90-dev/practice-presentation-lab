// Works out planets' surfaces on this machine and saves them as pictures for the page. Needs `npx vite --port 4401`.   node tools/planets/maps.mjs <raw dir> <face size> id... (or sky, moon); then tools/planets/maps.py packs them.
import { chromium } from 'playwright-core'; import { mkdirSync, writeFileSync } from 'node:fs';
const [out, size, ...ids] = process.argv.slice(2); mkdirSync(out, { recursive: true });
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 64, height: 64 } }); p.setDefaultTimeout(600000); p.on('pageerror', (e) => console.log('ERR', e.message));
await p.goto('http://localhost:4401/planet-lab.html?test&q=low&w=titan'); await p.waitForFunction(() => window.__lab?.ready);
for (const id of ids) for (const m of id === 'sky' || id === 'moon' ? [id] : ['c', 'n', 'k']) { const t = Date.now(), r = await p.evaluate(([o, s]) => window.__lab.read(o, s), [id === m ? { m } : { w: id, m }, id === 'sky' ? 1024 : +size]); r.forEach((x, i) => writeFileSync(`${out}/${id === m ? id : id + '-' + m}${i ? '-s' : ''}.png`, Buffer.from(x, 'base64'))); console.log(id, m, Date.now() - t, 'ms'); }
await b.close();
