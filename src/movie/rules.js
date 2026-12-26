// The rules of one movie: how the trailer is cut, what do the critics give and how does it open. No picture and no sound in here.
import { PAIR, FIT, TONES, CUTS, STAGES, SCORE, OPENING } from './data.js';
import { CRITICS, reviews, seedOf, dice } from './words.js';

export const combo = (m) => m.topic + m.genre;
export const leadName = (m) => m.lead || (m.topic === 'p' ? 'The Captain' : 'The Stranger');
export const shown = (m) => m.title || 'Untitled';
export const CARDS = ['premise', 'lead', 'tagline', 'title'];
export const cardReady = (m, k) => k === 'title' || k === 'lead' || !!m[k];
// A premise is said the way trailers say things, a breath at a time, but only where the player put a comma or a stop; otherwise it stays whole
export function breaths(s) {
  const out = []; let now = []; const words = s.split(' '); words.forEach((w, i) => { now.push(w); if (/[,.;:!?\u2026]["\u201d']?$/.test(w) && now.length > 2 && words.length - i - 1 > 2 && out.length < 2) { out.push(now.join(' ')); now = []; } });
  if (now.length) out.push(now.join(' ')); return out;
}
// Seconds a card stays up: long enough to read, no longer
function cardTime(m, k, part = 0) {
  const T = TONES[m.tone]; if (k === 'title') return T.title; const words = { premise: breaths(m.premise)[part], lead: m.star + leadName(m), tagline: m.tagline }[k] ?? '';
  return Math.max(T.card + (k === 'lead' ? .4 : 0), .8 + [...words].length / 21);
}
// The game's own cut: the player's words between the shots, in one of two orders for this pair of topic and genre. The same words always give the same trailer.
export function cutFor(m) {
  const C = CUTS[combo(m)][seedOf([m.title, m.lead, m.premise, m.tagline].join('|')) % 2], said = m.premise ? breaths(m.premise) : [], beat = 60 / TONES[m.tone].bpm, out = [];
  const shot = ([id, from, s], least = 2) => out.push({ k: 'shot', id, from, d: Math.max(least, Math.round(s * TONES[m.tone].pace / beat)) * beat, uid: out.length + 1 }), words = (id, part) => out.push({ k: 'card', id, part, d: Math.ceil(cardTime(m, id, part) / beat) * beat, uid: out.length + 1 });
  C.open.forEach((s, i) => { if (said[i]) words('premise', i); shot(s); }); if (said[2]) words('premise', 2); words('lead'); const hit = out.length + 1; C.run.forEach((s) => shot(s)); if (m.tagline) words('tagline'); C.flash.forEach((s) => shot(s, 1)); words('title'); shot(C.last);
  return { cut: out, hit };
}
// The trailer as a list with times: sting, the cut, credits
export const STING = 3, CREDITS = 4.4;
export function timeline(m) {
  let t = STING; const items = [{ k: 'sting', t: 0, d: STING }]; for (const p of m.cut) { items.push({ ...p, t }); t += p.d; }
  items.push({ k: 'credits', t, d: CREDITS }); const hit = items.find((i) => i.uid === m.hit); return { items, end: t + CREDITS, hit: hit.t, hitItem: hit };
}
export function craft(m) {   // 0 to 1: how close the three splits are to what the genre wants
  let off = 0; STAGES.forEach((s, i) => s.things.forEach((t, j) => { off += Math.abs(m.money[i][j] - t.want[m.genre]); })); return Math.max(0, 1 - off / 180);
}
export function result(m) {
  const c = combo(m), pair = PAIR[c], fit = FIT[m.genre + m.tone], q = craft(m), r = dice(seedOf([m.title, m.studio, m.star, m.premise, c, m.tone].join('|')));
  const share = {}; STAGES.forEach((s, i) => s.things.forEach((t, j) => { share[t.id] = m.money[i][j]; }));
  const rank = Object.entries(share).sort((a, b) => b[1] - a[1]), top = rank[0][1] >= 45 ? rank[0][0] : null, starved = rank.at(-1)[1] <= 15 ? rank.at(-1)[0] : null;
  const loves = { story: share.script * 1.2, fun: (share.casting + share.acting) * .6, craft: (share.camera + share.edit) * .6, trailer: (share.stunts + share.effects + share.sound) * .4 };
  const raw = CRITICS.map((k, i) => SCORE.base + pair.pts + fit.pts + SCORE.craft * (q - .35) + k.bias + (loves[k.cares] - 40) / 28 + (fit.split ? (i % 2 ? 1 : -1) * fit.split * (seedOf(shown(m)) % 2 ? 1 : -1) : 0) + (r() - .5) * 1.2);
  const scores = raw.map((s) => Math.round(Math.min(SCORE.high, Math.max(SCORE.low, s)))), avg = scores.reduce((a, b) => a + b, 0) / scores.length;
  const facts = { ...m, title: m.title, notitle: !m.title, lead: leadName(m), combo: c, top, starved };
  const open = OPENING.base * (avg / OPENING.mid) ** OPENING.power;
  return { reviews: reviews(facts, scores), scores, avg, craft: q, open, top, starved, pair, fit };
}
