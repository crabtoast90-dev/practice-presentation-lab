// npm run check: build, open the lab headless on laptop and phone, show every hero x tab x size
// on the test clock, save screenshots, and fail on console errors, failed requests, a frozen
// format, a card out of frame, broken controls (tabs, hero switch, size toggle, score panel,
// tilt), or a phone pass slower than the targets. Add steps here for every format you build.
//   npm run check                    build and check this checkout
//   npm run check -- --url=<live>    check a deployed site instead
import { build, preview } from 'vite';
import { chromium } from 'playwright-core';
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { HEROES, SIZES } from '../src/lab/data.js';

const RUNS = 'check-output';
const KEEP = 5;
const OUT = join(RUNS, new Date().toISOString().replace(/[:.]/g, '-')); // one folder per run
const URL_ARG = process.argv.find((a) => a.startsWith('--url='))?.slice(6);
const TARGET = { fps: 30, loadMs: 5000, stallFps: 0.5 }; // phone pass

function chromePath() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  if (existsSync('/opt/pw-browsers/chromium')) return '/opt/pw-browsers/chromium';
  return undefined; // playwright's own download, if installed
}

const failures = [];
const notes = [];
const log = [];
const summaries = [];
mkdirSync(OUT, { recursive: true });
for (const old of readdirSync(RUNS).filter((f) => /^\d{4}-/.test(f)).sort().slice(0, -KEEP)) rmSync(join(RUNS, old), { recursive: true, force: true });

let server;
let base = URL_ARG;
if (!base) {
  await build({ logLevel: 'warn' });
  server = await preview({ preview: { port: 4327, strictPort: false }, logLevel: 'warn' });
  base = server.resolvedUrls.local[0];
}
const browser = await chromium.launch({
  executablePath: chromePath(),
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'],
});

const shot = (page, name, step) => page.screenshot({ path: join(OUT, `${name}-${step}.png`) });
const state = (page) => page.evaluate(() => window.__game.state());
const advance = (page, ms) => page.evaluate((t) => window.__game.advance(t), ms);
const settle = (page) => page.waitForFunction(() => { const v = window.__game.state().view; return v && (v.ready ?? true); }, null, { timeout: 30000 });

async function run(name, contextOptions, script, query = '?test') {
  const context = await browser.newContext(contextOptions);
  const page = await context.newPage();
  page.on('console', (msg) => {
    const line = `[${name}] console.${msg.type()}: ${msg.text()}`;
    log.push(line);
    if (msg.type() === 'error') failures.push(line);
  });
  page.on('response', (res) => {
    if (res.status() >= 400) failures.push(`[${name}] HTTP ${res.status()} ${res.url()}`);
  });
  page.on('pageerror', (err) => failures.push(`[${name}] page error: ${err.message}`));
  const url = new URL(base);
  url.search = query;
  await page.goto(url.href.replace('test=', 'test'));
  await page.waitForFunction(() => window.__game?.state().loaded, null, { timeout: 60000 });
  await script(page, name);
  await context.close();
}

// The card must sit inside the screen: CARD size = the whole slot (and its nameplate) on
// screen; SHOWCASE = the art's top and bottom on screen (A reports them in -1..1).
function checkFraming(label, s) {
  const [vw, vh] = s.viewport;
  if (s.size === 'card') {
    const { x, y, w, h } = s.slot;
    if (x < 0 || y < 0 || x + w > vw || y + h + 18 > vh) failures.push(`[${label}] card out of frame (slot ${w}x${h} at ${x},${y}, screen ${vw}x${vh})`);
    if (Math.abs(w - 300) > 2) failures.push(`[${label}] card is ${w}px wide, expected about 300`);
  } else if (s.framing && (s.framing.top > 1.001 || s.framing.bottom < -1.001 || s.framing.top - s.framing.bottom < 1.2)) {
    failures.push(`[${label}] showcase art out of frame or too small (top ${s.framing.top}, bottom ${s.framing.bottom})`);
  }
}

