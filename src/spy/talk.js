// Setting up: rules only. Four exchanges, three lines in each; two pull one of Lena's levers, one misses.
import { TALK } from './data.js';
export function begin(locks, r) { return { n: 0, trust: 0, suspicion: 0, last: null, over: null, said: [], known: [...(locks.file ? ['pride', 'fear'] : []), ...(locks.debts ? ['money'] : [])], debts: !!locks.debts, order: TALK.lines.map((l) => r.shuffle(l.map((x) => x.id))) }; }
export function offers(s) { const l = s.order[s.n].map((id) => TALK.lines[s.n].find((x) => x.id === id)).map((x) => ({ ...x, mark: x.lever && s.known.includes(x.lever) ? x.lever : null })); return s.debts && s.n === TALK.early.at ? [...l, { ...TALK.early, early: true, lever: 'money', t: 0, mark: 'money' }] : l; }
export function say(s, id) {
  const x = offers(s).find((o) => o.id === id); if (!x || s.over) return null; const again = !!x.lever && x.lever === s.last && !x.early, t = again ? x.t * TALK.repeatTrust : x.t, sus = x.s + (again ? TALK.repeatSuspicion : 0);
  s.trust += t; s.suspicion = Math.min(100, s.suspicion + sus); s.said.push({ id, lever: x.lever, marked: !!x.mark, again, t, s: sus }); s.last = x.lever; if (x.early) s.over = 'early'; else if (s.suspicion >= TALK.leaves) s.over = 'left'; else if (++s.n >= TALK.lines.length) s.over = 'done'; return { ...x, again, t, s: sus };
}
export function result(s) { const left = s.over === 'left', early = s.over === 'early'; return { how: s.over, trust: s.trust, suspicion: s.suspicion, warned: left, time: !left && (early || s.trust >= TALK.time), room: !left && (early || s.trust >= TALK.room), door: !left && s.trust >= TALK.door && s.suspicion < TALK.doorSuspicion, said: s.said, offered: s.debts && s.n >= TALK.early.at }; }
