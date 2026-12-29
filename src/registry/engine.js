// The rules of the night, with no picture in them. One exchange: the other side commits, you play, uses happen, somebody scores.
import { GIFTS, WAYS, FOES, SPIES, ENCOUNTERS, circle, charm } from './cards.js';
import { RESULTS } from './results.js';
import * as brain from './brain.js';

export function dice(seed) { let a = (seed * 2654435761) >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export const shuffle = (list, rnd) => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const natureOf = (id) => (GIFTS[id] ?? WAYS[id] ?? FOES[id]).nature;
export const exception = (mine, foe) => { const c = circle(natureOf(mine), natureOf(foe)); return c !== 0 && (c > 0) !== (RESULTS[foe][mine][0] === 'W'); };

// shows: how many cards the side that goes first has to show. 1 = Brian's rule (its card, face up). 2 = shows two, plays one of them.
export function newNight({ spy, lent, preps, seed = 1, shows = 1 }) {
  const rnd = dice(seed), N = { spy, lent: [...lent], hand: [SPIES[spy].own, ...lent], preps: [...preps], seed, shows, rnd, at: -1, done: [], seen: new Set(), opened: [], known: new Set(), habits: new Set(), convinced: false, alarm: false, hurt: false, over: null, prize: null, holder: null, helped: { fog: [], yard: [], file: [], watch: [] } };
  N.deals = Object.fromEntries(ENCOUNTERS.map((e) => [e.id, [...(e.always ?? []), ...shuffle(e.pool, rnd)].slice(0, e.deal)]));
  if (preps.includes('watch')) N.watched = shuffle(ENCOUNTERS[3].pool.filter((f) => f !== 'breath'), rnd).slice(0, 2);
  for (const id of [...(N.watched ?? []), ...(preps.includes('file') ? N.deals.reyes : []), ...(preps.includes('yard') ? N.deals.yard : [])]) N.known.add(id);
  if (preps.includes('file')) N.habits.add('angry');
  return N;
}

export function startEncounter(N) {
  const def = ENCOUNTERS[++N.at], E = N.E = { id: def.id, def, need: def.need, hand: [...N.hand], played: [], foes: [...N.deals[def.id]], spent: [], me: 0, foe: 0, first: null, exact: false, way: false, luck: false, hush: false, shut: false, ban: null, count: 0, log: [], end: null, pending: null, aheadLeft: false, back: false };
  if (def.id === 'reyes') { E.hand.push('asylum', 'seduction', 'bargain'); if (N.preps.includes('file') || N.lent.includes('ear')) E.hand.push('truth'); }
  if (def.id === 'yard') { E.aheadLeft = N.convinced; E.back = N.preps.includes('yard'); }
  if (def.id === 'hollis') { N.known.add('breath'); if (N.hurt) E.foe = 1; if (N.alarm) N.hand.forEach((c) => N.seen.add(c)); }
  commit(N); return E;
}

// The other side makes up its mind, before you choose, whenever it does not get to see yours first.
function commit(N) { const E = N.E; E.foeCard = null; E.foeShown = []; if (E.first === 'me') return; const c = brain.commit(N); E.foeCard = c.card; if (E.first === 'foe') { E.foeShown = E.exact || N.shows === 1 ? [c.card] : c.shown; E.foeShown.forEach((f) => N.known.add(f)); } }

// Who wins if these two meet right now, and the written line. `first` lets a screen ask "what if".
export function outcome(N, mine, foe, first = N.E.first) {
  const E = N.E, r = RESULTS[foe][mine], base = r[0] === 'W', hushed = E.hush || (foe === 'hush' && !E.shut);
  const mineAny = !hushed && ((mine === 'steady' && first === 'foe') || (mine === 'red' && E.me >= 1)), foeAny = foe === 'breath' && E.me >= 2 && !E.shut;
  let win = base; if (mineAny && !foeAny) win = true; if (foeAny && !mineAny) win = false;
  if (mine === 'asylum' && foe === 'moved' && N.preps.includes('yard')) win = true;
  if (mine === 'seduction' && foe === 'ahead' && charm(N.spy, N.lent) === 'strong') win = true;
  if (mine === 'seduction' && charm(N.spy, N.lent) === 'poor') win = false;
  const turned = win !== base; return { win, line: turned ? (r[2] ?? r[1]) : r[1], turned, odd: !turned && exception(mine, foe), hushed };
}
export const showsNeeded = (N, card) => { const E = N.E; if (E.first !== 'me') return 0; const rest = E.hand.length - 1; const fake = card === 'borrowed' && !E.hush; return Math.min(rest, (E.exact || N.shows === 1 ? 0 : 1) + (fake ? 1 : 0)); };

// Play a card. `others` are the further cards the other side is shown (only when you go first and showsNeeded says so).
export function play(N, card, others = []) {
  const E = N.E; if (E.end || E.pending || !E.hand.includes(card)) throw new Error(`cannot play ${card}`);
  const x = E.x = { n: ++E.count, first: E.first, exact: E.exact, tries: [], notes: [], points: 0, foeShown: [...E.foeShown], before: [E.me, E.foe] };
  if (E.first === 'me') { const fake = card === 'borrowed' && !E.hush && others.length; x.shown = fake ? [...others] : [card, ...others]; x.fooled = !!fake; E.foeCard = brain.answer(N, x.shown); }
  if (N.E.def.lantern) { if (E.count === 1 && !(E.id === 'watchers' && N.preps.includes('fog'))) N.opened.push(natureOf(card)); }
  meet(N, card, E.foeCard); return next(N);
}
function meet(N, mine, foe) { const E = N.E, x = E.x, o = outcome(N, mine, foe, x.first); x.mine = mine; x.foe = foe; Object.assign(x, o); x.tries.push({ mine, foe, ...o }); N.known.add(foe); }
function next(N) {
  const E = N.E, x = E.x;
  if (!x.win && E.aheadLeft && E.hand.length > 1 && !x.aheadAsked) { x.aheadAsked = true; E.pending = 'ahead'; return x; }
  if (!x.win && x.mine === 'quick' && !x.hushed && !x.again && E.hand.length > 1) { E.pending = 'again'; return x; }
  if (x.win && x.foe === 'hquick' && !E.shut && !x.foeAgain && E.foes.length > 1) { x.foeAgain = true; spendFoe(E, 'hquick'); x.notes.push('Quick: Hollis acts again at once.'); meet(N, x.mine, brain.again(N, x.mine)); return next(N); }
  settle(N); return x;
}
const spendFoe = (E, f) => { E.foes = E.foes.filter((c) => c !== f); E.spent.push(f); }, spend = (E, c) => { E.hand = E.hand.filter((h) => h !== c); E.played.push(c); };
export function ahead(N, card) { const E = N.E; if (E.pending !== 'ahead') throw new Error('no Ten Ahead now'); E.pending = null; if (card) { E.aheadLeft = false; E.x.notes.push('Ten Ahead: Reyes saw it. She does something else.'); E.x.ahead = true; meet(N, card, E.x.foe); } return next(N); }
export function again(N, card) { const E = N.E; if (E.pending !== 'again') throw new Error('Quick is not waiting'); E.pending = null; E.x.again = true; spend(E, 'quick'); note(N, 'quick'); E.x.notes.push('Quick: she acts again at once.'); meet(N, card, E.x.foe); return next(N); }
function note(N, card) { const E = N.E; if (E.def.lantern && !(E.id === 'watchers' && N.preps.includes('fog'))) N.seen.add(card); else if (E.id === 'watchers') N.helped.fog.push(card); }

function settle(N) {
  const E = N.E, x = E.x, m = x.mine, f = x.foe, F = FOES[f], on = !x.hushed, its = !E.shut; let pts = 1, back = null;
  if (x.win) { if (m === 'heavy' && on) { pts = 2; x.notes.push('Heavy Hand: it counts as two.'); } if (m === 'truth' && f === 'ana') { pts = 2; x.notes.push('The truth: it counts as two.'); } if (F.noScore && its) { pts = 0; x.notes.push(`${F.name}: you do not score.`); } }
  else { if (F.two && its) { pts = 2; x.notes.push(`${F.name}: it counts as two.`); } if (m === 'skin' && on) { pts = 0; x.notes.push('Iron Skin: they do not score.'); } else if (E.luck) { pts = 0; x.notes.push('Small Luck: it goes right after all. They do not score.'); } else if (E.back) { pts = 0; E.back = false; N.helped.yard.push(f); x.notes.push('The second way across: this one does not count.'); } }
  x.points = pts; if (x.win) E.me = Math.min(E.need, E.me + pts); else E.foe = Math.min(E.need, E.foe + pts);
  const last = E.played.at(-1); spend(E, m); spendFoe(E, f); note(N, m); if (x.shown) x.shown.forEach((c) => note(N, c));
  E.luck = false; E.ban = null; E.exact = false; E.hush = false; E.shut = false; if (!its && F.use) x.notes.push(`Kept Faces: the trick on ${F.name} does nothing.`); let sees = false;
  if (x.hushed && f === 'hush') x.notes.push(`Hush: ${name(m)} does nothing but strike.`);
  if (on) {
    if (m === 'ear') sees = true; if (m === 'way') { E.way = true; } if (m === 'luck') E.luck = true;
    if (m === 'faces') { E.shut = true; E.foes.forEach((c) => N.known.add(c)); if (E.foes.length) x.notes.push('Kept Faces: you know every card they hold.'); }
    if (m === 'second' && !x.win) back = 'second'; if (m === 'tireless' && last) back = last;
    if (back) { E.played.splice(E.played.lastIndexOf(back), 1); E.hand.push(back); x.notes.push(back === 'second' ? 'Second Self: it was only the image. The card comes back.' : `Tireless: ${name(back)} comes back to your hand.`); x.back = back; }
  }
  const hears = !!F.sees && its, quietly = (m === 'quiet' && on && x.win) || (m === 'seduction' && x.win && charm(N.spy, N.lent) === 'fair');
  if (f === 'hush' && its) E.hush = true;
  let first = x.win ? 'me' : 'foe'; if (quietly) first = 'foe';
  if (sees && hears) first = null; else if (sees) { first = 'foe'; E.exact = true; } else if (hears) { first = quietly ? null : 'me'; E.exact = first === 'me'; }
  if (first === 'me' && (E.way || (E.id === 'watchers' && N.preps.includes('fog')))) { if (!E.way) N.helped.fogFirst = (N.helped.fogFirst ?? 0) + 1; first = null; E.exact = false; }
  E.first = first; learn(N); E.log.push(x);
  if (E.me >= E.need || E.foe >= E.need) return finish(N);
  if (!E.hand.length || !E.foes.length) { x.ranOut = E.hand.length ? 'foe' : E.foes.length ? 'me' : 'both'; return finish(N); }   // no cards left on one side: more points wins
  if (m === 'sweet' && on) { E.pending = 'name'; return; }
  commit(N);
}
export const name = (id) => (GIFTS[id] ?? WAYS[id] ?? FOES[id]).name;
export function nameNature(N, nature) { const E = N.E; if (E.pending !== 'name') throw new Error('nothing to name'); E.pending = null; E.ban = nature; commit(N); return E; }

function learn(N) { const E = N.E, x = E.x; if (x.n === 1 && E.def.lantern && E.id !== 'reyes' && natureOf(x.tries[0].foe) === 'sight' && x.first === null) { if (!N.habits.has('look')) x.learned = 'look'; N.habits.add('look'); }
  if (E.id === 'hollis' && x.foe === 'breath' && x.n >= 3 && !N.habits.has('last')) { N.habits.add('last'); x.learned = 'last'; }
  if (E.id === 'reyes' && x.n === 1 && x.foe === 'moved' && !N.habits.has('angry')) { N.habits.add('angry'); x.learned = 'angry'; } }

// A copy to think ahead with (brain.js): same position, own dice, and the spy's unseen cards guessed at by nature.
export function fork(N, rnd, hand = N.E.hand, foes = N.E.foes) { const E = N.E; return { ...N, rnd, sim: true, seen: new Set(N.seen), known: new Set(N.known), habits: new Set(N.habits), opened: [...N.opened], done: [], helped: { fog: [], yard: [], file: [], watch: [] }, E: { ...E, hand: [...hand], foes: [...foes], played: [...E.played], spent: [...E.spent], log: [], x: null } }; }
function finish(N) {
  const E = N.E; const level = E.me === E.foe; E.end = (level ? E.log.at(-1).win : E.me > E.foe) ? 'win' : 'lose'; if (level) E.lastBlow = true;   // out of cards and level: the last exchange decides
  if (E.id === 'watchers' && E.end === 'lose') N.alarm = true; if (E.id === 'reyes') N.convinced = E.end === 'win'; if (E.id === 'yard' && E.end === 'lose') N.hurt = true;
  if (E.id === 'hollis') N.over = E.end === 'lose' ? 'captured' : 'home';
  N.done.push({ id: E.id, end: E.end, me: E.me, foe: E.foe, log: E.log });
}
