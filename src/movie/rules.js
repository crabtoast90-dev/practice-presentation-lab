// The rules of one movie: is a cut allowed, how long is it, what do the critics give and how does it open. No picture and no sound in here; scripts/movie-sim.mjs and the check use it too.
import { PAIR, FIT, TONES, SHOTS, STAGES, CUT, SCORE, OPENING, RULES } from './data.js';
import { CRITICS, reviews, seedOf, dice } from './words.js';

export const combo = (m) => m.topic + m.genre;
export const leadName = (m) => m.lead || (m.topic === 'p' ? 'The Captain' : 'The Stranger');
export const shown = (m) => m.title || 'Untitled';
export const CARDS = ['premise', 'lead', 'tagline', 'title'];
export const cardReady = (m, k) => k === 'title' || k === 'lead' || !!m[k];
// How long a card must stay up to be read, in beats of this tone
export function cardBeats(m, k) {
  const T = TONES[m.tone], beat = 60 / T.bpm, words = { premise: m.premise, lead: m.star + leadName(m), tagline: m.tagline, title: shown(m) }[k] ?? '';
  const read = k === 'title' ? 2.6 : 1.1 + [...words].length / 19; return Math.max(k === 'title' ? T.title : T.card, Math.ceil(read / beat));
}
export const pieceBeats = (m, p) => p.k === 'shot' ? (p.quick ? TONES[m.tone].quick : TONES[m.tone].long) : cardBeats(m, p.id);
// The trailer as a list with times: sting, the player's strip, credits
export const STING = 3.6, CREDITS = 5.2;
export function timeline(m) {
  const beat = 60 / TONES[m.tone].bpm; let t = STING; const items = [{ k: 'sting', t: 0, d: STING }];
  for (const p of m.cut) { const d = pieceBeats(m, p) * beat; items.push({ ...p, t, d }); t += d; }
  items.push({ k: 'credits', t, d: CREDITS }); const hit = items.find((i) => i.uid !== undefined && i.uid === m.hit) ?? items.find((i) => i.k === 'shot'); return { items, end: t + CREDITS, hit: hit ? hit.t : STING, hitItem: hit };
}
export function kept(m) {   // the three plain rules of the cut
  const shots = m.cut.filter((p) => p.k === 'shot'), hit = m.cut.find((p) => p.uid === m.hit), last = m.cut.at(-1);
  return { kinds: new Set(shots.map((p) => SHOTS[p.id][1])).size === 3, jolt: hit?.k === 'shot' && SHOTS[hit.id][1] === 'jolt', title: last?.k === 'card' && last.id === 'title' };
}
export const ready = (m) => m.cut.filter((p) => p.k === 'shot').length >= CUT.least && m.cut.some((p) => p.id === 'title') && m.cut.some((p) => p.uid === m.hit);
export function craft(m) {   // 0 to 1: how close the three splits are to what the genre wants
  let off = 0; STAGES.forEach((s, i) => s.things.forEach((t, j) => { off += Math.abs(m.money[i][j] - t.want[m.genre]); })); return Math.max(0, 1 - off / 180);
}
export function result(m) {
  const c = combo(m), pair = PAIR[c], fit = FIT[m.genre + m.tone], q = craft(m), r = dice(seedOf([m.title, m.studio, m.star, m.premise, c, m.tone].join('|')));
  const share = {}; STAGES.forEach((s, i) => s.things.forEach((t, j) => { share[t.id] = m.money[i][j]; }));
  const rank = Object.entries(share).sort((a, b) => b[1] - a[1]), top = rank[0][1] >= 45 ? rank[0][0] : null, starved = rank.at(-1)[1] <= 15 ? rank.at(-1)[0] : null;
  const loves = { story: share.script * 1.2, fun: (share.casting + share.acting) * .6, craft: (share.camera + share.edit) * .6, trailer: (share.stunts + share.effects + share.sound) * .4 };
  const raw = CRITICS.map((k, i) => SCORE.base + pair.pts + fit.pts + SCORE.craft * (q - .35) + k.bias + (loves[k.cares] - 40) / 28 + (fit.split ? (i % 2 ? 1 : -1) * fit.split * (seedOf(shown(m)) % 2 ? 1 : -1) : 0) + (r() - .5) * 1.2);
  const scores = raw.map((s) => Math.round(Math.min(SCORE.high, Math.max(SCORE.low, s)))), avg = scores.reduce((a, b) => a + b, 0) / scores.length, k = kept(m), n = RULES.filter((x) => k[x.id]).length;
  const shots = m.cut.filter((p) => p.k === 'shot'), hit = m.cut.find((p) => p.uid === m.hit), quick = shots.filter((p) => p.quick).length;
  const facts = { ...m, title: m.title, notitle: !m.title, lead: leadName(m), combo: c, top, starved, first: m.cut[0]?.k === 'shot' ? m.cut[0].id : null, last: m.cut.at(-1)?.k === 'shot' ? m.cut.at(-1).id : null, lastTitle: k.title, hitShot: hit?.k === 'shot' ? hit.id : null, hitTitle: hit?.id === 'title', short: shots.length === 3, fast: quick >= 4, slow: quick === 0 && shots.length >= 4 };
  const plain = OPENING.base * (avg / OPENING.mid) ** OPENING.power, open = plain * (1 + CUT.bonus * n);
  return { reviews: reviews(facts, scores), scores, avg, craft: q, kept: k, plain, bonus: open - plain, open, top, starved, pair, fit };
}
// How many different trailers one set of words can become: which shots, their order, quick or long, where the cards go, where the hit falls
export function countTrailers(cards = 4) {
  const f = (n) => (n < 2 ? 1 : n * f(n - 1)), ch = (n, k) => f(n) / f(k) / f(n - k); let sum = 0;
  for (let s = CUT.least; s <= 6; s++) for (let c = 1; c <= cards; c++) sum += ch(6, s) * ch(cards - 1, c - 1) * f(s + c) * 2 ** s * (s + c);
  return sum;
}