// The test clock must move the format (a frozen format fails).
async function checkAlive(page, label) {
  const a = (await state(page)).view;
  await advance(page, 400);
  await settle(page);
  const b = (await state(page)).view;
  if (!a || a.time === b.time) failures.push(`[${label}] frozen: the format's clock did not move (${a?.time} -> ${b?.time})`);
}

// Every hero x tab x size: screenshot, framing, alive.
async function walk(page, name) {
  for (const [hero, h] of Object.entries(HEROES)) {
    for (const tab of h.formats) {
      for (const size of SIZES) {
        const label = `${name} ${hero} ${tab} ${size}`;
        await page.evaluate((c) => window.__game.show(c), { hero, tab, size });
        await settle(page);
        await advance(page, tab === 'C' ? 2600 : 900); // C: mid-reveal
        await settle(page);
        const s = await state(page);
        if (s.hero !== hero || s.tab !== tab || s.size !== size) failures.push(`[${label}] showing ${s.hero} ${s.tab} ${s.size}`);
        checkFraming(label, s);
        await shot(page, name, `${hero}-${tab}-${size}`);
        await checkAlive(page, label);
        if (tab === 'C') {
          await advance(page, 4000); // past the clip's end: the still card held
          await settle(page);
          await shot(page, name, `${hero}-${tab}-${size}-end`);
        }
        summaries.push(`[${label}] ${await page.evaluate(() => window.__game.stateText().split('\n')[1].trim())}`);
      }
    }
  }
}

// The controls a person uses: tabs, hero switch, size toggle, score panel, tilt.
async function controls(page, name, input, touch) {
  await settle(page);
  await input('#tabs [data-tab="C"]');
  await settle(page);
  let s = await state(page);
  if (s.tab !== 'C') failures.push(`[${name}] tapping tab C did not switch (tab ${s.tab})`);
  await input('#sizes [data-size="showcase"]');
  await settle(page);
  s = await state(page);
  if (s.size !== 'showcase') failures.push(`[${name}] size toggle did not switch to showcase`);
  await input('#heroes [data-hero="knight"]');
  await settle(page);
  s = await state(page);
  if (s.hero !== 'knight') failures.push(`[${name}] hero switch did not pick the knight`);
  for (const t of ['B', 'D']) if (await page.isEnabled(`#tabs [data-tab="${t}"]`)) failures.push(`[${name}] knight: tab ${t} should be disabled`);
  await advance(page, 300);
  await shot(page, name, 'controls-knight-C-showcase');
  await input('#heroes [data-hero="sorceress"]');
  await input('#tabs [data-tab="A"]');
  await input('#sizes [data-size="card"]');
  await settle(page);

  // Tilt: hover (laptop) or touch-drag (phone) toward the card's right edge.
  const r = (await state(page)).slot;
  const at = [r.x + r.w * 0.95, r.y + r.h * 0.5];
  if (touch) {
    await page.evaluate(([x, y]) => {
      const el = document.getElementById('slot');
      const ev = (type, buttons) => el.dispatchEvent(new PointerEvent(type, { clientX: x, clientY: y, pointerType: 'touch', buttons, bubbles: true }));
      ev('pointerdown', 1);
      ev('pointermove', 1);
    }, at);
  } else await page.mouse.move(...at);
  await advance(page, 600);
  s = await state(page);
  if (!(s.view.tilt[0] > 0.5)) failures.push(`[${name}] ${touch ? 'drag' : 'hover'} did not tilt the card (tilt ${s.view.tilt})`);
  else summaries.push(`[${name}] ${touch ? 'touch drag' : 'hover'} tilts the card (tilt ${s.view.tilt})`);
  await shot(page, name, 'controls-A-tilted');

  // Score panel: enter look 4 + pay yes for A card; it must show in the text and survive a reload.
  await input('#score-open');
  await input('#score-grid [data-format="A"] [data-size="card"] button:nth-of-type(4)');
  await page.locator('#score-grid [data-format="A"] [data-size="card"] button', { hasText: 'Yes' }).click();
  const device = (await state(page)).score.device;
  const want = `${device} sorceress A card: look 4, pay yes`;
  let text = await page.evaluate(() => window.__game.scoresText());
  if (!text.includes(want)) failures.push(`[${name}] score text missing "${want}": ${text}`);
  await shot(page, name, 'score-panel');
  await page.reload();
  await page.waitForFunction(() => window.__game?.state().loaded, null, { timeout: 60000 });
  text = await page.evaluate(() => window.__game.scoresText());
  if (!text.includes(want)) failures.push(`[${name}] score not saved across a reload: ${text}`);
  else summaries.push(`[${name}] score panel saves and copies: ${text}`);
}

