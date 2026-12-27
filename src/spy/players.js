// Scripted players for npm run spy-sim and the check. skill: careful (thinks, small slips) or average.
import { dice } from './dice.js'; import { TALK, ESCAPE, LOCKS } from './data.js';
import * as W from './week.js'; import * as sneak from './sneak.js'; import * as talk from './talk.js'; import * as win from './window.js'; import * as esc from './escape.js';
export const SKILL = { careful: { slip: .03, readsRight: .6, ms: 55 }, average: { slip: .09, readsRight: .4, ms: 85 } };
export function playSneak(s, k, r) {
  let path = null;
  while (!s.over) {
    let m = s.plan && path?.length ? path.shift() : s.plan ? ((path = sneak.solve(s)?.path ?? null), path?.shift()) : sneak.solve(s, 6, true) ?? sneak.solve(s, 3, true) ?? sneak.solve(s, 1, true); if (!m) m = sneak.solve(s, 0) ?? { x: s.me.x, y: s.me.y };
    if (r() < k.slip) { const o = [[1, 0], [-1, 0], [0, 1], [0, -1], [0, 0]].map(([a, b]) => ({ x: s.me.x + a, y: s.me.y + b })).filter((p) => sneak.canGo(s, p.x, p.y)); m = r.pick(o); path = null; }
    const seen = s.seen; if (!sneak.act(s, m.x, m.y)) sneak.act(s, s.me.x, s.me.y); if (s.seen !== seen) path = null;
  } return s;
}
export function playTalk(s, k, r, { early = false } = {}) {
  while (!s.over) {
    const o = talk.offers(s), e = o.find((x) => x.early), plain = o.filter((x) => !x.early), good = plain.filter((x) => x.mark && x.mark !== s.last); let pick;
    if (e && (early || !good.length || s.suspicion > 25 || s.trust < 4)) { talk.say(s, e.id); continue; }
    if (good.length) pick = good.length > 1 && s.suspicion < 30 ? good.reduce((a, b) => (b.t > a.t ? b : a)) : r.pick(good);
    else { const un = plain.filter((x) => !x.mark); const hits = un.filter((x) => x.lever); pick = r() < k.readsRight && hits.length ? r.pick(hits) : r.pick(un.length ? un : plain); }
    talk.say(s, pick.id);
  } return s;
}
export function playWindow(s, k, r, level, { burn = false, way = null } = {}) {
  const open = win.ways(s).filter((w) => w.open && (w.id !== 'burn' || burn)); let best = null;
  for (const w of open) { if (way && w.id !== way) continue; if (burn && open.some((o) => o.id === 'burn') && w.id !== 'burn') continue; const m = win.minutes(s, w.id), i = m[0].known ? m.findIndex((x) => x.q === 'best') : Math.floor(r() * 3), v = win.width(s, w.id, m[0].known ? i : 0) * (m[0].known ? 1 : .0001) + ({ suite: .02, terrace: .01, corridor: 0, burn: .05 })[w.id]; if (!best || v > best.v) best = { id: w.id, i, v }; }
  best ??= { id: 'corridor', i: 0 };
  const t = win.secondsTo(1, level) + r.normal() * k.ms / 1000; win.shoot(s, best.id, best.i, win.ringAt(t, level)); return s;
}
export function playEscape(s, k, r) {
  while (!s.over) {
    if (esc.atLights(s)) { let t = 0, i = 0; const know = s.scouted; for (; i < s.darks.length; i++) { t += ESCAPE.breath.lit; if (s.darks[i] > 1.2 || (!know && r() < .4)) break; t += s.darks[i]; } esc.cross(s, t + Math.max(.05, .3 + r.normal() * k.ms * 2 / 1000)); continue; }
    const cost = (x) => x.t + (x.trouble === null ? x.r / 100 * ESCAPE.loss : x.trouble ? ESCAPE.loss : 0) + r.normal() * k.slip * 30; const c = esc.routes(s).map((x) => [cost(x), x]).sort((a, b) => a[0] - b[0]); esc.take(s, c[0][1].id);
  } return s;
}
// How the ten slots are spent. Each plan is a list of wishes for each day; what cannot be done is skipped and the slot goes to the next wish.
const DO = { call: (w) => W.call(w, true), work: (w) => W.call(w, false), visit: (w) => W.visit(w) > 0 };
export const PLANS = {
  none: { list: [], yes: false },
  five: { list: ['plan', 'rota', 'file', 'debts', 'evening', 'carpark', 'car', 'rifle'], max: 5, rest: ['call', 'visit'], yes: true },
  all: { list: ['plan', 'rota', 'file', 'debts', 'evening', 'carpark', 'car', 'rifle'], rest: ['call', 'visit'], yes: false },
  bonds: { list: ['call', 'visit'], yes: true },
  mikage: { list: ['call'], rest: ['plan', 'rota', 'file', 'carpark', 'evening', 'debts', 'car', 'rifle'], yes: true },
  marguerite: { list: ['visit'], rest: ['plan', 'rota', 'file', 'carpark', 'evening', 'debts', 'car', 'rifle'], yes: true },
  night: { list: ['evening', 'carpark', 'car', 'rifle'], rest: ['call', 'visit'], yes: true },
  early: { list: ['plan', 'rota', 'file', 'debts'], rest: ['call', 'visit'], yes: true },
  random: { random: true },
};
export function playWeek(seed, plan, skill = 'careful', opt = {}) {
  const w = W.newWeek(seed), k = SKILL[skill], r = dice(seed * 7919 + 13), P = typeof plan === 'string' ? PLANS[plan] : plan; let locks = 0, idle = 0;
  const wish = (x) => { if (DO[x]) return DO[x](w); if (P.max && locks >= P.max) return false; if (W.open(w, x)) { locks++; return true; } return false; };
  for (;;) {
    const q = W.asks(w); if (q) { W.answer(w, P.random ? r() < .5 : !!P.yes); continue; }
    while (w.free) { const id = (P.list ?? []).concat(P.rest ?? [], LOCKS.map((l) => l.id)).find((x) => LOCKS.some((l) => l.id === x) && W.can(w, x)); if (!id) break; W.openFree(w, id); }
    if (W.left(w) > 0) { const L = P.random ? r.shuffle([...LOCKS.filter((l) => W.can(w, l.id)).map((l) => l.id), ...(opt.locksOnly ? [] : ['call', 'visit'])]) : [...P.list, ...(P.rest ?? [])]; if (!L.some(wish)) { w.slot++; idle++; } continue; }
    const m = W.moment(w);
    if (m === 'sneak') { W.finish.sneak(w, playSneak(W.start.sneak(w), k, r)); continue; }
    if (m === 'talk') { W.finish.talk(w, playTalk(W.start.talk(w), k, r)); continue; }
    if (m === 'window') { W.finish.window(w, playWindow(W.start.window(w), k, r, W.steady(w), opt)); continue; }
    if (m === 'escape') { W.finish.escape(w, playEscape(W.start.escape(w), k, r)); w.idle = idle; return w; }
    if (!W.nextDay(w)) throw new Error(`stuck on day ${w.day}`);
  }
}
