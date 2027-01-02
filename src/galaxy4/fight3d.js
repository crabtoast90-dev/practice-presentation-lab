// The fights of the game on the 3D stage of the look test (src/fight-look-3d/, which stays as scored). The rules never know: the stage plays a copy of the fight, step for step beside the real one, and the page counts what the real one tells it. Loaded behind the page for every player (fight3d-switch.js).
import * as T from 'three';
import { Stage } from '../fight-look-3d/stage.js';
import { withLegends } from '../fight-look-3d/legends.js';
import { bitmap, Maps } from '../fight-look-3d/maps.js';
import { DIVE, STEPS, TIME } from '../fight-look-3d/data.js';
import ICE from '../../hero/galaxy4/fight-look-3d/fight-ice.json';
import { copy, leftOf, moment, out, read, settled } from './core.js';
import { FIGHT, KINDS } from './data.js';
import { BASE } from '../planets/worlds.js';
import { byId } from './worlds.js';
import { look } from './view.js';
import { everyOf } from './core.js';
import { withElements } from './fight3d-elements.js';
import { withLooks } from './fight3d-looks.js';
import { NEW } from './elements.js';
import './fight3d.css';

export const F3 = { size: 256, most: 24, late: 4000, grace: 400, stand: 128, off: .8, far: 3000, pads: (tall) => (tall ? [74, 146] : [62, 62]) }; // how large the globes' pictures are (the site is near its 1 GB, so one size for all); worlds kept on the graphics card at most; ms after which a fight that is still not ready is shown flat; ms a fight waits for globes before the small portraits of the map stand in for them, and how large those are folded; s the map may take to bring the two systems into the picture; how far the camera sees, because on the map it starts far out; room for the strips at the top and the bottom
const KEY = 'galaxy4.fight3d.step', clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), disc = (id) => `./space/discs/${id}.webp`;
const dup = (s) => { const c = Object.assign(copy(s), { held: s.held && { ...s.held }, risen: s.risen, took: s.took ?? 0, frost: s.frost, draw: s.draw }); for (const p of c.rings) if (p) { if (p.quick) p.quick = { ...p.quick }; if (p.soft) p.soft = { ...p.soft }; } return c; }; // as the rules have it once a fight has begun, with where its count of Ice strikes and its draws stand
// The same fight again, step for step. beside(): called after every step, to let the real one take the same.
class Again {
  constructor(file, beside = null) { this.sys = [dup(file.you), dup(file.rival)]; this.t = file.t; this.rest = 0; this.over = null; this.beside = beside; this.first = this.sys.map((s) => read(s).L.slice()); }
  step() {
    if (this.over) return []; const [a, b] = this.sys, la = [], lb = []; moment(a, b, FIGHT.step, this.t, la, lb); this.t += FIGHT.step;
    if (out(a) || out(b)) this.over = { win: settled(a, b) }; else if (this.t >= FIGHT.longest) this.over = { win: leftOf(a) >= leftOf(b) ? 0 : 1 }; this.beside?.(this); return [...la.map((e) => ({ i: 0, e })), ...lb.map((e) => ({ i: 1, e }))];
  }
  left(i) { return leftOf(this.sys[i]); } info(i) { return read(this.sys[i]); }
}
export const again = (file, beside) => new Again(file, beside);
// A globe whose picture has not come in time does not hold up the fight and does not send it back to the flat one (on a slow line that was every fight of a game: the films need the line for themselves). The small portrait the map shows of the world, which is there already, is folded round the globe instead, its far side the mirror of the near one; if the map has not got that yet either, a plain ball in the colour of its element. The real picture takes its place as soon as it arrives (sharpen). Both come from what is in memory: a request would wait behind the films like all others.
const PORTRAIT = /* glsl */ `precision highp float; precision highp int; uniform sampler2D t; uniform int uF, uK; uniform float uS; out vec4 o; void main(){ vec2 p=gl_FragCoord.xy/uS*2.-1.; float u=p.x, w=p.y; vec3 d=normalize(uF==0?vec3(1.,-w,-u):uF==1?vec3(-1.,-w,u):uF==2?vec3(u,1.,w):uF==3?vec3(u,-1.,-w):uF==4?vec3(u,-w,1.):vec3(-u,-w,-1.)); o=uK==0?vec4(texture(t,vec2(.5+d.x*.45,.5-d.y*.45)).rgb,0.):vec4(.5,.5,0.,0.); }`; // uK 1: level ground, nothing that glows, no clouds of its own (the portrait has them)
export class Mine extends Maps {
  constructor(R, portrait) { super(R); this.portrait = portrait; this.near = new Set(); this.making = {}; this.here = new Set(); this.stood = new Map(); this.plain = new Set(); this.until = 0; } // until: a fight waits for pictures until then, 0 between fights
  fetch(id) { if (this.kept.has(id)) return null; if (!this.coming[id]) { const p = (this.coming[id] = bitmap(`../galaxy4-fight3d/${id}-${F3.size}`)); p.then(() => this.here.add(id), () => { delete this.coming[id]; }); /* whoever waits for it hears of it; asked for again next time */ } return this.until && !this.here.has(id) ? null : this.coming[id]; }
  async globe(id) { if (this.until && !this.kept.has(id) && !this.here.has(id)) { this.fetch(id); const came = await Promise.race([this.coming[id].then(() => true, () => false), new Promise((r) => setTimeout(r, Math.min(1e9, Math.max(0, this.until - performance.now()))))]); if (!came) return this.stand(id); } return (this.making[id] ??= super.globe(id, F3.size).finally(() => { delete this.making[id]; this.here.delete(id); })); }
  async stand(id) {
    if (!this.stood.has(id)) { const how = { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }, P = this.portrait(id); let b = null; if (P) try { b = await createImageBitmap(P, how); } catch { /* then plain */ } if (!b) { const c = parseInt((KINDS[byId[id]?.kinds[0]]?.color ?? '#888888').slice(1), 16), k = .55; b = await createImageBitmap(new ImageData(new Uint8ClampedArray([(c >> 16) * k, (c >> 8 & 255) * k, (c & 255) * k, 255]), 1, 1), how); this.plain.add(id); } const t = this.raw(b), R = this.R, s = F3.stand, old = R.getRenderTarget(), was = this.mat, out = []; t.minFilter = t.magFilter = T.LinearFilter; this.fold ??= new T.RawShaderMaterial({ glslVersion: T.GLSL3, vertexShader: was.vertexShader, fragmentShader: PORTRAIT, uniforms: { t: { value: null }, uF: { value: 0 }, uK: { value: 0 }, uS: { value: s } }, depthTest: false, depthWrite: false, blending: T.NoBlending }); const u = this.fold.uniforms; u.t.value = t; this.sc.children[0].material = this.fold;
      for (let k = 0; k < 2; k++) { const c = new T.WebGLCubeRenderTarget(s, { type: T.UnsignedByteType, format: T.RGBAFormat, colorSpace: T.NoColorSpace, generateMipmaps: false, minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter, depthBuffer: false }); u.uK.value = k; for (let f = 0; f < 6; f++) { u.uF.value = f; this.fold.uniformsNeedUpdate = true; if (f === 5) c.texture.generateMipmaps = true; R.setRenderTarget(c, f); R.render(this.sc, this.cam); } out.push(c); } R.setRenderTarget(old); this.sc.children[0].material = was; t.dispose(); b.close?.(); this.stood.set(id, out); }
    return this.stood.get(id).map((c) => c.texture);
  }
  // During the fight, one at a time: the real picture takes the place of the portrait.
  sharpen(bodies) { if (this.busy) return; const give = (id, [a, c]) => { for (const b of bodies()) if (b.o.id === id) { b.mat.uniforms.tA.value = a; b.mat.uniforms.tB.value = c; } }, id = [...this.stood.keys()].find((k) => this.here.has(k) || this.kept.has(k)); if (id == null) { for (const k of this.stood.keys()) if (!this.coming[k] && !this.kept.has(k)) this.fetch(k); const q = [...this.plain].find((k) => this.portrait(k)); if (q == null) return; this.busy = true; const old = this.stood.get(q); this.stood.delete(q); this.plain.delete(q); this.stand(q).then((L) => { give(q, L); for (const c of old ?? []) c.dispose(); }, () => {}).finally(() => { this.busy = false; }); return; } this.busy = true; this.globe(id).then((L) => { give(id, L); this.clear(id); }, () => {}).finally(() => { this.busy = false; }); }
  clear(only) { for (const [id, L] of this.stood) if (only == null || id === only) { for (const c of L) c.dispose(); this.stood.delete(id); this.plain.delete(id); } }
  drop(keep) { this.clear(); super.drop(new Set([...keep, ...this.near])); } // only between fights
}
// A raider's world is on the map a broken lump with something burning in the cracks: here a burnt world whose cracks glow in its element's colour.
const LUMP = 'cinder', known = (id) => (byId[id] ? id : LUMP), lump = (w) => { const c = KINDS[w.kinds[0]].color; return { ...BASE, ...byId[LUMP].globe, glow: c, glowDay: 1.5, glowNight: 2.4, cloudOn: 0, air: c }; };
export class GameStage extends withLooks(withElements(withLegends(Stage))) { charges = 4; /* six Light and Overcharge: a planet can hold four */ team(b) { super.team(b); for (const o of this.all) if (!byId[o.id]) { o.id = LUMP; o.globe = lump(o.w); o.lump = true; } } make(file, live = false) { return again(file, live ? this.beside : null); } pads(tall) { return F3.pads(tall); } show() { if (!this.mute) super.show(); } } // mute: for the check, which only wants to see some of the pictures