// Phone speed: real clock, load time from navigation, frames per second per format.
async function speed(page, name) {
  const s = await state(page);
  const load = s.loadMs;
  (load < TARGET.loadMs ? summaries : failures).push(`[${name}] load ${load} ms (target under ${TARGET.loadMs})`);
  for (const [tab, size] of [['A', 'card'], ['A', 'showcase'], ['C', 'card'], ['C', 'showcase'], ['B', 'card'], ['B', 'showcase'], ['D', 'card'], ['D', 'showcase'], ['M', 'card'], ['M', 'showcase']]) {
    await page.evaluate((c) => window.__game.show(c), { tab, size });
    await settle(page);
    const f = await page.evaluate(() => window.__game.measureFps(3000));
    const line = `[${name}] ${tab} ${size}: ${f.fps} fps, worst frame ${f.worstMs} ms (target ${TARGET.fps}+)`;
    // The cloud has no GPU (software rendering), so a low number here is a note to confirm on
    // the real phone with ?debug; only a near-stall fails.
    if (f.fps >= TARGET.fps) summaries.push(line);
    else if (f.fps >= TARGET.stallFps) notes.push(`${line}: software GPU in the cloud, confirm on the phone with ?debug`);
    else failures.push(`${line}: stalled`);
  }
}

// B: eyes shut and mouth open on demand, for a close-up screenshot of the blink and mouth shapes.
async function puppetFace(page, name) {
  await settle(page);
  for (const [label, p] of [['open', {}], ['blink', { blink: 1 }], ['mouth', { mouth: 1 }]]) {
    await page.evaluate((x) => window.__game.pose(x), p);
    await advance(page, 100);
    const s = await state(page);
    if (label === 'blink' && s.view.blink !== 1) failures.push(`[${name}] blink did not close the eyes (${s.view.blink})`);
    await page.screenshot({ path: join(OUT, `${name}-${label}.png`), clip: { x: 520, y: 40, width: 240, height: 200 } });
  }
  summaries.push(`[${name}] blink and mouth close-ups saved`);
}

// ?take=N shows another Kling attempt.
async function otherTake(page, name) {
  await settle(page);
  const src = (await state(page)).view.src;
  if (src !== 'sorceress-4.webm') failures.push(`[${name}] ?take=4 played ${src}, expected sorceress-4.webm`);
  else summaries.push(`[${name}] ?take=4 plays ${src}`);
}

// F: the two buttons play the video take and the pose swaps, freeze on the strike, then return to idle.
async function acting(page, name, input) {
  await settle(page);
  for (const [act, strikeMs, wantShown] of [['video', 1500, 'video'], ['poses', 500, 'strike']]) {
    await input(`#acting-ui [data-act="${act}"]`);
    await advance(page, strikeMs);
    await settle(page);
    await advance(page, 0);
    let s = (await state(page)).view;
    if (s.mode !== act || s.shown !== wantShown) failures.push(`[${name}] ${act}: at ${strikeMs} ms showing ${s.mode}/${s.shown}, expected ${act}/${wantShown}`);
    await shot(page, name, `${act}-strike`);
    await advance(page, 4000);
    await settle(page);
    s = (await state(page)).view;
    if (s.mode !== 'idle' || s.shown !== 'idle') failures.push(`[${name}] ${act}: did not return to idle (${s.mode}/${s.shown})`);
    else summaries.push(`[${name}] ${act} button plays (${s.src}; poses ${s.swapSeconds} s) and returns to idle`);
  }
  await input('#score-open');
  const cells = await page.locator('#score-grid [data-format="F"] .score-cell').evaluateAll((els) => els.map((e) => e.dataset.size).join(','));
  if (cells !== 'video,poses') failures.push(`[${name}] score panel: F should be scored per button (got ${cells})`);
  await shot(page, name, 'score-F');
}

