// Scripted players for the quick check: a careful one, an average one and a poor one. No picture in it.
import * as N from './night.js'; import * as R from './reach.js'; import * as C from './convince.js'; import * as Y from './yard.js'; import * as H from './hollis.js'; import { dice } from './dice.js'; import { REACH, PREPS, GIFTS, SPIES, CONVINCE } from './data.js';
export const SKILL = { careful: { press: .035, eye: 1, read: .88, plan: 1, pick: .95 }, average: { press: .06, eye: .72, read: .5, plan: .6, pick: .75 }, poor: { press: .1, eye: .3, read: .25, plan: .15, pick: .4 } };
const pressed = (n, w, k, r, o = {}) => { const t = N.secondsTo(1, o) + r.normal() * k.press; return N.grade(N.ringAt(Math.max(0, t), o), w); };
export function playReach(n, k, r, approach = SPIES[n.spy].approach) {
  const s = R.begin(n, approach, r), dt = .1; let plan = 0, to = null;
  while (!s.over && s.t < 240) {
    if (s.ask) { R.answer(s, pressed(n, N.width(n, s.ask.by), k, r, { steady: s.m.steady })); continue; }
    if ((plan -= dt) <= 0) { plan = .4; if (s.face && s.ws.some((w) => w.mode === 'chase')) R.wearFace(s);
      const chased = s.ws.some((w) => w.mode === 'chase'), danger = (x, y) => { let c = 0; if (s.faceT > 0) return 0; for (const w of s.ws) { if (w.down) continue; if (r() > k.eye) continue; const d = Math.hypot(w.x - x - .5, w.y - y - .5); if (d < 1.3) c += 6; const ax = w.x + Math.cos(w.a) * 1.6, ay = w.y + Math.sin(w.a) * 1.6; if (R.sees(s, w, x + .5, y + .5)) c += 9; else if (Math.hypot(ax - x - .5, ay - y - .5) < 2.2) c += 3; } return s.cover > 0 ? c * .15 : c; };
      const p = R.route(s.me.x, s.me.y, ...(s.pass ? [24.5, 2.5] : s.passAt), danger); to = p[Math.min(1, p.length - 1)]; let sum = 0; for (const [x, y] of p.slice(0, 4)) sum += danger(x - .5, y - .5); s.hold = !chased && sum > 14 && s.t - (s.held ?? -99) > 0 && (s.waited = (s.waited ?? 0) + .4) < 8 * k.eye; if (!s.hold && s.waited > 0 && sum <= 14) s.waited = 0;
      const t = R.target(s); if (t && (!R.front(s, t) || approach === 'straight') && (approach === 'straight' || s.cover <= 0) && r() < k.plan) { R.strike(s); continue; } }
    const nu = to !== s.sent || s.hold; s.sent = to; R.step(s, dt, !nu ? {} : s.hold ? { to: [s.me.x, s.me.y] } : to ? { to } : {});
  } n.reach = R.result(s); return s;
}
export function playConvince(n, k, r) {
  const s = C.begin(n, r); while (s.looks) C.look(s, r.pick(['photo', 'bag', 'mugs', 'phone'].filter((x) => !s.seen.includes(x)))); if (s.ear) C.listen(s);
  while (!s.over) { if (s.lastChance || (C.canAsk(s) && s.trust >= CONVINCE.need && r() < .9)) { C.ask(s); continue; } const list = CONVINCE.ways.map((w) => [C.worth(s, w), w]).sort((a, b) => b[0] - a[0]); const w = r() < k.read ? list[0] : r.pick(list); if (s.word && w[0] < 2) C.say(s, w[1], true); else C.say(s, w[1]); } n.convince = C.result(s); return s;
}
export function playYard(n, k, r) {
  const s = Y.begin(n, r); let guard = 0;
  while (!s.over && guard++ < 60) {
    const smart = r() < k.plan; let p = null; if (s.can.way && smart) Y.ahead(s); if (s.can.shot && Y.targets(s).length) Y.shoot(s, Y.targets(s)[0].i);
    if (smart) { const t = Y.through(s, 3, s.aheadT > 0 || !!s.m.spot); p = t?.first ?? null; }
    if (!p) { const o = [...Y.reach(s).values()].map(({ p }) => { const e = p.length ? p[p.length - 1] : s.g.me, f = Y.forecast(s, p); return { p, v: -(Y.path(...(e[1] >= 10 ? [e[0], 9] : e), ...Y.goal)?.length ?? 30) - (f.seen && r() < k.eye ? 9 : 0) + r() * 2 }; }).sort((a, b) => b.v - a.v); p = o[0].p; if (Y.forecast(s, p).seen && smart) { if (s.can.self) Y.decoy(s, ...s.g.me); else if (s.can.alarm && Y.cars(s).length) Y.alarm(s, ...r.pick(Y.cars(s))); } }
    if (s.can.tireless && s.g.clock < 8 && smart) Y.again(s); const show = Y.move(s, p); if ((show.seen.length || show.over === 'late') && Y.canBack(s) && (show.grab !== null || r() < .5)) { Y.back(s); continue; } if (show.grab !== null) Y.held(s, show.grab, pressed(n, N.width(n), k, r, { steady: s.m.steady }));
  } n.yard = Y.result(s); return s;
}
export function playHollis(n, k, r) {
  const s = H.begin(n, r), v = { win: 3, even: 2, plain: 1, lose: 0 };
  while (!s.over && s.log.length < 30) { H.next(s); const list = H.choices(s).map((id) => [v[H.outcome(s, id)] + (id === 'hands' || id === 'heavy' ? .3 : 0), id]).sort((a, b) => b[0] - a[0]), id = r() < k.pick ? list[0][1] : r.pick(list)[1], p = H.press(s, id), one = () => (p.sure ? 'clean' : pressed(n, p.w * (p.fade ? .8 : 1), k, r, { steady: p.steady, speed: p.speed })); const e = H.land(s, id, Array.from({ length: p.rings }, one)); if (e.again) H.second(s, pressed(n, N.width(n), k, r, { steady: p.steady })); } n.hollis = H.result(s); return s;
}
export function setup(r, spy = null) { const s = spy ?? r.pick(Object.keys(SPIES)); return { spy: s, gifts: r.shuffle(Object.keys(GIFTS)).slice(0, 4), preps: r.shuffle(PREPS).slice(0, 2), seed: Math.floor(r() * 1e6) }; }
export function playNight(set, skill, r, approach) { const n = N.begin(set), k = SKILL[skill], a = {}; a.reach = playReach(n, k, r, approach); N.breathe(n); a.convince = playConvince(n, k, r); N.breathe(n); a.yard = playYard(n, k, r); N.breathe(n); a.hollis = playHollis(n, k, r); return n; }
export { dice };
