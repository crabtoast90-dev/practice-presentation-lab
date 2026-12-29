// One figure through the moves that bend it most, close up, to find where the weights pull.   node scripts/registry-operation-figures-moves.mjs kaya out.png
import { chromium } from 'playwright-core'; import { createServer } from 'vite'; import { mkdirSync } from 'node:fs'; import { dirname } from 'node:path';
const [who, out] = process.argv.slice(2), s = await createServer({ root: new URL('..', import.meta.url).pathname, server: { port: 5196, strictPort: false }, logLevel: 'error' }); await s.listen(); mkdirSync(dirname(out), { recursive: true });
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 2000, height: 1300 } }); p.on('pageerror', (e) => console.log('ERR', e.message));
await p.goto(s.resolvedUrls.local[0] + 'registry-operation-lab.html?w=500&h=650&who='); await p.waitForFunction('window.ready', null, { timeout: 60000 });
console.log(await p.evaluate(async (who) => {
  const C = await import('/src/registry-operation/figure/clips.js'); await other(who, who.startsWith('old:') ? '/registry-squad/figures/' : null); const wall = document.createElement('canvas'); wall.width = 2000; wall.height = 1300; const g = wall.getContext('2d'); let i = 0, bad = [];
  const list = [['idle', null, 0.1, 0.5], ['aim', 'AIMED', 0.5, 0.9], ['burst', 'BURST', 0.4, -0.6], ['give', 'GIVE', 0.45, 0.4], ['fists', 'FISTS', 0.4, 0.3], ['run', 'run', 0.5, 1.2], ['duck', 'duck', 0.6, 0.6], ['fall', 'fall', 1.6, 0.6]];
  for (const [n, k, t, yaw] of list) {
    const q = stand(++i, who, 28.05, 6.85); q.ring.visible = q.disc.visible = q.face.visible = false; V.step(1 / 60); const X = V.X(28.05), Z = V.Z(6.85); q.act.place(X, Z, 0);
    try { if (k === 'run') V.walk(i, [[25, 6.85], [31, 6.85]], true); else if (k === 'fall') V.fall(i); else if (k === 'duck') V.stand(i, 'duck'); else if (k) q.act.play(C[k]); } catch (e) { bad.push(n + ' ' + e.message); }
    for (let a = 0; a < t; a += 1 / 60) V.step(1 / 60); q.ring.visible = q.disc.visible = q.face.visible = false; const c = V.cam, r = q.act.root, x = r[0], z = r[1], far = k === 'fall' ? 6.5 : 4.6; c.aspect = 500 / 650; c.updateProjectionMatrix(); c.position.set(x + Math.sin(yaw) * far, k === 'fall' ? 3.4 : 1.7, z + Math.cos(yaw) * far); c.lookAt(x, k === 'fall' ? 0.6 : 1.05, z); c.updateMatrixWorld(); V.draw(); V.draw(); g.drawImage(document.getElementById('c'), ((i - 1) % 4) * 500, Math.floor((i - 1) / 4) * 650, 500, 650); g.fillStyle = '#fff'; g.font = '24px sans-serif'; g.fillText(n, ((i - 1) % 4) * 500 + 12, Math.floor((i - 1) / 4) * 650 + 30); V.vanish?.(i); q.fig.group.visible = false; Object.values(q.guns ?? {}).forEach((m) => (m.visible = false));
  }
  document.body.replaceChildren(wall); return bad.join('\n') || 'all moves drawn';
}, who)); await p.screenshot({ path: out }); await b.close(); await s.close(); process.exit(0);
