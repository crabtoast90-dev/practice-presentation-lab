// Draws one world after another with the 3D stage at its finest, lit from the upper right, and cuts it out of the dark: a picture with a see-through surrounding. Used by portraits.mjs, never by the test page.
import * as T from 'three'; import { Draw } from '../../src/end-look/stage/draw.js'; import { byId } from '../../src/galaxy4/worlds.js'; import { BASE } from '../../src/planets/worlds.js';
const N = 960, HALF = 2.12, SEE = N * 1; const c = document.querySelector('#c'), d = new Draw(c, { keep: true }); 
await d.build(2); d.map = 640; d.sky.visible = false; d.dust.visible = false; d.size(N, N);
d.cam.fov = 12; d.cam.aspect = 1; const D = HALF / Math.tan(Math.PI / 30); d.cam.position.set(0, 0, D); d.cam.near = D - 10; d.cam.far = D + 10; d.cam.updateProjectionMatrix(); d.cam.updateMatrixWorld(true);
window.portrait = async (id) => {
  const w = byId[id], g = { ...BASE, ...w.globe }; await d.swap([{ id, seed: (w.seed % 97) / 97, globe: g, ice: false }]); const b = d.bodies[0], m = b.same; d.begin();
  b.mesh.rotation.set(0, g.yaw, g.tilt); b.ball.set(0, 0, 0, 1); m.uSun.set(.66, .56, .50).normalize(); m.uFar.set(-1, -.3, .1).normalize(); m.uFarC.set(.05, .07, .12); m.uSunC.multiplyScalar(1.15); b.mat.uniforms.uCloudOn.value = g.cloudOn; if (b.ring) b.ring.visible = true;
  d.last.uniforms.uGlowK.value = .16; d.render(); d.finish(); const k = document.createElement('canvas'); k.width = k.height = N; const x = k.getContext('2d'); x.drawImage(c, 0, 0, N, N); const im = x.getImageData(0, 0, N, N), q = im.data, R = N / 2 / HALF;
  for (let i = 0; i < q.length; i += 4) { const px = (i / 4) % N, py = Math.floor(i / 4 / N), r = Math.hypot(px - N / 2 + .5, py - N / 2 + .5), disc = Math.max(0, Math.min(1, R - r + .5)), l = Math.max(0, Math.max(q[i], q[i + 1], q[i + 2]) / 255 - .03) / .97, edge = Math.max(0, Math.min(1, (N / 2 - r) / 40)), a = Math.max(disc, l * edge); if (a > 0 && disc < 1) for (let j = 0; j < 3; j++) q[i + j] = Math.min(255, q[i + j] / Math.max(a, .004)); q[i + 3] = a * 255; }
  x.putImageData(im, 0, 0); return k.toDataURL('image/png');
}; window.ready = true; void T; void SEE;
