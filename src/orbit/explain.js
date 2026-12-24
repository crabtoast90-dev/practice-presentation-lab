// Turns a finished fight into a few plain sentences: who did the most, when it turned, why the loser lost.
import { JOBS, WORLDS } from './data.js';
import { worth } from './sim.js';

export const clock = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
const name = (id) => WORLDS[id].name, times = (n) => (n === 1 ? 'once' : n === 2 ? 'twice' : `${n} times`), many = (n, w = 'building') => `${n} ${w}${n === 1 ? '' : 's'}`;

function deed(p) {
  const parts = [];
  if (p.did.damage) parts.push(`knocked out ${many(p.did.damage)}`);
  if (p.did.blocked) parts.push(`stopped ${many(p.did.blocked, 'hit')}`);
  if (p.did.repaired) parts.push(`rebuilt ${many(p.did.repaired)}`);
  return parts.join(' and ') || 'did nothing';
}

export function explain(fight) {
  const { acts, planets, winner, end } = fight, won = winner === 'mine', side = (s) => planets.filter((p) => p.side === s), loser = won ? 'theirs' : 'mine';
  const byWorth = [...planets].sort((a, b) => worth(b) - worth(a)), most = byWorth[0];
  const lead = (a) => (a.score.mine - a.score.theirs) * (won ? 1 : -1);
  // The turning point: the winner's heaviest blow at or after the moment it took the lead for good, leaving out the closing blows, which only finish what was already decided.
  let k = acts.length - 1; while (k > 0 && lead(acts[k - 1]) > 0) k--;
  const early = k < 4, hurt = (a) => a.hits.reduce((s, h) => s + h.lost, 0) + a.hits.filter((h) => h.dark && h.lost).length * 2, last = end * .88, own = acts.filter((a) => a.side === winner && hurt(a) > 0 && a.t < last), pool = own.filter((a) => a.t >= acts[k].t - 6);
  const turn = (pool.length ? pool : own.slice(-3)).reduce((m, a) => (hurt(a) > hurt(m) ? a : m)), took = turn.hits.reduce((s, h) => s + h.lost, 0);
  const darkened = turn.hits.filter((h) => h.dark && h.lost).map((h) => name(h.to)), all = turn.hits.length > 1;
  const turning = `At ${clock(turn.t)}, ${name(turn.id)} took ${many(took)} ${all ? 'across the other side' : `off ${name(turn.hits[0].to)}`}${darkened.length ? ` and ${darkened.join(' and ')} went dark` : ''}. ${early ? `${won ? 'You' : 'They'} led almost from the start; this made it safe.` : `${won ? 'They' : 'You'} never recovered from it.`}`;
  const fallen = side(loser).sort((a, b) => a.darkAt - b.darkAt), first = fallen[0], whose = won ? 'Their' : 'Your';
  const idle = first.fired === 0 ? 'before it had acted at all' : `after acting only ${times(first.fired)}`;
  const hitter = side(winner).filter((p) => p.did.damage).sort((a, b) => b.did.damage - a.did.damage)[0];
  const why = `${whose} ${name(first.id)} (${JOBS[first.job].name.toLowerCase()}) went dark first, at ${clock(first.darkAt)}, ${idle}. ${hitter === most ? '' : `${name(hitter.id)} did the most damage to ${won ? 'them' : 'you'}: ${many(hitter.did.damage)}. `}${loser === 'mine' ? 'Try another arrangement.' : ''}`.trim();
  return { title: won ? 'You won' : 'You lost', line: `${won ? 'Every enemy planet is dark' : 'All your planets are dark'} after ${Math.round(end)} seconds. ${won ? 'You have' : 'They have'} ${many(acts.at(-1).score[winner])} left.`, most: `${name(most.id)} (${most.side === 'mine' ? 'yours' : 'theirs'}) ${deed(most)}, acting ${times(most.fired)}.`, turning, why, table: byWorth.map((p) => ({ ...p, worth: worth(p) })), facts: { winner, most: name(most.id), second: name(byWorth[1].id), turn: turn.t, first: name(first.id) } };
}
