// Makes a map: five equal sectors round the Heart, joined by lanes that never cross.
import { KINDS, SIDES, SIZES } from './data.js';
import { WORLDS, HEART } from './worlds.js';
export const seeded = (s) => { s = (s * 48271 + 11) % 2147483647 || 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
const EACH = Array.from({ length: SIDES }, (_, k) => k);
const turned = ([x, y], k) => { const a = k * Math.PI * 2 / SIDES, c = Math.cos(a), s = Math.sin(a); return [x * c - y * s, x * s + y * c]; }, far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
// size: a name from SIZES in data.js. homes: the first worlds of the five. seen: worlds of the last games, which only come when the others run out.
// How recently a world was seen: 0 for never, more for more recent. seen: ids, the newest first.
export const stale = (seen, id) => { const i = seen.indexOf(id); return i < 0 ? 0 : seen.length - i; };
export function makeMap(seed, homes = [], seen = [], size = 'standard') {
  const Z = SIZES[size], MAP = Z.map, DUST = Z.dust, slots = MAP.slots ?? [MAP.hidden];
  const rnd = seeded(seed), shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // Where on the rim you start, and who sits next to you, is different every game: the whole map is turned, and the sides are dealt out round it.
  const turn = rnd() * Math.PI * 2, seat = shuffle(EACH), spin = (p, k) => turned(p, seat[k]);
  for (let go = 0; ; go++) {
    const orb = [[Math.cos(turn) * MAP.home, Math.sin(turn) * MAP.home]], all = [[0, 0], ...EACH.map((k) => spin(orb[0], k))]; let gap = MAP.gap, miss = 0;
    while (orb.length < MAP.sector) { const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * MAP.size, p = [Math.cos(a) * r, Math.sin(a) * r], q = EACH.map((k) => spin(p, k)); if (r > 16 && far(p, turned(p, 1)) >= gap && all.every((o) => far(o, p) >= gap)) { orb.push(p); all.push(...q); miss = 0; } else if (++miss > 700) { gap *= .97; miss = 0; } }
    const nodes = all.map((p, id) => ({ id, x: p[0], y: p[1], to: [], type: 'empty' })), N = nodes.length, link = (a, b) => { if (!nodes[a].to.includes(b)) { nodes[a].to.push(b); nodes[b].to.push(a); } };
    for (let a = 0; a < N; a++) for (let b = a + 1; b < N; b++) { const d = far(all[a], all[b]); if (d > 34) continue; let close = true, free = true; for (let c = 0; c < N; c++) if (c !== a && c !== b) { const p = far(all[a], all[c]), q = far(all[b], all[c]); if (Math.max(p, q) < d - 1e-6) close = false; if (p * p + q * q < d * d * .97) free = false; } if (close || (free && ((Math.floor((a - 1) / SIDES) * 7 + Math.floor((b - 1) / SIDES) * 7 + Math.round(d * 10)) % 10) < 4)) link(a, b); }
    const jumps = (from) => { const d = Array(N).fill(99), q = [from]; d[from] = 0; for (const a of q) for (const b of nodes[a].to) if (d[b] > d[a] + 1) { d[b] = d[a] + 1; q.push(b); } return d; }, home = jumps(1); if (home.some((x) => x === 99) || nodes[1].to.length < 2 || nodes[0].to.length < 3) { if (go < 60) continue; }
    // What lies where: the same for each sector, so that nobody starts better.
    const of = (o) => 1 + o * SIDES, near = orb.map((_, o) => o).slice(1).sort((a, b) => Math.min(...EACH.map((k) => home[of(a) + k])) - Math.min(...EACH.map((k) => home[of(b) + k])) || rnd() - .5), what = {}, r = (o) => Math.hypot(...orb[o]), left = () => near.filter((o) => !what[o]);
    what[near[0]] = 'common'; what[near[1]] = 'common'; what[near[2]] = 'moon'; const pickL = shuffle(left().filter((o) => r(o) > 36 && r(o) < (MAP.reach ?? 138) && Math.min(...EACH.map((k) => home[of(o) + k])) >= 4)); what[pickL[0] ?? left().at(-1)] = 'legendary'; const slot = {}; for (const L of slots) { const least = MAP.apart && L.includes('legendary') ? MAP.apart : 3, second = left().filter((o) => Math.min(...EACH.map((k) => home[of(o) + k])) >= least), o = shuffle(second)[0] ?? left().at(-1); what[o] = 'hidden'; slot[o] = L; }
    const put = (type, n, ok = () => true) => { for (const o of shuffle(left().filter(ok)).slice(0, n)) what[o] = type; }; const deep = (o) => Math.min(...EACH.map((k) => home[of(o) + k]));
    put('rare', MAP.planets.rare, (o) => deep(o) >= 2); put('camp', MAP.camps, (o) => deep(o) >= 2); put('beacon', MAP.beacons, (o) => deep(o) >= 2); put('wreck', MAP.wrecks); put('moon', MAP.moons - 1); put('common', MAP.planets.common - 2);
    const deck = Object.fromEntries(['common', 'rare', 'legendary'].map((k) => [k, shuffle(WORLDS.filter((w) => w.rarity === k && w.id !== HEART && !homes.includes(w.id))).sort((a, b) => (b.soon ? 9 : 0) - (a.soon ? 9 : 0) || stale(seen, a.id) - stale(seen, b.id))])), kinds = Object.keys(KINDS); nodes[0].type = 'planet'; nodes[0].world = HEART; nodes[0].heart = true;
    // The two worlds next to a home are of different kinds.
    for (let k = 0; k < SIDES; k++) { nodes[1 + k].type = 'home'; nodes[1 + k].home = k; }
    const legends = [], rumoured = [], skip = Math.floor(rnd() * SIDES); /* a legendary world with rumours in every sector, and one that nobody speaks of */ for (const o of near.slice().sort((a, b) => (what[b] === 'legendary') - (what[a] === 'legendary'))) for (let k = 0; k < SIDES; k++) { const n = nodes[of(o) + k], hid = what[o] === 'hidden', t = hid ? (slot[o][(k + skip) % SIDES]) : what[o] ?? 'empty'; if (deck[t]) { n.type = 'planet'; let i = 0; if (o === near[1]) { const other = WORLDS.find((w) => w.id === nodes[of(near[0]) + k].world); i = Math.max(0, deck.common.findIndex((w) => !stale(seen, w.id) && !w.kinds.some((q) => other.kinds.includes(q)) && w.res[0] !== other.res[0])); } n.world = deck[t].splice(i, 1)[0].id; if (t === 'legendary') { legends.push(n.id); if (!hid || MAP.hush) rumoured.push(n.id); } } else { n.type = t; if (t === 'moon') n.moon = kinds[Math.floor(rnd() * 5)]; if (t === 'wreck') n.gift = Math.round(MAP.wreck[0] + rnd() * (MAP.wreck[1] - MAP.wreck[0])); } }
    // Dust: some worlds cannot be seen until it clears. Never the two next to a home.
    const kept = new Set([near[0], near[1]]); for (const D of DUST) for (const [t, c] of Object.entries(D)) { if (t === 'year') continue; for (const o of shuffle(near.filter((o) => what[o] === t && !kept.has(o) && deep(o) >= (t === 'common' ? 2 : 3))).slice(0, c)) { kept.add(o); for (const k of EACH) { const n = nodes[of(o) + k]; n.hid = n.world; n.dust = D.year; n.type = 'dust'; delete n.world; } } }
    // Of those five, one or two are never spoken of either, another choice each game (Brian, 2026-12-25: about 30% fewer legendary worlds with clues, and more found as a surprise). Drawn apart, so that the map of a seed stays the same.
    const hush = seeded(seed * 7 + 3); for (let k = (hush() < .2 ? 0 : 1) + (MAP.hush ?? 1); k > 0; k--) rumoured.splice(Math.floor(hush() * rumoured.length), 1);
    let b = 0; for (const n of nodes) if (n.type === 'beacon') n.legend = rumoured[b++ % rumoured.length];
    const lane = (a, c) => far([nodes[a].x, nodes[a].y], [nodes[c].x, nodes[c].y]);
    return { nodes, legends, rumoured, lane, rnd };
  }
}
// Shortest ways over the lanes, remembered. avoid(id): true for places to go round if there is any other way.
// lanes: a set of lanes to go round as well ('a,b'), with its own name in lanes.key.
export function ways(map, from, avoid = null, lanes = null) {
  const N = map.nodes.length, M = (map.kept ??= { ways: new Map(), lanes: map.nodes.map((n) => n.to.map((b) => map.lane(n.id, b))) }); let key = String(from); const shy = Array(N).fill(0); if (avoid) for (let a = 0; a < N; a++) if (a !== from && avoid(a)) { shy[a] = 300; key += '.' + a; } if (lanes?.size) key += '|' + lanes.key; const got = M.ways.get(key); if (got) return got; if (M.ways.size > 3000) M.ways.clear();
  const d = Array(N).fill(1e9), back = Array(N).fill(-1), done = Array(N).fill(false); d[from] = 0; for (;;) { let a = -1; for (let i = 0; i < N; i++) if (!done[i] && d[i] < 1e9 && (a < 0 || d[i] < d[a])) a = i; if (a < 0) break; done[a] = true; const to = map.nodes[a].to; for (let q = 0; q < to.length; q++) { const b = to[q], v = d[a] + shy[a] + M.lanes[a][q] + (lanes?.has(a + ',' + b) ? 300 : 0); if (v < d[b]) { d[b] = v; back[b] = a; } } }
  const o = { d, path: (to) => { if (d[to] >= 1e9) return null; const p = [to]; while (p[0] !== from) p.unshift(back[p[0]]); return p; } }; M.ways.set(key, o); return o;
}
