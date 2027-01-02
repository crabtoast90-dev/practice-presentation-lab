// Strength: how strong an opponent a system can just beat (Brian, 2026-12-28: "I think measuring by trial fights makes sense"). No picture in here.
// It fights copies of four fixed systems (ladder.js), each made stronger rung by rung, and the number is the rung where winning turns into losing, the four averaged. Everybody at full Health; planets that are dark stay dark. The same system always gets the same number, whoever asks.
// might(sys) measures, about eighteen trial fights, and remembers. guess(sys) is the sum on paper, corrected by what measuring taught it (FIT): for weighing up what somebody might do, hundreds of times in a thought.
import { copy, live, paper, planet, read, trial, worldOf } from './core.js';
import { callOf, LESS, NEXT, SAME } from './data.js'; import { whole } from './pace.js';
import { MORE } from './tech.js';
import { FIT as FIT_29, LADDER, RUNG, SCALE as SCALE_29 } from './ladder.js';
import { FIT_47, FIT_45, FIT_39, FIT_38, FIT_ONE, SCALE_ONE, FIT_ONCE, FIT_28, FIT_WAS, SCALE_ONCE, SCALE_28, SCALE_WAS } from './ladder-before.js'; import { HITS, LIGHT, NEW, OLD, WATER } from './elements.js';
const WET = NEW.water && (WATER.all || WATER.part), FIT_NOW = !WET ? FIT_28 : !HITS ? FIT_ONCE : LIGHT.hold > 1 ? (!SAME.on ? FIT_38 : !MORE.on ? FIT_39 : !LESS.on ? FIT_45 : NEXT.on ? FIT_29 : FIT_47) : FIT_ONE, SCALE_NOW = !WET ? SCALE_28 : !HITS ? SCALE_ONCE : LIGHT.hold > 1 ? SCALE_29 : SCALE_ONE; // Water as it was at rules number 28: fitted as it was then

// With all five elements put back, the scale and the corrections of that time; with only some of them, the corrections that belong to those.
const SCALE = OLD ? SCALE_WAS : SCALE_NOW, OF = { heat: /^heat|jump|burn|nofade|steam/, cold: /^cold|armour|ram/, water: /^water|mend|flood/, shadow: /^shadow|echo|chorus|deep|eclipse/, light: /^light|tech charge|tech dawn|rule chain/ };
const FIT = OLD ? FIT_WAS : { ...FIT_NOW }; if (!OLD) for (const k in OF) if (!NEW[k]) for (const t of new Set([...Object.keys(FIT), ...Object.keys(FIT_WAS)])) if (OF[k].test(t)) FIT[t] = FIT_WAS[t] ?? 0;

const healed = (s) => { s.thick = 1; s.dirty = true; for (const x of read(s).L) x.p.hp = x.p.dark ? 0 : x.wall; return s; };
const steps = LADDER.map(() => new Map()); // the rungs made so far
function rung(j, n) { let s = steps[j].get(n); if (!s) { const k = +Math.exp(n * RUNG).toPrecision(12), /* rounded, because Chrome and Node differ in the last digit of a power, and a fight on a knife's edge then fell one way here and the other way there */ L = LADDER[j]; steps[j].set(n, s = healed({ ...L, side: 1, bare: true, once: true, rings: L.rings.map((p) => (p ? planet(p.id, { ...p, w: { ...p.w, hull: p.w.hull * k, war: { ...p.w.war, pow: p.w.war.pow * k } } }) : null)) })); } return s; }

