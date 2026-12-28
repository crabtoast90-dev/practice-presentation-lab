// What the tables of worth (galaxy4-worth.mjs) need to know of one game: a short record, written while the game is played or read from a log. It only looks, always at copies, so a game with it is the same game as without.
// A record: { size, foes, map, kind, win, place: [place of each side], home: [worlds they began with], in: [every world on the map], y: { 30: [[worlds earning Energy, Food, Science, Prestige, then what it earns of each a year] for each side], 60: ... }, takes: [[world, side, year, standing in Strength, standing in Prestige]], end: [[worlds held at the end] for each side] }
import * as C from '../src/galaxy4/core.js'; import { might as measured } from '../src/galaxy4/strength.js'; import { byId } from '../src/galaxy4/worlds.js'; import * as R from '../src/galaxy4/game.js';
export const YEARS = [30, 60], RK = C.RK;
const stand = (v) => v.map((x) => v.filter((y) => y > x).length); // 0 is first
// What a system earns in a year with every planet awake: planets, capital and technologies. A difficulty bonus is added later by the game (boost in game.js), and fights, comets and wrecks pay at once, so none of them is in here. A planet that a fight put out for a few years counts as awake, or a lost fight would look like a poor economy.
export function earns(s) { const c = C.copy(s); for (const p of c.rings) if (p) p.dark = 0; const T = C.read(c).tot; return RK.map((k) => +T[k].toFixed(1)); }
export const holds = (s) => RK.map((k) => s.rings.filter((p) => p && byId[p.id].res.includes(k)).length);
export const snap = (sys) => sys.map((s) => [...holds(s), ...earns(s)]), might = (s) => s.known ?? measured({ ...s, info: null, dirty: true }); // as the rules last measured it, at most two years ago; it only decides who stands above whom
export const standing = (strength, prestige) => [stand(strength), stand(prestige)];
export const places = (final) => { const o = []; final.forEach((x, i) => { o[x.side] = i + 1; }); return o; };
export function record(G, head) {
  const o = { ...head, y: {}, takes: [], home: G.homes.slice(), in: G.nodes.map((n) => R.worldAt(G, n.id)).filter(Boolean) }; let year = -1, S = null;
  const look = () => { S = standing(G.sys.map(might), G.sys.map((s) => s.score)); };
  look();
  return {
    step() { for (const e of G.news) if (e.k === 'took') o.takes.push([e.id, e.side, +e.t.toFixed(1), S[0][e.side], S[1][e.side]]); const y = Math.floor(G.t + 1e-6); if (y > year) { year = y; look(); if (YEARS.includes(y)) o.y[y] = snap(G.sys); } },
    done() { const f = R.final(G); o.win = f[0].side; o.place = places(f); o.end = G.sys.map((s) => s.rings.filter(Boolean).map((p) => p.id)); return o; },
  };
}
