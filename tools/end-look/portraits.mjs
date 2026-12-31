// The still portraits of the worlds on the test's endings, in public/end-look/portraits.   npx vite --port 5191 &   node tools/end-look/portraits.mjs
import { chromium } from 'playwright-core'; import { execSync } from 'node:child_process'; import { mkdirSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs';
const F = JSON.parse(readFileSync('src/end-look/cases.json', 'utf8')), ids = [...new Set(Object.values(F).flatMap((f) => [...f.mine, ...f.earn, ...f.best].map((x) => x.id).filter(Boolean)))], pick = process.argv.slice(2), L = ids.filter((i) => !pick.length || pick.includes(i)), OUT = 'public/end-look/portraits', TMP = '/tmp/portraits'; mkdirSync(OUT, { recursive: true }); mkdirSync(TMP, { recursive: true });
execSync(`python3 -c "
import sys; sys.path.insert(0, 'tools/fight-look-3d'); import pack; pack.OUT = 'public/end-look/globes'
from concurrent.futures import ProcessPoolExecutor
with ProcessPoolExecutor(4) as ex: list(ex.map(pack.one, [(i, 640) for i in '${L.join(' ')}'.split()]))"`);
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
await Promise.all([0, 1, 2].map(async (k) => { const p = await b.newPage(); p.on('pageerror', (e) => console.log(e.message)); await p.goto('http://localhost:5191/tools/end-look/portraits.html'); await p.waitForFunction(() => window.ready, null, { timeout: 60000 }); for (let i = k; i < L.length; i += 3) { const u = await p.evaluate((id) => portrait(id), L[i]); writeFileSync(`${TMP}/${L[i]}.png`, Buffer.from(u.split(',')[1], 'base64')); execSync(`ffmpeg -v error -y -i ${TMP}/${L[i]}.png -vf scale=720:-1 -c:v libwebp -quality 84 ${OUT}/${L[i]}.webp`); } })); await b.close();
for (const i of L) if (existsSync(`public/end-look/globes/${i}-640.webp`)) rmSync(`public/end-look/globes/${i}-640.webp`); // only made for this
console.log(L.length, 'portraits');
