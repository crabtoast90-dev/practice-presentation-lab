// Records fights as numbered still frames for a fresh viewer: no controls, no version letter, no results panel, only a clock.   Needs `npx vite --port 4401`.
//   node scripts/orbit-record.mjs <out dir> <version> <matchup> <order inner to outer> [seconds between frames]   writes sheet-01.jpg... (3 across, 3 down) and truth.json
import { chromium } from 'playwright-core';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const [out, v, m, order, gap = '.5'] = process.argv.slice(2), dir = mkdtempSync(join(tmpdir(), 'orbit-')); mkdirSync(out, { recursive: true });
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' }), p = await b.newPage({ viewport: { width: 960, height: 540 } });
await p.goto(`http://localhost:4401/orbit.html?test&bare&go&m=${m}&v=${v}&order=${order}`); await p.waitForFunction(() => window.__orbit?.ready);
await p.evaluate(() => { window.__orbit.begin(); const c = document.createElement('div'); c.id = 'tick'; c.style.cssText = 'position:fixed;left:8px;top:6px;font:700 15px monospace;color:#fff;background:#000;padding:2px 6px'; document.body.append(c); });
const files = [], scores = []; let t = 0;
for (;;) {
  const s = await p.evaluate((t) => { document.getElementById('tick').textContent = t.toFixed(1) + ' s'; return window.__orbit.state(); }, t); if (s.mode === 'over') break;
  scores.push([t, s.score]); const f = join(dir, String(files.length).padStart(4, '0') + '.png'); await p.screenshot({ path: f }); files.push(f);
  await p.evaluate((d) => window.__orbit.advance(d), gap * 1000); t += +gap;
}
const e = await p.evaluate(() => window.__orbit.explain()), half = t / 2, at = scores.filter(([x]) => x <= half).at(-1)[1];
writeFileSync(join(out, 'truth.json'), JSON.stringify({ v, m, order, seconds: t, half, scoreAtHalf: at, ...e.facts, words: [e.line, e.most, e.turning, e.why], table: e.table.map((x) => [x.id, x.side, x.did, 'fired ' + x.fired, 'dark at ' + x.darkAt]) }, null, 1));
execFileSync('python3', ['-c', `import sys\nfrom PIL import Image\nout,f=sys.argv[1],sys.argv[2:]\nfor k in range(0,len(f),9):\n  S=Image.new('RGB',(2880,1620))\n  for i,x in enumerate(f[k:k+9]): S.paste(Image.open(x).convert('RGB'),(i%3*960,i//3*540))\n  S.save(f'{out}/sheet-{k//9+1:02d}.jpg',quality=88)`, out, ...files]);
await b.close(); console.log(out, files.length, 'frames', t, 's; half', JSON.stringify(at), e.facts.winner, e.facts.most);
