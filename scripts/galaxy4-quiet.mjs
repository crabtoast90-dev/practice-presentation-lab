// What Brian changed when he went through the list of quiet rules on 2026-12-31 (QUIET-RULES-galaxy4.md): each change played in the rules. Part paid of the check runs it too.
//   node scripts/galaxy4-quiet.mjs [--at=<another copy of the lab>]     (a quarter of a minute; on a copy from before that day it has to fail)
import { fileURLToPath } from 'node:url'; import { resolve } from 'node:path';
const at = process.argv.find((a) => a.startsWith('--at='))?.slice(5), home = at ? resolve(at) : fileURLToPath(new URL('..', import.meta.url)), get = (f) => import(`${home}/src/galaxy4/${f}`);

export async function quiet() {
  const R = await get('game.js'), C = await get('core.js'), D = await get('data.js'), B = await get('brain.js'), { WORLDS } = await get('worlds.js'), L = [], ok = (c, s) => L.push([!!c, s]), RES = ['energy', 'food', 'science', 'prestige'], pc = (x) => `${Math.round(x * 1000) / 10}%`;
  { // 4 and 5: the same share more of every resource, Energy at least as much, and nobody pays another price
    for (const size of ['standard', 'large']) for (const foes of ['calm', 'even', 'fierce']) { const G = R.newGame({ seed: 3, size, foes }), you = G.sys[0], s = G.sys[1]; G.t = 60; const b = RES.map((k) => R.boost(G, s, k)); R.tick(G, .05);
      ok(b[1] === b[2] && b[2] === b[3] && b[0] >= b[1] && RES.every((k) => !R.boost(G, you, k)), `${size}, ${foes}: ${pc(b[1])} more of Food, Science and Prestige alike, ${pc(b[0])} more Energy, you none`); ok(s.ease === 1, `${size}, ${foes}: a rival pays what you pay`); }
    const born = (more) => { const s = R.newGame({ seed: 3 }).sys[1]; s.hub.food = 0; C.live1(s, .1, 5, () => {}, null, more); return s.hub.food; }; ok(Math.abs(born(1.2) / born(1) - 1.2) < 1e-6, 'a rival\'s people get the Food it earns more');
  }
  { // 8: a comet a rival has not seen is not flown to; one it has seen is
    const G = R.newGame({ seed: 5 }), s = G.sys[1], go = (seen) => { const p = s.probes[0], n = G.nodes.find((q) => q.type === 'empty' && G.nodes[s.home].to.some((a) => G.nodes[a].to.includes(q.id)) && q.id !== s.home); for (const q of G.nodes) { q.comet = null; q.known[1] = true; q.found = null; q.seen[1] = true; } n.comet = { res: 'energy', till: 99 }; n.seen[1] = seen; p.at = s.home; p.leg = null; p.path = []; p.to = null; p.queue = []; R.scout(G, 1, p); return p.to === n.id; };
    ok(go(true), 'a rival\'s probe flies to a comet the rival can see'); ok(!go(false), 'and not to one it cannot see');
  }
  { // 13 and 20: real games, every fight. Dark planets stay dark equally long, and who goes first does not matter
    let fights = 0, won = [], lost = [], swaps = 0, other = 0; for (const seed of [4]) { const G = R.newGame({ seed, foes: 'fierce', auto: true, keen: [false, true, true, true, true] }), br = G.sys.map((s) => B.makeBrain(s.side, { rules: B.wits('fierce') })); let y = 20;
      while (!G.over) { const n = G.stats.fights.length; R.tick(G, .05); G.news.length = 0; for (const f of G.stats.fights.slice(n)) { if (f.a > 4 || f.b > 4) continue; fights++; for (const [k, i] of [[won, f.win ? f.b : f.a], [lost, f.win ? f.a : f.b]]) k.push(...G.sys[i].rings.filter((p) => p?.dark).map((p) => p.dark)); } for (const b of br) B.think(G, b);
        if (G.t >= y) { y += 10; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) { const a = G.sys[i], b = G.sys[j]; if (C.out(a) || C.out(b)) continue; swaps++; const x = C.trial(a, b), z = C.trial(b, a); if (x.win === z.win || Math.abs(x.margin + z.margin) > 1e-6) other++; } } } }
    const top = (l) => Math.max(0, ...l); ok(fights > 5 && won.length && Math.abs(top(won) - D.FIGHT.dark) < .06 && Math.abs(top(lost) - D.FIGHT.dark) < .06 && D.FIGHT.dark === 3, `after ${fights} fights the longest wait of a dark planet is ${top(won).toFixed(2)} years for winners and ${top(lost).toFixed(2)} for losers`); ok(swaps > 50 && !other, `${swaps} fights each played both ways round: ${other} end differently`);
  }
  { // 34: a world you gave up can be taken back at once
    const G = R.newGame({ seed: 5 }), me = G.sys[0], n = G.nodes.find((x) => x.world && x.taken < 0 && !x.heart && !x.guardK); me.energy = 1e6; const spare = WORLDS.filter((w) => w.rarity === 'common' && !G.nodes.some((q) => q.world === w.id || q.hid === w.id) && !G.sys.some((q) => q.rings.some((p) => p?.id === w.id))).map((w) => w.id), w = me.rings.find(Boolean); for (let r = 0; r < 6; r++) me.rings[r] ??= { ...structuredClone(w), id: spare[r] }; me.dirty = true; me.leg = null; me.path = []; me.at = n.id; n.known[0] = true; n.done = true; const old = me.rings[0].id;
    ok(R.capture(G, 0, 0) && n.world === old && R.takeable(G, 0, n.id), 'a world you give up can be taken back at once');
  }
  { // 41: rumours come in years of their own in each game
    const Y = Array.from({ length: 200 }, (_, i) => R.newGame.length >= 0 && R.hearing?.(i + 1)); ok(Y[0] && Y.every((y) => y.every((v, i) => v >= D.HEAR[i][0] && v <= D.HEAR[i][1])) && new Set(Y.map(String)).size > 150, `rumours come between years ${D.HEAR?.map((q) => q.join(' and ')).join(', ')}, another year in each game`);
    const G = R.newGame({ seed: 5 }), got = []; G.sys.forEach((s) => { s.energy = 0; }); while (G.t < 34 && !G.over) { G.fight = null; R.tick(G, .05); for (const e of G.news) if (e.k === 'clue') got.push(e.t); G.news.length = 0; } ok(got.length > 1 && G.hear && Math.abs(got[0] - G.hear[0]) < .06, `in one game they came in years ${got.map((t) => t.toFixed(1)).join(', ')}`);
  }
  return L;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) { const L = await quiet(); for (const [c, s] of L) console.log(c ? 'ok  ' : 'NOT ', s); process.exitCode = L.every((x) => x[0]) ? 0 : 1; }
