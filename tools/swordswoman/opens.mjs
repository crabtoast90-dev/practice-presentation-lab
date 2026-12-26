// Does it only load, without errors?   node tools/swordswoman/opens.mjs dir
import { chromium } from 'playwright-core'; import { spawn } from 'child_process';
const s = spawn('python3', ['-m', 'http.server', '4321', '-d', 'public'], { stdio: 'ignore' }); await new Promise((r) => setTimeout(r, 800));
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage(); let bad = 0; p.on('pageerror', (e) => { bad++; console.log('ERROR', e.message); }); p.on('requestfailed', (r) => { bad++; console.log('FAILED', r.url()); }); p.on('response', (r) => { if (r.status() >= 400) { bad++; console.log(r.status(), r.url()); } });
await p.goto(`http://localhost:4321/${process.argv[2]}/index.html?test`); await p.waitForSelector('body.ready', { timeout: 60000 }); console.log('loads,', bad, 'errors'); await b.close(); s.kill();
