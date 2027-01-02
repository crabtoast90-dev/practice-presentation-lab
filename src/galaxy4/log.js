// The log of a whole game: every decision of the first player, with the game as it stood just before it. It only listens (listen in game.js) and changes nothing. No picture and no storage in here: keeping it on the device and handing it over is log-keep.js, reading it is scripts/galaxy4-read.mjs.
// A log is one JSON file, a line for each entry. An entry: n (its number), t (the year), k (what it is), the details in plain words and ids, and for decisions and fights the moment: f (in full) or d (only what has changed since the moment before). A moment is { G: the game as pack() keeps it, B: the rivals' minds, P: plain numbers that need no rules to be read }.
// How a change is written: a plain value replaces the old one, [value] puts in something bigger, [] takes it out, {...} goes one level deeper, "#" is the new length of a list.
import { BACK, HITS, NEW, OLD, WATER } from './elements.js';
import { MORE } from './tech.js';
import { BUILD, CALL, CHASED, callOf, EARN, FASTER, NEXT, HEART_IS, LESS, RIVALS, SAME, SIDES, STAKE, TIME, SHARES, FOUNDRY } from './data.js';
import { byId } from './worlds.js';
import { leftOf, read } from './core.js';
import { might } from './strength.js';
import { VERSION } from './version.js';
import * as R from './game.js';

const DROP = new Set(['info', 'fight', 'acts', 'dirty', 'burnt', 'held', 'fire', 'lap']); // worked out from the rest, or only for the eye
const OUT = new Set(['map', 'rnd', 'news', 'stats', 'fight', 'raiders']);
const small = (v) => (Number.isInteger(v) ? v : Number.isFinite(v) ? Math.round(v * 1e4) / 1e4 : null), skip = (k, v) => v === undefined || typeof v === 'function' || DROP.has(k), deep = (v) => v !== null && typeof v === 'object';
export function plain(v) { if (Array.isArray(v)) return v.map((x) => (x === undefined ? null : plain(x))); if (deep(v)) { const o = {}; for (const k in v) if (!skip(k, v[k])) o[k] = plain(v[k]); return o; } return typeof v === 'number' ? small(v) : v; }
// What has to change in a to make it b; undefined when nothing has. a is plain, b may be the living game.
export function diff(a, b) {
  if (Array.isArray(b)) { if (!Array.isArray(a) || (a.length !== b.length && !b.every(deep)) || !b.some(deep)) { const v = plain(b); return Array.isArray(a) && a.length === v.length && v.every((x, i) => x === a[i]) ? undefined : [v]; } let o; for (let i = 0; i < b.length; i++) { const d = i < a.length ? diff(a[i], b[i]) : put(b[i]); if (d !== undefined) (o ??= {})[i] = d; } if (a.length > b.length) (o ??= {})['#'] = b.length; return o; }
  if (deep(b)) { if (!deep(a) || Array.isArray(a)) return [plain(b)]; let o; for (const k in b) { const v = b[k]; if (skip(k, v)) continue; const d = k in a ? diff(a[k], v) : put(v); if (d !== undefined) (o ??= {})[k] = d; } for (const k in a) if (!(k in b) || skip(k, b[k])) (o ??= {})[k] = []; return o; }
  const v = typeof b === 'number' ? small(b) : b ?? null; return v === a ? undefined : v;
}
const put = (v) => (deep(v) ? [plain(v)] : plain(v ?? null));
export function apply(a, d) { for (const k in d) { const v = d[k]; if (k === '#') a.length = v; else if (Array.isArray(v)) { if (v.length) a[k] = v[0]; else delete a[k]; } else if (deep(v)) apply(a[k], v); else a[k] = v; } return a; }

