// The Strike test bench: plays a whole fight in a browser on a made-up clock, faster than real time, and records what would come out of the
// speakers, sample for sample. The page itself is not changed: only the browser's clock, screen refresh and sound card are replaced, so
// version G can be measured exactly as Brian scored it.
//   node scripts/strike-lab.mjs --dist=dist --out=check-output/lab --name=H --v=H --player=good [--layers] [--query=&off=mix] [--seed=1] [--max=260] [--frames=drop]
// Writes <name>.wav (what you hear), with --layers also <name>-music.wav, <name>-press.wav and <name>-rest.wav (each before the final limiter), and <name>.json
// (every press, sound and song jump with its time, plus one line per screen frame).
import { chromium } from 'playwright-core';
import { preview } from 'vite';
import { mkdirSync, writeFileSync, appendFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const arg = (n, d) => process.argv.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3) ?? (process.argv.includes(`--${n}`) ? true : d);
export const PLAYERS = { perfect: [0, 0, 0], good: [0, 36, 0.02], shaky: [5, 48, 0.03], sloppy: [20, 70, 0.08], none: [0, 0, 1] };
// what counts as the sound of your own press; everything else that is not the song is "rest"
const PRESS = 'impact|palm|sword|g_punch|g_clap|g_slam|e_zap|e_saw|e_pluck|crash|h_press|h_perfect|h_good';
const SONG = 'f_long|k_low|k_lift|f_song|drums|bass|guitar|melody|[erdvx]_(verse|drop|drums|bass|music|hat|arp|choir)';

