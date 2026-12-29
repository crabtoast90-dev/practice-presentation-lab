// Scripted players of the whole operation, for the quick check. Not clever: one job at a time by a plain worth, and a night when enough is done.
//   planner: works for a yes and a prepared night, keeps heat low.  loud: draws off, thins, shadows; fights.  wanderer: whatever it likes
import { LEADS, STRONG } from './city.js'; import * as Op from './op.js'; import * as M from './meet.js'; import { play } from './bots.js'; import * as R from './rules.js';
const kindOf = (id) => id.split(':');
function worth(O, k, o, P) {
  const [j, of] = kindOf(o.id), l = O.leads[of], aim = P.aim === of ? 1 : 0, left = l ? l.day - O.day : 9, front = STRONG[k] === o.front ? 3 : 0, W = P.how === 'loud'; let v = 0;
  if (j === 'trace') v = aim ? 9 : 6; else if (j === 'read') v = (aim ? 7 : 3.5) - (l.read ? 1 : 0); else if (j === 'word') v = (aim ? 4 : 1.5) - l.words; else if (j === 'meet') v = ready(O, of, k) ? (aim ? 13 : 9) + (left <= 1 ? 6 : 0) : left <= 0 ? 6 : 0;
  else if (j === 'draw') v = l.state === 'yes' ? 3 : left <= 1 && aim ? 6 : 1; else if (j === 'standin') v = O.exit ? 5 : 2; else if (j === 'walk') v = 5; else if (j === 'entry') v = 4.5; else if (j === 'cache') v = 3.5; else if (j === 'exit') v = 5.5; else if (j === 'shadow') v = W ? 7 : 4; else if (j === 'listen') v = 7; else if (j === 'thin') v = W ? 6 : 4 - O.thin * 0.3;
  else if (j === 'work') v = 4.5 + (of === 'steward' ? 0.5 : 0); else if (j === 'favour') v = 5; else if (j === 'burn') v = 0.5; else if (j === 'train') v = 2; else if (j === 'low') v = (O.heat >= 5 ? 7 : O.heat >= 3 ? 4 : 0) + O.spies[k].wound * 3; else if (j === 'open') v = O.opening.id === 'boat' ? (ready(O, O.opening.of, k) ? 11 : 0) : O.opening.id === 'rest' ? 3 : 5;
  if (P.like === 'back' && ['meet', 'draw'].includes(j)) v = -20; if (P.like === 'back' && o.id === 'open' && O.opening.id === 'boat') v = -20; if (P.like === 'hunt' && j === 'shadow') v += 6;
  return v + front - o.heat * (P.how === 'loud' ? 0.6 : O.heat + o.heat >= 3 ? 3 : 1.3) + (P.how === 'wanderer' ? Op.rnd(P) * 12 : Op.rnd(P) * 1.5);
}
const talk = (O, of, k, calm) => { const m = M.begin(O, of, k, calm); return M.auto(m); };
const ready = (O, of, k) => O.leads[of].traced && talk(O, of, k, false).won;
export function day(O, P) { // plans the day for all four and says what the meetings came to
  O.plan = {}; for (let r = 0; r < 2; r++) for (const k of Op.free(O)) { if (r && Op.planned(O, k).filter((q) => !Op.isFree(O, k, q)).length >= Op.room(O, k)) continue; const l = Op.options(O, k).filter((o) => !o.no && !Op.planned(O, k).includes(o.id)).map((o) => [worth(O, k, o, P), o]).sort((a, b) => b[0] - a[0]); if (l[0] && l[0][0] > -5) Op.put(O, k, l[0][1].id); for (const [v, o] of l) if (Op.isFree(O, k, o.id) && v > 2 && !Op.planned(O, k).includes(o.id)) Op.put(O, k, o.id); }
  const met = {}; for (const m of Op.meetings(O)) met[m.lead] = talk(O, m.lead, m.spy, m.calm); return met;
}
export function night(O, P) { // which night to call today, or none yet
  const l = Op.nights(O).filter((n) => !n.no), late = O.day >= (O.nights ? 9 : 5), rank = { walk: 9, extract: 6, back: 5, hunt: 4 }; if (!l.length) return null; const well = Op.free(O).filter((k) => !O.spies[k].wound).length; const v = (n) => rank[n.kind] + (n.lead === P.aim ? 1 : 0) + (P.like === n.kind ? 12 : 0) + (n.lead ? (O.leads[n.lead].day - O.day <= 0 && n.kind !== 'back' ? 4 : 0) : 0) + (n.kind === 'back' && n.spy ? 2 : 0); const b = l.sort((p, q) => v(q) - v(p))[0]; const must = b.lead && b.kind !== 'back' && O.leads[b.lead].day - O.day <= 0; if ((b.kind === 'walk' && !P.fights) || (b.kind === P.like && b.kind !== 'extract' && well > 2 && O.day > 4)) return b; return must || (late && well > 2) || O.day >= 10 ? b : null;
}
export function operation(seed, how = 'planner', like = null, each = null) {
  const O = Op.create(seed), P = { rng: seed * 7717 + 5, how, like, fights: like && like !== 'walk', aim: Object.keys(LEADS)[seed % 3] }; let g = 0;
  while (!O.over && g++ < 14) { const a = Object.keys(LEADS).filter((k) => ['open', 'rumour', 'yes'].includes(O.leads[k].state)); if (!a.includes(P.aim)) P.aim = a[0] ?? null; const n = night(O, P);
    if (n) { const ch = Op.changes(O, n); if (n.kind === 'walk') { Op.after(O, n, { won: true, home: true, captured: [], hurt: {}, changes: ch }); continue; } const set = Op.setup(O, n, { from: O.entry ? (n.kind === 'back' || n.kind === 'hunt' ? 'pier' : 'quay') : 'west' }), S = play(set, how === 'loud' ? 'loud' : 'sneak'), w = R.ward(S), h = R.hollis(S), r = { won: S.over === 'won', home: !!w?.home, lost: !!w && w.hp <= 0, captured: R.captured(S).map((u) => u.kind), hurt: Object.fromEntries(R.spies(S).map((u) => [u.kind, Math.max(0, u.hp / u.max)])), ace: h ? (h.hp <= 0 ? 'dead' : h.hp) : null, alarm: S.alarm, turns: S.stats.turns, changes: ch }; if (r.ace === 'dead') r.take = set.ace.gifts[0]; each?.(O, n, set, r); Op.after(O, n, r); }
    else { const met = day(O, P); Op.endDay(O, met); } } return O;
}
