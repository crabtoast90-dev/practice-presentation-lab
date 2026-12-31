// What you are flying for, and whether it is still there (Brian, 2026-12-28: "if you are pathing to a node and the thing that was there gets taken by something else, then the game should pause and tell you"). Belongs to the page: it only looks at the game, no rule reads it. The book is kept with the game's stats, so a game taken up again goes on with it.
// A place can offer: a world (n.world, nobody has it), a comet, a loose moon, a wreck, a raider camp, strong raiders; and an old beacon or a dust cloud, which nobody can take from you. For a probe only what a probe can do something with counts.
// Nothing out of sight is given away: only a place you can see offers anything, and what you see you see at once, because a place once seen stays in sight.
import { byId } from './worlds.js';
export const offers = (G, id, probe) => {
  const n = G.nodes[id], o = {}; if (!n.seen[0]) return o; if (n.comet) o.comet = n.comet.till; if (n.dust) o.dust = n.dust; if (n.world && n.taken < 0 && !(probe && n.known[0])) o.world = n.world; if (n.type === 'beacon' && !n.read?.[0]) o.beacon = 1;
  if (!probe && !n.done && ['moon', 'wreck', 'camp', 'elite'].includes(n.type)) o[n.type] = 1; return o;
};
// Where it is going by your order: the next stop first, then the later ones. Nothing while it chases somebody, flies as near as it can get to a spot in the dark, or explores by itself.
const units = (G) => [['sys', G.sys[0]], ...G.sys[0].probes.map((p) => [p.n, p])];
export const stopsOf = (u) => (u.hunt != null || u.auto || u.goal ? [] : [u.path.at(-1) ?? u.leg?.b, ...u.queue].filter((x) => x != null));
// Before each step of the years. A new order: what its place offers is written down.
export function follow(G, book) {
  for (const [k, u] of units(G)) { const to = stopsOf(u), B = (book[k] ??= {}); for (const id in B) if (!to.includes(+id)) delete B[id]; for (const id of to) B[id] ??= offers(G, id, k !== 'sys'); }
}
export const anew = (book, k, id) => { if (book?.[k]) delete book[k][id]; }; // the same place ordered again: what it offers today counts
// After it: what others took or what burnt out, one entry for each thing however many were going there. news: what the rules have told since the last step. A thing that went without a word there is one you took or revealed yourself.
export function lost(G, book, news) {
  const out = new Map(), at = (k, id, more = () => true) => news.find((e) => e.k === k && e.node === id && more(e))?.side, won = (id) => { const e = news.find((e) => e.k === 'fightEnd' && [e.f.a, e.f.b].some((s) => s.raider && s.guard === id)); return e && (e.win ? e.f.b : e.f.a).side; };
  for (const [k, u] of units(G)) stopsOf(u).forEach((id, i) => {
    const was = book[k]?.[id]; if (!was) return; const now = offers(G, id, k !== 'sys'); if (was.dust && !now.dust && now.world) { was.world = now.world; delete was.dust; } /* the world it hid is what you were going for */ let went = false;
    for (const what of ['world', 'comet', 'moon', 'wreck', 'camp', 'elite']) { if (was[what] == null || was[what] === now[what]) continue; went = true; const by = what === 'world' ? at('took', id, (e) => e.id === was.world) : what === 'camp' || what === 'elite' ? won(id) : at(what, id); if (by === 0 || (by == null && what !== 'comet')) continue; const key = id + what, l = out.get(key) ?? { id, what, by, world: was.world, unknown: !G.nodes[id].known[0], who: [] }; if (!l.who.some((w) => w.k === k)) l.who.push({ k, later: i > 0 }); out.set(key, l); }
    if (went) book[k][id] = now;
  });
  return [...out.values()];
}
// ---- What the page says of it
export const called = (k) => (k === 'sys' ? 'your system' : `Probe ${k + 1}`), both = (L) => L.map((w) => called(w.k)).join(' and '), THING = { comet: 'the comet', moon: 'the loose moon', wreck: 'the wreck', camp: 'the raider camp', elite: 'the strong raiders' }, DID = { comet: 'caught', moon: 'picked up', wreck: 'emptied', camp: 'cleared', elite: 'beat' }, up = (t) => t.charAt(0).toUpperCase() + t.slice(1);
export function say(G, l, rival) {
  const now = l.who.filter((w) => !w.later), later = l.who.filter((w) => w.later), went = `${both(now)} ${now.length > 1 ? 'were' : 'was'} heading`, also = now.length && later.length ? ` It was a later stop of ${both(later)} too.` : '', who = l.by == null ? '' : rival(G.sys[l.by]);
  if (l.what === 'world') { const w = byId[l.world], name = `<b class="${w.rarity}">${w.name}</b>`, heart = G.nodes[l.id].heart, strange = l.unknown && !heart; return `${who} took ${name}${heart ? ' at the Heart' : ''}${now.length ? (strange ? `, the unknown world ${went} for` : `, where ${went}`) : strange ? `, the unknown world at a later stop of ${both(later)}` : `, a later stop of ${both(later)}`}.${also}`; }
  const it = `${THING[l.what]} ${now.length ? `${went} for` : `at a later stop of ${both(later)}`}`; return `${who ? `${who} ${DID[l.what]} ${it}` : `${up(it)} has burnt out`}.${also}`;
}
export function still(G, l) { // what lies there now
  const n = G.nodes[l.id], q = offers(G, l.id, !l.who.some((w) => w.k === 'sys')), L = [q.world && l.what !== 'world' && 'a world', q.comet && 'a comet', q.moon && 'a loose moon', q.wreck && 'a wreck', q.camp && 'a raider camp', q.elite && 'a band of strong raiders', q.beacon && 'an old beacon'].filter(Boolean), left = l.what === 'world' && n.world && n.taken < 0 ? `They left ${n.known[0] ? `<b class="${byId[n.world].rarity}">${byId[n.world].name}</b>` : 'another world'} there.` : '';
  if (l.what === 'elite' && q.world) return n.known[0] ? `<b class="legendary">${byId[n.world].name}</b> lies open there now.` : 'The legendary world behind them lies open now.'; return [left, L.length ? `There is still ${L.join(' and ')} there.` : ''].filter(Boolean).join(' ');
}
