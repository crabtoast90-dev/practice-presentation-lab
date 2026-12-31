// The still portraits of every world of the current open galaxy, for its end page (src/galaxy4/end.js), in public/galaxy4/portraits. Drawn like those of the look test, by its 3D stage; again for a new world:
//   npx vite --port 5191 &   node tools/galaxy4/portraits.mjs [name...]
import { chromium } from 'playwright-core'; import { execSync } from 'node:child_process'; import { mkdirSync, rmSync, writeFileSync, existsSync } from 'node:fs'; import { ALL } from '../../src/galaxy4/worlds.js';
const pick = process.argv.slice(2), L = ALL.map((w) => w.id).filter((i) => !pick.length || pick.includes(i)), OUT = 'public/galaxy4/portraits', TMP = '/tmp/portraits4'; mkdirSync(OUT, { recursive: true }); mkdirSync(TMP, { recursive: true });
execSync(`python3 -c "
import sys; sys.path.insert(0, 'tools/fight-look-3d'); import pack; pack.OUT = 'public/end-look/globes'
from concurrent.futures import ProcessPoolExecutor
with ProcessPoolExecutor(3) as ex: list(ex.map(pack.one, [(i, 640) for i in '${L.join(' ')}'.split()]))"`);
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
await Promise.all([0, 1, 2].map(async (k) => { const p = await b.newPage(); p.on('pageerror', (e) => console.log(e.message)); await p.goto('http://localhost:5191/tools/end-look/portraits.html'); await p.waitForFunction(() => window.ready, null, { timeout: 60000 }); for (let i = k; i < L.length; i += 3) { const u = await p.evaluate((id) => portrait(id), L[i]); writeFileSync(`${TMP}/${L[i]}.png`, Buffer.from(u.split(',')[1], 'base64')); execSync(`ffmpeg -v error -y -i ${TMP}/${L[i]}.png -vf scale=448:-1 -c:v libwebp -quality 80 ${OUT}/${L[i]}.webp`); } })); await b.close();
for (const i of L) if (existsSync(`public/end-look/globes/${i}-640.webp`)) rmSync(`public/end-look/globes/${i}-640.webp`); // only made for this
console.log(L.length, 'portraits');