// Everything about a system that its Strength depends on, as one line of text. Years only count, in whole ones, for the one rule that grows with them.
const ageOf = (sys, p) => Math.min(60, Math.max(0, Math.floor((sys.year ?? 0) - p.took + 1e-6)));
const gives = (sys) => callOf(sys.call, sys.hub?.pop ?? 1, sys.year); // what its calling gives now
export function keyOf(sys) {
  const know = sys.tech ?? [], L = live(sys), on = L.filter((x) => !x.p.dark), old = on.some((x) => worldOf(x.p).rules.includes('winters')), won = on.some((x) => worldOf(x.p).rules.includes('trophy'));
  return `${L.map(({ p, r }) => `${r}${p.id}${p.b ?? ''}${p.great ? '!' : ''}${p.moon ?? ''}${p.dark ? '*' : p.pop}${old ? '@' + ageOf(sys, p) : ''}${p.w ? `~${p.w.war.pow}~${p.w.hull}` : ''}`).join()}|${(sys.tech ?? []).join()}|${!sys.call ? '' : SAME.on ? (['arms', 'shield'].includes(sys.call.k) ? `${sys.call.k}${gives(sys)}` : '') : `${sys.call.k}${sys.call.lv}x${sys.hub?.pop}`}|${won ? sys.won ?? 0 : ''}${know.includes('veterans') ? 'v' + Math.min(99, sys.wins ?? sys.won ?? 0) : ''}${know.includes('watch') ? 'w' + on.map(({ p }) => +(ageOf(sys, p) >= MORE.watch.years)).join('') : ''}`;
}
// One fight at a time, so that the page can spread the work over several pictures: each yield is a trial fight done.
const NEAR = 2; // how many rungs away the stretching of the fight (square) is still good enough; further off it is worked out anew
const far = (m) => (m > .95 ? 8 : m > .85 ? 4 : m > .75 ? 3 : m > .6 ? 2 : 1); // about how many rungs lie between a win with so much Health to spare and a draw
const LEAP = 30; // trial fights in a row that all go the same way before the steps grow: a system that never lets its enemy strike lies hundreds of rungs above its sum on paper, and climbing there rung by rung took 350 fights (2027-01-01). Ordinary systems never come so far, so their numbers are what they were
export function* measureRun(sys) {
  const me = copy(sys); me.bare = true; if (me.call) me.call = { ...me.call, v: gives(sys) }; me.year = 100; for (const p of me.rings) if (p) p.took = 100 - ageOf(sys, p); healed(me); if (!read(me).on.length) return 0;
  let sum = 0, off = 0; const g = Math.log(Math.max(1, paper(me))); // where the search starts: from the copy, and from nothing that does not count in a fight, so that the same system always takes the same way to its number
  for (let j = 0; j < LADDER.length; j++) {
    let n = Math.round(((g - SCALE.at) / SCALE.by + off) / RUNG), thick = null, was = 0, up = null, down = null, leap = 0; // up: the highest rung beaten and by how much; down: the lowest that beat it
    while (!up || !down || down[0] - up[0] > 1) {
      if (Math.abs(n - was) > NEAR) thick = null; const t = trial(me, rung(j, n), { thick }), m = t.margin; if (!thick) { thick = t.thick; was = n; } if (m > 0) up = [n, m]; else down = [n, -m]; yield;
      if (up && down) { const a = far(up[1]), b = far(down[1]); n = up[0] + Math.max(1, Math.min(down[0] - up[0] - 1, Math.round((down[0] - up[0]) * a / (a + b)))); } else { const k = far(Math.abs(m)) * (++leap > LEAP ? 2 ** Math.min(6, leap - LEAP) : 1); n += up ? k : -k; } if (Math.abs(n) > 1000) break;
    }
    const at = up && down ? up[0] + up[1] / (up[1] + down[1] + 1e-9) : n; sum += at * RUNG; off = sum / (j + 1) - (g - SCALE.at) / SCALE.by;
  }
  return Math.exp(SCALE.at + SCALE.by * sum / LADDER.length);
}
const had = new Map(), KEEP = 600; // measured before; the oldest goes first
const store = (k, v) => { had.set(k, v); if (had.size > KEEP) had.delete(had.keys().next().value); return v; };
export function might(sys) { const k = keyOf(sys), v = had.get(k); if (v !== undefined) return v; const run = jobs.get(k)?.go ?? measureRun(sys); jobs.delete(k); let r; do r = run.next(); while (!r.done); return store(k, r.value); }
// For the rules and the rivals: measured at most once in two years for each system, and kept with it. That is close enough for sizing raiders against the middle system and for the rivals' gauge.
export function lately(G, s) { return whole(latelyRun(G, s)); }
export function* latelyRun(G, s) { if (!(G.t - (s.gauged ?? -9) < 2)) { const v = yield* mightRun(s); s.gauged = G.t; s.known = v; s.gauge = s.known ? s.known / guess(s) : 1; } return s.known; }
// might(), stopping after every trial fight (whole in pace.js).
export function* mightRun(sys) { const k = keyOf(sys), v = had.get(k); if (v !== undefined) return v; return store(k, yield* measureRun(sys)); }
// For the page: the number if it is known, else null, and it is worked out little by little by work(ms), called with every picture.
const jobs = new Map();
// A helper beside the page (strength-worker.js) does it where there is one: the page sets it with help(). What it does not answer within a few seconds is worked out here after all.
let helper = null; const asked = new Map(), LATE = 4000;
export function help(w) { helper = w; if (!w) return; w.onmessage = ({ data: { k, v } }) => { asked.delete(k); if (!had.has(k)) store(k, v); jobs.delete(k); }; w.onerror = () => { helper = null; asked.clear(); }; }
const queue = (k, go, a, b) => { if (helper) { const t = asked.get(k); if (t === undefined) { asked.set(k, performance.now()); if (asked.size > 60) asked.delete(asked.keys().next().value); return helper.postMessage({ k, a: copy(a), b: b && copy(b) }); } if (performance.now() - t < LATE) return; } if (jobs.has(k)) return; if (jobs.size > 12) jobs.delete(jobs.keys().next().value); jobs.set(k, { go: go() }); };
export function soon(sys) { const k = keyOf(sys), v = had.get(k); if (v !== undefined) return v; queue(k, () => measureRun(copy(sys)), sys); return null; }
export function work(ms) { const end = performance.now() + ms; while (jobs.size && performance.now() < end) { const [k, q] = jobs.entries().next().value, r = q.go.next(); if (r.done) { jobs.delete(k); store(k, r.value); } } return jobs.size; }

