// Walks fixed routes through the campus and reports where a visitor gets stuck. node walk.mjs
import { createRequire } from 'module'; import path from 'path'; const { chromium } = createRequire(import.meta.url)('playwright');
const R = {
  lawn: [[0,5],[4.6,6],[8,6.4],[10,7]],
  axis: [[0,160],[0,130],[0,112],[0,100],[0,84],[0,70],[0,58],[0,48],[0,44],[0,36],[0,32],[0,20],[0,17],[3,1],[6.6,-4.7],[8,-8],[6.6,-12.2],[3,-20],[0,-30],[0,-38],[0,-43]],
  back: [[0,-38],[0,-30],[3,-20],[6.6,-12.2],[8,-8],[6.6,-4.7],[3,1],[0,17],[0,36],[0,70],[0,100],[0,130],[0,170]],
  flame: [[0,17],[3,1],[6.6,-4.7],[12,-8],[28,-9],[36,-9],[44,-9],[50,-9],[56,-18],[70,-18],[76,-9],[70,0],[56,0],[50,-9],[36,-9]],
  anvil: [[0,17],[-3,1],[-6.6,-4.7],[-12,-8],[-28,-9],[-36,-9],[-44,-9],[-50,-9],[-56,-18],[-70,-18],[-56,0],[-50,-9],[-36,-9]],
  cloisters: [[28,-9],[36.5,-9],[36.5,12],[36.5,-30]],
  cloisterW: [[-28,-9],[-36.5,-9],[-36.5,12],[-36.5,-30]],
  gardens: [[0,-30],[-16,-31],[-28.4,-34],[-28.4,-46],[-28,-80],[-36,-80],[-44,-80],[-53,-80],[-58,-75],[-63,-80],[-78,-80]],
  raven: [[0,-30],[16,-31],[28.4,-34],[28.4,-46],[26,-50],[26.2,-64],[36,-64],[40,-64],[44,-70],[56,-76]],
  north: [[-28,-80],[-28,-108],[0,-117],[28,-108],[26,-68],[26,-50]],
};
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 320, height: 180 } }); p.on('pageerror', e => console.log('ERR', e.message)); await p.goto('file://' + path.resolve('dist/pharos-academy-v2.html') + '?test&q=' + (process.argv[2] || 2)); await p.waitForFunction('window.__pharos.ready', null, { timeout: 120000 });
console.log(JSON.stringify(await p.evaluate(R => { const P = window.__pharos, o = {}; for (const k in R) { const [s, ...r] = R[k]; P.put(s[0], s[1], (s[2] ?? 14.5)); if (s[1] > 90) P.put(s[0], s[1], .5); if (s[1] === -38) P.put(s[0], s[1], 15); o[k] = []; let last = s; for (const w of r) { const e = P.to(...w); o[k].push(e.ok ? w + '@' + e.y : 'STUCK ' + last + '->' + w + ' at ' + e.at + ' | ' + P.why().join(' | ')); if (!e.ok) break; last = w; } } const { x } = P; 
 // flood fill of reachable ground, 1 m steps
 return o; }, R), null, 1)); await b.close();
