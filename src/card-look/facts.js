// What a card has to say, worked out from the game that is open: every number comes from the game's own rules (bestRing, the measured Strength, the forecast of a fight). No picture in here.
import { ADDS, BUILD, buildLine, SITE, KINDS, RES, RINGS, SETS, TIME } from '../galaxy4/data.js';
import { byId } from '../galaxy4/worlds.js';
import { EK, live, out, read, RK } from '../galaxy4/core.js';
import { CLOSE, might, proof, proofSoon, soon, work } from '../galaxy4/strength.js';
import * as R from '../galaxy4/game.js';
const breath = () => new Promise((ok) => setTimeout(ok, 0));
const till = async (f) => { let v = f(); while (v == null) { work(8); await breath(); v = f(); } return v; };
export async function factsOf(g, { node, ring }) {
  const { G } = g, me = G.sys[0], as = (rings, more = {}) => ({ side: 0, dirty: true, rings, hub: me.hub, tech: me.tech, call: me.call, won: me.won, year: G.t, ...more }), sum = async (s) => ({ ...read(s).tot, might: await till(() => soon(s)), sys: s });
  // The same rule as the game's diff(): a change of Strength counts from 2% on and only when a straight fight bears it out, and what is only added never shows as a loss.
  const verdict = async (a, b, adds) => { const d = b.might - a.might, real = !a.might || !b.might ? true : Math.abs(d) < a.might * CLOSE ? false : await till(() => proofSoon(...(d > 0 ? [a.sys, b.sys] : [b.sys, a.sys]))); return [...RK, 'might'].map((k) => { const x = b[k] - a[k], none = Math.abs(x) < .06 || (k === 'might' ? !real || (adds && x < 0) : Math.abs(x) < a[k] * .004); return { k, was: a[k], will: none ? a[k] : b[k], d: none ? 0 : x, name: k === 'might' ? 'Strength' : RES[k].name }; }); };
  const setsOf = (a, b) => [...EK, ...RK].filter((k) => a[k] !== b[k]).map((k) => ({ k, n: 2 * Math.max(a[k], b[k]), up: b[k] > a[k], text: SETS[k][Math.max(a[k], b[k]) - 1], name: (KINDS[k] ?? RES[k]).name })), now = await sum(as(me.rings)), rate = now.energy;
  if (ring != null) {
    const p = me.rings[ring], x = read(me).at[ring], w = x.w, price = R.buildPrice(me, p, !!p.b), rings = me.rings.slice(), next = p.great ? null : p.b ? { great: true } : { b: 'foundry' }; if (next) rings[ring] = { ...p, ...next }; const then = await sum(as(rings)), n = p.b && BUILD[p.b].name;
    return { kind: 'mine', w, x, p, I: read(me), price, have: me.energy, rate, can: me.energy >= price, wait: (price - me.energy) / rate, verdict: await verdict(now, then, p.b !== 'arsenal'), sets: [], act: p.great ? 'Show it on the map' : p.b ? `Make its ${n} Great` : 'Choose a building', what: p.b ? `A Great ${n}` : 'A Foundry', build: p.b && { k: p.b, name: `${p.great ? 'Great ' : ''}${n}`, now: buildLine(p.b, w, p.great), great: buildLine(p.b, w, true), adds: ADDS[p.b] }, warns: [], zone: RINGS[ring].zone };
  }
  const n = G.nodes[node], w = byId[n.world], best = g.bestRing(w.id), full = !R.free(me), old = full ? me.rings[best.r] : null, then = await sum(best.s), price = R.priceOf(w.id, me), at = me.at === node, years = at ? 0 : R.years(G, me, node), arrive = Math.floor(me.energy + rate * years), heart = w.id === R.HEART;
  let guard = null; if (n.guardK && !n.done) { let r = G.raiders.find((q) => q.guard === n.id), made = false; if (!r) { const was = G.nextRaid; r = R.raider(G, n.id, n.guardK, n.id, n.guardK > 1 ? 1 : 0, me); made = true; G.nextRaid = was + 1; } const f = R.forecast(me, r); guard = { n: live(r).length, kind: r.kind, word: f.word, why: f.why, good: f.good }; if (made) G.raiders.splice(G.raiders.indexOf(r), 1); }
  // Its Unique alone: the same system with the same world, only without its Unique rules.
  const plain = as(best.s.rings.map((p) => (p?.id === w.id ? { ...p, w: { ...w, rules: [] } } : p))), unique = w.rules.length ? await verdict(await sum(plain), then, true) : null;
  const trip = at ? { meets: [] } : R.trip(G, node), meets = trip.meets.map(({ o, t }) => ({ name: o.name, t, f: R.chances(me, o) })), bands = at ? [] : R.through(G, me, node), lost = bands.filter((k) => !R.beats(G, me, k)).length;
  const gate = heart && n.taken < 0 && !(n.gate?.side === 0 && n.gate.open) ? { years: TIME.gate, rival: n.gate?.side ? G.sys[n.gate.side].name : null } : null, warns = [];
  if (guard && guard.good < 2) warns.push({ f: 'guards', bad: guard.good === 0, k: 'might', big: `${guard.n} ${KINDS[guard.kind].name} raiders guard it`, small: say(guard.word) });
  if (arrive < price) warns.push({ f: 'short', bad: true, k: 'energy', big: `${price - arrive} Energy short on arrival`, small: rate > .5 ? `enough in ${years1((price - me.energy) / rate)}` : 'you earn none' });
  for (const m of meets) if (m.f.good < 2) warns.push({ f: 'way', bad: m.f.good === 0, k: 'might', big: `${m.name} on the way`, small: say(m.f.word) }); if (lost) warns.push({ f: 'way', bad: true, k: 'might', big: 'Raiders on the way', small: 'you would probably lose' });
  return { kind: 'map', w, x: read(best.s).at[best.r], I: read(best.s), ring: best.r, zone: RINGS[best.r].zone, pop: R.arrival(G, me, w.id, old).pop, there: R.arrival(G, me, w.id, null).pop, price, have: me.energy, rate, at, years, arrive, can: arrive >= price, wait: (price - me.energy) / rate, guard, meets, bands: bands.length, lost, detour: at ? 0 : R.detour(G, me, node), gate, dark: out(me), warns, unique,
    verdict: await verdict(now, then, !full), sets: setsOf(best.old, best.sets), old: old && { id: old.id, name: byId[old.id].name, w: byId[old.id], x: read(me).at[best.r], loses: SITE.lost && old.b ? `${old.great ? 'Great ' : ''}${BUILD[old.b].name}` : '', keeps: [!SITE.lost && old.b && `its ${BUILD[old.b].name}`, old.moon && `its ${KINDS[old.moon].name} moon`, 'its people'].filter(Boolean) }, act: at ? 'Capture it' : guard ? 'Fly there and fight' : 'Fly there' };
}
const say = (t) => t.replace(/^You/, 'you').replace(/^It/, 'it'); export const years1 = (n) => (n < .95 ? 'under a year' : n < 9.95 ? `${n.toFixed(1).replace('.0', '')} year${n.toFixed(1) === '1.0' ? '' : 's'}` : `${Math.round(n)} years`);
export { might, proof };
