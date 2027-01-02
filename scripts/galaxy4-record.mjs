// What the tables of worth (galaxy4-worth.mjs) need to know of one game: a short record, written while the game is played or read from a log. It only looks, always at copies, so a game with it is the same game as without.
// A record: { size, foes, map, kind, win, place: [place of each side], home: [worlds they began with], in: [every world on the map, and those that strong raiders gave up], y: { 30: [[worlds earning Energy, Food, Science, Prestige, then what it earns of each a year] for each side], 60: ... }, takes: [[world, side, year, standing in Strength, standing in Prestige]], end: [[worlds held at the end] for each side], s: { 30: [[set bonus of each element and resource, 0 to 3, then planets held] for each side], 60: ... },
//   tech: [[technology, side, year, standing in Strength, standing in Prestige, lead: 0 behind the others in technologies, 1 level, 2 ahead, held: which elements it had two or more planets of, one bit each]], call: [[calling, its level at the end, year chosen, the two standings] or null, for each side], works: [[building, 1 if made Great, side, year, the two standings, the world it stands on]], ahead: [the system with the most Strength in year 60, the one with the most Prestige], deal: the calling dealt to the first player, only in games set apart for that }
import * as C from '../src/galaxy4/core.js'; import { might as measured } from '../src/galaxy4/strength.js'; import { byId } from '../src/galaxy4/worlds.js'; import * as R from '../src/galaxy4/game.js'; import { KINDS } from '../src/galaxy4/data.js';
export const YEARS = [30, 60], RK = C.RK, ELS = Object.keys(KINDS);
const stand = (v) => v.map((x) => v.filter((y) => y > x).length); // 0 is first
// What a system earns in a year with every planet awake: planets, capital and technologies. A difficulty bonus is added later by the game (boost in game.js), and fights, comets and wrecks pay at once, so none of them is in here. A planet that a fight put out for a few years counts as awake, or a lost fight would look like a poor economy.
export function earns(s) { const c = C.copy(s); for (const p of c.rings) if (p) p.dark = 0; const T = C.read(c).tot; return RK.map((k) => +T[k].toFixed(1)); }
export const holds = (s) => RK.map((k) => s.rings.filter((p) => p && byId[p.id].res.includes(k)).length);
// Which set bonuses a system has, with every planet awake: for each element and then each resource 0 (none), 1 (the bonus of two), 2 (of four) or 3 (of six), as the game itself counts them; last, how many planets it holds.
export const SETS = [...ELS, ...RK];
export function levels(s) { const c = C.copy(s); for (const p of c.rings) if (p) p.dark = 0; const I = C.read(c); return [...SETS.map((k) => I.sets[k] ?? 0), s.rings.filter(Boolean).length]; }
export const snap = (sys) => sys.map((s) => [...holds(s), ...earns(s)]), might = (s) => s.known ?? measured({ ...s, info: null, dirty: true }); // as the rules last measured it, at most two years ago; it only decides who stands above whom
// Strength as the game measures it (trial fights, every planet at full Health), with every planet lit too: a fight lost the year before is no lack of Strength.
export const lit = (s) => { const c = C.copy(s); for (const p of c.rings) if (p) p.dark = 0; c.info = null; c.dirty = true; return measured(c); };
// Who is ahead in year 60 (Brian, 2027-01-01: "who has the highest strength at year 60, not the most prestige"; in the balance run and the night since rules number 47, before that by Prestige alone). The most Strength; at a tie whoever has more Prestige, then the system that comes first. [the strongest, the leader in Prestige]
export const ahead60 = (strength, prestige) => { const top = (A, B) => A.map((_, i) => i).sort((a, b) => A[b] - A[a] || B[b] - B[a] || a - b)[0]; return [top(strength, prestige), top(prestige, strength)]; };
export const standing = (strength, prestige) => [stand(strength), stand(prestige)];
export const places = (final) => { const o = []; final.forEach((x, i) => { o[x.side] = i + 1; }); return o; };
// Which elements a system has two or more planets of, loose moons counted as the game counts them; one bit for each.
export const twos = (s) => { const k = ELS.map(() => 0); for (const p of s.rings) if (p) ELS.forEach((e, i) => { if (byId[p.id].kinds.includes(e) || p.moon === e) k[i]++; }); return k.reduce((a, n, i) => a + (n >= 2 ? 1 << i : 0), 0); };
// How a system stands in technologies the moment before it learns one: against the average of the other four, a whole one and a half behind or ahead.
export const lead = (n, i) => { const d = n[i] - (n.reduce((a, b) => a + b, 0) - n[i]) / (n.length - 1); return d <= -1.5 ? 0 : d >= 1.5 ? 2 : 1; };
// Writes down every technology and calling that is new in these systems. had: how many technologies of each side are already written down.
export function learnt(o, sys, t, S, had) { const n = had.slice(); sys.forEach((s, i) => { const L = s.tech ?? []; for (; had[i] < L.length; had[i]++) o.tech.push([L[had[i]], i, +t.toFixed(1), S[0][i], S[1][i], lead(n, i), twos(s)]); if (s.call) { if (!o.call[i]) o.call[i] = [s.call.k, s.call.lv, +t.toFixed(1), S[0][i], S[1][i]]; o.call[i][1] = s.call.lv; } }); }
// Writes down every building bought and every one made Great since the last look (s.built counts them). A building that only moved to another planet with the one that replaced its own was not bought.
export const stood = (s) => ({ n: s.built ?? 0, on: new Map(s.rings.filter((p) => p?.b).map((p) => [p.id, [p.b, +!!p.great]])) });
export function bought(o, sys, t, S, was) { sys.forEach((s, i) => { const w = was[i]; if ((s.built ?? 0) === w.n && s.rings.every((p) => !p?.b || w.on.has(p.id))) return; const now = stood(s); if (now.n > w.n) { const gone = [...w.on].filter(([id]) => !s.rings.some((p) => p?.id === id)).map((x) => x[1]); for (const [id, [b, g]] of now.on) { let had = w.on.get(id); if (!had) { const k = gone.findIndex((q) => q[0] === b); if (k >= 0) had = gone.splice(k, 1)[0]; } if (!had || had[0] !== b) { o.works.push([b, 0, i, +t.toFixed(1), S[0][i], S[1][i], id]); had = [b, 0]; } if (g && !had[1]) o.works.push([b, 1, i, +t.toFixed(1), S[0][i], S[1][i], id]); } } was[i] = now; }); }
export function record(G, head) {
  const o = { ...head, y: {}, takes: [], tech: [], works: [], call: G.sys.map(() => null), home: G.homes.slice(), in: G.nodes.map((n) => R.worldAt(G, n.id)).filter(Boolean) }; let year = -1, S = null; const had = G.sys.map(() => 0), sites = G.sys.map(stood);
  const look = () => { S = standing(G.sys.map(might), G.sys.map((s) => s.score)); };
  look();
  return {
    step() { for (const e of G.news) if (e.k === 'took') o.takes.push([e.id, e.side, +e.t.toFixed(1), S[0][e.side], S[1][e.side]]); learnt(o, G.sys, G.t, S, had); bought(o, G.sys, G.t, S, sites); const y = Math.floor(G.t + 1e-6); if (y > year) { year = y; look(); if (YEARS.includes(y)) { o.y[y] = snap(G.sys); (o.s ??= {})[y] = G.sys.map(levels); } if (y === 60) o.ahead = ahead60(G.sys.map(lit), G.sys.map((s) => s.score)); } },
    done() { const f = R.final(G); o.win = f[0].side; o.place = places(f); o.end = G.sys.map((s) => s.rings.filter(Boolean).map((p) => p.id)); o.in.push(...(G.elites ?? []).filter((e) => e.by != null).map((e) => e.world)); /* a world behind strong raiders counts as on the map once they are beaten */ return o; },
  };
}