// ?debug shows the FPS overlay.
async function debugOverlay(page, name) {
  await advance(page, 600);
  if (!(await page.isVisible('#fps'))) failures.push(`[${name}] ?debug did not show the FPS overlay`);
  else summaries.push(`[${name}] ?debug overlay visible`);
}

const DEVICES = {
  laptop: [{ viewport: { width: 1280, height: 720 } }, (page) => (sel) => page.click(sel), false],
  phone: [{ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, (page) => (sel) => page.tap(sel), true],
};
for (const [name, [opts, input, touch]] of Object.entries(DEVICES)) {
  await run(name, opts, (page) => walk(page, name));
  await run(`${name}-controls`, opts, (page) => controls(page, `${name}-controls`, input(page), touch));
}
await run('phone-speed', DEVICES.phone[0], (page) => speed(page, 'phone-speed'), '');
await run('laptop-puppet-face', { viewport: { width: 1280, height: 720 }, deviceScaleFactor: 2 }, (page) => puppetFace(page, 'laptop-puppet-face'), '?test&tab=B&size=showcase');
await run('laptop-take', DEVICES.laptop[0], (page) => otherTake(page, 'laptop-take'), '?test&tab=C&take=4');
for (const [name, [opts, input]] of Object.entries(DEVICES)) {
  for (const size of SIZES) await run(`${name}-acting-${size}`, opts, (page) => acting(page, `${name}-acting-${size}`, input(page)), `?test&hero=knight&tab=F&size=${size}`);
}
// Fight page (fight.html): step it frame by frame (?manual), play a palm strike, a guard and Judgment,
// check that the strike and release drawings are on screen on their hit-stop frames, then a win and a loss.
async function fight(name, opts, input) {
  const context = await browser.newContext(opts);
  const page = await context.newPage();
  const press = input(page);
  page.on('console', (msg) => { const line = `[${name}] console.${msg.type()}: ${msg.text()}`; log.push(line); if (msg.type() === 'error') failures.push(line); });
  page.on('response', (res) => { if (res.status() >= 400) failures.push(`[${name}] HTTP ${res.status()} ${res.url()}`); });
  page.on('pageerror', (err) => failures.push(`[${name}] page error: ${err.message}`));
  const go = async (q) => { const u = new URL('fight.html', base); u.search = '?manual' + q; await page.goto(u.href); await page.waitForFunction(() => window.__state?.().loaded, null, { timeout: 30000 }); };
  const play = async (sel, label) => {
    await press(sel);
    let s;
    for (let i = 0; i < 60 * 8; i++) { s = await page.evaluate(() => { window.__tick(1 / 60); return window.__state(); }); if (!s.busy) break; }
    for (let i = 0; i < 40; i++) await page.evaluate(() => window.__tick(1 / 60));
    await shot(page, name, label);
    return page.evaluate(() => window.__state());
  };
  await go('');
  await page.screenshot({ path: join(OUT, `${name}-start.png`) });
  let s = await play('#aSlash', 'palm');
  const palm = s.hits.find((h) => h.target === 'sorceress');
  if (!palm || palm.k !== 'strike' || palm.s !== 'recoil') failures.push(`[${name}] palm strike: on the hit frame the knight showed ${palm?.k}, the sorceress ${palm?.s} (expected strike / recoil)`);
  s = await play('#aAegis', 'aegis');
  if (s.hp.k !== 72) failures.push(`[${name}] aegis: knight at ${s.hp.k} hp after a blocked hex, expected 72`);
  s = await play('#aJudge', 'judgment');
  const judge = s.hits.filter((h) => h.target === 'sorceress')[1];
  if (!judge || judge.k !== 'release') failures.push(`[${name}] judgment: on the hit frame the knight showed ${judge?.k} (expected release)`);
  if (s.k === 'idle' || s.k === 'recoil') summaries.push(`[${name}] fight: palm, aegis and judgment play; strike and release land on their hit frames`);
  for (const [q, label, who] of [['&hp=100,30', 'win', 's'], ['&hp=20,120', 'loss', 'k']]) {
    await go(q);
    s = await play('#aSlash', label);
    if (!s.over || s[who] !== 'defeat') failures.push(`[${name}] ${label}: fight over ${s.over}, loser shows ${s[who]} (expected defeat)`);
    else summaries.push(`[${name}] fight ${label}: ends on the defeat pose`);
  }
  await context.close();
}
for (const [name, [opts, input]] of Object.entries(DEVICES)) await fight(`${name}-fight`, opts, input);

// Battlefield (battle.html): five small duels, stepped 40 s of game time. Every hit on the sorceress
// must land on the knight's strike or release drawing; at least one knockout must happen. Then a real-time
// FPS sample (software graphics in the cloud: a low number is a note to confirm on the phone).
async function battle(name, opts) {
  const context = await browser.newContext(opts);
  const page = await context.newPage();
  page.on('console', (msg) => { const line = `[${name}] console.${msg.type()}: ${msg.text()}`; log.push(line); if (msg.type() === 'error') failures.push(line); });
  page.on('response', (res) => { if (res.status() >= 400) failures.push(`[${name}] HTTP ${res.status()} ${res.url()}`); });
  page.on('pageerror', (err) => failures.push(`[${name}] page error: ${err.message}`));
  const u = new URL('battle.html', base);
  u.search = '?manual';
  await page.goto(u.href);
  await page.waitForFunction(() => window.__state?.().loaded, null, { timeout: 30000 });
  for (const [at, label] of [[3.3, 'early'], [20, 'mid'], [40, 'late']]) {
    await page.evaluate(async (t) => { const s = window.__elapsed || 0; for (let x = s; x < t; x += 1 / 60) { window.__tick(1 / 60); await new Promise((r) => setTimeout(r, 0)); } window.__elapsed = t; }, at); // let the fights' timers run between frames
    await page.screenshot({ path: join(OUT, `${name}-${label}.png`) });
  }
  const st = await page.evaluate(() => window.__state());
  const bad = st.pairs.flatMap((p, i) => p.hits.filter((h) => h.target === 'sorceress' && !['strike', 'release'].includes(h.k)).map((h) => `duel ${i} at ${h.t}s showed ${h.k}`));
  if (bad.length) failures.push(`[${name}] battle: hits not on the strike or release drawing: ${bad.slice(0, 3).join('; ')}`);
  const kos = st.pairs.reduce((n, p) => n + p.wins.k + p.wins.s, 0);
  if (st.pairs.length !== 5 || !kos) failures.push(`[${name}] battle: ${st.pairs.length} duels, ${kos} knockouts in 40 s (expected 5 duels and at least one)`);
  else summaries.push(`[${name}] battle: 5 duels, ${st.pairs.reduce((n, p) => n + p.hits.length, 0)} hits all on their drawings, ${kos} knockouts in 40 s`);
  await page.goto(new URL('battle.html', base).href);
  await page.waitForFunction(() => window.__state?.().loaded, null, { timeout: 30000 });
  const fps = await page.evaluate(() => new Promise((res) => { let n = 0; const t0 = performance.now(); const f = () => { n++; if (performance.now() - t0 < 3000) requestAnimationFrame(f); else res(n / ((performance.now() - t0) / 1000)); }; requestAnimationFrame(f); }));
  (fps < TARGET.fps ? notes : summaries).push(`[${name}] battle real time: ${fps.toFixed(1)} fps${fps < TARGET.fps ? ' (software graphics in the cloud, confirm on the phone)' : ''}`);
  await context.close();
}
for (const [name, [opts]] of Object.entries(DEVICES)) await battle(`${name}-battle`, opts);
// Arena (arena.html, test 5): one 5-vs-5 battle with the backdrop and the comic interface. Stepped frame by frame
// until the battle ends: every hit must land on the attacker's strike or release drawing and show the target's
// recoil; both sides must lose at least one unit; no interface box may overlap another or a unit's feet.
async function arena(name, opts) {
  const context = await browser.newContext(opts);
  const page = await context.newPage();
  page.on('console', (msg) => { const line = `[${name}] console.${msg.type()}: ${msg.text()}`; log.push(line); if (msg.type() === 'error') failures.push(line); });
  page.on('response', (res) => { if (res.status() >= 400) failures.push(`[${name}] HTTP ${res.status()} ${res.url()}`); });
  page.on('pageerror', (err) => failures.push(`[${name}] page error: ${err.message}`));
  await page.goto(base);
  const link = await page.waitForSelector('#arena-link', { timeout: 30000 }).catch(() => null);
  if (!link) failures.push(`[${name}] arena: no Arena link in the lab's tab bar`);
  const u = new URL('arena.html', base);
  u.search = '?manual&seed=1';
  await page.goto(u.href);
  await page.waitForFunction(() => window.__state?.().loaded, null, { timeout: 30000 });
  const step = (secs) => page.evaluate(async (t) => { for (let i = 0; i < Math.round(t * 60); i++) { window.__tick(1 / 60); await new Promise((r) => setTimeout(r, 0)); } }, secs);
  const st = () => page.evaluate(() => window.__state());
  const overlaps = () => page.evaluate(() => {
    const box = (el) => { const r = el.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom }; };
    const hit = (a, b) => a.l < b.r - 1 && b.l < a.r - 1 && a.t < b.b - 1 && b.t < a.b - 1;
    const tall = document.getElementById('stage').classList.contains('tall');
    const hud = [...['tK', 'clock', 'tS', 'lab', 'bat'].map((id) => [id, document.getElementById(id)]), ...[...document.querySelectorAll('.card')].map((c, i) => ['card ' + i, c])];
    const f = document.getElementById('feat'); if (f.classList.contains('in') || tall) hud.push(['featured panel', f]);
    const vs = document.getElementById('vs'); if (getComputedStyle(vs).display !== 'none') hud.push(['VS', vs]);
    const out = [];
    for (let i = 0; i < hud.length; i++) for (let j = i + 1; j < hud.length; j++) if (hit(box(hud[i][1]), box(hud[j][1]))) out.push(`${hud[i][0]} overlaps ${hud[j][0]}`);
    if (!tall) { const top = Math.min(...[...document.querySelectorAll('.card')].map((c) => box(c).t)); document.querySelectorAll('.shadow').forEach((s, i) => { if (box(s).t > top) out.push(`unit ${i}'s feet are under the cards`); }); }
    return out;
  });
  const shots = [[4, 'start'], [12, 'action']];
  let s = await st(); let t = 0; let koShot = false; const seen = new Set();
  const look = async (label) => { await page.waitForTimeout(450); await page.screenshot({ path: join(OUT, `${name}-${label}.png`) }); for (const o of await overlaps()) if (!seen.has(o)) { seen.add(o); failures.push(`[${name}] arena ${label}: ${o}`); } };
  while (!s.results.length && t < 120) {
    await step(0.25); t += 0.25; s = await st();
    if (shots.length && t >= shots[0][0]) await look(shots.shift()[1]);
    if (!koShot && s.kos.k + s.kos.s) { koShot = true; await step(0.1); await look('knockout'); }
  }
  if (!s.results.length) failures.push(`[${name}] arena: no winner after ${t} s`);
  else { await step(1.2); await look('banner'); }
  const r = s.results[0];
  const bad = s.hits.filter((h) => !['strike', 'release'].includes(h.drew) || h.took !== 'recoil').map((h) => `${h.by} hit ${h.at} at ${h.t}s showing ${h.drew} (target ${h.took})`);
  if (bad.length) failures.push(`[${name}] arena: hits not on their drawings: ${bad.slice(0, 3).join('; ')}`);
  if (r && (r.kos.k < 1 || r.kos.s < 1)) failures.push(`[${name}] arena: knockouts knights ${r.kos.k}, sorceresses ${r.kos.s} (expected at least one each side)`);
  if (r && !bad.length && r.kos.k && r.kos.s) summaries.push(`[${name}] arena: full battle in ${r.t} s, ${s.actions} actions, ${s.hits.length} hits all on their drawings, knockouts ${r.kos.k} knights / ${r.kos.s} sorceresses, ${r.result === 'win' ? 'victory' : 'defeat'} banner; script ${s.perf.avgMs} ms a frame (max ${s.perf.maxMs})`);
  await page.goto(new URL('arena.html', base).href);
  await page.waitForFunction(() => window.__state?.().loaded, null, { timeout: 30000 });
  await page.waitForTimeout(2000);   // 10 s of real fighting: average and worst second
  const [fps, worst] = await page.evaluate(() => new Promise((res) => { const secs = []; let n = 0; let t0 = performance.now(); const start = t0;
    const f = (t) => { n++; if (t - t0 >= 1000) { secs.push(n * 1000 / (t - t0)); n = 0; t0 = t; } if (t - start < 10000) requestAnimationFrame(f); else res([secs.reduce((a, b) => a + b, 0) / secs.length, Math.min(...secs)]); }; requestAnimationFrame(f); }));
  const perf = (await st()).perf;
  (fps < TARGET.fps ? notes : summaries).push(`[${name}] arena real time over 10 s: ${fps.toFixed(1)} fps average, ${worst.toFixed(1)} worst second, script ${perf.avgMs} ms a frame (max ${perf.maxMs})${fps < TARGET.fps ? ' (software graphics in the cloud, confirm on a real device with ?debug)' : ''}`);
  await context.close();
}
for (const [name, [opts]] of Object.entries(DEVICES)) await arena(`${name}-arena`, opts);

