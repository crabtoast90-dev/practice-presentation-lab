// npm run check: build, open the lab headless on laptop and phone, show every hero x tab x size
// on the test clock, save screenshots, and fail on console errors, failed requests, a frozen
// format, a card out of frame, broken controls (tabs, hero switch, size toggle, score panel,
// tilt), or a phone pass slower than the targets. Add steps here for every format you build.
//   npm run check                    build and check this checkout
//   npm run check -- --url=<live>    check a deployed site instead
//   npm run check -- --only=lab,duel,arena,sound,atlas,sprites,animals,zoo,strike,rhythm,suno,planets,space,orbit,system,galaxy,galaxy2,galaxy3,galaxy4,library,movie,spies,spy,registry,registry-night,party,act,grid,lightfast,registry-squad,registry-operation,figure-test,fight-look,fight-look-3d,fight-legends,card-look,reveal-look,type-look,end-look,swordswoman,swordswoman-video-fit,video-fit-scaling,swordswoman-fight   some groups only (add --no-build to share one build and run groups side by side; strike also takes --device=laptop or phone, and --part=early, long, straight, polish or real)
import { build, preview } from 'vite';
import { chromium } from 'playwright-core';
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { HEROES, SIZES } from '../src/lab/data.js';
import { STRIKE } from '../src/strike/data.js';
import * as strikeRules from '../src/strike/sim.js';
import { rhythmCheck } from './rhythm-check.mjs';
import { sunoCheck } from './suno-check.mjs';
import { zooCheck } from './zoo-check.mjs';
import { planetsCheck } from './planets-check.mjs';
import { spaceCheck } from './space-check.mjs';
import { systemCheck } from './system-check.mjs';
import { galaxyCheck } from './galaxy-check.mjs';
import { galaxy2Check } from './galaxy2-check.mjs';
import { galaxy3Check } from './galaxy3-check.mjs';
import { galaxy4Check } from './galaxy4-check.mjs';
import { libraryCheck } from './library-check.mjs';
import { fightLookCheck } from './fight-look-check.mjs';
import { fightLook3dCheck } from './fight-look-3d-check.mjs';
import { fightLegendsCheck } from './fight-legends-check.mjs';
import { cardLookCheck } from './card-look-check.mjs';
import { revealLookCheck } from './reveal-look-check.mjs';
import { typeLookCheck } from './type-look-check.mjs';
import { endLookCheck } from './end-look-check.mjs';
import { movieCheck } from './movie-check.mjs';
import { spiesCheck } from './spies-check.mjs';
import { spyCheck } from './spy-check.mjs';
import { registryCheck } from './registry-check.mjs';
import { registryNightCheck } from './registry-night-check.mjs';
import { orbitCheck } from './orbit-check.mjs';
import { partyCheck } from './party-check.mjs';
import { actCheck } from './act-check.mjs';
import { roguelikeCheck } from './roguelike-check.mjs';
import { coopCheck } from './coop-check.mjs';
import { gridCheck } from './grid-check.mjs';
import { lightCheck } from './light-check.mjs';
import { registrySquadCheck } from './registry-squad-check.mjs';
import { registryOperationCheck } from './registry-operation-check.mjs';
import { figureTestCheck } from './figure-test-check.mjs';
import { swordswomanCheck } from './swordswoman-check.mjs';
import { videoFitCheck } from './swordswoman-video-fit-check.mjs';
import { scalingCheck } from './video-fit-scaling-check.mjs';
import { fightCheck } from './swordswoman-fight-check.mjs';

const RUNS = 'check-output';
const KEEP = 10;
const ONLY_TAG = process.argv.find((a) => a.startsWith('--only='))?.slice(7).replace(/,/g, '+');
const OUT = join(RUNS, new Date().toISOString().replace(/[:.]/g, '-') + (ONLY_TAG ? `-${ONLY_TAG}` : '') + (process.argv.find((a) => a.startsWith('--device='))?.replace('--device=', '-') ?? '') + (process.argv.find((a) => a.startsWith('--part='))?.replace('--part=', '-') ?? '')); // one folder per run
const URL_ARG = process.argv.find((a) => a.startsWith('--url='))?.slice(6);
const ONLY = process.argv.find((a) => a.startsWith('--only='))?.slice(7).split(',');
const DEVICE = process.argv.find((a) => a.startsWith('--device='))?.slice(9); // strike only: laptop or phone, so the two can run side by side
const PART = process.argv.find((a) => a.startsWith('--part='))?.slice(7);
const want = (group) => !ONLY || ONLY.includes(group);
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
  if (!process.argv.includes('--no-build')) await build({ logLevel: 'warn' });
  server = await preview({ preview: { port: 4327, strictPort: false }, logLevel: 'warn' });
  base = server.resolvedUrls.local[0];
}
const browser = await chromium.launch({
  executablePath: chromePath(),
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'],
});