// The line when a planet goes dark: who did it, and how, where the picture alone would point at another planet.
export const fell = ({ w }, by, how) => (!by ? `Burn knocks out ${w.name}` : how === 'echo' ? `${by.w.name}’s Echo knocks out ${w.name}` : how === 'mirror' ? `${by.w.name} reflects the damage and knocks out ${w.name}` : `${by.w.name} knocks out ${w.name}`);

export class Fight3d {
  constructor({ view, fx, test, q, calm }) { this.calm = calm;
    this.view = view; this.test = test; this.busy = false; this.done = false; this.state = 'out'; this.asked = new Set(); // out, coming (a fight is being made ready), on, leaving
    const c = this.c = document.createElement('canvas'); c.id = 'stage3'; document.querySelector('#chart').after(c); const d = this.el = document.createElement('div'); d.id = 'f3'; d.hidden = true; d.innerHTML = '<section class="f3s them"></section><section class="f3s us"></section><p class="say"></p>'; document.querySelector('#ui').append(d); this.say = d.querySelector('.say');
    const own = { play: (n, o) => { if (n !== 'start') fx.play(n, o); }, get playing() { return fx.playing; } }; this.stage = new GameStage(c, { fx: own, ui: this.ui(), keep: test, maps: (R) => new Mine(R, (id) => this.view.disc(id)) }); this.stage.d.cam.far = F3.far;
    const asked = STEPS.indexOf(q.get('q')), touch = matchMedia('(pointer: coarse)').matches; this.wish = asked >= 0 ? asked : test ? 0 : touch ? 1 : 2; this.fixed = asked >= 0 || test; let was = null; try { was = JSON.parse(localStorage.getItem(KEY)); } catch { /* private window */ } this.was = this.fixed || !STEPS[was] ? null : Math.min(was, this.wish);
    this.lost = (e) => { e.preventDefault(); this.onlost?.(new Error('WebGL: the graphics card stopped')); }; c.addEventListener('webglcontextlost', this.lost); let turned = 0; this.turn = () => { clearTimeout(turned); turned = setTimeout(() => { const s = this.stage; if (s?.sides && s.all && s.now) { s.frameSet(); if (s.map) s.map = this.where(); if (this.state === 'on') s.frame(0); } }, 120); }; addEventListener('resize', this.turn);
  }
  // Everything a fight needs is made and drawn once while the page does something else; the first time on a device that also finds the step of quality.
  async prepare() {
    const one = (k) => Object.values(byId).find((w) => w.rarity === 'common' && w.kinds[0] === k && !w.rules?.length).id, all = (s, id) => ({ ...copy(s), rings: s.rings.map((p) => p && { ...p, id }) }), s = this.stage; s.auto = !this.fixed && this.was == null;
    // The two heavy steps (programs for the card, then the first pictures that settle the quality) stop the page for a moment: never under a fight that is already shown flat because it came too early.
    const calm = async () => { while (!this.test && this.calm && !this.calm()) await new Promise((r) => setTimeout(r, 250)); }, trial = s.trial; s.trial = async function (...a) { await calm(); return trial.apply(this, a); }; await calm();
    await s.prepare(this.was ?? this.wish, { you: all(ICE.you, one('cold')), rival: all(ICE.rival, one('heat')), t: 0, color: '#7fb4ff' }, () => {}); s.wish = this.wish; s.auto = !this.fixed; s.tried ??= []; s.now = null; this.note(); this.ready = true;
  }
  note() { if (!this.fixed) try { localStorage.setItem(KEY, JSON.stringify(this.stage.d.level)); } catch { /* next time it tries again */ } }
  // Before a fight: your own globes and those of whoever you are most likely to meet next are put on the card one by one. foes: the likeliest first.
  ahead(me, foes) {
    if (!this.ready || this.busy) return; const M = this.stage.d.maps, ids = (s) => s.rings.filter(Boolean).map((p) => known(p.id)), near = new Set(ids(me)); for (const f of foes) { const L = ids(f).filter((id) => !near.has(id)); if (near.size + L.length > F3.most) break; for (const id of L) near.add(id); } M.near = near; for (const f of [me, ...foes]) for (const id of ids(f)) this.view.disc(id); /* the portraits first: they are small, and a fight can open with them */ for (const f of foes) for (const id of ids(f)) if (!this.asked.has(id)) { this.asked.add(id); fetch(`./galaxy4-fight3d/${id}-${F3.size}.webp`).then((r) => r.blob()).catch(() => this.asked.delete(id)); } const next = [...near].find((id) => !M.kept.has(id)); if (next && !this.loading) { this.loading = true; M.globe(next).then(() => { if (!this.busy && M.kept.size > F3.most) M.drop(M.near); }, () => {}).finally(() => { this.loading = false; if (!this.busy) setTimeout(() => this.ahead(me, foes), 60); }); }
  }
  // Where the two systems stand on the map, seen from where the player's eye was when the fight began.
  where() { const v = this.view, was = v.cam; v.cam = this.base; const [a, b] = this.two.map((s) => v.spot(s)); v.cam = was; return { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, apart: Math.max(26, Math.hypot(a[0] - b[0], a[1] - b[1])) }; }
  // The map goes along: as near, and in the same part of the screen.
  follow(to) { const v = this.view, w = this.where(), z = this.base.z * to.apart / w.apart; v.cam = { x: this.mid.x - (to.x - v.w / 2) / z, y: this.mid.y - (to.y - v.mid) / z, z }; }
  // A fight begins. step(): lets the rules take one step. fail(): it cannot be shown here after all.
  begin(me, foe, { f, step, fail }) {
    if (out(me) || out(foe)) return false; /* over before it begins */ if (this.state !== 'out') this.home(); const s = this.stage, v = this.view, L = look(foe); this.busy = true; this.done = false; this.state = 'coming'; this.fail = fail; this.two = [me, foe]; this.owed = 0; const mid = this.mid = { x: (me.x + foe.x) / 2, y: (me.y + foe.y) / 2 }, [x, y] = v.spot(mid);
    this.base = { ...v.cam }; delete this.base.goal; v.cam = { ...this.base }; const seen = x > v.w * .12 && x < v.w * .88 && y > v.h * .16 && y < v.h * .8; this.wait = seen ? 0 : F3.off; if (!seen) { this.base = { ...mid, z: this.base.z }; v.cam.goal = { ...this.base }; }
    const file = { you: dup(me), rival: dup(foe), t: f.t, color: L.color, name: foe.raider ? 'Raiders' : foe.name }; file.you.side = 0; file.rival.side = 1; this.name = file.name; s.beside = (b) => { step(); if (!!b.over !== !this.live()) console.error(`3D fight: the stage and the rules part at ${b.t.toFixed(2)} s`); }; this.live = () => f.a.fight === f; const run = (this.run = {}), t0 = performance.now(); this.set = false;
    const M = s.d.maps; M.until = this.test ? Infinity : t0 + F3.grace; this.loaded = s.load(file).then(() => { s.now = null; if (this.run === run) { M.until = 0; this.stood = M.stood.size; this.sharp = 0; this.set = true; } }).catch((e) => { if (this.run === run) this.give(e); }); if (!this.test) setTimeout(() => { if (this.run === run && this.state === 'coming' && !this.set) this.give(new Error(`not ready after ${F3.late} ms`)); }, F3.late); this.t0 = t0; return true;
  }
  give(e) { this.flat = e?.message ?? String(e); this.onflat?.(this.flat); console.warn('3D fight shown flat:', this.flat); const f = this.fail; this.home(); f?.(); }
  open() { const s = this.stage; this.state = 'on'; this.view.cam = { ...this.base }; this.waited = performance.now() - this.t0; document.body.classList.add('stage3', 'fight3'); this.el.hidden = false; this.c.style.opacity = 0; s.start(false, this.where()); this.pace = { n: 0, t: 0, worst: 0 }; this.fights = (this.fights ?? 0) + 1; }
  // For the debug report: how the last fight ran here.
  get told() { const p = this.pace, s = this.stage; return p?.n ? `${this.fights} so far, the last at ${Math.round(p.n / p.t)} pictures a second, longest wait ${Math.round(p.worst * 1000)} ms, quality ${STEPS[s.d.level]}, opened after ${Math.round(this.waited)} ms` : `ready, quality ${STEPS[s.d.level]}`; }
  get covers() { return this.state === 'on' && this.full && !this.stage.leaving; }
  show(k) { const a = clamp((DIVE.show[0] - k) / (DIVE.show[0] - DIVE.show[1])); this.c.style.opacity = a; this.full = a >= 1; if (a < 1) this.follow(this.stage.seen); }
  // One picture. The map underneath is drawn by the page as long as covers is false.
  tick(dt, paused = false, speed = 1) {
    if (this.state === 'out') return; const s = this.stage; if (this.state === 'coming') { this.wait -= dt; if (this.set && this.wait <= 0) this.open(); return; } if (paused && this.state === 'on') return;
    if (!this.test && s.d.behind) { this.owed += dt; return; } const run = Math.min(.05, dt + this.owed), gap = dt + this.owed; if (this.state === 'on') { const p = this.pace; p.n++; p.t += gap; p.worst = Math.max(p.worst, gap); } if (!this.fixed && this.state === 'on') s.pacing((dt + this.owed) * 1000); this.owed = 0; s.speed = this.state === 'on' && !s.ended ? speed : 1; s.frame(run); if (this.state === 'out') return; if (s.map && (s.far > 0 || !this.full)) this.show(s.far); if (s.d.maps.stood.size && (this.sharp += dt) > .2) { this.sharp = 0; s.d.maps.sharpen(() => s.d.bodies); } if (this.state === 'on' && s.ended && s.ended.age > TIME.after) this.done = true; if (this.state === 'leaving' && s.far >= 1) this.home();
  }
  skip() { const s = this.stage; if (this.state !== 'on') { const f = this.fail; this.home(); f?.(); return false; } s.skip(); this.done = true; return true; }
  leave() { if (this.state !== 'on') return; { const p = this.pace, s = this.stage; if (p.n) this.onshown?.(`${s.all.length} planets, ${Math.round(p.n / p.t)} a second, longest ${Math.round(p.worst * 1000)} ms, ${STEPS[s.d.level]}, opened after ${Math.round(this.waited)} ms${this.stood ? `, ${this.stood} globes from their portraits at first` : ''}`); } this.state = 'leaving'; this.done = false; document.body.classList.remove('fight3'); this.el.hidden = true; this.note(); this.stage.leaveFor(this.where()); }
  home() { const was = this.state; this.run = null; this.set = false; this.state = 'out'; this.busy = this.done = this.full = false; this.stage.now = null; if (this.stage.d?.maps) { this.stage.d.maps.until = 0; } document.body.classList.remove('stage3', 'fight3'); this.el.hidden = true; this.c.style.opacity = 0; if (was !== 'out') this.view.cam = { ...this.base }; }
  end() { this.home(); this.ready = false; removeEventListener('resize', this.turn); this.c.removeEventListener('webglcontextlost', this.lost); const d = this.stage.d; d.maps.near.clear(); d.maps.drop(new Set()); d.R.dispose(); d.R.forceContextLoss(); this.c.remove(); this.el.remove(); }