export function harness({ secs, solo, player, seed, think, PRESS, SONG, rate, pick, reaction }) { // runs in the page before its own code
  let s = seed; const rnd = () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  let mr = 99; Math.random = () => { mr = (mr * 48271) % 2147483647; return mr / 2147483647; };
  let vt = 0; performance.now = () => vt; Object.defineProperty(Event.prototype, 'timeStamp', { get: () => vt });
  let rafs = []; window.requestAnimationFrame = (f) => rafs.push(f); window.cancelAnimationFrame = () => {};
  const urls = new WeakMap(), ab = Response.prototype.arrayBuffer; Response.prototype.arrayBuffer = async function () { const b = await ab.call(this); urls.set(b, this.url); return b; };
  const keep = { all: () => true, music: (n) => new RegExp(`^(${SONG})$`).test(n), press: (n) => new RegExp(`^(${PRESS}|palm_strike|sword_strike)`).test(n), rest: (n) => !new RegExp(`^(${PRESS}|palm_strike|sword_strike)`).test(n) && !new RegExp(`^(${SONG})$`).test(n) }[solo];
  Object.defineProperty(Response.prototype, 'body', { get: () => null }); // the page then loads the song in one piece, so its name stays attached to it
  const off = new OfflineAudioContext(2, secs * rate, rate), dec = off.decodeAudioData.bind(off);
  const fake = new Proxy(off, { get(t, k) {
    if (k === 'state') return 'running'; if (k === 'baseLatency') return 1e-9; if (k === 'outputLatency') return 0; if (k === 'getOutputTimestamp') return undefined;
    if (k === 'resume' || k === 'suspend') return async () => {};
    if (k === 'decodeAudioData') return async (b) => { const n = (urls.get(b) || '').split('/').pop().replace(/\.\w+$/, ''), o = await dec(b); if (!keep(n)) for (let c = 0; c < o.numberOfChannels; c++) { const d = o.getChannelData(c), m = d.subarray(0, Math.floor(0.045 * o.sampleRate)); const k2 = m.slice(); d.fill(0); if (Math.max(...k2.map(Math.abs)) > 0.3) d.set(k2); } return o; }; // keep the start marker
    if (k === 'createDynamicsCompressor' && solo !== 'all') return () => { const g = off.createDelay(0.05), up = off.createGain(); g.delayTime.value = 0.006; up.gain.value = 1.2413; g.connect(up); g.connect = up.connect.bind(up); g.disconnect = up.disconnect.bind(up); /* the limiter without its squeeze: same delay, same lift */ for (const p of ['threshold', 'knee', 'ratio', 'attack', 'release']) g[p] = { value: 0 }; return g; };
    if (k === 'createWaveShaper' && solo !== 'all') return () => { const g = off.createGain(); g.gain.value = 2; return g; };
    const v = t[k]; return typeof v === 'function' ? v.bind(t) : v; } });
  window.AudioContext = function () { return fake; };
  const L = (window.__lab = { frames: [], done: false, stopAt: null });
  L.play = async (hooks = {}) => {
    const key = (code, type = 'keydown') => dispatchEvent(new KeyboardEvent(type, { code, bubbles: true, cancelable: true })), g = window.__game, Q = 128 / rate, q = (t) => Math.ceil(t / Q - 1e-6) * Q;
    const bell = () => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd()), [bias, sd, skip] = player;
    let frame = 1 / 60, chosenAt = null, aim = null, turn = 0, overAt = null; const flush = async () => { for (let i = 0; i < 30; i++) await null; };
    const aimFor = (c) => c.times.map(() => (rnd() < skip ? null : bias + sd * bell()));
    const tick = async (t) => { vt = t * 1000; const isFrame = t >= frame - 1e-9;
      const st = g.state(), c = st.combo;
      if (st.phase === 'combo' && c && !c.ended) { if (aim?.t0 !== c.t0) aim = { t0: c.t0, a: aimFor(c), sent: -1 }; if (aim.sent < c.k && aim.a[c.k] !== null && vt >= c.times[c.k] + aim.a[c.k] - 1.4) { aim.sent = c.k; key('Space'); await flush(); } }
      if (isFrame) { frame += 1 / 60; const r = rafs; rafs = []; for (const f of r) f(vt); await flush();
        const s1 = g.state(); if (s1.phase === 'choose') { chosenAt ??= vt + think * (0.7 + 0.6 * rnd()); if (vt >= chosenAt) { chosenAt = null; const i = pick === 'mix' ? turn % 3 === 1 : pick === 'five'; turn++; key(i ? 'Digit2' : 'Digit1'); await flush(); } } else chosenAt = null;
        if (s1.phase === 'over') { overAt ??= t; if (t > overAt + 6) L.stopAt = t; }
        const cam = document.getElementById('cam').style.transform, U = g.view.units;
        L.frames.push([+vt.toFixed(1), cam, +document.getElementById('dim').style.opacity || 0, +document.getElementById('heat').style.opacity || 0, U.hero.shown, U.enemy.shown, +U.enemy.x.toFixed(1), +U.enemy.flash.toFixed(2), s1.phase, s1.songBar ?? null, s1.energy]);
      }
      if (hooks.at) await hooks.at(vt); };
    const next = (t) => { const s1 = g.state(), c = s1.combo; let n = frame; if (s1.phase === 'combo' && c && !c.ended && aim?.t0 === c.t0 && aim.sent < c.k && aim.a[c.k] !== null) n = Math.min(n, Math.max(t + Q, (c.times[c.k] + aim.a[c.k]) / 1000)); return Math.max(t + Q, q(n)); };
    return new Promise((res, rej) => { const arm = (t) => { if (t >= secs - 0.05 || L.stopAt) return; off.suspend(t).then(async () => { try { await tick(t); arm(next(t)); } catch (e) { rej(e); } off.resume(); }).catch(rej); }; arm(q(frame));
      off.startRendering().then(async (b) => { const n = Math.min(b.length, Math.ceil((L.stopAt ?? secs) * rate)); L.pcm = b; L.n = n; L.done = true; res({ n, rate }); }, rej); });
  };
}