const shot = (page, name, step, timeout = 30000) => page.screenshot({ path: join(OUT, `${name}-${step}.png`), timeout });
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
if (want('lab')) for (const [name, [opts, input, touch]] of Object.entries(DEVICES)) {
  await run(name, opts, (page) => walk(page, name));
  await run(`${name}-controls`, opts, (page) => controls(page, `${name}-controls`, input(page), touch));
}
if (want('lab')) await run('phone-speed', DEVICES.phone[0], (page) => speed(page, 'phone-speed'), '');
if (want('lab')) await run('laptop-puppet-face', { viewport: { width: 1280, height: 720 }, deviceScaleFactor: 2 }, (page) => puppetFace(page, 'laptop-puppet-face'), '?test&tab=B&size=showcase');
if (want('lab')) await run('laptop-take', DEVICES.laptop[0], (page) => otherTake(page, 'laptop-take'), '?test&tab=C&take=4');
if (want('lab')) for (const [name, [opts, input]] of Object.entries(DEVICES)) {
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
if (want('duel')) for (const [name, [opts, input]] of Object.entries(DEVICES)) await fight(`${name}-fight`, opts, input);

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
if (want('duel')) for (const [name, [opts]] of Object.entries(DEVICES)) await battle(`${name}-battle`, opts);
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
if (want('arena')) for (const [name, [opts]] of Object.entries(DEVICES)) await arena(`${name}-arena`, opts);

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
if (want('sound')) for (const [name, [opts, input]] of Object.entries(DEVICES)) await sound(`${name}-sound`, opts, input);
// Backdrop test (arena.html?backdrops): all four pictures and the original load behind the battle from the lab's link.
// World (world.html): the 3D place loads, the figure's feet are on the floor, walking forward moves and never leaves
// the walk map however long you push, and the live fps counter runs. fps is reported only (no GPU in the cloud).
async function atlasPages(name, opts) {
  const context = await browser.newContext(opts);
  const page = await context.newPage();
  page.on('console', (msg) => { const line = `[${name}] console.${msg.type()}: ${msg.text()}`; log.push(line); if (msg.type() === 'error') failures.push(line); });
  page.on('response', (res) => { if (res.status() >= 400) failures.push(`[${name}] HTTP ${res.status()} ${res.url()}`); });
  page.on('pageerror', (err) => failures.push(`[${name}] page error: ${err.message}`));
  await page.goto(base);
  for (const id of ['backdrops-link', 'world-link']) if (!await page.waitForSelector('#' + id, { timeout: 30000 }).catch(() => null)) failures.push(`[${name}] no ${id} in the lab's tab bar`);
  const at = (p) => new URL(p, base).href;
  await page.goto(at('arena.html?backdrops&manual&seed=1'));
  await page.waitForFunction(() => window.__state?.().loaded, null, { timeout: 30000 });
  await page.evaluate(async () => { for (let i = 0; i < 240; i++) { window.__tick(1 / 60); if (i % 6 === 0) await new Promise((r) => setTimeout(r)); } });
  for (const id of ['orig', '1a', '1b', '2a', '2b']) {
    await page.click(`#bdp [data-bd="${id}"]`);
    const ok = await page.waitForFunction(() => { const i = document.getElementById('bgGround'); return i.complete && i.naturalWidth === 1920; }, null, { timeout: 15000 }).catch(() => null);
    if (!ok) failures.push(`[${name}] backdrop ${id} did not load`);
    await page.waitForTimeout(250); await shot(page, name, `backdrop-${id}`);
  }
  let t = Date.now();
  await page.goto(at('world.html?test'));
  await page.waitForFunction(() => window.__world?.state().ready, null, { timeout: 90000 });
  const load = Date.now() - t;
  const r = await page.evaluate(() => {
    const w = window.__world, a = w.state(); w.press('KeyW', 1); const b = w.state(); let out = 0;
    for (const k of ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyS', 'KeyA', 'KeyW']) { w.press(k, 12); if (!w.state().free) out++; }
    return { splats: a.splats, moved: Math.hypot(b.me.x - a.me.x, b.me.z - a.me.z), out, feet: w.figure.position.y };
  });
  if (!(r.moved > 2)) failures.push(`[${name}] world: one second of W moved ${r.moved.toFixed(2)} m`);
  if (r.out) failures.push(`[${name}] world: walked off the walk map ${r.out} times`);
  for (const [label, v] of Object.entries(await page.evaluate(() => window.__world.views))) {
    await page.evaluate(async (a) => { for (let i = 0; i < 4; i++) { window.__world.view(...a); window.__world.render(); await new Promise((z) => setTimeout(z, 250)); } window.__world.render(); }, v);
    await shot(page, name, `world-${label}`);
  }
  await page.evaluate(() => window.__world.showConcept(1)); await page.waitForFunction(() => { const i = document.getElementById('concept'); return i.complete && i.naturalWidth > 0; }, null, { timeout: 15000 }).catch(() => failures.push(`[${name}] world: the courtyard concept picture did not show`));
  await shot(page, name, 'world-concept'); await page.evaluate(() => window.__world.showConcept(0));
  for (const v of ['light', 'mesh']) {   // the other two versions load and draw
    await page.evaluate(async (k) => { const w = window.__world; await w.show(k); w.view(0, 1.7, -4.4, 0, 0); for (let i = 0; i < 3; i++) { w.render(); await new Promise((z) => setTimeout(z, 250)); } w.render(); }, v);
    if (await page.evaluate(() => window.__world.state().version) !== v) failures.push(`[${name}] world: version ${v} did not load`);
    await shot(page, name, `world-${v}`, 180000);   // the solid model is 16 MB and draws slowly without a graphics card, above all from the live site
  }
  for (const sc of await page.evaluate(() => window.__worldScenes)) {
    t = Date.now();
    await page.goto(at(`world.html?test&scene=${sc}`));
    const ok = await page.waitForFunction(() => window.__world?.state().ready, null, { timeout: 90000 }).catch(() => null);
    if (!ok) { failures.push(`[${name}] world ${sc}: never got ready`); continue; }
    const q = await page.evaluate(() => {
      const w = window.__world, a = w.state(); w.press('KeyW', 1); const b = w.state(); let out = 0;
      for (const k of ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyS', 'KeyA', 'KeyW']) { w.press(k, 12); if (!w.state().free) out++; }
      return { scene: a.scene, splats: a.splats, moved: Math.hypot(b.me.x - a.me.x, b.me.z - a.me.z), out };
    });
    if (q.scene !== sc) failures.push(`[${name}] world: asked for ${sc}, got ${q.scene}`);
    if (!(q.moved > 2)) failures.push(`[${name}] world ${sc}: one second of W moved ${q.moved.toFixed(2)} m`);
    if (q.out) failures.push(`[${name}] world ${sc}: walked off the walk map ${q.out} times`);
    for (const [label, v] of Object.entries(await page.evaluate(() => window.__world.views))) {
      await page.evaluate(async (a) => { for (let i = 0; i < 4; i++) { window.__world.view(...a); window.__world.render(); await new Promise((z) => setTimeout(z, 250)); } window.__world.render(); }, v);
      await shot(page, name, `world-${sc}-${label}`);
    }
    await page.evaluate(() => window.__world.showConcept(1));
    if (!await page.waitForFunction(() => { const i = document.getElementById('concept'); return i.complete && i.naturalWidth > 0; }, null, { timeout: 15000 }).catch(() => null)) failures.push(`[${name}] world ${sc}: concept picture did not show`);
    await shot(page, name, `world-${sc}-concept`);
    summaries.push(`[${name}] world ${sc}: ${q.splats} splats ready in ${((Date.now() - t) / 1000).toFixed(1)} s, stays on the walk map, concept picture shows`);
  }
  await page.goto(at('world.html'));
  const fps = await page.waitForFunction(() => window.__world?.state().ready && /^\d/.test(document.getElementById('fps').textContent) && document.getElementById('fps').textContent, null, { timeout: 90000 }).then((h) => h.jsonValue()).catch(() => null);
  if (!fps) failures.push(`[${name}] world: the live fps counter never started`);
  summaries.push(`[${name}] backdrops: 4 test pictures and the original load; world: ${r.splats} splats ready in ${(load / 1000).toFixed(1)} s, stays on the walk map`);
  notes.push(`[${name}] world fps counter reads "${fps}" (no graphics card in the cloud: read it on the laptop)`);
  await context.close();
}
if (want('atlas')) await Promise.all(Object.entries(DEVICES).map(([name, [opts]]) => atlasPages(`${name}-atlas`, opts)));
// Strike (strike.html): the timed-press test. First on the test clock with real Space / tap input: presses graded as aimed,
// a miss ends the combo and takes the booked music back, the four ideas each change the sound and only their own part, the
// finisher lands on a bar line, both versions play to a win, a player who never presses loses, and the same presses give
// the same fight in Node. Then in real time with real sound: grading, key-to-sound delay, load time, clipping.
async function strike(name, opts, touch) {
  const fail = (m) => failures.push(`[${name}] strike: ${m}`), D = STRIKE, near = (a, b, e = 1.5) => Math.abs(a - b) <= e;
  const context = await browser.newContext(opts), page = await context.newPage();
  page.on('console', (msg) => { const line = `[${name}] console.${msg.type()}: ${msg.text()}`; log.push(line); if (msg.type() === 'error') failures.push(line); });
  page.on('response', (res) => { if (res.status() >= 400) failures.push(`[${name}] HTTP ${res.status()} ${res.url()}`); });
  page.on('pageerror', (err) => failures.push(`[${name}] page error: ${err.message}`));
  const at = (q) => new URL('strike.html' + q, base).href, { width: vw, height: vh } = opts.viewport;
  const press = () => (touch ? page.touchscreen.tap(vw * 0.5, vh * 0.55) : page.keyboard.press('Space'));
  const click = (sel) => (touch ? page.tap(sel) : page.click(sel));
  const open = async (q) => { await page.goto(at(q)); await page.waitForFunction(() => window.__game?.state().loaded, null, { timeout: 60000 }); };
  const S = () => page.evaluate(() => window.__game.state()), adv = (ms) => page.evaluate((t) => window.__game.advance(t), ms);
  const to = async (t) => { const n = (await S()).now; if (t > n) await adv(t - n); };
  const sounds = (from) => page.evaluate((n) => window.__game.audioLog.slice(n).map(({ name, t, ms, tag, midi, bar, level, cancelled, to, late, block, gain }) => ({ name, t, ms, tag, midi, bar, level, cancelled, to, late, block, gain })), from);
  const seen = async (label) => { // figures and buttons on screen
    await page.waitForTimeout(250); // the buttons slide in
    if (await page.evaluate(() => { const e = document.querySelector('#note'), r = document.createRange(); r.selectNodeContents(e); const b = r.getBoundingClientRect(); return e.offsetParent && (b.left < 0 || b.right > innerWidth); })) fail(`${label}: the line under the versions runs off the screen`);
    const s = await S(), b = s.boxes; for (const [k, r] of Object.entries(b)) if (r.x + r.w * 0.5 < 0 || r.x + r.w * 0.5 > vw || r.y + r.h > vh + r.h * 0.12 || r.h > vh * 1.1) fail(`${label}: ${k} out of frame (${[r.x, r.y, r.w, r.h].map(Math.round)})`);
    const off = await page.evaluate(() => [...document.querySelectorAll('#hud button,#hud a,#pick:not(.off) button')].filter((e) => { const r = e.getBoundingClientRect(); return e.offsetParent !== null && (r.left < 0 || r.right > innerWidth + 0.5 || r.top < 0 || r.bottom > innerHeight + 0.5); }).map((e) => e.textContent)); if (off.length) fail(`${label}: buttons off screen: ${off}`);
  };
  // one combo with real input; aims in ms from the perfect moment, null = no press. Returns what happened.
  async function combo(id, aims, shots) {
    const n0 = await page.evaluate(() => window.__game.audioLog.length);
    if (touch) await page.tap(`#pick [data-c=${id}]`); else await page.keyboard.press(id === 'three' ? '1' : '2');
    const c = (await S()).combo; if (!c) { fail(`${id}: the combo did not start`); return null; }
    if (shots) { await to(c.t0 - 60); await shot(page, name, `${shots}-cutin`); }
    for (let k = 0; k < aims.length; k++) {
      if (aims[k] === null) break;
      if (shots && !k) { await to(c.times[k] - 160); await shot(page, name, `${shots}-square`); }
      await to(c.times[k] + aims[k]); await press();
      if (shots) { await to(c.times[k] + Math.max(0, aims[k]) + 50); await seen(`${shots} press ${k + 1}`); await shot(page, name, `${shots}-press${k + 1}`); }
      if (Math.abs(aims[k]) > D.press.halfWindowMs) break;
    }
    if (shots) { await adv(330); await shot(page, name, `${shots}-after`); }
    for (let i = 0; i < 80 && (await S()).phase === 'combo'; i++) { await adv(100); if (shots && i === 21) await shot(page, name, `${shots}-enemy`); }
    const r = await page.evaluate(() => { const g = window.__game, l = g.log.combos.at(-1); return { ...l, state: g.state() }; });
    const want = []; for (const a of aims) { let v = strikeRules.judge(D, a); if (v === 'late') v = 'missed'; /* the window closes by itself */ want.push(v); if (!strikeRules.landed(v)) break; }
    if (r.verdicts.join() !== want.join()) fail(`${id}: aimed ${aims.join('/')} ms, expected ${want}, got ${r.verdicts}`);
    return { ...r, sounds: await sounds(n0) };
  }
  const start = async (q) => { await open(q); await click('#go'); await adv(300); await page.waitForFunction(() => ['choose', 'count'].includes(window.__game.state().phase)); if ((await S()).phase === 'count') await adv(1700); await page.waitForFunction(() => window.__game.state().phase === 'choose'); };
  const bar = D.beatMs * D.beatsPerBar;

  const part = (p) => !PART || PART === p, F = D.flow2; let r, wins = '';
  if (part('early')) { // versions A to E on the test clock
  await page.goto(base); if (!await page.waitForSelector('#strike-link', { timeout: 30000 }).catch(() => null)) fail("no Strike link in the lab's tab bar");
  // ---- version B, everything on
  await start('?test&v=B'); await seen('start'); await shot(page, name, 'start');
  r = await combo('three', [0, 60, -60], 'B3');
  if (r) {
    if (!r.complete || r.total !== D.combos.three.damage.reduce((a, b) => a + b)) fail(`B three: damage ${r.total}`);
    if (!r.times.every((t, k) => near(t, r.t0 + D.combos.three.beats[k] * D.beatMs))) fail('B three: a press window is off the beat');
    const jump = r.sounds.filter((e) => e.name === 'section'), fin = r.times.at(-1); if (jump.length !== 2 || !near(jump[0].ms, r.t0) || !near(jump[1].ms, fin) || !D.sound.chorusBars.includes(jump[1].bar)) fail(`B three: the music did not jump on the bar lines (${JSON.stringify(jump)})`);
    if (!r.sounds.some((e) => e.name === 'duck' && e.to === D.sound.duck.to)) fail('B three: no duck under the finisher');
    const hits = r.sounds.filter((e) => e.tag === 'hit' && e.name.startsWith('bell')); if (hits.map((e) => e.midi - 12).join() !== D.sound.hitNotes.three.join()) fail(`B three: hit phrase ${hits.map((e) => e.midi)}`);
    if (!near(hits[2].ms, fin)) fail('B three: an early press played its note off the beat');
    const scale = [4, 6, 7, 9, 11, 0, 2], out = r.sounds.filter((e) => e.midi && !scale.includes(e.midi % 12)); if (out.length) fail(`B three: notes outside E minor: ${out.map((e) => e.midi)}`);
    const blow = r.sounds.filter((e) => e.name.startsWith('impact')); if (blow.length !== 3 || !near(blow[1].ms, r.times[1] + 60, 2)) fail('B three: a hit sound did not start on its press');
    const lv = r.sounds.filter((e) => e.name === 'mix' && e.ms <= fin + 1).map((e) => e.level.drums + e.level.bass + e.level.guitar + e.level.melody); if (lv.length < 4 || lv.slice(0, 4).some((v, i) => i && v <= lv[i - 1])) fail(`B three: the music did not build press by press (${lv})`);
  }
  r = await combo('five', [0, -20, 20, 0, 10], 'B5'); if (r && !r.complete) fail('B five: did not complete');
  if (r && r.sounds.filter((e) => e.tag === 'motif' && e.name.startsWith('str')).length < 20) fail('B five: its violin tune is missing');
  r = await combo('five', [0, 0, 110], 'Bmiss');
  if (r) { const cut = r.sounds.filter((e) => e.tag === 'motif' && !e.cancelled && e.ms > r.times[2] + 115); if (cut.length) fail(`miss: ${cut.length} notes of the tune carried on after it`); if (r.total !== D.combos.five.damage[0] + D.combos.five.damage[1]) fail(`miss: damage ${r.total}`); }
  await combo('three', [-110]); await combo('three', [null]); // an early press, and no press at all
  // the same presses in Node give the same fight
  const replay = async (label) => { const { list, end } = await page.evaluate(() => { const g = window.__game, i = g.log.combos.findLastIndex((c) => c.first); return { list: g.log.combos.slice(Math.max(0, i)).map((c) => [c.id, c.presses]), end: g.state() }; });
    let f = strikeRules.createFight(D); for (const [id, p] of list) { f = strikeRules.resolveCombo(D, f, id, p).state; if (!f.over) f = strikeRules.enemyTurn(D, f).state; } if (f.hero !== end.hero || f.enemy !== end.enemy || f.over !== end.over) fail(`${label}: browser fight ${end.hero}/${end.enemy}/${end.over}, Node ${f.hero}/${f.enemy}/${f.over}`); return end; };
  await replay('B part fight');
  // ---- each idea alone (switched with its own button), then all off
  const kinds = (x) => ({ beat: x.sounds.some((e) => e.tag === 'pulse') && x.times.every((t, k) => near(t, x.t0 + D.combos.three.beats[k] * D.beatMs)), build: x.sounds.some((e) => e.name === 'duck' && e.to === D.sound.duck.to) && x.sounds.some((e) => e.name === 'section' && D.sound.chorusBars.includes(e.bar)), notes: x.sounds.some((e) => e.tag === 'hit'), motif: x.sounds.some((e) => e.tag === 'motif') });
  await start('?test&v=B&ideas=');
  for (const id of ['beat', 'build', 'notes', 'motif', null]) {
    if (id) await click(`[data-i=${id}]`); r = await combo('three', [0, 0, 0]); if (!r) break;
    if (r.sounds.some((e) => e.name === 'section' && e.late > 0.1)) fail(`with only "${id}" on, the music jumped to a random spot`);
    const k = kinds(r); for (const [i, v] of Object.entries(k)) if (v !== (i === id)) fail(`with only "${id}" on, idea "${i}" was ${v ? 'heard' : 'missing'}`);
    if ((await S()).phase === 'over') { await click('[data-again]'); await adv(200); }
    if (id) await click(`[data-i=${id}]`);
  }
  // ideas switched off during a combo count from the next one, and leave the band at full
  await start('?test&v=B'); await (touch ? page.tap('#pick [data-c=three]') : page.keyboard.press('1')); await adv(700); await press(); // a press before any square shows is not a miss
  if ((await S()).combo.ended) fail('a press before the first square ended the combo');
  for (const i of D.ideas) await click(`[data-i=${i.id}]`); for (let i = 0; i < 80 && (await S()).phase === 'combo'; i++) await adv(100);
  { const m = (await S()).sound.mix; if (D.sound.full.drums !== m.drums || D.sound.full.melody !== m.melody || D.sound.full.guitar !== m.guitar) fail(`ideas switched off mid-combo left the band at ${JSON.stringify(m)}`); }
  // ---- both versions start to finish: a win, and a loss for a player who never presses
  for (const v of ['A', 'B']) {
    await start('?test&v=B'); if (v === 'A') { await click('[data-v=A]'); await adv(200); }
    let n = 0; for (; n < 9 && (await S()).phase === 'choose'; n++) { r = await combo(n % 2 ? 'three' : 'five', n % 2 ? [0, 5, 0] : [0, 5, 0, -5, 0], v === 'A' && n < 2 ? `A${n % 2 ? 3 : 5}` : null); if (v === 'A' && r && r.sounds.some((e) => e.tag || e.name === 'section')) fail('version A played synced music'); }
    let s = await replay(`${v} win`); if (s.over !== 'win') fail(`${v}: perfect play did not win (${s.over})`); await adv(500); await seen(`${v} win`); await shot(page, name, `${v}-win`); wins += `${v} won in ${n} turns, `;
    await click('[data-again]'); await adv(200); for (n = 0; n < 12 && (await S()).phase === 'choose'; n++) await combo('three', [null]); s = await S(); if (s.over !== 'loss') fail(`${v}: never pressing did not lose`); if (v === 'B') await shot(page, name, 'B-loss');
  }
  // ---- round 2. C: accents over a band that never jumps or stops. D: her own song; in a tag team two bands share it.
  const sum = (l) => Object.entries(l).reduce((a, [k, v]) => a + (['lowpass', 'high'].includes(k) ? 0 : v), 0);
  const inSong = (label, r) => { // every rule of "stays inside the music", read from the sound log
    const T = r.times.at(-1), from = r.sounds.filter((e) => e.name === 'section'); if (from.length) fail(`${label}: the song jumped`);
    const beatOf = (ms) => r.song + (ms - r.t0) / D.beatMs, off = (x, u) => Math.abs(x / u - Math.round(x / u)) * u;
    if (off(beatOf(T), D.beatsPerBar) > 0.01) fail(`${label}: the finisher is not on a bar line`);
    if (r.times.some((t) => off(beatOf(t), 1) > 0.01)) fail(`${label}: a press is off the beat`);
    const tab = F.chords[label[0] === 'C' ? 'C' : r.by ? 'r' : 'e'], notes = r.sounds.filter((e) => e.midi && !e.cancelled); if (notes.length < 4 * r.verdicts.filter((x) => strikeRules.landed(x)).length) fail(`${label}: only ${notes.length} notes`);
    for (const e of notes) if (['hit', 'reward', 'answer'].includes(e.tag)) { const i = Math.floor((beatOf(e.ms) + 0.05) / 2) % tab.length; if (!F.tones[tab[i]].includes(e.midi % 12)) fail(`${label}: hit note ${e.midi} is not in the chord ${tab[i]}`); }
    const quiet = r.sounds.filter((e) => e.name === 'mix' && sum(e.level) < 0.7 * sum(F[label[0] === 'C' ? 'C' : r.by ? 'r' : 'e'].rest)); if (label[0] !== 'E' && quiet.length) fail(`${label}: the band dropped out`);
    const top = r.sounds.find((e) => e.name === 'mix' && near(e.ms, T, 80)); if (r.complete && !(top && r.sounds.some((e) => e.tag === 'reward'))) fail(`${label}: no return at full height, or no reward`);
  };
  for (const [v, list] of [['C', [['three', [0, 60, -60]], ['five', [0, -20, 20, 0, 10]], ['five', [0, 0, null]], ['three', [0, 0, 0]], ['five', [0, 0, 0, 0, 0]]]], ['D', [['three', [0, 0, 60]], ['five', [0, 0, 0, 0, -40]], ['three', [0, null]], ['five', [0, 0, 0, 0, 0]], ['three', [0, 0, 0]]]], ['D&tag', [['three', [0, 0, 0]], ['five', [0, 0, 0, 0, 0]], ['three', [0, 0, 0]], ['five', [0, 0, 0, 0, null]]]], ['E', [['three', [0, 0, 0]], ['three', [0, 0, 0]], ['three', [0, null]], ['three', [0, 0, 0]], ['five', [0, 0, 0, 0, 0]], ['five', [0, 0, 0, 0, 0]]]]]) {
    await start(`?test&v=${v}`); await seen(`${v} start`); await shot(page, name, `${v}-start`); const order = []; let step = 0, lastTop = 0, lastStep = 0;
    for (const [i, [id, aims]] of list.entries()) { if ((await S()).phase !== 'choose') break; const wait = await S(); r = await combo(id, aims, i === 0 || (v === 'D&tag' && i === 1) ? `${v}${i}` : null); if (!r) break; inSong(`${v} ${id}`, r); order.push(r.by);
      if (v === 'E' && !(r.sounds.some((e) => e.name === 'mix' && e.ms < r.times[0] - 50) && r.sounds.some((e) => e.tag === 'fill' && e.ms < r.times[0]))) fail(`E ${id}: no lead-in before the first press`);
      if (v === 'E' && aims.includes(null)) { const m = r.sounds.filter((e) => e.name === 'mix').at(-1), want = step > 1 ? sum(F.E.top[step - 1]) * F.E.afterMiss : sum(F.E.rest[0]); if (Math.abs(sum(m.level) - want) > 0.01) fail(`E: a miss left the song at the wrong height`); }
      if (v === 'E') { // round 3: a finished combo lifts the song a step, a miss costs one, and the enemy never touches it
        const s = await S(); step = aims.includes(null) ? Math.max(0, step - 1) : Math.min(F.E.steps, step + 1); if (s.energy !== step) fail(`E: energy is ${s.energy} after combo ${i + 1}, expected ${step}`);
        const T = r.times.at(-1), after = r.sounds.filter((e) => e.name === 'mix' && e.ms > T + 80); if (r.complete && after.some((e) => s.over !== 'win' || Math.abs(sum(e.level) - sum(F.E.top.at(-1))) > 0.01)) fail('E: something other than the player changed the music after the drop');
        if (r.complete && s.over !== 'win') { const top = sum(r.sounds.find((e) => e.name === 'mix' && near(e.ms, T, 80))?.level || {}); if (Math.abs(top - sum(F.E.top[step])) > 0.01) fail(`E: the drop at step ${step} has the wrong parts`); if (step > 1 && lastTop && step > lastStep && top <= lastTop) fail(`E: the drop at step ${step} is no bigger than the one before`); lastTop = top; lastStep = step; }
        if (!(await page.isVisible('#energy')) || (await page.locator('#energy b.on').count()) !== (s.over === 'win' ? F.E.steps + 1 : step)) fail('E: the energy meter does not match'); if (step === F.E.steps) await shot(page, name, 'E-high');
      } if (r.times[0] - wait.now > 2700 || r.times[0] - wait.now < F.minLeadMs - 5) fail(`${v} ${id}: first press ${Math.round(r.times[0] - wait.now)} ms after choosing`); if (aims.includes(null)) { const late = r.sounds.filter((e) => ['fill', 'riser'].includes(e.tag) && !e.cancelled && e.ms > r.times[aims.indexOf(null)] + 90); if (late.length) fail(`${v}: the build carried on after a miss`); } }
    if (v === 'D&tag' && order.join() !== '0,1,0,1') fail(`tag team: turns went ${order}`); if (v !== 'D&tag' && order.some(Boolean)) fail(`${v}: a partner appeared`); await replay(`${v} fight`);
    if ((await S()).phase === 'choose') { for (let n = 0; n < 9 && (await S()).phase === 'choose'; n++) await combo('five', [0, 0, 0, 0, 0]); if ((await S()).over !== 'win') fail(`${v}: did not end in a win`); }
  }
  await click('[data-v=B]'); await adv(200); if ((await S()).version !== 'B' || !(await page.isVisible('#ideas'))) fail('switching from D back to B'); await click('[data-v=D]'); await page.waitForFunction(() => window.__game.state().phase === 'choose'); { const was = (await S()).tag; await click('#tag'); if ((await S()).tag === was) fail('the Tag team button did nothing'); }
  }
  // ---- round 4, version F: one long song. Skips only on bar lines, never the same drop twice until all are heard, the last drop only for the win.
  if (part('long')) { const G = strikeRules.rulesFor(D, 'F'), O = [0, 0, 0], P = [0, 0, 0, 0, 0], M = [0, null];
    for (const [label, list] of [['F perfect', [['three', O], ['five', P], ['three', O], ['three', O], ['three', O]]], ['F misses', [['three', [null]], ['five', P], ['three', [0, 5, -5]], ['three', M], ['five', P], ['three', O], ['five', [0, 0, 0, 0, null]], ['five', P], ['five', P], ['five', P]]]]) {
      await start('?test&v=F'); await seen(`${label} start`); if (label === 'F perfect') await shot(page, name, 'F-start');
      let f = strikeRules.createFight(G), drops = [], lastGain = 0;
      for (const [i, [id, aims]] of list.entries()) {
        if ((await S()).phase !== 'choose') break; if (i === 1) await adv(41000); // a long think: the music must loop and stay on the beat
        const wait = await S(), r = await combo(id, aims, label === 'F perfect' && i === 0 ? 'F0' : null); if (!r) break; const was = f, res = strikeRules.resolveCombo(G, f, id, aims); f = res.state; if (!f.over) f = strikeRules.enemyTurn(G, f).state;
        const s = await S(), jumps = r.sounds.filter((e) => e.name === 'section'), T = r.times.at(-1), beat = (ms) => r.song + (ms - r.t0) / D.beatMs, build = jumps[0], out = jumps[1];
        if (r.total !== res.total || s.energy !== f.energy || s.hero !== f.hero || s.enemy !== f.enemy) fail(`${label} ${i}: damage ${r.total}, energy ${s.energy}, health ${s.hero}/${s.enemy}; expected ${res.total}, ${f.energy}, ${f.hero}/${f.enemy}`);
        if (Math.abs(beat(r.t0) / 4 - Math.round(beat(r.t0) / 4)) > 0.003 || r.times[0] - wait.now < 1100 || r.times[0] - wait.now > 3350) fail(`${label} ${i}: the combo starts off the bar, or its first press is ${Math.round(r.times[0] - wait.now)} ms away`);
        if (jumps.length !== 2 || !near(build.ms, r.t0) || !/^b/.test(build.block)) { fail(`${label} ${i}: skips ${JSON.stringify(jumps)}`); continue; }
        if (r.sounds.some((e) => e.midi)) fail(`${label} ${i}: a note was played on top of the song`);
        if (r.complete) { const n = +out.block.slice(1), won = f.over === 'win'; if (!near(out.ms, T, 80) || build.block !== `b${n}`) fail(`${label} ${i}: the drop ${out.block} did not land on the finisher`); if (won !== (n === 5)) fail(`${label} ${i}: the last drop played at the wrong time (${out.block})`);
          if (drops.includes(n)) fail(`${label} ${i}: drop ${n} was heard twice`); if (!won && f.energy > was.energy && f.energy > 1 && label === 'F perfect' && out.gain <= lastGain) fail(`${label} ${i}: no louder than the drop before`); drops.push(n); lastGain = out.gain; }
        else { const at = r.times[aims.indexOf(null)] + D.press.halfWindowMs; if (out.ms - at > 60) fail(`${label} ${i}: the song came back ${Math.round(out.ms - at)} ms after the miss`); if (/^b|5$/.test(out.block)) fail(`${label} ${i}: a miss went to ${out.block}`); }
        const lit = await page.locator('#energy b.on').count(); if (lit !== (f.over === 'win' ? 5 : f.energy) || !(await page.isVisible('#energy')) || (await page.textContent('#power')) !== `Power x${G.power[f.energy]}`) fail(`${label} ${i}: the energy meter shows ${lit}, ${await page.textContent('#power')}`);
        if (f.energy === 3 && label === 'F perfect') { await seen('F high'); await shot(page, name, 'F-high'); }
      }
      if (label === 'F perfect') { if ((await S()).over !== 'win' || drops.join() !== '1,2,3,4,5') fail(`F: five finished combos played drops ${drops}, ${(await S()).over}`); await adv(500); await shot(page, name, 'F-win'); }
      summaries.push(`[${name}] strike: ${label}: drops ${drops.join(' ')}`);
    }
    // the presses before a missed finisher already won: the last drop must come in at once, with no hole
    { const K = [0, 0, null], Q = [0, 0, 0, 0, null], play = (l) => { let f = strikeRules.createFight(G); for (const [id, a] of l) { if (f.over) return null; f = strikeRules.resolveCombo(G, f, id, a).state; if (!f.over) f = strikeRules.enemyTurn(G, f).state; } return f; };
      let plan = null; const opts4 = [['three', O], ['five', P], ['five', Q]]; for (let n = 0; n < 3 ** 5 && !plan; n++) for (const len of [4, 5]) { const l = Array.from({ length: len }, (_, i) => opts4[Math.floor(n / 3 ** i) % 3]), full = play(l); if (full && !full.over && play([...l, ['three', K]])?.over === 'win') { plan = [...l, ['three', K]]; break; } }
      if (!plan) fail('F: no fight found that is won before a missed finisher'); else { await start('?test&v=F'); let r; for (const [id, a] of plan) r = await combo(id, a); const T = r.times[2], d = r.sounds.filter((e) => e.name === 'section').at(-1); if ((await S()).over !== 'win' || d.block !== 'd5' || d.ms - T > 180) fail(`F: winning before a missed finisher: ${d.block} came ${Math.round(d.ms - T)} ms after the beat`); } }
    await start('?test&v=F'); await click('[data-v=E]'); await adv(300); await page.waitForFunction(() => window.__game.state().phase === 'choose'); if ((await S()).rules.enemyHp !== D.enemy.hp || (await page.locator('#energy b').count()) !== F.E.steps + 1 || await page.textContent('#power')) fail('switching from F back to E kept F rules or meter'); }
  // ---- round 5, version G: the song in its own order. Only a repeat of a whole phrase may move it, each big finish lands on the song's own drop.
  for (const ver of ['G', 'H']) if (part(ver === 'G' ? 'straight' : 'polish')) { const L = D.flow2[ver], G = strikeRules.rulesFor(D, ver), good = { three: [0, 5, -5], five: [0, 0, 5, 0, -5] };
    for (const label of [`${ver} perfect`, `${ver} misses`]) {
      await start(`?test&noguide&v=${ver}`); await seen(`${label} start`); if (label === `${ver} perfect`) await shot(page, name, `${ver}-start`);
      let f = strikeRules.createFight(G), n = 0, stage = 0, bigs = 0, repeats = 0, missBig = false, waits = []; const from = await page.evaluate(() => window.__game.audioLog.length);
      for (; n < 45 && (await S()).phase === 'choose'; n++) {
        if (label === `${ver} misses` && n === 2) await adv(60000); // a long think: whole phrases repeat, nothing breaks
        const id = n % 3 === 1 ? 'five' : 'three', s0 = await S(), big = s0.bigNow[id === 'three' ? 0 : 1]; let aims = [...good[id]];
        if (label === `${ver} misses` && (n % 4 === 3 || (big && !missBig))) { aims = aims.map((x, k) => (k === aims.length - 1 ? null : x)); if (big) missBig = true; }
        const r = await combo(id, aims, label === `${ver} perfect` && big && !bigs ? `${ver}big` : null); if (!r) break; const res = strikeRules.resolveCombo(G, f, id, aims, r.big), s = await S(), T = r.times.at(-1); f = res.state;
        if (r.big !== big) fail(`${label} ${n}: the glow said ${big}, the combo was ${r.big}`);
        const acted = s.hero !== f.hero; if (!f.over && acted) f = strikeRules.enemyTurn(G, f).state;
        if (r.total !== res.total || s.energy !== f.energy || s.enemy !== f.enemy || s.hero !== f.hero || s.stage !== f.part) fail(`${label} ${n}: page ${r.total}/${s.energy}/${s.enemy}/${s.hero}/${s.stage}, rules ${res.total}/${f.energy}/${f.enemy}/${f.hero}/${f.part}`);
        waits.push(r.times[0] - s0.now); const jumps = r.sounds.filter((e) => e.name === 'section'), beat = r.song + (T - r.t0) / D.beatMs; if (Math.abs(beat / 4 - Math.round(beat / 4)) > 0.003) fail(`${label} ${n}: the finisher is off the bar`);
        const stabs = r.sounds.filter((e) => e.tag === 'hit' && e.midi); if (r.complete && (!r.sounds.some((e) => e.name === 'g_slam') || stabs.some((e) => ![0, 1, 3, 5, 7, 8, 10].includes(e.midi % 12)))) fail(`${label} ${n}: hits are not in the song's key`);
        if (r.big && r.complete) { bigs++; const at = L.fromBar + beat / 4; if (Math.abs(at - L.stages[stage].drop) > 0.02) fail(`${label} ${n}: big finish at bar ${at.toFixed(2)}, the drop is at ${L.stages[stage].drop}`); if (jumps.some((j) => Math.abs(j.ms - T) < 400)) fail(`${label} ${n}: the song was cut at the drop`); stage++; if (stage === 3) await shot(page, name, `${label.replace(' ', '-')}-mid`); }
        if (r.big && !r.complete && !jumps.some((j) => j.ms - T < 200 && j.ms >= T - 1 && j.block === `bar ${L.stages[stage].hold}`)) fail(`${label} ${n}: a missed big combo did not bring the groove back (${JSON.stringify(jumps)})`);
        const lit = await page.locator('#energy b.on').count(); if (f.over !== 'win' && lit !== f.energy) fail(`${label} ${n}: the meter shows ${lit}, energy ${f.energy}`);
        if (f.energy === L.need && label === `${ver} perfect` && !bigs) await shot(page, name, `${ver}-full`);
      }
      const all = (await page.evaluate((k) => window.__game.audioLog.slice(k).filter((e) => e.name === 'section').map((e) => ({ block: e.block, bar: e.bar, late: e.late, ms: e.ms })), from)); repeats = all.length; const ok = L.stages.flatMap((x) => [`bar ${x.hold}`, `bar ${x.far}`]); for (const e of all) if (!ok.includes(e.block)) fail(`${label}: the song jumped to ${e.block}`);
      const end = await S(); if (end.over !== 'win' || bigs !== 6) fail(`${label}: ${end.over} after ${n} combos, ${bigs} drops`); await adv(500); if (label === `${ver} perfect`) await shot(page, name, `${ver}-win`);
      summaries.push(`[${name}] strike: ${label}: ${n} combos, ${bigs} drops, ${(end.now / 1000).toFixed(0)} s, ${repeats} repeats, health left ${end.hero}, first press ${Math.round(Math.min(...waits))} to ${Math.round(Math.max(...waits))} ms after choosing`);
    }
    await start(`?test&noguide&v=${ver}`); for (let i = 0; i < 40 && (await S()).phase === 'choose'; i++) await combo('three', [null]); if ((await S()).over !== 'loss') fail(`${ver}: never pressing did not lose`);
    if (await page.locator('#ver button').count() !== ('GH'.includes(ver) ? 4 : 3)) fail(`${ver}: the picker should show J, K and L (and the one you are on)`); await start(`?test&noguide&old&v=${ver}`); await click('[data-v=F]'); await adv(300); await page.waitForFunction(() => window.__game.state().phase === 'choose'); if ((await S()).rules.enemyHp !== D.flow2.F.rules.enemy.hp || (await page.locator('#barE u').count()) || (await page.locator('#energy b').count()) !== 5) fail(`switching from ${ver} to F kept its rules or meters`); }
  // H: help for a first fight. The tips show, follow what the player does, go for good after one fight or on Skip, and never catch a press; the road to the drop fills; the result card counts right
  if (part('polish')) {
    const vis = (q) => page.locator(q).isVisible(), forget = () => page.evaluate(() => localStorage.removeItem('strike.learned')).catch(() => {});
    await start('?test&v=H'); await forget(); await start('?test&v=H'); await adv(600); if (!(await vis('#tip'))) fail('H: no tip at the start of a first fight'); await shot(page, name, 'H-tip');
    const D2 = { three: [0, 0, 0], five: [0, 0, 0, 0, 0] }; let n = 0, whole = 0, hits = 0, due = 0, road = 0, run = 0, best = 0;
    for (; n < 45 && (await S()).phase === 'choose'; n++) { const id = n % 3 === 1 ? 'five' : 'three', s0 = await S(), aims = [...D2[id]]; if (n === 3) aims[1] = null; if (s0.bigNow.some(Boolean)) { await adv(17); if (await vis('#road')) road++; else fail(`H: the build is on at combo ${n} and the road to the drop is not there`); }
      const r = await combo(id, aims, null); if (!r) break; for (const x of aims) { due++; if (x === null) break; hits++; } if (r.complete) { whole++; run++; best = Math.max(best, run); } else run = 0; }
    await adv(500); if (!road) fail('H: the road to the drop never showed'); if (await vis('#tip')) fail('H: a tip is still up after the fight'); const card = (await page.locator('#card b').allTextContents()).map((x) => x.replace(/\s/g, '')); if (card.join() !== [`${whole}/${n}`, `${Math.floor((100 * hits) / due)}%`, '6/6', `${best}`].join()) fail(`H: the result card says ${card.join()}, the fight was ${whole}/${n}, best run ${best}`); await shot(page, name, 'H-card');
    await page.keyboard.press('Enter'); await adv(2000); if (await vis('#card') || await vis('#tip')) fail('H: the card or a tip is there in the second fight');
    await forget(); await start('?test&v=H'); await adv(600); await click('#tip button'); await adv(50); if (await vis('#tip')) fail('H: Skip tips did not work'); await start('?test&v=H'); await adv(600); if (await vis('#tip')) fail('H: tips came back after Skip');
    // picking at once after "Now!" while a slow device still has her walking back: the old walk must not wipe the new combo
    await start('?test&old&v=H&noguide'); const lost = await page.evaluate(async () => { const g = window.__game, key = (code) => dispatchEvent(new KeyboardEvent('keydown', { code, bubbles: true, cancelable: true })); let i = 0, seen = 0, ch = null, d = 0, st = null; for (let n = 0; n < 9000; n++) { const s0 = g.state(), l0 = g.log.combos.at(-1), z = s0.phase === 'combo' && s0.combo?.ended && l0?.complete && st !== l0 && s0.now > l0.times.at(-1) + 420 ? 400 : 33; if (z > 33) st = l0; await g.advance(z, z); const s = g.state(), c = s.combo; if (s.phase === 'over') break; if (s.phase === 'choose') { if (ch === null) { ch = s.now; const l = g.log.combos.at(-1); d = l?.complete && s.now - l.times.at(-1) < 1300 ? 0 : 600; if (!d && g.view.run) seen++; } if (s.now >= ch + d) { key(i++ % 3 === 1 ? 'Digit2' : 'Digit1'); ch = null; } } else ch = null; if (s.phase === 'combo' && c && !c.ended && s.now >= c.times[c.k] - 17) { if (!g.view.run) return 'lost'; key('Space'); } } return seen; });
    await start('?test&old&v=H&noguide'); const left = await page.evaluate(() => { document.querySelector('#ver [data-v=G]').click(); return window.__game.audioLog.filter((e) => e.tag === 'count' && !e.cancelled).length; }); if (left) fail(`H: ${left} count-in sounds would play on over G`);
    if (lost === 'lost') fail('H: a combo picked while she still walked back was wiped, the fight is stuck'); else if (!lost) fail('H: the walking-back test never met its case');
    await start('?test&v=G'); await adv(50); if (await vis('#tip') || await vis('#road') || await vis('#card')) fail('G shows something that belongs to H'); summaries.push(`[${name}] strike: H first fight: tips, road and card fine, ${whole} of ${n} combos on the card`);
  }
  // ---- version I: the drop streak. Drops in a row earn a move of 2, 3, 4, then 5; every blow is heard and seen on its beat; a lost drop starts the count again
  if (part('streak')) { const G = strikeRules.rulesFor(D, 'I'), L = D.flow2.I, OK = { three: [0, 5, -5], five: [0, 0, 5, 0, -5] };
    for (const [label, miss] of [['I perfect', []], ['I broken', [1, 4, 7, 10, 13]]]) { // miss = which of the big combos lose their last press
      await start('?test&noguide&v=I'); let f = strikeRules.createFight(G), n = 0, bigs = 0, tiers = [], worst = 0, wraps = 0, wrong = 0; const from = await page.evaluate(() => window.__game.audioLog.length);
      for (; n < 90 && (await S()).phase === 'choose'; n++) {
        const id = n % 3 === 1 ? 'five' : 'three', s0 = await S(), big = s0.bigNow[id === 'three' ? 0 : 1]; let aims = [...OK[id]]; if (big && miss.includes(bigs++)) aims[aims.length - 1] = null;
        const r = await combo(id, aims, null); if (!r) break; const res = strikeRules.resolveCombo(G, f, id, aims, r.big), T = r.times.at(-1); f = res.state;
        for (let k = 0; k < 60 && !['choose', 'over'].includes((await S()).phase); k++) await adv(250);
        const tier = r.big && res.complete && !f.over && f.chain >= 2 ? Math.min(5, f.chain) : 0, e = await page.evaluate(() => { const x = window.__game.log.encores || []; return { n: x.length, last: x.at(-1), blows: window.__game.audioLog.filter((a) => a.tag === 'encore' && !a.cancelled && (a.name === 'g_punch' || a.name === 'g_slam')).map((a) => a.ms) }; });
        if (tier) { tiers.push(tier); const X = D.encore[tier], h = e.last.plan.hits; if (e.n !== tiers.length || e.last.tier !== tier) { fail(`${label} ${n}: ${tier} in a row did not bring its move`); break; }
          if (h.length !== X.hits + 1 || h.reduce((a, b) => a + b.dmg, 0) !== X.damage || e.last.hits.length !== h.length) fail(`${label} ${n}: move ${tier} landed ${e.last.hits.length} of ${h.length} blows for ${h.reduce((a, b) => a + b.dmg, 0)}`);
          h.forEach((b, i) => { const want = T + b.b * D.beatMs, seen = Math.abs(e.last.hits[i] - want), heard = Math.min(...e.blows.map((x) => Math.abs(x - want))); worst = Math.max(worst, seen, heard); }); f = strikeRules.streakMove(f, X.damage); }
        else if (e.n !== tiers.length) fail(`${label} ${n}: a move came without a streak`);
        const s = await S(); if (!f.over && s.hero !== f.hero) f = strikeRules.enemyTurn(G, f).state; if (tier && s.hero !== s0.hero) fail(`${label} ${n}: the enemy struck back during a streak move`);
        if (s.enemy !== f.enemy || s.hero !== f.hero || s.stage !== f.part) fail(`${label} ${n}: page ${s.enemy}/${s.hero}/${s.stage}, rules ${f.enemy}/${f.hero}/${f.part}`); if (f.over !== 'win' && await page.locator('#streak i.on').count() !== Math.min(5, f.chain)) fail(`${label} ${n}: the streak shows ${await page.locator('#streak i.on').count()}, it is ${f.chain}`);
      }
      const jumps = await page.evaluate((k) => window.__game.audioLog.slice(k).filter((e) => e.name === 'section'), from); for (const j of jumps) if (!L.stages.some((x) => [`bar ${x.hold}`, `bar ${x.far}`].includes(j.block))) fail(`${label}: the song jumped to ${j.block}`);
      if (worst > 20) fail(`${label}: a blow was ${worst.toFixed(0)} ms off its beat`); const end = await S(); if (label === 'I perfect' && (tiers.join() !== '2,3,4,5' || end.over !== 'win')) fail(`I: a perfect fight played moves ${tiers}, ${end.over}`);
      if (label === 'I broken' && (end.stage <= 6 || end.over !== 'win' || tiers.some((x) => x !== 2) || tiers.length < 2)) fail(`I: a broken streak played moves ${tiers} and ended at drop ${end.stage}, ${end.over}`); await adv(600); if (label === 'I perfect') await shot(page, name, 'I-win');
      summaries.push(`[${name}] strike: ${label}: ${n} combos, moves ${tiers.join(' ') || 'none'}, blows at most ${worst.toFixed(0)} ms off the beat, ${end.stage} drops, ${(end.now / 1000).toFixed(0)} s, ${end.over}, health left ${end.hero}`); }
    // leaving in the middle of a move: nothing of it may stay on screen or sound on
    await start('?test&noguide&old&v=I'); for (let n = 0; n < 40; n++) { await page.waitForFunction(() => window.__game.state().phase === 'choose'); await page.keyboard.press('1'); for (const t of (await S()).combo.times) { await adv(t - (await S()).now); await page.keyboard.press('Space'); } for (let k = 0; k < 40 && (await S()).phase !== 'choose' && !(await page.evaluate(() => window.__game.log.encores?.length)); k++) await adv(100); if (await page.evaluate(() => window.__game.log.encores?.length)) break; }
    await adv(2100); await shot(page, name, 'I-move'); await page.keyboard.press('Space'); await click('[data-v=G]'); await adv(400); const left = await page.evaluate(() => ({ s: window.__game.audioLog.filter((e) => e.tag === 'encore' && !e.cancelled && e.ms > window.__game.state().now).length, sky: +document.getElementById('sky').style.opacity, g: document.querySelectorAll('.ghost').length, t: !document.getElementById('tally').hidden, row: !document.getElementById('streak').hidden }));
    if (left.s || left.sky || left.g || left.t || left.row) fail(`I: leaving mid-move left something behind ${JSON.stringify(left)}`);
  }
  // ---- version J: the game deals the attacks. Each lands on its own bar of a song that plays once; the page and the rules agree press for press; the last drop ends a perfect fight
  if (part('nonstop')) { const G = strikeRules.rulesFor(D, 'J'), J = D.flow2.J, { nextEntry, startOf, freeAfter } = await import('../src/strike/chart.js'), { planMove } = await import('../src/strike/encore.js');
    for (const [label, aim] of [['J perfect', () => 0], ['J mixed', (n, k, e, len) => (e.big ? (n % 2 && k === len - 1 ? null : 30) : n % 5 === 2 && k === 1 ? 110 : (n * 17 + k * 29) % 90 - 45)], ['J never', () => null], ['J too little', (n, k, e) => (e.foe && !(e.big && e.end % 4 === 3 && e.end !== 87) ? 0 : null)]]) {
      await open('?test&noguide&v=J'); await click('#go'); await page.waitForTimeout(100); await adv(2000); await page.waitForFunction(() => window.__game.state().phase !== 'count' && ['deal', 'combo'].includes(window.__game.state().phase), null, { timeout: 5000 }).catch(() => fail(`${label}: the fight did not open`));
      const from = await page.evaluate(() => window.__game.audioLog.length); let f = strikeRules.createFight(G), at = J.fromBar, n = 0, tiers = [], off = 0, lead = 1e9;
      for (;; n++) { const e = f.over ? null : nextEntry(J, G.combos, at); for (let i = 0; i < 400 && !['over'].includes((await S()).phase) && !(e && (await S()).entry?.end === e.end && (await S()).phase === 'combo'); i++) await adv(50);
        const s0 = await S(); if (s0.phase === 'over' || !e) { if (e && s0.phase === 'over') fail(`${label}: the fight ended before the attack at bar ${e.end}`); break; }
        const c = s0.combo, len = c.times.length, aims = c.times.map((_, k) => aim(n, k, e, len)); lead = Math.min(lead, c.times[0] - s0.now); off = Math.max(off, Math.abs(s0.songBar + (c.times.at(-1) - s0.now) / bar - e.end) * bar); if (c.id !== e.id) { fail(`${label}: bar ${e.end} brought ${c.id}, the chart says ${e.id}`); break; }
        for (let k = 0; k < len; k++) { if (aims[k] === null) break; await to(c.times[k] + aims[k]); await press(); if (label === 'J perfect' && e.big && n > 12 && k === 1) await seen(`${label} ${n}`); if (label === 'J perfect' && (n === 2 || (e.end === 87 && k === 5)) && k === (n === 2 ? 1 : 5)) await shot(page, name, n === 2 ? 'J-press' : 'J-last'); if (Math.abs(aims[k]) > D.press.halfWindowMs) break; }
        const was = f, res = strikeRules.resolveCombo(G, f, e.id, aims, !!e.big); f = res.state; at = e.end; if (f.over) continue; await adv(120);
        const tier = e.big && res.complete && f.chain >= 2 ? Math.min(5, f.chain) : 0; if (tier) { const m = planMove({ ...D.encore[tier], damage: G.moves[tier] }, e.end); tiers.push(tier); f = strikeRules.streakMove(f, m.total, G); at = e.end + m.end / 4; } else { if (e.foe) f = strikeRules.enemyTurn(G, f, res.complete).state; at = freeAfter(J, e, e.foe); }
        for (let i = 0; i < 400 && (await S()).phase === 'combo' && (await S()).entry?.end === e.end; i++) await adv(50); const s = await S(); if (s.hero !== f.hero || s.enemy !== f.enemy || (!f.over && s.energy !== f.energy)) { fail(`${label} bar ${e.end}: page ${s.enemy}/${s.hero}/${s.energy}, rules ${f.enemy}/${f.hero}/${f.energy}`); break; } if (!f.over && await page.locator('#energy b.on').count() !== f.energy) fail(`${label} bar ${e.end}: the power meter is wrong`); }
      const end = await S(), jumps = await page.evaluate((k) => window.__game.audioLog.slice(k).filter((x) => x.name === 'section').length, from), over = ['J never', 'J too little'].includes(label) ? 'loss' : 'win', word = await page.textContent('#banner .bt'); if (label === 'J too little' && (end.hero <= 0 || word !== 'Song over')) fail(`${label}: health ${end.hero}, banner ${word}`); if (jumps) fail(`${label}: the song jumped ${jumps} times`); if (off > 6) fail(`${label}: an attack is ${off.toFixed(0)} ms off its bar`); if (lead < 700) fail(`${label}: only ${lead.toFixed(0)} ms to a first press`);
      if (end.over !== over || f.over !== over && label !== 'J never' && label !== 'J too little') fail(`${label}: ended in ${end.over}, rules ${f.over}`); if (label === 'J perfect' && (tiers.join() !== '2,3,4,5' || at < 87)) fail(`${label}: moves ${tiers}, ended at bar ${at}`); await adv(600); await shot(page, name, label.replace(' ', '-') + '-end');
      summaries.push(`[${name}] strike: ${label}: ${n} attacks, moves ${tiers.join(' ') || 'none'}, ${end.over}, health left ${end.hero}, no jumps in the song, ${off.toFixed(1)} ms off its bars, first press at least ${lead.toFixed(0)} ms away`); }
    // reaching the end of the song with her still standing is a loss, and Fight again starts clean
    await page.evaluate(() => { document.querySelector('[data-again]').click(); }); await adv(2500); if (!['deal', 'combo'].includes((await S()).phase) || (await S()).enemy !== G.enemy.hp || await page.locator('#card').isVisible()) fail('J: Fight again did not start clean');
    await open('?test&noguide&old&v=J'); await click('#go'); await page.waitForTimeout(100); await adv(2500); await click('[data-v=I]'); await adv(2200); if ((await S()).phase !== 'choose' || await page.locator('#deal').isVisible() || !(await page.isVisible('#pick'))) fail('J: switching to I left the strip or no buttons');
  }
  // ---- version K: energy sets off the finishers, she never strikes back, and a drop has to be earned: landed, the full song opens; missed, the quiet one
  // version L: does the attack itself say when? Every wind-up, tone and box must end exactly on its press, whatever the gap
  async function readable(G, K) {
    const X = K.cue, all = await page.evaluate(() => { const g = window.__game; return { w: g.audioLog.filter((e) => e.name === 'windup'), c: g.log.combos.map((c) => ({ id: c.id, times: c.times, n: c.verdicts.length })) }; }), ends = new Set(all.c.flatMap((c) => c.times.map((t) => t.toFixed(1))));
    if (all.w.length < 8 || all.w.some((e) => !ends.has(e.endMs.toFixed(1)))) fail(`L: a wind-up's tone does not end on a press (${all.w.length} tones)`);
    const peaks = []; for (const ms of [130, 256, 460]) peaks.push(ms - await page.evaluate((x) => window.__game.audio.windupPeak(x, 65), ms)); if (peaks.some((d) => Math.abs(d) > 15)) fail(`L: the tone is loudest ${peaks.map((x) => x.toFixed(0))} ms before the press`);
    await open('?test&noguide&v=L'); await click('#go'); await page.waitForTimeout(100); await adv(1700); let last = null, got = null; const boxes = () => page.evaluate(() => ['sqO', 'sqO2', 'sqO3'].filter((i) => !document.getElementById(i).hidden).map((i) => parseFloat(document.getElementById(i).style.width))), hero = () => page.evaluate(() => { const u = document.querySelectorAll('#units > *')[0], e = [...document.querySelectorAll('#units *')].find((n) => /rotate\(/.test(n.style.transform)); return (e || u).style.transform; });
    for (let i = 0; i < 1500 && !got; i++) { const s = await S(); if (s.phase !== 'combo' || !s.entry || s.entry.end === last) { await adv(50); continue; } last = s.entry.end; const t = s.combo.times;
      if (s.entry.id !== 'five') { for (const x of t) { await to(x); await press(); } continue; }
      await to(t[0]); await press(); await to(t[1] - 5); await press(); await adv(75); const three = await boxes(), strip = await page.locator('#deal i').count(), box = await page.locator('#deal').boundingBox(), top = await page.evaluate(() => parseFloat(document.body.style.getPropertyValue('--head'))), bar = await page.locator('#barE').boundingBox(); await shot(page, name, 'L-three'); await to(t[2] - 150); const coil = await hero(); await shot(page, name, 'L-coil'); await to(t[2] + 82); await press(); /* late, but inside a quick press's wider window */ const wide = (await S()).combo.k === 3; await to(t[3] - 10); await shot(page, name, 'L-blade'); const reach = await hero(); await to(t[3] - 82); got = { three, strip, box, top, bar, coil, reach, wide }; }
    const x = (m) => +m.match(/translate\((-?[\d.]+)px/)[1], turn = (m) => +m.match(/rotate\((-?[\d.]+)deg/)[1]; if (!got) { fail('L: Sunfall Rush never came'); return; }
    if (got.three.length !== 3 || !(got.three[0] < got.three[1] && got.three[1] < got.three[2])) fail(`L: after a quick press the next three boxes should be nested: ${got.three}`); if (!got.wide) fail('L: a quick press 82 ms late did not count'); if (turn(got.coil) > -6 || turn(got.reach) < -2 || x(got.reach) < x(got.coil) + 20) fail(`L: she does not coil and lunge: ${got.coil} then ${got.reach}`);
    if (got.strip !== 5 || await page.locator('#lane').isVisible() || got.box.x < 0 || got.box.x + got.box.width > page.viewportSize().width || got.box.y < got.bar.y + got.bar.height || got.box.y + got.box.height > got.top + 4) fail(`L: the line of marks is wrong or in the way: ${JSON.stringify([got.strip, got.box, got.bar, got.top])}`);
    if (strikeRules.judge(G, 82) !== 'late' || strikeRules.judge(G, 82, strikeRules.windowOf(G, 'five', 2)) !== 'good' || strikeRules.windowOf(G, 'five', 1) !== 1 || strikeRules.windowOf(strikeRules.rulesFor(D, 'K'), 'five', 2) !== 1) fail('L: the wider window is on the wrong presses');
    summaries.push(`[${name}] strike: L: ${all.w.length} tones all end on a press, loudest ${peaks.map((d) => d.toFixed(0)).join(', ')} ms from it; after a quick press three boxes stand ${got.three.map((z) => z.toFixed(0)).join(' / ')} wide; she leans ${turn(got.coil)} degrees back, then lunges ${(x(got.reach) - x(got.coil)).toFixed(0)}`);
  }
  for (const ver of ['K', 'L']) if (part(ver === 'K' ? 'finishers' : 'readable')) { const G = strikeRules.rulesFor(D, ver), K = D.flow2[ver], wide = (id, k) => D.press.halfWindowMs * strikeRules.windowOf(G, id, k), { nextNew, freeAfter, callFor, firstOf } = await import('../src/strike/chart.js'), { settle, firesOn, freeFrom } = await import('../src/strike/levels.js');
    for (const [label, aim] of [[`${ver} perfect`, () => 0], [`${ver} early`, (n, k, e, len) => (k === len - 1 ? -45 : 20)], [`${ver} mixed`, (n, k, e, len) => (e.big ? (e.end === 31 ? (k ? null : 0) : e.end === 43 && k === len - 1 ? null : 30) : n % 5 === 2 && k === 1 ? 110 : (n * 17 + k * 29) % 90 - 45)], [`${ver} never`, () => null]]) {
      await open('?test&noguide&v=' + ver); await click('#go'); await page.waitForTimeout(100); await adv(2000); await page.waitForFunction(() => ['deal', 'combo'].includes(window.__game.state().phase), null, { timeout: 5000 }).catch(() => fail(`${label}: the fight did not open`));
      const from = await page.evaluate(() => window.__game.audioLog.length); let f = strikeRules.createFight(G), at = K.fromBar, n = 0, tiers = [], off = 0, lead = 1e9, calls = 0, bad = 0; const met = {};
      for (;; n++) { const e = f.over ? null : nextNew(K, G.combos, at, met); let wearsSeen = null;
        for (let i = 0; i < 400; i++) { const s = await S(); if (s.phase === 'over' || (e && s.entry?.end === e.end && s.phase === 'combo')) break; await adv(50); }
        const s0 = await S(); if (s0.phase === 'over' || !e) { if (e && s0.phase === 'over') fail(`${label}: the fight ended before the attack at bar ${e.end}`); break; }
        const h = callFor(K, G.combos[e.id], firstOf(K, G.combos, e), at - K.restBeats / 4, met[e.id] || 0); if (h) calls += h.beats.length; else if (!met[e.id] && !e.big) fail(`${label}: ${e.id} was new at bar ${e.end} and was not played to her first`); met[e.id] = (met[e.id] || 0) + 1;
        const c = s0.combo, len = c.times.length, aims = c.times.map((_, k) => aim(n, k, e, len)), fires = firesOn(D, K, G, f, e); lead = Math.min(lead, c.times[0] - s0.now); off = Math.max(off, Math.abs(s0.songBar + (c.times.at(-1) - s0.now) / bar - e.end) * bar); if (c.id !== e.id) { fail(`${label}: bar ${e.end} brought ${c.id}, the chart says ${e.id}`); break; }
        const lane = (s0.lane || []).find((x) => x[2] !== 'call' && Math.abs(x[1] - firstOf(K, G.combos, e)) < 0.002); if (ver === 'K' && (!lane || (lane[2] === 'fin') !== fires || (!fires && (lane[2] === 'drop') !== !!e.big))) fail(`${label} bar ${e.end}: the lane shows ${JSON.stringify(lane)}`);
        for (let k = 0; k < len; k++) { if (aims[k] === null) break; await to(c.times[k] + aims[k]); await press(); if (label.endsWith('perfect') && ((n === 1 && k === 1) || (e.end === 31 && k === 2))) await shot(page, name, `${ver}-${n === 1 ? 'press' : 'ride'}`); if (Math.abs(aims[k]) > wide(e.id, k)) break; }
        const res = strikeRules.resolveCombo(G, f, e.id, aims, !!e.big), x = settle(D, K, G, res.state, e, res.complete); f = x.state; at = e.end;
        if (e.big || fires) { for (let i = 0; i < 400 && !(await S()).combo?.ended; i++) await adv(20); await adv(100); wearsSeen = (await S()).wears; if (wearsSeen !== (res.complete ? 'big' : 'low')) { bad++; fail(`${label} bar ${e.end}: ${res.complete ? 'landed' : 'missed'}, and the song is ${wearsSeen}`); } } else await adv(120);
        if (x.move) { tiers.push(x.move.tier); f = strikeRules.streakMove(f, x.move.plan.total, G); at = freeFrom(e, x.move.plan); } else at = freeAfter(K, e);
        for (let i = 0; i < 400 && (await S()).phase === 'combo' && (await S()).entry?.end === e.end; i++) await adv(50);
        const s = await S(); if (s.hero !== G.hero.hp || s.enemy !== f.enemy || (!f.over && (s.energy !== f.energy || s.level !== f.part))) { fail(`${label} bar ${e.end}: page ${s.enemy}/${s.energy}/${s.level}, rules ${f.enemy}/${f.energy}/${f.part}`); break; } if (!f.over && await page.locator('#energy b.on').count() !== f.energy) fail(`${label} bar ${e.end}: the energy meter is wrong`); }
      const end = await S(), log = await page.evaluate((k) => { const l = window.__game.audioLog.slice(k); return { jumps: l.filter((x) => x.name === 'section').length, calls: l.filter((x) => x.tag === 'call' && x.name === 'h_hat').length }; }, from), over = label.endsWith('never') ? 'loss' : 'win', word = await page.textContent('#banner .bt');
      if (log.jumps) fail(`${label}: the song jumped ${log.jumps} times`); if (off > 6) fail(`${label}: an attack is ${off.toFixed(0)} ms off its bar`); if (lead < 380) fail(`${label}: only ${lead.toFixed(0)} ms to a first press`);
      if (end.over !== over || (label.endsWith('never') && word !== 'Song over')) fail(`${label}: ended in ${end.over}, banner ${word}`); if (over === 'win' && tiers.join() !== '2,3,4,5') fail(`${label}: finishers ${tiers}`);
      await adv(600); await shot(page, name, label.replace(' ', '-') + '-end'); summaries.push(`[${name}] strike: ${label}: ${n} combos, finishers ${tiers.map((t) => t - 1).join(' ') || 'none'}, ${end.over}, no jumps in the song, ${off.toFixed(1)} ms off its bars, first press at least ${lead.toFixed(0)} ms away, ${log.calls} notes played ahead of new combos (${calls} planned), the song wore the right version after every drop${bad ? ': NO' : ''}`); }
    await page.evaluate(() => { document.querySelector('[data-again]').click(); }); await adv(2500); { const s = await S(); if (!['deal', 'combo'].includes(s.phase) || s.enemy !== G.enemy.hp || s.energy !== 0 || s.level !== 0 || s.wears !== 'plain' || await page.locator('#card').isVisible()) fail(`${ver}: Fight again did not start clean ${JSON.stringify([s.phase, s.enemy, s.energy, s.level, s.wears])}`); }
    if (ver === 'L') await readable(G, K); else {
    if (!await page.locator('#lane').isVisible() || await page.locator('#barH .hp').isVisible()) fail('K: no lane, or her health bar is there'); { const b = await page.locator('#lane').boundingBox(), v = page.viewportSize(); if (b.x < 0 || b.x + b.width > v.width || b.y + b.height > v.height) fail('K: the lane runs off the screen'); const top = await page.evaluate(() => parseFloat(document.body.style.getPropertyValue('--head'))), e = await page.locator('#barE').boundingBox(); if (b.y + b.height > top + 2 || top - b.y - b.height > 40 || b.y < e.y + e.height) fail(`K: the lane is not between the health bar and their heads: ${JSON.stringify([e.y + e.height, b.y, b.y + b.height, top])}`); } }
    await click('[data-v=J]'); await adv(2500); if (!['deal', 'combo'].includes((await S()).phase) || await page.locator('#lane').isVisible() || await page.locator('#sqO2').isVisible() || !await page.locator('#barH .hp').isVisible()) fail(ver + ': switching to J left the lane or no health bar');
  }
  // ---- real time, real sound
  if (part('real')) {
  // F: a song that fails to load says so and can be tried again; switching version just after choosing leaves only one song playing
  { let block = true; const quiet = failures.length; await page.route('**/f_song.mp3', (x) => (block ? x.abort() : x.continue())); await open('?v=F'); await click('#go'); await page.waitForFunction(() => window.__game.state().phase === 'over', null, { timeout: 15000 }).catch(() => fail('F: no way on when the song does not load'));
    failures.splice(0, failures.length, ...failures.filter((x, i) => i < quiet || !/ERR_FAILED|Failed to fetch/.test(x))); block = false; await click('[data-again]'); await page.waitForFunction(() => window.__game.state().phase === 'choose', null, { timeout: 15000 }); await page.unroute('**/f_song.mp3'); await page.waitForTimeout(600);
    await click('#pick [data-c=three]'); await click('[data-v=A]'); /* its 2 MB track may still be on its way */ await page.waitForFunction(() => window.__game.state().phase === 'choose', null, { timeout: 15000 }); await page.waitForTimeout(350); const m = (await S()).sound.music; if (m !== 4) fail(`switching from F to A mid-choice left ${m} music tracks playing, expected 4`); }
  const t0 = Date.now(); await open('?v=B&debug'); const load = Date.now() - t0; if (load > TARGET.loadMs) fail(`load ${load} ms`);
  await page.evaluate(() => { const g = window.__game, an = g.audio.ctx.createAnalyser(); an.fftSize = 2048; g.audio.out.connect(an); const b = new Float32Array(2048); window.__peak = 0; window.__loud = 0; setInterval(() => { an.getFloatTimeDomainData(b); for (const x of b) window.__peak = Math.max(window.__peak, Math.abs(x)); }, 20); });
  await click('#go'); await page.waitForFunction(() => window.__game.state().phase === 'choose', null, { timeout: 15000 }); await page.waitForTimeout(800);
  const errs = [], delays = [];
  for (const id of ['three', 'five']) {
    await page.waitForFunction(() => window.__game.state().phase === 'choose', null, { timeout: 20000 }); await page.waitForTimeout(300);
    if (touch) await page.tap(`#pick [data-c=${id}]`); else await page.keyboard.press(id === 'three' ? '1' : '2');
    for (const t of (await S()).combo.times) { await page.evaluate((x) => new Promise((res) => { const f = () => (performance.now() >= x - 6 ? res() : setTimeout(f, 1)); f(); }), t); await press(); }
    const got = await page.evaluate(() => { const g = window.__game, l = g.log.combos.length - 1, p = g.log.presses.filter((x) => x.combo === l); return p.map((x) => ({ ms: x.ms, v: x.v, heard: (g.audioLog.findLast((e) => e.name.startsWith('impact') && Math.abs(e.asked - x.t) < 80)?.ms ?? NaN) - x.t })); });
    for (const g of got) { errs.push(g.ms); if (!strikeRules.landed(g.v)) fail(`real time ${id}: a press aimed at the moment was ${g.v} (${g.ms} ms)`); else delays.push(g.heard); }
  }
  await page.waitForTimeout(400); await shot(page, name, 'realtime');
  // a stuck frame must not turn a press made in time into a miss
  await page.waitForFunction(() => window.__game.state().phase === 'choose', null, { timeout: 20000 }); await page.waitForTimeout(300);
  if (touch) await page.tap('#pick [data-c=three]'); else await page.keyboard.press('1');
  { const t = (await S()).combo.times[0]; await page.evaluate((x) => { setTimeout(() => { const e = performance.now() + 220; while (performance.now() < e); }, x - 60 - performance.now()); }, t); await page.waitForTimeout(Math.max(0, t - 5 - await page.evaluate(() => performance.now()))).catch(() => {}); }
  await press(); await page.waitForTimeout(300); const stuck = await page.evaluate(() => window.__game.log.presses.at(-1)); if (stuck.v === 'missed') fail('a press made in time during a stuck frame counted as a miss'); else summaries.push(`[${name}] strike: a press during a stuck frame still counts (${stuck.v}, ${stuck.ms} ms)`);
  // mute really silences the page
  await click('#mute'); await page.waitForTimeout(500); await page.evaluate(() => { window.__peakWas = window.__peak; window.__peak = 0; }); await page.waitForTimeout(700); if (await page.evaluate(() => window.__peak) > 0.002) fail('mute left sound on'); await page.evaluate(() => { window.__peak = window.__peakWas; });
  const e = await S(), peak = await page.evaluate(() => window.__peak), worst = [...delays].sort((a, b) => a - b)[delays.length >> 1], slowest = Math.max(...delays), out = e.sound.output * 1000 || e.sound.lagMs;
  if (!(peak > 0.05)) fail('real time: no sound came out'); if (peak > 1.05) fail(`real time: clipped (${peak.toFixed(2)})`);
  if (!(worst < out + (touch ? 45 : 20))) /* a simulated tap reaches the page one or two screen frames late */ fail(`real time: ${worst.toFixed(0)} ms from press to sound, output delay ${out.toFixed(0)} ms`);
  summaries.push(`[${name}] strike: ${wins}no-press play lost both; each idea switches alone; real time: ${errs.length} presses within ${Math.max(...errs.map((x) => Math.abs(x ?? 999))).toFixed(0)} ms, press to sound ${worst.toFixed(0)} ms, slowest ${slowest.toFixed(0)} (${out.toFixed(0)} of it is this machine's own output delay), loudest ${peak.toFixed(2)}, loaded in ${(load / 1000).toFixed(1)} s, ${e.slow} slow frames of ${e.frames}`);
  // D's sounds arrive after the page: switch to it at once, and it must play
  await page.waitForFunction(() => window.__game.state().phase === 'choose', null, { timeout: 20000 }); await click('[data-v=D]'); await page.waitForFunction(() => window.__game.state().phase === 'choose', null, { timeout: 20000 }); await click('#mute'); await page.evaluate(() => { window.__peak = 0; }); await page.waitForTimeout(900); const own = await page.evaluate(() => window.__peak); if (!(own > 0.03)) fail('version D: her track made no sound'); if (own > 1.05) fail('version D: clipped');
  // H in real time: the 2 MB battle track of A to C is not fetched, presses sound at once, and when the phone takes the sound away the fight waits for a tap and comes back on the beat
  { const got = []; const spy = (q) => got.push(q.url()); page.on('request', spy); await open('?v=H&noguide'); await click('#go'); await page.waitForFunction(() => window.__game.state().phase === 'choose', null, { timeout: 20000 }); const heard = [];
    for (const id of ['three', 'five']) { await page.waitForFunction(() => window.__game.state().phase === 'choose', null, { timeout: 30000 }); await page.waitForTimeout(200); if (touch) await page.tap(`#pick [data-c=${id}]`); else await page.keyboard.press(id === 'three' ? '1' : '2');
      if (id === 'three') { const beat = () => page.evaluate(() => { const g = window.__game; return g.audio.songAt(g.audio.toAudio(g.state().combo.times.at(-1))); }), b0 = await beat(); await page.waitForTimeout(250); await page.evaluate(() => window.__game.audio.ctx.suspend()); await page.waitForTimeout(700); if (!(await page.isVisible('#wait'))) fail('H: the sound was taken away and the fight went on'); if (touch) await page.touchscreen.tap(200, 500); else await page.keyboard.press('KeyX'); await page.waitForTimeout(500); const b1 = await beat(); if (await page.isVisible('#wait') || Math.abs(b1 - b0) > 0.06) fail(`H: after the sound came back the last press is at beat ${b1.toFixed(3)}, before it was ${b0.toFixed(3)}`); }
      for (const t of (await S()).combo.times) { await page.evaluate((x) => new Promise((res) => { const f = () => (window.__game.state().now >= x - 6 ? res() : setTimeout(f, 1)); f(); }), t); await press(); }
      heard.push(...await page.evaluate(() => { const g = window.__game, l = g.log.combos.length - 1; return g.log.presses.filter((x) => x.combo === l).map((x) => ({ v: x.v, ms: (g.audioLog.findLast((e) => e.name.startsWith('impact') && Math.abs(e.asked - x.t) < 80)?.ms ?? NaN) - x.t })); })); }
    page.off('request', spy); const bad = heard.filter((h) => !strikeRules.landed(h.v)); if (bad.length || heard.length !== 8) fail(`H real time: ${heard.length} of 8 presses, ${bad.length} missed`); if (got.some((u) => /drums|guitar|melody|bass\.mp3/.test(u))) fail('H fetched the battle track it never plays');
    summaries.push(`[${name}] strike: H in real time: 8 presses landed, press to sound ${heard.map((h) => h.ms).sort((x, y) => x - y)[4].toFixed(0)} ms, sound taken away and brought back on the beat`); }
  }
  await context.close();
}
// The listening test (listen.html): both recordings load and play, the timeline follows, jumping and switching work.
async function listenPage(name, opts, touch) {
  const ctx = await browser.newContext(opts), page = await ctx.newPage(), bad = (m) => failures.push(`[${name}] listen: ${m}`);
  page.on('pageerror', (e) => bad(e.message)); page.on('console', (m) => m.type() === 'error' && bad(m.text())); page.on('response', (r) => r.status() >= 400 && bad(`${r.status()} ${r.url()}`));
  await page.goto(new URL('listen.html', base).href); const S = () => page.evaluate(() => window.__listen.state()), tap = (q) => (touch ? page.tap(q) : page.click(q));
  for (const v of ['one', 'five']) {
    if ((await S()).which !== v) await tap(`[data-k=${v}]`); await page.waitForFunction(() => window.__listen.au.readyState >= 2, null, { timeout: 20000 });
    if ((await S()).paused) await tap('#play'); const box = await page.locator('#line').boundingBox(); await page.mouse.click(box.x + box.width * 0.9, box.y + 40); await page.waitForTimeout(1500);
    const s = await S(), len = await page.evaluate(() => window.__listen.au.duration); if (s.paused || s.t < len * 0.9 || s.label !== 'Final drop') bad(`${v}: after jumping near the end it showed ${JSON.stringify(s)}`); await shot(page, name, `listen-${v}`);
  }
  await tap('#hits'); await page.waitForTimeout(800); const s = await S(); if (s.hits || s.t < 80) bad(`hit sounds off lost the place: ${JSON.stringify(s)}`);
  if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) bad('the page scrolls sideways'); await ctx.close();
}
if (want('strike') && (!PART || PART === 'real')) for (const [name, [opts, , touch]] of Object.entries(DEVICES)) if (!DEVICE || name === DEVICE) await listenPage(name, opts, touch);
if (want('strike')) for (const [name, [opts, , touch]] of Object.entries(DEVICES)) if (!DEVICE || name === DEVICE) await strike(`${name}-strike`, opts, touch);

// The two sprite pages: every sheet plays every animation, the battlefield's art switch keeps the fight going, blows land on the drawn hit frame.
async function spritePages(name, opts, phone) {
  const context = await browser.newContext(opts), page = await context.newPage(), at = (q) => new URL(q, base).href;
  page.on('console', (m) => { log.push(`[${name}] console.${m.type()}: ${m.text()}`); if (m.type() === 'error') failures.push(`[${name}] console.error: ${m.text()}`); });
  page.on('pageerror', (e) => failures.push(`[${name}] page error: ${e.message}`));
  page.on('response', (r) => { if (r.status() >= 400) failures.push(`[${name}] HTTP ${r.status()} ${r.url()}`); });
  const ready = () => page.waitForFunction(() => window.__state?.().loaded, null, { timeout: 60000 }), limit = (what, ms) => { if (ms > TARGET.loadMs) failures.push(`[${name}] ${what} took ${(ms / 1000).toFixed(1)} s to load`); };
  let t0 = Date.now(); await page.goto(at('sprites.html?manual')); await ready(); const l1 = Date.now() - t0; limit('side by side', l1);
  const seen = await page.evaluate(() => { const m = {}; for (let i = 0; i < 110; i++) { window.__tick(1 / 30); for (const c of window.__state().cells) (m[c.sheet + ' ' + c.anim] ||= new Set()).add(c.frame); } return Object.entries(m).map(([k, v]) => [k, v.size]); });
  for (const [k, n] of seen) if (n < 4) failures.push(`[${name}] ${k}: only ${n} different frames played`);
  await page.evaluate(() => window.__tick(3.6 * 40 + 1.23 - (110 / 30)));
  await page.screenshot({ path: join(OUT, `${name}-side-by-side.png`), fullPage: true });
  await page.click('#big'); await page.evaluate(() => window.__tick(0)); await page.screenshot({ path: join(OUT, `${name}-side-by-side-larger.png`) });
  if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) failures.push(`[${name}] side by side scrolls sideways`);
  t0 = Date.now(); await page.goto(at('spritebattle.html?manual&seed=3')); await ready(); const l2 = Date.now() - t0; limit('battlefield', l2);
  const run = (s) => page.evaluate((n) => { for (let i = 0; i < n; i++) window.__tick(1 / 60); return window.__state(); }, Math.round(s * 60));
  let s = await run(4), t = s.t; await page.screenshot({ path: join(OUT, `${name}-battle-drawn.png`) });
  for (const [what, sel] of [['pixel', '#gFin [data-v=pixel]'], ['repaint', '#gArt [data-v=repaint]'], ['3d', '#gArt [data-v="3d"]'], ['pose', '#gArt [data-v=pose]']]) {
    const before = await page.evaluate(() => window.__state()); await page.click(sel); await page.waitForTimeout(300); await page.waitForLoadState('networkidle'); s = await page.evaluate(() => window.__state());
    if (s.t !== before.t || JSON.stringify(s.units.map((u) => u.hp)) !== JSON.stringify(before.units.map((u) => u.hp))) failures.push(`[${name}] switching to ${what} changed the fight`);
    if (what === 'pixel' ? s.opt.finish !== 'pixel' : s.opt.art !== what) failures.push(`[${name}] ${what} switch did nothing`);
    s = await run(1.2); await page.screenshot({ path: join(OUT, `${name}-battle-${what}.png`) });
  }
  await page.click('#gArt [data-v=drawn]'); await page.waitForTimeout(300); s = await run(40);
  if (!s.ends.length) failures.push(`[${name}] no winner after 45 s`); if (s.round < 2) failures.push(`[${name}] the next round did not start`);
  const bad = s.hits.filter((h) => h.kind !== 'mage' && /^attack/.test(h.drew) && +h.drew.match(/attack(\d+)/)[1] !== +h.drew.split('/')[1]); if (bad.length) failures.push(`[${name}] ${bad.length} blows landed off the drawn hit frame: ${bad[0].drew}`);
  const n1 = s.hits.length; await page.click('#gArt [data-v=anime]'); await page.waitForTimeout(500); await page.waitForLoadState('networkidle'); s = await run(3.3); await page.screenshot({ path: join(OUT, `${name}-battle-swordswomen.png`) });
  if (!s.units.some((u) => u.kind === 'sword')) failures.push(`[${name}] swordswomen did not take the field`);
  await page.goto(at('spritebattle.html')); await ready(); await page.waitForTimeout(4000); const live = await page.evaluate(() => window.__state());
  if (live.t < 0.5) failures.push(`[${name}] battlefield is frozen when live`);
  summaries.push(`[${name}] side by side ${(l1 / 1000).toFixed(1)} s, battlefield ${(l2 / 1000).toFixed(1)} s to load; ${seen.length} animations play; ${n1} blows, all on the drawn hit frame; art switch keeps the fight`);
  notes.push(`[${name}] sprite battlefield runs at ${live.fps.toFixed(0)} fps (cloud, no graphics card)`); await context.close();
}
if (want('sprites')) for (const [name, [opts]] of Object.entries(DEVICES)) await spritePages(`${name}-sprites`, opts, name !== 'laptop');
// The two animal pages: every animal plays every animation, individuals differ, every duel lands on the drawn hit frame, only the cobra fights from range, the round ends and restarts.
async function animalPages(name, opts) {
  const context = await browser.newContext(opts), page = await context.newPage(), at = (q) => new URL(q, base).href;
  page.on('console', (m) => { log.push(`[${name}] console.${m.type()}: ${m.text()}`); if (m.type() === 'error') failures.push(`[${name}] console.error: ${m.text()}`); });
  page.on('pageerror', (e) => failures.push(`[${name}] page error: ${e.message}`));
  page.on('response', (r) => { if (r.status() >= 400) failures.push(`[${name}] HTTP ${r.status()} ${r.url()}`); });
  await page.addInitScript(() => { window.__long = 0; new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__long = Math.max(window.__long, e.duration); }).observe({ entryTypes: ['longtask'] }); });
  const ready = () => page.waitForFunction(() => window.__state?.().loaded, null, { timeout: 60000 }), limit = (what, ms) => { if (ms > TARGET.loadMs) failures.push(`[${name}] ${what} took ${(ms / 1000).toFixed(1)} s to load`); };
  let t0 = Date.now(); await page.goto(at('animals.html?manual')); await ready(); const l1 = Date.now() - t0, f1 = await page.evaluate(() => window.__long); limit('animals side by side', l1);
  const seen = await page.evaluate(() => { const m = {}; for (let i = 0; i < 110; i++) { window.__tick(1 / 20); for (const c of window.__state().cells) (m[c.sheet + ' ' + c.anim] ||= new Set()).add(c.frame); } return Object.entries(m).map(([k, v]) => [k, v.size]); });
  if (seen.length !== 42) failures.push(`[${name}] ${seen.length} animations on the page, expected 42`); for (const [k, n] of seen) if (n < 4) failures.push(`[${name}] ${k}: only ${n} different frames played`);
  await page.screenshot({ path: join(OUT, `${name}-side-by-side.png`), fullPage: true });
  const spill = await page.evaluate(() => window.__spill()); if (spill > 1.5) failures.push(`[${name}] an animal is ${spill.toFixed(1)} times as wide as its cell`);
  await page.click('#big'); await page.evaluate(() => window.__tick(0.4)); await page.screenshot({ path: join(OUT, `${name}-side-by-side-larger.png`) });
  if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) failures.push(`[${name}] animals side by side scrolls sideways`);
  t0 = Date.now(); await page.goto(at('animalbattle.html?manual&seed=1&v=all')); await ready(); const l2 = Date.now() - t0, f2 = await page.evaluate(() => window.__long); limit('animal battlefield', l2);
  const run = (s) => page.evaluate((n) => { for (let i = 0; i < n; i++) window.__tick(1 / 30); return window.__state(); }, Math.round(s * 30));
  let s; for (const [i, sec] of [3.2, 3, 4, 5].entries()) { s = await run(sec); await page.screenshot({ path: join(OUT, `${name}-battle-${i + 1}.png`) }); }
  s = await run(32); if (!s.ends.length) failures.push(`[${name}] no winner after 47 s`); if (s.round < 2) failures.push(`[${name}] the next round did not start`);
  for (const k of ['cheetah', 'elephant', 'eagle', 'cobra', 'frog']) if (!s.hits.some((h) => h.kind === k)) failures.push(`[${name}] the ${k} never landed a hit`);
  const bad = s.hits.filter((h) => h.kind !== 'cobra' && /^attack/.test(h.drew) && +h.drew.match(/attack(\d+)/)[1] !== +h.drew.split('/')[1]); if (bad.length) failures.push(`[${name}] ${bad.length} blows landed off the drawn hit frame: ${bad[0].kind} ${bad[0].drew}`);
  if (s.hits.some((h) => h.kind !== 'cobra' && h.gap > 420)) failures.push(`[${name}] a close fighter hit from far away`);
  await page.goto(at('animalbattle.html?manual&seed=1')); await ready();   // the readable fight: one blow at a time, every signature move seen
  const seq = await page.evaluate(() => { let most = 0; const sig = {}; for (let i = 0; i < 2400 && !window.__state().ends.length; i++) { window.__tick(1 / 30); const s = window.__state(); most = Math.max(most, s.units.filter((u) => u.st === 'attack' && u.pending).length); if (s.act?.sig) sig[s.act.kind] = 1; } const s = window.__state(); return { most, sig: Object.keys(sig), hits: s.hits, end: s.ends[0]?.t, gap: Math.min(...s.hits.slice(1).map((h, i) => h.t - s.hits[i].t)) }; });
  if (seq.most !== 1) failures.push(`[${name}] readable fight: ${seq.most} attacks under way at once`); if (!seq.end || seq.end > 65) failures.push(`[${name}] readable fight ran to ${seq.end} s`); if (seq.gap < 0.6) failures.push(`[${name}] readable fight: two blows ${seq.gap.toFixed(2)} s apart`); if (seq.sig.length < 4) failures.push(`[${name}] readable fight: only ${seq.sig} used a signature move`);
  const off = seq.hits.filter((h) => h.kind !== 'cobra' && /^attack/.test(h.drew) && +h.drew.match(/attack(-?\d+)/)[1] !== +h.drew.split('/')[1]); if (off.length) failures.push(`[${name}] readable fight: ${off.length} blows off the drawn hit frame: ${off[0].kind} ${off[0].drew}`);
  await page.goto(at('animalbattle.html?manual&seed=1')); await ready(); for (const [i, sec] of [5.4, 6, 9, 10].entries()) { await run(sec); await page.screenshot({ path: join(OUT, `${name}-battle-clear-${i + 1}.png`) }); }
  summaries.push(`[${name}] readable fight: ${seq.hits.length} blows in ${seq.end?.toFixed(0)} s, never two at once, at least ${seq.gap.toFixed(1)} s apart; signature moves seen: ${seq.sig.join(', ')}`);
  await page.goto(at('animalbattle.html')); await ready(); await page.waitForTimeout(3000); const live = await page.evaluate(() => window.__state()); if (live.t < 0.5) failures.push(`[${name}] animal battlefield is frozen when live`);
  summaries.push(`[${name}] animals side by side ${(l1 / 1000).toFixed(1)} s, battlefield ${(l2 / 1000).toFixed(1)} s to load, longest freeze while loading ${Math.round(Math.max(f1, f2))} ms; ${seen.length} animations play; ${s.hits.length} blows, close ones all on the drawn hit frame`);
  notes.push(`[${name}] animal battlefield runs at ${live.fps.toFixed(0)} fps (cloud, no graphics card)`); await context.close();
}
if (want('animals')) for (const [name, [opts]] of Object.entries(DEVICES)) await animalPages(`${name}-animals`, opts);
if (want('zoo')) await Promise.all(Object.entries(DEVICES).filter(([name]) => !DEVICE || name === DEVICE).map(([name, [opts]]) => zooCheck({ browser, base, name: `${name}-zoo`, opts, failures, notes, summaries, log, OUT, loadMs: TARGET.loadMs })));
if (want('planets')) await Promise.all(Object.entries(DEVICES).filter(([name]) => !DEVICE || name === DEVICE).map(([name, [opts]]) => planetsCheck({ browser, base, name: `${name}-planets`, opts, failures, notes, summaries, log, OUT, loadMs: TARGET.loadMs, part: PART })));
if (want('system')) await Promise.all(Object.entries(DEVICES).filter(([name]) => !DEVICE || name === DEVICE).map(([name, [opts]]) => systemCheck({ browser, base, name: `${name}-system`, opts, failures, summaries, log, OUT, loadMs: TARGET.loadMs, part: PART })));
if (want('galaxy')) await Promise.all(Object.entries(DEVICES).filter(([name]) => !DEVICE || name === DEVICE).map(([name, [opts]]) => galaxyCheck({ browser, base, name: `${name}-galaxy`, opts, failures, summaries, log, OUT, loadMs: TARGET.loadMs, part: PART })));
if (want('galaxy2')) await Promise.all(Object.entries(DEVICES).filter(([name]) => !DEVICE || name === DEVICE).map(([name, [opts]]) => galaxy2Check({ browser, base, name: `${name}-galaxy2`, opts, failures, summaries, log, OUT, loadMs: TARGET.loadMs, part: PART })));
if (want('galaxy3')) await Promise.all(Object.entries(DEVICES).filter(([name]) => !DEVICE || name === DEVICE).map(([name, [opts]]) => galaxy3Check({ browser, base, name: `${name}-galaxy3`, opts, failures, summaries, log, OUT, loadMs: TARGET.loadMs, part: PART })));
if (want('galaxy4')) await Promise.all(Object.entries(DEVICES).filter(([name]) => !DEVICE || name === DEVICE).map(([name, [opts]]) => galaxy4Check({ browser, base, name: `${name}-galaxy4`, opts, failures, summaries, log, OUT, loadMs: TARGET.loadMs, part: PART })));
if (want('library')) for (const [name, [opts]] of Object.entries(DEVICES)) if (!DEVICE || name === DEVICE) await libraryCheck({ browser, base, name: `${name}-library`, opts, failures, summaries, log, OUT, loadMs: TARGET.loadMs });
if (want('fight-look')) for (const [name, [opts]] of Object.entries(DEVICES)) if (!DEVICE || name === DEVICE) await fightLookCheck({ browser, base, name: `${name}-fight-look`, opts, failures, summaries, log, OUT, loadMs: TARGET.loadMs });
if (want('fight-look-3d')) for (const [name, [opts]] of Object.entries(DEVICES)) if (!DEVICE || name === DEVICE) await fightLook3dCheck({ browser, base, name: `${name}-fight-look-3d`, opts, failures, summaries, log, OUT, part: PART, loadMs: TARGET.loadMs });
if (want('fight-legends')) for (const [name, [opts]] of Object.entries(DEVICES)) if (!DEVICE || name === DEVICE) await fightLegendsCheck({ browser, base, name: `${name}-fight-legends`, opts, failures, summaries, log, OUT, part: PART, loadMs: TARGET.loadMs });
if (want('card-look')) for (const [name, [opts]] of Object.entries(DEVICES)) if (!DEVICE || name === DEVICE) await cardLookCheck({ browser, base, name: `${name}-card-look`, opts, failures, summaries, log, OUT, loadMs: TARGET.loadMs });
if (want('reveal-look')) for (const [name, [opts]] of Object.entries(DEVICES)) if (!DEVICE || name === DEVICE) await revealLookCheck({ browser, base, name: `${name}-reveal-look`, opts, failures, summaries, log, OUT, part: PART, loadMs: TARGET.loadMs });
if (want('type-look')) for (const [name, [opts]] of Object.entries(DEVICES)) if (!DEVICE || name === DEVICE) await typeLookCheck({ browser, base, name: `${name}-type-look`, opts, failures, summaries, log, OUT, loadMs: TARGET.loadMs, part: PART });
if (want('end-look')) for (const [name, [opts]] of Object.entries(DEVICES)) if (!DEVICE || name === DEVICE) await endLookCheck({ browser, base, name: `${name}-end-look`, opts, failures, summaries, log, OUT, loadMs: TARGET.loadMs, part: PART });
if (want('movie')) for (const [name, [opts]] of Object.entries(DEVICES)) if (!DEVICE || name === DEVICE) await movieCheck({ browser, base, name: `${name}-movie`, opts, failures, summaries, OUT, loadMs: TARGET.loadMs });
if (want('spies')) for (const [name, [opts]] of Object.entries(DEVICES)) if (!DEVICE || name === DEVICE) await spiesCheck({ browser, base, name: `${name}-spies`, opts, failures, summaries, log, OUT, loadMs: TARGET.loadMs });
if (want('spy')) await Promise.all(Object.entries(DEVICES).filter(([name]) => !DEVICE || name === DEVICE).map(([name, [opts]]) => spyCheck({ browser, base, name: `${name}-spy`, opts, failures, summaries, log, OUT, loadMs: TARGET.loadMs, part: PART })));
if (want('registry')) await Promise.all(Object.entries(DEVICES).filter(([name]) => !DEVICE || name === DEVICE).map(([name, [opts]]) => registryCheck({ browser, base, name: `${name}-registry`, opts, failures, summaries, log, OUT, loadMs: TARGET.loadMs })));
if (want('registry-night')) await Promise.all(Object.entries(DEVICES).filter(([name]) => !DEVICE || name === DEVICE).map(([name, [opts]]) => registryNightCheck({ browser, base, name: `${name}-registry-night`, opts, failures, summaries, log, OUT, loadMs: TARGET.loadMs, part: PART })));
if (want('space')) await Promise.all(Object.entries(DEVICES).filter(([name]) => !DEVICE || name === DEVICE).map(([name, [opts]]) => spaceCheck({ browser, base, name: `${name}-space`, opts, failures, notes, summaries, log, OUT, loadMs: TARGET.loadMs, part: PART })));
if (want('orbit')) for (const [name, [opts]] of Object.entries(DEVICES)) if (!DEVICE || name === DEVICE) await orbitCheck({ browser, base, name: `${name}-orbit`, opts, failures, summaries, log, OUT, loadMs: TARGET.loadMs });
if (want('party')) for (const [name, [opts, , touch]] of Object.entries(DEVICES)) if (!DEVICE || name === DEVICE) await partyCheck({ browser, base, name: `${name}-party`, opts, touch, failures, summaries, log, OUT, loadMs: TARGET.loadMs });
if (want('act')) for (const [name, [opts, , touch]] of Object.entries(DEVICES)) if (!DEVICE || name === DEVICE) await actCheck({ browser, base, name: `${name}-act`, opts, touch, failures, summaries, log, OUT, loadMs: TARGET.loadMs });
if (want('roguelike')) for (const [name, [opts, , touch]] of Object.entries(DEVICES)) if (!DEVICE || name === DEVICE) await roguelikeCheck({ browser, base, name: `${name}-roguelike`, opts, touch, failures, summaries, log, OUT, loadMs: TARGET.loadMs });
if (want('coop')) for (const [name, [opts, , touch]] of Object.entries(DEVICES)) if (!DEVICE || name === DEVICE) await coopCheck({ browser, base, name: `${name}-coop`, opts, touch, failures, summaries, log, OUT, loadMs: TARGET.loadMs });
if (want('roguelike-slow')) for (const [name, [opts, , touch]] of Object.entries(DEVICES)) if (!DEVICE || name === DEVICE) await roguelikeCheck({ browser, base, name: `${name}-roguelike-slow`, opts, touch, failures, summaries, log, OUT, loadMs: TARGET.loadMs, slow: true });
if (want('grid')) for (const [name, [opts, , touch]] of Object.entries(DEVICES)) if (!DEVICE || name === DEVICE) await gridCheck({ browser, base, name: `${name}-grid`, opts, touch, failures, summaries, log, OUT, loadMs: TARGET.loadMs });
if (want('lightfast')) for (const [name, [opts, , touch]] of Object.entries(DEVICES)) if (!DEVICE || name === DEVICE) await lightCheck({ browser, base, name: `${name}-lightfast`, opts, touch, failures, summaries, log, OUT, loadMs: TARGET.loadMs });
if (want('figure-test') && (!DEVICE || DEVICE === 'laptop')) await figureTestCheck({ browser, base, name: 'laptop-figure-test', opts: DEVICES.laptop[0], failures, summaries, log, OUT, loadMs: TARGET.loadMs }).catch((e) => failures.push(`[laptop-figure-test] stopped: ${e.message.slice(0, 400)}`));
if (want('registry-squad') && (!DEVICE || DEVICE === 'laptop')) await registrySquadCheck({ browser, base, name: 'laptop-registry-squad', opts: DEVICES.laptop[0], failures, summaries, log, OUT, loadMs: TARGET.loadMs }).catch((e) => failures.push(`[laptop-registry-squad] stopped: ${e.message.slice(0, 400)}`));
if (want('registry-operation') && (!DEVICE || DEVICE === 'laptop')) await registryOperationCheck({ browser, base, name: 'laptop-registry-operation', opts: DEVICES.laptop[0], part: PART, failures, summaries, log, OUT, loadMs: TARGET.loadMs }).catch((e) => failures.push(`[laptop-registry-operation] stopped: ${e.message.slice(0, 400)}`));
if (want('swordswoman')) for (const [name, [opts, , touch]] of Object.entries(DEVICES)) if (!DEVICE || name === DEVICE) await swordswomanCheck({ browser, base, name: `${name}-swordswoman`, opts, touch, failures, notes, summaries, log, OUT, loadMs: TARGET.loadMs, part: PART });
if (want('swordswoman-video-fit')) for (const [name, [opts, , touch]] of Object.entries(DEVICES)) if (!DEVICE || name === DEVICE) await videoFitCheck({ browser, base, name: `${name}-swordswoman-video-fit`, opts, touch, failures, notes, summaries, log, OUT, loadMs: TARGET.loadMs });
if (want('video-fit-scaling')) for (const [name, [opts, , touch]] of Object.entries(DEVICES)) if (!DEVICE || name === DEVICE) await scalingCheck({ browser, base, name: `${name}-video-fit-scaling`, opts, touch, failures, notes, summaries, log, OUT, loadMs: TARGET.loadMs });
if (want('swordswoman-fight')) for (const [name, [opts, , touch]] of Object.entries(DEVICES)) if (!DEVICE || name === DEVICE) await fightCheck({ browser, base, name: `${name}-swordswoman-fight`, opts, touch, failures, notes, summaries, log, OUT, loadMs: TARGET.loadMs });
if (want('suno')) for (const [name, [opts, , touch]] of Object.entries(DEVICES)) if (!DEVICE || name === DEVICE) await sunoCheck({ browser, base, name: `${name}-suno`, opts, touch, failures, summaries, OUT, loadMs: TARGET.loadMs });
if (want('rhythm')) for (const [name, [opts, , touch]] of Object.entries(DEVICES)) if (!DEVICE || name === DEVICE) await rhythmCheck({ browser, base, name: `${name}-rhythm`, opts, touch, failures, notes, summaries, log, OUT, loadMs: TARGET.loadMs });
if (want('lab')) await run('laptop-debug', DEVICES.laptop[0], (page) => debugOverlay(page, 'laptop-debug'), '?test&debug');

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