// ---- Is a difference real?
// The number moves in rungs against four fixed systems, so one of those fights tipping over moves it by a few percent. The page shows a gain or a loss only when it is at least CLOSE and the two systems themselves bear it out: the stronger one beats the other, whichever of them stands first (Brian, 2026-12-29).
export const CLOSE = .02;
const whole2 = (sys) => { const s = copy(sys); s.bare = true; return healed(s); };
export function* proofRun(a, b) { const A = whole2(a), B = whole2(b); if (!read(A).on.length || !read(B).on.length) return true; const m = trial(B, A).margin; yield; return m > 0 && trial(A, B).margin < 0; } // does b beat a?
const pair = (a, b) => 'proof ' + keyOf(a) + ' > ' + keyOf(b);
export function proof(a, b) { const k = pair(a, b), v = had.get(k); if (v !== undefined) return v; const run = proofRun(a, b); let r; do r = run.next(); while (!r.done); return store(k, r.value); }
export function proofSoon(a, b) { const k = pair(a, b), v = had.get(k); if (v !== undefined) return v; queue(k, () => proofRun(copy(a), copy(b)), a, b); return null; }

// ---- The guess
// What a system has that the sum on paper misjudges: sets of the elements, rules of single worlds, technologies and buildings that matter in a fight, how many planets it has.
const SHARE = { draft: 'heat', snap: 'cold', shard: 'cold', after: 'shadow', twin: 'shadow', hold: 'light', rush: 'light' }; // those that count for the planets of one element: by how many of all there are
const FIGHTS = ['tinder', 'tide', 'wind', 'strike', 'hull', 'burn', 'armour', 'ram', 'mend', 'charge', 'echo', 'chorus', 'spin', 'ambush', 'dawn', 'plated', 'jump', 'flood', 'flash', 'crack', 'flow']; // what technologies add to a fight
export function traits(I) { const o = [], n = I.on.length; for (const k of ['heat', 'cold', 'water', 'light', 'shadow']) { if (I.sets[k]) o.push([k + I.sets[k], 1]); if (I.n[k]) o.push([k, I.n[k] / n]); } for (const k in I.rule) o.push(['rule ' + k, 1]); for (const k of FIGHTS) if (typeof I.T[k] === 'number' && I.T[k]) o.push(['tech ' + k, 1]); for (const k in SHARE) if (I.T[k] && I.n[SHARE[k]]) o.push(['tech ' + k, I.n[SHARE[k]] / n]); for (const x of I.on) { for (const k in x.w.war) if (typeof x.w.war[k] === 'number' && k !== 'pow') o.push(['war ' + k, 1 / n]); if (['arsenal', 'bastion', 'relay'].includes(x.p.b)) o.push([`b ${x.p.b}${x.p.great ? '!' : ''}`, 1 / n]); if (x.twice) o.push(['twice', 1 / n]); } if (I.sets.heat > 2 && I.rule.steam) o.push(['heat3 steam', 1]); if (I.sets.cold > 1 && (I.T.ram || I.T.crack)) o.push(['cold2 ram', 1]); if (HITS) for (const x of I.on) if (x.k.includes('shadow')) for (const k of ['cold', 'water', 'light']) if (x.k.includes(k) && (k !== 'light' || I.sets.light > 2)) o.push(['each ' + k, 1 / n]); o.push(['planets' + n, 1]); return o; }
export function guess(sys) { const v = paper(sys); if (!v) return 0; let c = FIT.all ?? 0; for (const [k, w] of traits(sys.info)) c += (FIT[k] ?? 0) * w; return v * Math.exp(c); }