  // ---- What stands over the stage: both sides' Health, and which planets are still lit
  ui() {
    const T = this, bars = []; let till = 0; return {
      begin(s) { for (const i of [0, 1]) { const el = T.el.querySelector(i ? '.them' : '.us'), L = s.now.first[i].slice().reverse(); if (i) el.style.setProperty('--c', s.file.color); el.innerHTML = `<b class="n">${i ? T.name : 'You'}</b><div class="bar"><i class="was"></i><i class="is"></i></div>${NEW.cold && s.now.info(i).n.cold ? '<em class="frost" aria-label="Ice strikes until the next shatter"></em>' : ''}<div class="rw">${L.map((x) => `<span data-r="${x.r}" class="${x.p.dark ? 'out' : ''}"><img src="${disc(known(x.p.id))}" alt="${x.w.name}"></span>`).join('')}</div>`; bars[i] = { ice: el.querySelector('.frost'), is: el.querySelector('.is'), was: el.querySelector('.was'), w: 1, el }; } till = 0; T.say.className = 'say'; },
      tick(s, dt) { bars.forEach((b, i) => { const L = s.all.filter((o) => o.i === i), h = L.reduce((a, o) => a + o.hp * o.wall, 0) / L.reduce((a, o) => a + o.wall, 0); b.w = s.intro < .1 ? h : Math.max(h, b.w + (h - b.w) * (1 - Math.exp(-dt * 1.6))); const n = Math.round(h * 500), m = Math.round(b.w * 500); if (n !== b.n || m !== b.m) { b.n = n; b.m = m; b.is.style.transform = `scaleX(${n / 500})`; b.was.style.transform = `scaleX(${m / 500})`; } if (b.ice) { const I = s.now.info(i), q = I.n.cold ? `${s.frost?.(i, everyOf(I)) ?? s.now.sys[i].frost ?? 0}/${everyOf(I)}` : ''; if (q !== b.q) { b.q = q; const [on, of] = q.split('/').map(Number); b.ice.innerHTML = q ? Array.from({ length: of }, (_, k) => `<i class="${k < on ? 'on' : ''}"></i>`).join('') : ''; } } const f = L.find((o) => o.front && !o.shown)?.r; if (f !== b.f) { b.f = f; for (const e of b.el.querySelectorAll('.rw span')) e.classList.toggle('front', +e.dataset.r === f); } }); if (till > 0 && (till -= dt) <= 0) T.say.classList.remove('on'); },
      dark(s, o, by, end) { const el = T.say; el.textContent = fell(o, by, s.hold?.how); el.className = `say on ${o.i ? '' : 'mine'}`; void el.offsetWidth; till = end ? 2.2 : 1.35; },
      out(s, o) { bars[o.i].el.querySelector(`[data-r="${o.r}"]`)?.classList.add('out'); }, end() {},
      rise(s, o) { bars[o.i].el.querySelector(`[data-r="${o.r}"]`)?.classList.remove('out'); },
      legend(s, o, text, now) { if (till > 0 && !now) return false; const el = T.say; el.textContent = text; el.className = 'say on legend'; void el.offsetWidth; till = 1.7; return true; }, // false: the strip is busy, another time
    };
  }
}
