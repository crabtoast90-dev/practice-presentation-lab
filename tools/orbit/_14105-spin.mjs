// Photographs a globe turning once, from the finished surfaces in public/planets/maps, for the orbit combat toy. Needs `npx vite --port 4401`.
//   node tools/orbit/spin.mjs <raw dir> <frames> id...    then tools/orbit/spin.py packs the frames into one sheet per world.
import { chromium } from 'playwright-core';
import { mkdirSync, writeFileSync } from 'node:fs';

const [out, frames, ...ids] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 360, height: 360 } });
page.setDefaultTimeout(600000);
page.on('pageerror', (e) => console.log('ERR', e.message));
await page.goto('http://localhost:4401/galaxy4-lab.html?files&q=mid&w=mare');
await page.waitForFunction(() => window.__lab?.ready);
for (const id of ids) {
  // Lit from beside the camera: the toy lays the night side over the picture itself, so it can follow the star.
  await page.evaluate(async (w) => {
    const lab = window.__lab, st = lab.st;
    await lab.show({ w, k: .86, cam: 0, lat: 12, sun: 24, el: 26 });
    const p = st.planet;
    p.moons.forEach((m) => { m.visible = false; });
    if (p.ring) { p.ring.visible = false; p.sMat.uniforms.uRingOn.value = 0; }
    st.scene.traverse((o) => { if (o.renderOrder <= -9) o.visible = false; });
  }, id);
  for (let i = 0; i < +frames; i++) {
    const png = await page.evaluate(([i, n]) => {
      const st = window.__lab.st;
      st.planet.drag = (i / n) * Math.PI * 2; st.planet.time = 0;
      return st.snap(360, 360, 'image/png').split(',')[1];
    }, [i, +frames]);
    writeFileSync(`${out}/${id}-${String(i).padStart(3, '0')}.png`, Buffer.from(png, 'base64'));
  }
  console.log(id);
}
await browser.close();