// The numbers the page shows of a system. Worked out on a copy, so that asking changes nothing.
// soft: the Strength the rules last measured of a rival (lately in strength.js), at most two years old. A decision or a new year is written down in one picture, and measuring all five in it would hold a phone up. Your own is always measured on the spot, and so are both sides at every fight.
const shown = (s, soft) => { const c = { ...s, info: null, dirty: true }; return { strength: small(soft && s.known != null ? s.known : might(c)), health: small(read(c).on.reduce((a, x) => a + x.wall, 0)), left: small(leftOf(c)) }; };
const planetsOf = (s) => s.rings.map((p) => p && { id: p.id, pop: p.pop, ...(p.b ? { b: p.b, great: !!p.great } : {}), ...(p.moon ? { moon: p.moon } : {}), ...(p.dark ? { dark: 1 } : {}) });
const priced = (s, great) => SAME.on ? R.workPrice(s, great) : Object.fromEntries(['common', 'rare', 'legendary'].map((k) => [k, R.sitePrice(s, k, great)])); // what the next building costs now (before 2027-01-01 by the rarity of its world)
export function plainOf(G) {
  const me = { ...G.sys[0], info: null, dirty: true }, worlds = {}; for (const n of G.nodes) if (n.world && n.taken < 0 && n.known[0]) worlds[n.world] = R.priceOf(n.world, me);
  return { sys: G.sys.map((s) => ({ name: s.name, prestige: Math.floor(s.score), energy: Math.floor(s.energy), science: Math.floor(s.science), ...shown(s, s.side > 0), call: s.call ? (SAME.on ? `${s.call.k} ${callOf(s.call, s.hub.pop, G.t)}` : `${s.call.k} ${s.call.lv}`) : null, tech: s.tech.length, people: s.hub.pop, planets: planetsOf(s) })), worlds, build: priced(me, false), great: priced(me, true), raise: me.call && me.call.lv < CALL.cost.length ? R.callPrice(me) : null, tech: R.techPrice(me) };
}
const rootOf = (G, brains) => { const g = {}; for (const k in G) if (!OUT.has(k)) g[k] = G[k]; g.raiders = Object.fromEntries(G.raiders.map((r) => [r.id, r])); return { G: g, B: brains?.filter((b) => b.side) ?? [], P: plainOf(G) }; }; // raiders by name, so that one of them leaving does not move all the others

