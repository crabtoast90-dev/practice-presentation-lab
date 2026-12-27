// The week: ten free slots, eight locks, two people, one meter. No picture and no words in here.
import { WEEK, LOCKS, BOND, EXPOSURE } from './data.js';
import { dice } from './dice.js';
import * as sneak from './sneak.js'; import * as talk from './talk.js'; import * as win from './window.js'; import * as esc from './escape.js';
export const lockOf = (id) => LOCKS.find((l) => l.id === id);
export function newWeek(seed = 1) { return { seed, r: dice(seed), day: 1, slot: 0, locks: {}, bond: BOND.start, marg: 0, calls: 0, visits: 0, today: {}, exposure: EXPOSURE.start, spent: [], favour: null, letter: null, free: 0, burned: false, sneak: null, talk: null, window: null, escape: null, trace: [['start', EXPOSURE.start]] }; }
export const steady = (w) => BOND.steady.filter((b) => w.bond >= b).length || 1;
export function expose(w, n, why) { const a = w.exposure; w.exposure = Math.max(0, Math.min(100, Math.round(a + n))); if (w.exposure !== a) w.trace.push([why, w.exposure - a]); return w.exposure - a; }
export const left = (w) => WEEK.slots[w.day - 1] - w.slot;
export const asks = (w) => (w.day === WEEK.favour && w.favour === null ? 'favour' : w.day === WEEK.letter && w.letter === null ? 'letter' : null);
export const can = (w, id) => { const l = lockOf(id); return !w.locks[id] && w.day <= l.until; };
const use = (w, what) => { w.slot++; w.spent.push({ day: w.day, what }); };
export function open(w, id) { if (!can(w, id) || left(w) < 1) return false; w.locks[id] = w.day; use(w, id); return true; }
export function openFree(w, id) { if (!w.free || !can(w, id)) return false; w.free--; w.locks[id] = w.day; return true; }
export const canCall = (w) => left(w) > 0 && !w.today.call; export const canVisit = (w) => left(w) > 0 && !w.today.visit && w.marg < 3;
export function call(w, near) { if (!canCall(w)) return false; use(w, 'call'); w.today.call = true; w.calls++; w.bond += near ? BOND.near : BOND.work; if (!near) expose(w, BOND.workExposure, 'call'); return true; }
function rise(w) { w.marg = Math.min(3, w.marg + 1); if (w.marg === 2) w.free++; if (w.marg === 3) expose(w, BOND.keepQuiet, 'marguerite'); return w.marg; }
export function visit(w) { if (!canVisit(w)) return 0; use(w, 'visit'); w.today.visit = true; w.visits++; return rise(w); }
export function answer(w, yes) { const q = asks(w); if (!q || (yes && left(w) < 1)) return null; w[q] = yes; if (yes) use(w, q); if (q === 'favour') { if (yes) rise(w); else { w.marg = Math.max(0, w.marg - 1); expose(w, BOND.favourNoExposure, 'favourNo'); } } else w.bond = Math.max(0, w.bond + (yes ? BOND.letterYes : BOND.letterNo)); return q; }
export const moment = (w) => { const m = WEEK.moment[w.day]; return left(w) > 0 || asks(w) || !m ? null : m === 'window' ? (!w.window ? 'window' : !w.escape ? 'escape' : null) : w[m] ? null : m; };
export const dayOver = (w) => left(w) < 1 && !asks(w) && !moment(w);
export function nextDay(w) { if (!dayOver(w) || w.day >= 7) return false; w.day++; w.slot = 0; w.today = {}; return true; }
// Which lock Marguerite points at: the one measured to matter most for the next moment (BALANCE-spy.md)
export function advice(w) { const d = left(w) > 0 ? w.day : w.day + 1, order = d <= 2 ? ['plan', 'rota'] : d <= 4 ? ['file', 'debts'] : []; return [...order, 'carpark', 'evening', 'car', 'rifle', ...(d <= 4 ? ['file', 'debts'] : [])].find((id) => can(w, id) && d <= lockOf(id).until) ?? null; }
// The four moments: begin gives the state for the minigame, finish carries its mess into the week
export const start = {
  sneak: (w) => sneak.begin(w.locks, w.r), talk: (w) => talk.begin(w.locks, w.r),
  window: (w) => win.begin({ locks: w.locks, seen: (w.sneak?.seen ?? 0) > 0, warned: !!w.talk?.warned, door: !!w.talk?.door, time: w.talk?.time ?? true }, w.r),
  escape: (w) => esc.begin({ locks: w.locks, exposure: w.exposure, shot: w.window.grade, way: w.window.way, room: w.talk?.room ?? true, burned: w.burned, margLevel: w.marg }, w.r),
};
export const finish = {
  sneak(w, s) { w.sneak = sneak.result(s); if (w.sneak.seen) expose(w, w.sneak.seen * EXPOSURE.seen, 'seen'); if (!w.sneak.ok) expose(w, EXPOSURE.thrown, 'thrown'); },
  talk(w, s) { w.talk = talk.result(s); if (w.talk.warned) expose(w, EXPOSURE.left, 'left'); else if (w.talk.suspicion) expose(w, w.talk.suspicion * EXPOSURE.talk, 'talk'); },
  window(w, s) { w.window = win.result(s); w.burned = w.window.burned; if (!w.sneak?.ok && w.sneak && w.window.way !== 'terrace') expose(w, EXPOSURE.noCameras, 'cameras'); if (w.window.grade !== 'clean') expose(w, EXPOSURE[w.window.grade], w.window.grade); },
  escape(w, s) { w.escape = esc.result(s); if (w.escape.light && !w.escape.light.ok) expose(w, EXPOSURE.caughtLight, 'light'); },
};
// One number for the night, for the scripted players and the debrief's word: the target 40, Mikage out with the file 40, how little was noticed 20
export function score(w) { const k = { clean: 40, close: 28, miss: 0 }[w.window.grade], e = w.escape.ok ? 40 : 0; return Math.round(k + e + (w.escape.ok ? .2 * (100 - w.exposure) : 0)); }
export const verdict = (w) => (!w.escape.ok ? 'taken' : w.window.grade === 'miss' ? 'wounded' : w.window.grade === 'close' ? 'loud' : w.exposure <= 30 ? 'ghost' : 'done');
