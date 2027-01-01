// Makes a map: five sectors round the Heart, each with places and lanes of its own but as many of every kind, joined by lanes that never cross.
import { KINDS, SIDES, SIZES } from './data.js';
import { WORLDS, HEART } from './worlds.js';
// Worlds you have met come last in the next game, but only while the game is new to you: once you have met NOVEL of them, which takes about two games, chance alone deals them (Brian, 2026-12-31: "Players will have favorite planets and builds that they want to go towards").
export const NOVEL = 90, recall = (met) => (met.length < NOVEL ? met : []);
export const seeded = (s) => { s = (s * 48271 + 11) % 2147483647 || 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
const EACH = Array.from({ length: SIDES }, (_, k) => k);
const turned = ([x, y], k) => { const a = k * Math.PI * 2 / SIDES, c = Math.cos(a), s = Math.sin(a); return [x * c - y * s, x * s + y * c]; }, far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
// size: a name from SIZES in data.js. homes: the first worlds of the five. seen: worlds of the last games, which only come when the others run out.
// How recently a world was seen: 0 for never, more for more recent. seen: ids, the newest first.
export const stale = (seen, id) => { const i = seen.indexOf(id); return i < 0 ? 0 : seen.length - i; };
export function makeMap(seed, homes = [], seen = [], size = 'standard') {
  const Z = SIZES[size], MAP = Z.map, DUST = Z.dust, slots = MAP.slots ?? [MAP.hidden];
  const rnd = seeded(seed), shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // Where on the rim you start, and who sits next to you, is different every game: the ring of homes is turned, and the sides are dealt out round it.
  const turn = rnd() * Math.PI * 2, seat = shuffle(EACH), wedge = Math.PI * 2 / SIDES;
  for (let go = 0; ; go++) {
    // Every sector has places and lanes of its own (Brian, 2026-12-31: "I don't want everything to be the same in every sector"). What keeps it fair: the homes stand evenly round the Heart, each sector has as many places of every kind, and the distances asked for below hold for each. Place o of sector k has the number 1 + o * SIDES + k; place 0 is its home.
    const of = (o, k) => 1 + o * SIDES + k, home1 = [Math.cos(turn) * MAP.home, Math.sin(turn) * MAP.home], all = [[0, 0], ...EACH.map((k) => turned(home1, seat[k]))]; let gap = MAP.gap, miss = 0;
    while (all.length < 1 + MAP.sector * SIDES) { const k = (all.length - 1) % SIDES, a = turn + (seat[k] + rnd() - .5) * wedge, r = Math.sqrt(rnd()) * MAP.size, p = [Math.cos(a) * r, Math.sin(a) * r]; if (r > 16 && all.every((o) => far(o, p) >= gap)) { all.push(p); miss = 0; } else if (++miss > 700) { gap *= .97; miss = 0; } }
    const nodes = all.map((p, id) => ({ id, x: p[0], y: p[1], to: [], type: 'empty' })), N = nodes.length, link = (a, b) => { if (!nodes[a].to.includes(b)) { nodes[a].to.push(b); nodes[b].to.push(a); } };
    for (let a = 0; a < N; a++) for (let b = a + 1; b < N; b++) { const d = far(all[a], all[b]); if (d > 34) continue; let close = true, free = true; for (let c = 0; c < N; c++) if (c !== a && c !== b) { const p = far(all[a], all[c]), q = far(all[b], all[c]); if (Math.max(p, q) < d - 1e-6) close = false; if (p * p + q * q < d * d) free = false; } if (close || (free && ((Math.floor((a - 1) / SIDES) * 7 + Math.floor((b - 1) / SIDES) * 7 + Math.round(d * 10)) % 10) < 4)) link(a, b); }
    const jumps = (from) => { const d = Array(N).fill(99), q = [from]; d[from] = 0; for (const a of q) for (const b of nodes[a].to) if (d[b] > d[a] + 1) { d[b] = d[a] + 1; q.push(b); } return d; }, homes1 = EACH.map((k) => jumps(1 + k)), deepOf = (id) => Math.min(...EACH.map((k) => homes1[k][id]));
    // Drawn again until every place can be reached, every home has two worlds' worth of places of its own one lane away, and no home has a much longer way to the Heart than another.
    { const way = ways({ nodes, lane: (a, c) => far(all[a], all[c]) }, 0).d, L = EACH.map((k) => way[1 + k]), next = (k) => nodes[1 + k].to.filter((id) => id && (id - 1) % SIDES === k).length; if (go < 200 && (homes1[0].some((x) => x === 99) || nodes[0].to.length < 3 || EACH.some((k) => next(k) < 2) || Math.max(...L) > Math.min(...L) * (1.12 + go * .002))) continue; }
    const kinds = Object.keys(KINDS), skip = Math.floor(rnd() * SIDES), what = Array(N).fill(null), keep = new Set(), places = EACH.map((k) => { const h = homes1[k]; return Array.from({ length: MAP.sector - 1 }, (_, o) => of(o + 1, k)).map((id) => [h[id], rnd(), id]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map((x) => x[2]); });
    for (const k of EACH) {
      const near = places[k], left = () => near.filter((id) => !what[id]), r = (id) => Math.hypot(...all[id]), put = (type, n, ok = () => true) => { for (const id of shuffle(left().filter(ok)).slice(0, n)) what[id] = type; }, deep = (id) => deepOf(id) >= 2;
      // Every home has two common worlds one lane away; which ones is chance alone, also two alike (Brian, 2026-12-31: "it's fine if sometimes you load into the game and you have a clear incentive to go a fire build or an energy build").
      what[near[0]] = 'common'; what[near[1]] = 'common'; keep.add(near[0]).add(near[1]); what[near[2]] = 'moon'; what[shuffle(left().filter((id) => r(id) > 36 && r(id) < (MAP.reach ?? 138) && deepOf(id) >= 4))[0] ?? left().at(-1)] = 'legendary';
      for (const L of slots) { const least = MAP.apart && L.includes('legendary') ? MAP.apart : 3, id = shuffle(left().filter((q) => deepOf(q) >= least))[0] ?? left().at(-1); what[id] = L[(k + skip) % SIDES]; nodes[id].slot = true; } // in the sectors that get a legendary world here, nobody speaks of it
      put('rare', MAP.planets.rare, deep); put('camp', MAP.camps, deep); put('beacon', MAP.beacons, deep); put('wreck', MAP.wrecks); put('moon', MAP.moons - 1); put('common', MAP.planets.common - 2);
    }
    const deck = Object.fromEntries(['common', 'rare', 'legendary'].map((k) => [k, shuffle(WORLDS.filter((w) => w.rarity === k && w.id !== HEART && !homes.includes(w.id))).sort((a, b) => (b.soon ? 9 : 0) - (a.soon ? 9 : 0) || stale(seen, a.id) - stale(seen, b.id))])); nodes[0].type = 'planet'; nodes[0].world = HEART; nodes[0].heart = true;
    for (let k = 0; k < SIDES; k++) { nodes[1 + k].type = 'home'; nodes[1 + k].home = k; }
    const legends = [], rumoured = [], hidden = nodes.map((n) => { const h = n.slot; delete n.slot; return h; }); for (const id of Array.from({ length: MAP.sector - 1 }, (_, o) => EACH.map((k) => places[k][o])).flat()) { const n = nodes[id], t = what[id] ?? 'empty'; if (deck[t]) { n.type = 'planet'; n.world = deck[t].shift().id; if (t === 'legendary') { legends.push(id); if (!hidden[id] || MAP.hush) rumoured.push(id); } } else { n.type = t; if (t === 'moon') n.moon = kinds[Math.floor(rnd() * 5)]; if (t === 'wreck') n.gift = Math.round(MAP.wreck[0] + rnd() * (MAP.wreck[1] - MAP.wreck[0])); } }
    // Dust: some worlds cannot be seen until it clears, as many in each sector. Never the two next to a home.
    for (const D of DUST) for (const [t, c] of Object.entries(D)) { if (t === 'year') continue; for (const k of EACH) for (const id of shuffle(places[k].filter((q) => (t === 'hidden' ? hidden[q] : what[q] === t && !hidden[q]) && !keep.has(q) && deepOf(q) >= (t === 'common' ? 2 : 3))).slice(0, c)) { const n = nodes[id]; keep.add(id); n.hid = n.world; n.dust = D.year; n.type = 'dust'; delete n.world; } }
    // Of those five, one or two are never spoken of either, another choice each game (Brian, 2026-12-25: about 30% fewer legendary worlds with clues, and more found as a surprise). Drawn apart, so that the map of a seed stays the same.
    const hush = seeded(seed * 7 + 3); for (let k = (hush() < .2 ? 0 : 1) + (MAP.hush ?? 1); k > 0; k--) rumoured.splice(Math.floor(hush() * rumoured.length), 1);
    let b = 0; for (const n of nodes) if (n.type === 'beacon') n.legend = rumoured[b++ % rumoured.length];
    const lane = (a, c) => far([nodes[a].x, nodes[a].y], [nodes[c].x, nodes[c].y]);
    return { nodes, legends, rumoured, lane, rnd };
  }
}
const less = (a, b) => a[0] < b[0] || (a[0] === b[0] && a[1] < b[1]), push = (H, x) => { let i = H.length; H.push(x); while (i) { const q = (i - 1) >> 1; if (!less(x, H[q])) break; H[i] = H[q]; i = q; } H[i] = x; };
const pop = (H) => { const top = H[0], x = H.pop(), n = H.length; if (n) { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= n) break; if (c + 1 < n && less(H[c + 1], H[c])) c++; if (!less(H[c], x)) break; H[i] = H[c]; i = c; } H[i] = x; } return top; };
// Shortest ways over the lanes, remembered. avoid(id): true for places to go round if there is any other way.
// lanes: a set of lanes to go round as well ('a,b'), with its own name in lanes.key.
export function ways(map, from, avoid = null, lanes = null) {
  const N = map.nodes.length, M = (map.kept ??= { ways: new Map(), lanes: map.nodes.map((n) => n.to.map((b) => map.lane(n.id, b))) }); let key = String(from); const shy = Array(N).fill(0); if (avoid) for (let a = 0; a < N; a++) if (a !== from && avoid(a)) { shy[a] = 300; key += '.' + a; } if (lanes?.size) key += '|' + lanes.key; const got = M.ways.get(key); if (got) return got; if (M.ways.size > 3000) M.ways.clear();
  const d = Array(N).fill(1e9), back = Array(N).fill(-1), done = Array(N).fill(false); d[from] = 0; const heap = [[0, from]]; /* the nearest place still open comes first, of two equally near the one with the lower number: the same order as looking through all of them each time, which took a tenth of all the rivals' thinking */ for (;;) { const top = pop(heap); if (!top) break; const a = top[1]; if (done[a]) continue; done[a] = true; const to = map.nodes[a].to; for (let q = 0; q < to.length; q++) { const b = to[q], v = d[a] + shy[a] + M.lanes[a][q] + (lanes?.has(a + ',' + b) ? 300 : 0); if (v < d[b]) { d[b] = v; back[b] = a; if (v < 1e9) push(heap, [v, b]); } } }
  const o = { d, path: (to) => { if (d[to] >= 1e9) return null; const p = [to]; while (p[0] !== from) p.unshift(back[p[0]]); return p; } }; M.ways.set(key, o); return o;
}