export async function record(browser, base, { out, name, v = 'G', player = 'good', solo = 'all', query = '', seed = 1, max = 280, think = 900, pick = 'mix', rate = 48000, viewport = { width: 1280, height: 720 }, touch = false }) {
  const ctx = await browser.newContext({ viewport, hasTouch: touch }), page = await ctx.newPage(), errs = [];
  page.on('pageerror', (e) => errs.push(e.message)); page.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  await page.addInitScript(harness, { secs: max, solo, player: PLAYERS[player] ?? JSON.parse(player), seed, think, PRESS, SONG, rate, pick });
  await page.goto(new URL(`strike.html?v=${v}&noguide${query}`, base).href); await page.waitForFunction(() => window.__game && !document.getElementById('go').disabled, null, { timeout: 60000, polling: 50 });
  await page.waitForFunction((v) => window.__game.audio.ownReady(v), v, { timeout: 60000, polling: 50 });
  await page.click('#go'); await page.waitForFunction(() => window.__game.audioLog.some((e) => e.name === 'section'), null, { timeout: 60000, polling: 50 });
  const wav = join(out, `${name}.wav`), info = await page.evaluate(() => window.__lab.play()); rmSync(wav, { force: true });
  const head = Buffer.alloc(44), bytes = info.n * 4; head.write('RIFF', 0); head.writeUInt32LE(36 + bytes, 4); head.write('WAVEfmt ', 8); head.writeUInt32LE(16, 16); head.writeUInt16LE(1, 20); head.writeUInt16LE(2, 22); head.writeUInt32LE(info.rate, 24); head.writeUInt32LE(info.rate * 4, 28); head.writeUInt16LE(4, 32); head.writeUInt16LE(16, 34); head.write('data', 36); head.writeUInt32LE(bytes, 40); writeFileSync(wav, head);
  const step = info.rate * 20; let peak = 0; for (let a = 0; a < info.n; a += step) { const r = await page.evaluate(([a, n]) => { const b = window.__lab.pcm, L = b.getChannelData(0), R = b.getChannelData(1), o = new Int16Array(n * 2); let p = 0; for (let i = 0; i < n; i++) { const l = L[a + i], r = R[a + i]; p = Math.max(p, Math.abs(l), Math.abs(r)); o[2 * i] = Math.max(-1, Math.min(1, l * 0.5)) * 32767; o[2 * i + 1] = Math.max(-1, Math.min(1, r * 0.5)) * 32767; } let s = ''; const u = new Uint8Array(o.buffer); for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return { p, d: btoa(s) }; }, [a, Math.min(step, info.n - a)]); peak = Math.max(peak, r.p); appendFileSync(wav, Buffer.from(r.d, 'base64')); } // saved at half level, so an over-loud moment can be seen
  const data = await page.evaluate(() => { const g = window.__game; return { end: { ...g.state(), boxes: null }, presses: g.log.presses, combos: g.log.combos, sounds: g.audioLog.map(({ src, g: _, ...e }) => e), frames: window.__lab.frames }; });
  writeFileSync(join(out, `${name}.json`), JSON.stringify({ peak, scale: 0.5, errs, ...data })); await ctx.close(); return { name, peak: +peak.toFixed(3), secs: info.n / info.rate, over: data.end.over, combos: data.combos.length, landed: data.combos.filter((c) => c.complete).length, errs };
}
export const launch = () => chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
export async function serve(dist) { const s = await preview({ root: process.cwd(), build: { outDir: dist }, preview: { port: 4400, strictPort: false }, logLevel: 'warn' }); return { base: s.resolvedUrls.local[0], close: () => s.close() }; }

if (process.argv[1]?.endsWith('strike-lab.mjs')) {
  const out = arg('out', 'check-output/lab'); mkdirSync(out, { recursive: true }); const srv = await serve(arg('dist', 'dist')), b = await launch(), v = arg('v', 'G'), name = arg('name', v), o = { out, v, player: arg('player', 'good'), query: arg('query', ''), seed: +arg('seed', 1), max: +arg('max', 280), think: +arg('think', 900), pick: arg('pick', 'mix') };
  const t = Date.now(), jobs = [['all', name], ...(arg('layers') ? [['music', `${name}-music`], ['press', `${name}-press`], ['rest', `${name}-rest`]] : [])];
  for (const r of await Promise.all(jobs.map(([solo, n]) => record(b, srv.base, { ...o, solo, name: n })))) console.log(JSON.stringify(r)); console.log(`${((Date.now() - t) / 1000).toFixed(0)} s`); await b.close(); await srv.close(); process.exit(0);
}
