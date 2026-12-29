// The meeting, no picture in it: ten stolen minutes. They say what holds them back, you answer in one of the ways open to you, and you decide when to ask. Nothing is rolled.
//   M = begin(O, lead, spy, calm)   ways(M) what can be said now, and why not   say(M, way)   court(M) seduction, all or nothing   look(M, spot)   ask(M)
import { LEADS } from './city.js'; import { TALK } from './meet-words.js';
export const RULE = { need: { reyes: 11.5, imani: 10, teddy: 10 }, patience: 3, askFrom: 2, looks: 1, commit: 0.5, helped: 0.6, word: 0.7, exit: 0.4, believed: 2.5, calm: 0.7 };
export const WAYS = { asylum: 'A safe way out', bargain: 'A promise', truth: 'The truth' };
export const MOODS = ['Shut', 'Listening', 'Wavering', 'Ready'];
// what each answer is worth to them at that moment, 0 to 3
export const FIT = {
  reyes: { who: [1, 1, 1], burned: [3, 1, 2], ana: [0, 2, 3], ten: [1, 2, 1], door: [2, 1, 2] },
  imani: { who: [1, 1, 1], patients: [0, 3, 1], clinic: [1, 1, 3], tired: [2, 2, 1], leave: [2, 2, 2] },
  teddy: { who: [1, 1, 1], skill: [0, 1, 3], debt: [1, 3, 0], official: [0, 2, 2], scared: [3, 1, 2] },
};
const IX = { asylum: 0, bargain: 1, truth: 2 };
export function begin(O, lead, spy, calm = false) {
  const l = O.leads[lead], g = O.spies[spy].gifts; return { lead, spy, order: Object.keys(FIT[lead]), i: 0, trust: l.words * RULE.word + (calm ? RULE.calm : 0), patience: RULE.patience, looks: RULE.looks + (g.includes('ear') ? 1 : 0), seen: [], strong: {}, last: null, said: [], over: null, exit: O.exit, read: l.read, truth: O.listened || g.includes('ear'), why: O.listened ? 'listen' : 'ear', word: g.includes('sweet') ? 1 : 0, courted: false, wounded: Object.values(O.spies).some((s) => s.wound > 0 && !s.held), by: {} };
}
export const holds = (M) => M.order[M.i]; export const lands = (M) => LEADS[M.lead].likes.includes(M.spy);
export const mood = (M) => (M.over === 'yes' || M.trust >= RULE.need[M.lead] ? 3 : M.trust >= RULE.need[M.lead] - 2 ? 2 : M.trust >= 2.5 ? 1 : 0);
export const last = (M) => M.i >= M.order.length;
export function ways(M) { // seduce is always on offer once; what it will do is written beside it if their life has been read twice
  const l = LEADS[M.lead]; return [{ id: 'asylum', no: null, mark: M.exit ? 'The way out is laid: she can describe it' : '' }, { id: 'bargain', no: M.read || M.strong.bargain ? null : `You do not know what ${l.he} wants. Read ${l.his} life first`, mark: M.lead === 'imani' && M.wounded ? 'One of yours is hurt: she would be needed' : '' }, { id: 'truth', no: M.truth || M.strong.truth ? null : 'You do not know what Lantern is lying about. Listen in first, or send True Ear', mark: M.truth && M.why === 'ear' ? 'True Ear: she hears what they told ' + l.him : '' }, { id: 'seduce', no: M.courted ? 'She has tried' : mood(M) < 1 && !last(M) ? `Not yet. ${l.he[0].toUpperCase() + l.he.slice(1)} is not even listening` : null, mark: M.read > 1 ? (lands(M) ? `She could win ${l.him} here and now` : `This would not work on ${l.him}`) : 'It wins the meeting at once, or closes this way. Reading their life twice would tell you which', sure: M.read > 1 ? lands(M) : null }];
}
export function worth(M, way) { let v = FIT[M.lead][holds(M)][IX[way]]; if (!v) return 0; if (way === 'asylum') v += RULE.exit * M.exit; if (M.strong[way] && v >= 2) v += RULE.helped; if (M.last === way) v += RULE.commit; if (M.lead === 'imani' && way === 'bargain' && M.wounded) v += 0.5; return v; }
export function say(M, way, believed = false) { if (M.over || last(M) || ways(M).find((w) => w.id === way)?.no) return null; const id = holds(M), v = believed && M.word ? RULE.believed : worth(M, way); if (believed) M.word = 0; if (v <= 0) M.patience--; else { M.trust += v; M.by[way] = (M.by[way] ?? 0) + v; } M.said.push({ id, way, v }); M.last = way; M.i++; if (M.patience <= 0) M.over = 'no'; return { id, way, v, believed }; }
export function court(M) { if (M.over || M.courted || (mood(M) < 1 && !last(M))) return null; M.courted = true; M.said.push({ id: holds(M) ?? 'end', way: 'seduce', v: lands(M) ? 9 : 0 }); if (lands(M)) { M.over = 'yes'; M.how = 'seduce'; return true; } return false; }
export function look(M, spot) { const s = TALK[M.lead].spots[spot]; if (!s || M.looks < 1 || M.seen.includes(spot)) return false; M.looks--; M.seen.push(spot); if (s.way) M.strong[s.way] = true; else M.patience++; return true; }
export const canAsk = (M) => !M.over && M.i >= RULE.askFrom;
export function ask(M) { if (!canAsk(M)) return null; if (M.trust >= RULE.need[M.lead]) { M.over = 'yes'; M.how = Object.entries(M.by).sort((a, b) => b[1] - a[1])[0]?.[0] ?? 'asylum'; return true; } M.patience--; M.asked = (M.asked ?? 0) + 1; if (M.patience <= 0 || last(M)) M.over = 'no'; return false; }
// what a scripted player does: seduce if she knows it lands, otherwise the best thing open to her
export function auto(M) { while (!M.over) { if (!M.courted && M.read > 1 && lands(M) && mood(M) > 0) { court(M); break; } if (M.looks) for (const k of Object.keys(TALK[M.lead].spots)) look(M, k); if (M.trust >= RULE.need[M.lead] && canAsk(M)) { ask(M); break; } if (last(M)) { if (!M.courted && M.trust < RULE.need[M.lead]) { court(M); if (M.over) break; } ask(M); continue; } const w = ways(M).filter((x) => !x.no && x.id !== 'seduce').map((x) => [worth(M, x.id), x.id]).sort((a, b) => b[0] - a[0])[0]; say(M, w[1], M.word && w[0] < 2); } return { won: M.over === 'yes', way: M.how ?? null, trust: M.trust }; }
