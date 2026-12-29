// People with nothing in their hands: standing (front, side, back) and walking (two moments), with the angle of their arms.   node scripts/registry-operation-figures-plain.mjs out.png reyes watcher
import { chromium } from 'playwright-core'; import { createServer } from 'vite'; import { mkdirSync } from 'node:fs'; import { dirname } from 'node:path';
const [out, ...who] = process.argv.slice(2), s = await createServer({ root: new URL('..', import.meta.url).pathname, server: { port: 5197, strictPort: false, hmr: false, watch: null }, logLevel: 'error' }); await s.listen(); mkdirSync(dirname(out), { recursive: true }); const H = 520 * who.length;
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 2000, height: H } }); p.on('pageerror', (e) => console.log('ERR', e.message));
await p.goto(s.resolvedUrls.local[0] + 'registry-operation-lab.html?w=400&h=520&who='); await p.waitForFunction('window.ready', null, { timeout: 60000 });
console.log(await p.evaluate(async (who) => {
  const wall = document.createElement('canvas'); wall.width = 2000; wall.height = 520 * who.length; const g = wall.getContext('2d'), say = []; let i = 0;
  for (const [row, w] of who.entries()) { await other(w, null);
    for (const [col, [yaw, walk]] of [[0, 0], [1.5, 0], [3.1, 0], [0.7, 0.75], [1.4, 1.15]].entries()) {
      const q = stand(++i, w, 28.05, 6.85); V.stand(i, 'plain'); q.act.st = 'plain'; q.act.place(V.X(28.05), V.Z(6.85), 0); if (walk) V.walk(i, [[25, 6.85], [31, 6.85]], false); for (let a = 0; a < (walk || 0.5); a += 1 / 60) V.step(1 / 60);
      q.ring.visible = q.disc.visible = q.face.visible = false; const J = q.act.J; if (!col) say.push(w + ' ' + ['L', 'R'].map((S) => { const a = J['sh' + S], e = J['el' + S], r = J['wr' + S], u = e.clone().sub(a), f = r.clone().sub(e), d = (n) => (n * 180 / Math.PI).toFixed(0); return `${S}: shoulder ${a.toArray().map((x) => x.toFixed(2))} elbow ${e.toArray().map((x) => x.toFixed(2))} wrist ${r.toArray().map((x) => x.toFixed(2))} bend ${d(u.angleTo(f))}`; }).join(' | '));
      const c = V.cam, r = q.act.root, t = r[2] + yaw; c.aspect = 400 / 520; c.updateProjectionMatrix(); c.position.set(r[0] + Math.sin(t) * 4.3, 1.5, r[1] + Math.cos(t) * 4.3); c.lookAt(r[0], 1.02, r[1]); c.updateMatrixWorld(); V.draw(); V.draw(); g.drawImage(document.getElementById('c'), col * 400, row * 520, 400, 520); q.group.visible = false; Object.values(q.guns ?? {}).forEach((m) => (m.visible = false));
    } }
  document.body.replaceChildren(wall); return say.join('\n');
}, who)); await p.screenshot({ path: out }); await b.close(); await s.close(); process.exit(0);