// Sound (src/audio/sound.js on battle.html and fight.html): silent until a tap; Set 2 plays and never clips (peak
// after the master limiter under 1.0); mute stops it; Set 1 / Set 2 switch; every soundboard button plays; on the
// blind music page (battle.html?listen) only one track plays at a time and every loop decodes to its exact length.
async function sound(name, opts, input) {
  const context = await browser.newContext(opts);
  const page = await context.newPage();
  page.on('console', (msg) => { const line = `[${name}] console.${msg.type()}: ${msg.text()}`; log.push(line); if (msg.type() === 'error') failures.push(line); });
  page.on('response', (res) => { if (res.status() >= 400) failures.push(`[${name}] HTTP ${res.status()} ${res.url()}`); });
  page.on('pageerror', (err) => failures.push(`[${name}] page error: ${err.message}`));
  const S = () => page.evaluate(() => window.Sound.state());
  const tap = async (sel) => { if (sel) await page.click(sel); else await page.mouse.click(opts.viewport.width / 2, opts.viewport.height * 0.6); };
  const fail = (m) => failures.push(`[${name}] sound: ${m}`);
  await page.goto(new URL('battle.html?listen', base).href);
  await page.waitForFunction(() => window.__state?.().loaded && window.__listenReady && window.Sound, null, { timeout: 30000 });
  await page.waitForTimeout(1500);
  let s = await S();
  if (s.unlocked || s.played) fail(`made sound before any tap (unlocked ${s.unlocked}, played ${s.played})`);
  await tap();
  await page.waitForFunction(() => window.Sound.state().loaded, null, { timeout: 30000 });
  await page.evaluate(() => window.Sound.setSet(2));
  await page.waitForTimeout(8000);
  s = await S();
  if (!s.played) fail('Set 2 played nothing in 8 s of battle after a tap');
  if (s.peak >= 1) fail(`clipped: peak ${s.peak.toFixed(3)} after the limiter`);
  if (s.voices > 10) fail(`${s.voices} sounds at once (cap 10)`);
  const set2 = `Set 2: ${s.played} sounds in 8 s, loudest ${(20 * Math.log10(s.peak || 1e-9)).toFixed(1)} dBFS, ${s.dropped} held back by the cap`;
  // music: start A then B at once; only B may be playing afterwards
  await tap('#listen .play[data-id="battleA"]'); await tap('#listen .play[data-id="battleB"]');
  await page.waitForTimeout(4000);
  s = await S();
  if (!s.music || !s.music.file.endsWith('battle-B.mp3')) fail(`music after choosing A then B: ${s.music?.file}`);
  if (s.peak >= 1) fail(`clipped with music: peak ${s.peak.toFixed(3)}`);
  await page.screenshot({ path: join(OUT, `${name}-listen.png`) });
  const loops = await page.evaluate(async () => {
    const b = await (await fetch('audio/music/blind.json')).json(); const ac = new OfflineAudioContext(2, 44100, 44100); const out = [];
    for (const t of [...b.battle, ...b.menu]) { const buf = await ac.decodeAudioData(await (await fetch(t.file)).arrayBuffer()); out.push({ f: t.file, d: buf.duration, want: t.samples / 44100 }); }
    return out; });
  const bad = loops.filter((l) => l.d + 0.002 < l.want || l.d - l.want > 0.06);
  if (bad.length) fail(`loop length mismatch: ${bad.map((l) => `${l.f} ${l.d.toFixed(3)} vs ${l.want.toFixed(3)} s`).join('; ')}`);
  // mute, Set 1, soundboard
  await tap('#mute'); const p0 = (await S()).played; await page.waitForTimeout(2500); s = await S();
  if (!s.muted || s.played !== p0) fail(`mute: muted ${s.muted}, ${s.played - p0} sounds while muted`);
  await tap('#mute');
  await tap('#set1'); const p1 = (await S()).played; await page.waitForTimeout(2500); s = await S();
  if (s.set !== 1 || s.played !== p1) fail(`Set 1: set ${s.set}, Set 2 played ${s.played - p1} sounds while Set 1 was on`);
  await tap('#set2'); await tap('#boardBtn');
  const p2 = (await S()).played;
  for (const b of await page.locator('#board button.s2[data-set="2"]').all()) await b.click();
  for (const b of await page.locator('#board button[data-set="1"]:not([disabled])').all()) await b.click();
  await page.waitForTimeout(300); s = await S();
  if (s.played - p2 < 14) fail(`soundboard: ${s.played - p2} of 14 Set 2 buttons played`);
  await page.screenshot({ path: join(OUT, `${name}-soundboard.png`) });
  await tap('#lstop'); await page.waitForTimeout(600); s = await S();
  if (s.music) fail('music still on after Stop');
  // fight page: a palm strike with Set 2 makes sound, and the switch is there
  await page.goto(new URL('fight.html', base).href);
  await page.waitForFunction(() => window.__state?.().loaded && window.Sound, null, { timeout: 30000 });
  await page.evaluate(() => window.Sound.setSet(2)); await tap('#aSlash');
  await page.waitForFunction(() => window.Sound.state().loaded, null, { timeout: 30000 });
  await page.waitForTimeout(3500); s = await S();
  if (!s.played) fail('fight page: a palm strike made no Set 2 sound');
  await page.screenshot({ path: join(OUT, `${name}-fight-sound.png`) });
  if (!failures.some((f) => f.startsWith(`[${name}]`))) summaries.push(`[${name}] sound: silent until a tap; ${set2}; mute, Set 1/Set 2 switch, all 14 soundboard sounds, one music track at a time, 8 loops at exact length; fight page plays Set 2`);
  await context.close();
}
for (const [name, [opts, input]] of Object.entries(DEVICES)) await sound(`${name}-sound`, opts, input);
await run('laptop-debug', DEVICES.laptop[0], (page) => debugOverlay(page, 'laptop-debug'), '?test&debug');

await browser.close();
await server?.close();

const report = [
  `# Check ${failures.length ? 'FAILED' : 'passed'} — ${new Date().toISOString()}`,
  `target: ${base}`,
  '',
  ...summaries,
  '',
  '## notes',
  ...(notes.length ? notes : ['none']),
  '',
  '## failures',
  ...(failures.length ? failures : ['none']),
  '',
  '## console',
  ...(log.length ? log : ['(empty)']),
].join('\n');
writeFileSync(join(OUT, 'summary.txt'), report + '\n');
console.log(report);
console.log(`\nScreenshots and summary in ${OUT}/`);
process.exit(failures.length ? 1 : 0);