const nameOf = (G, id) => { const n = G.nodes[id]; return n.world && n.known[0] && n.taken < 0 ? byId[n.world].name : n.heart && R.heartHere(G) ? 'the Heart' : n.world && n.taken < 0 ? 'an unknown world' : n.type === 'elite' ? 'strong raiders' : n.type === 'camp' && !n.done ? 'a raider camp' : n.type === 'moon' && !n.done ? 'a loose moon' : n.type === 'wreck' && !n.done ? 'a wreck' : n.type === 'beacon' && !n.read?.[0] ? 'a beacon' : n.comet ? 'a comet' : n.type === 'home' ? (n.home ? `the home of ${RIVALS[n.home - 1].name}` : 'your first place') : 'empty space'; };
const aims = (u) => JSON.stringify([u.path.at(-1) ?? u.leg?.b ?? u.at, u.queue, u.goal && [u.goal.x, u.goal.y], u.hunt, u.dare]);
const slim = (p) => p && { id: p.id, pop: p.pop, ...(p.b ? { b: p.b, great: !!p.great } : {}), ...(p.moon ? { moon: p.moon } : {}) };
// What to write down for each kind of decision. Called before it is carried out; what it returns is called after, and gives the details, or null when nothing came of it.
const fly = (u, o) => { const was = aims(u); return () => (aims(u) === was ? null : o); };
const KINDS = {
  send: (G, me, to, { more } = {}) => (to == null ? fly(me, { k: 'stop' }) : fly(me, { to, place: nameOf(G, to), ...(more ? { more: 1 } : {}) })),
  sendProbe: (G, me, n, to, { more } = {}) => fly(me.probes[n], { k: 'probe', probe: n + 1, to, place: nameOf(G, to), ...(more ? { more: 1 } : {}) }),
  seek: (G, me, u, x, y) => fly(u, { k: u.rings ? 'send' : 'probe', ...(u.rings ? {} : { probe: u.n + 1 }), x: small(x), y: small(y), place: 'a spot in the dark' }),
  hunt: (G, me, j) => { const f = R.prey(G, j); return fly(me, { k: 'chase', whom: f?.raider ? 'raiders' : f?.name, on: j }); },
  straightOn: (G, me) => { const f = R.prey(G, me.hunt); return () => ({ k: 'chase', whom: f?.raider ? 'raiders' : f?.name, on: me.hunt, straight: 1 }); },
  engage: (G, me) => { const o = { k: 'attack', node: me.at, place: me.at == null ? null : nameOf(G, me.at) }; return () => o; },
  survey: (G, me, id) => { const n = G.nodes[id], was = n.known[0], by = me.at === id ? 'your system' : me.probes.some((p) => p.at === id) ? 'a probe' : 'maps or a probe that has moved on'; return () => (was || !n.known[0] ? null : { node: id, world: n.world, by }); },
  capture: (G, me, ring) => { const id = me.at, world = G.nodes[id]?.world, cost = world && R.priceOf(world, { ...me, info: null, dirty: true }), over = R.free(me) ? null : slim(me.rings[ring]); return () => ({ world, node: id, ring: ring + 1, cost, over }); },
  build: (G, me, r, b) => { const e = me.energy, p = me.rings[r]; return () => ({ b, on: p.id, cost: Math.round(e - me.energy) }); },
  makeGreat: (G, me, r) => { const e = me.energy, p = me.rings[r]; return () => ({ k: 'great', b: p.b, on: p.id, cost: Math.round(e - me.energy) }); },
  raze: (G, me, r) => { const p = me.rings[r], o = p && { k: 'tear down', b: p.b, great: !!p.great, on: p.id }; return () => o; },
  setMoon: (G, me, r, moon) => { const p = me.rings[r], was = p?.moon ?? null; return () => ({ k: 'moon', moon, on: p.id, was }); },
  order: (G, me) => { const ids = () => me.rings.map((p) => p?.id ?? null), from = ids(); return () => { const to = ids(); return from.join() === to.join() ? null : { k: 'move', from, to }; }; },
  setCall: (G, me, call) => () => ({ k: 'calling', call, lv: 1, cost: 0 }),
  raiseCall: (G, me) => { const e = me.energy; return () => ({ k: 'calling', call: me.call.k, lv: me.call.lv, cost: Math.round(e - me.energy) }); },
  learn: (G, me, id) => { const offer = me.offer?.slice(), n = me.tech.length; return () => { const more = me.tech.slice(n + 1); return { k: 'technology', id, offer, ...(more.length ? { also: more } : {}) }; }; },
  wish: (G, me, id) => { const was = me.wish; return () => ({ k: 'save up', for: G.nodes[id].world, on: me.wish === id && was !== id }); },
};
const MET = 'they came within range of each other'; // a fight that nobody was after
const AGAIN = 15; // years after which a moment is written in full again, so that a lost entry spoils no more than these
// brains: the minds of the game, so that it can be played on. write(text, entry): where an entry goes. n: the number of the first entry.
export function makeLog(G, { brains = [], write = () => {}, n = 0 } = {}) {
  let snap = null, num = n, year = -1, whole = 0, before = null; const me = G.sys[0], L = { G, get n() { return num; }, size: 0 };
  const put = (o) => { const text = JSON.stringify({ n: num++, t: +G.t.toFixed(3), ...o }); L.size += text.length + 2; write(text, num - 1); };
  // What has changed is worked out first and only counts once the entry is written.
  const look = () => { const now = rootOf(G, brains); if (!snap || G.t - whole > AGAIN) { const f = plain(now); f.G.t = G.t; return { f }; } const d = diff(snap, now) ?? {}; if (snap.G.t !== G.t) (d.G ??= {}).t = G.t; else delete d.G?.t; return { d }; };
  const keep = (o, m) => { put({ ...o, ...m }); if (m.f) { snap = m.f; whole = G.t; } else apply(snap, m.d); };
  L.act = (name, a, go) => { const m = look(), after = KINDS[name](G, me, ...a), r = go(); if (!r) return r; const o = after(); if (o) keep({ k: name, ...o }, m); return r; };
  L.fight = (a, b) => { const mine = a.side === 0 || b.side === 0; if (!mine) return; before = [me.score, me.energy]; const foe = a === me ? b : a, side = (s) => shown(s), how = foe.raider ? (me.hunt === foe.id ? 'you chased them' : foe.guard == null ? 'raiders came for you' : me.dare === foe.guard ? foe.elite ? 'you attacked the strong raiders at the edge of the map' : 'you attacked their camp or the world they guard' : 'you ran into them where they stand guard') : me.hunt === foe.side ? 'you chased them' : foe.hunt === 0 ? 'they chased you' : MET;
    keep({ k: 'fight', foe: foe.raider ? 'raiders' : foe.name, side: foe.side, ...(foe.raider ? { kind: foe.kind, worlds: foe.rings.filter(Boolean).length, guard: foe.guard != null, ...(foe.elite ? { strong: 1 } : {}) } : {}), by: how === MET ? 'neither' : how.startsWith('you ') ? 'you' : 'they', how, you: side(me), them: side(foe) }, look()); };
  L.news = (e) => {
    const nm = (s) => (s.raider ? 'raiders' : s.side ? s.name : 'you');
    if (e.k === 'fightEnd') { const { f, win, how, pays } = e, W = win ? f.b : f.a, l = win ? f.a : f.b; if (W.raider && l.side || (l.raider && W.side)) return; put({ k: 'fight over', won: nm(W), lost: nm(l), prestige: W.raider || l.raider ? 0 : pays.prestige, ...(W.raider || l.raider || pays.lost === pays.prestige ? {} : { loses: pays.lost }), seconds: +f.t.toFixed(1), ...(how === 'time' ? { how: 'time ran out' } : {}), ...(before && (W.side === 0 || l.side === 0) ? { yours: { prestige: Math.round(me.score - before[0]), energy: Math.round(me.energy - before[1]) }, pays: plain(pays) } : {}) }); }
    else if (e.k === 'took' && e.side) put({ k: 'rival took', who: G.sys[e.side].name, world: e.id }); else if (e.k === 'tech' && e.side === 0) put({ k: 'offer', offer: me.offer.slice() }); else if ((e.k === 'comet' || e.k === 'moon' || e.k === 'wreck') && e.side === 0) put({ k: 'found', what: e.k, gives: e.moon ?? e.res ?? 'energy', ...(e.n ? { much: Math.round(e.n) } : {}) }); else if (['gate', 'gateOpen', 'gateLost'].includes(e.k)) put({ k: { gate: 'gate opening', gateOpen: 'gate open', gateLost: 'gate shut' }[e.k], who: nm(G.sys[e.side]) }); else if (e.k === 'dust' && e.n) put({ k: 'dust clears', lights: e.n });
    else if (e.k === 'faster') put({ k: 'systems faster', step: e.step }); else if (e.k === 'elite') put({ k: 'strong raiders', node: e.node }); else if (e.k === 'freed') put({ k: 'strong raiders beaten', who: nm(G.sys[e.side]), node: e.node, world: G.nodes[e.node].world });
    else if (e.k === 'over') { L.year(); put({ k: 'end', final: R.final(G).map((x) => [nm(G.sys[x.side]), x.score]) }); }
  };
  // Once a year the numbers of all five: Prestige, Strength (see shown), Health, Energy.
  L.year = () => { const y = Math.floor(G.t + 1e-6); if (y <= year) return; year = y; put({ k: 'year', all: G.sys.map((s) => { const q = shown(s, s.side > 0); return [Math.floor(s.score), Math.round(q.strength), Math.round(q.health), Math.floor(s.energy)]; }) }); };
  // Taken up again, only a line is written; the next decision holds the whole moment. So a phone that reloads the page now and then does not make the log heavy.
  L.start = (k = 'start', o = {}) => { snap = null; if (k === 'start') keep({ k, ...o }, look()); else put({ k, ...o }); L.year(); };
  return L;
}
// The top of a file. hooks: what stood in the address and changes the game. from: the year the log begins, when that is not the first.
export const headOf = (G, o = {}) => ({ game: 'open-galaxy-4', version: VERSION, ...(BACK.length ? { elementsBack: BACK } : {}), ...(FASTER.on ? {} : { fasterOff: 1 }), ...(EARN.all ? {} : { earnOld: 1 }), ...(CHASED.on ? {} : { chasedOld: 1 }), ...(MORE.on || OLD ? {} : { techsOld: 1 }), ...(SAME.on ? {} : { worksOld: 1 }), ...(NEXT.on ? {} : { neighborsOld: 1 }), ...(LESS.on || !EARN.all ? {} : { energyOld: 1 }), ...(HEART_IS.step ? { heartOld: 1 } : {}), ...(STAKE.on || !EARN.all ? {} : { stakeOld: 1 }), ...(SHARES.on || !EARN.all ? {} : { sharesOld: 1 }), ...(FOUNDRY.all ? {} : { foundryOld: 1 }), ...(HITS || !NEW.shadow ? {} : { hitsOld: 1 }), ...(WATER.all ? {} : { sixWaterOld: 1 }), ...(WATER.part ? {} : { mendPickOld: 1 }), map: { seed: G.seed, size: G.size ?? 'standard' }, rivals: G.foes, oldRivals: !!G.old, ...(G.like ? { likeRivals: 1 } : {}), probes: G.sys[0].probes.length, years: TIME.years, sides: SIDES, buildings: Object.fromEntries(Object.entries(BUILD).map(([k, b]) => [k, b.name])), ...o });
export const fileOf = (head, lines) => `{"head":${JSON.stringify(head)},\n"log":[\n${lines.join(',\n')}\n]}\n`;

// ---- Reading
// Every entry of a log, those with a moment holding it whole again as `at`. Needs no rules. A line that is missing is told by its number, and what depended on it is left without a moment.
export function* entries(log) { let s = null, last = null; for (const e of log) { if (last != null && e.n !== last + 1) { s = null; yield { k: 'gap', t: e.t, n: last + 1, missing: e.n - last - 1, at: null }; } if (e.f) s = structuredClone(e.f); else if (e.d && s) apply(s, structuredClone(e.d)); last = e.n; const { f, d, ...o } = e; yield { ...o, at: (f || d) && s ? s : null }; } }
// A moment as a living game again: { G, brains }. Chance falls differently from here on, as it does with every game that is taken up again.
export function gameAt(m) { const { G: g, B } = structuredClone(m), t = g.t; g.raiders = Object.values(g.raiders); for (const s of [...g.sys, ...g.raiders]) for (const p of s.rings) if (p) p.lap = 0; const G = R.unpack(JSON.stringify(g)); G.t = t; return { G, brains: B }; }
