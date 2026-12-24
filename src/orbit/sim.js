// The rules of a fight between two systems. No picture, no randomness: a matchup and an arrangement give one fight, as a list of actions with the state after each.
import { JOBS, RULES, WORLDS } from './data.js';

export const SIDES = ['mine', 'theirs'];

// When the planet on a ring acts for the nth time (n from 0).
export const actTime = (ring, n) => ring.first + n * ring.lap;

export function outputOn(id, ringIndex) { return JOBS[WORLDS[id].job].out[ringIndex]; }

// order: { mine: [ids, inner to outer], theirs: [...] }
export function simulate(match, order) {
  const planets = [];
  SIDES.forEach((side) => order[side].forEach((id, ring) => {
    const w = WORLDS[id];
    planets.push({ id, side, ring, job: w.job, hp: w.hp, max: w.hp, shield: 0, fired: 0, dark: false, darkAt: null, did: { damage: 0, blocked: 0, repaired: 0, wasted: 0 } });
  }));
  const of = (side) => planets.filter((p) => p.side === side), lit = (side) => of(side).filter((p) => !p.dark);
  const total = (side) => of(side).reduce((s, p) => s + p.hp, 0);
  const snapshot = () => planets.map((p) => ({ id: p.id, hp: p.hp, shield: p.shield, dark: p.dark, fired: p.fired }));
  const front = (side) => lit(side).at(-1);
  const start = snapshot(), acts = [];

  const queue = planets.map((p) => ({ p, ring: match.rings[p.side][p.ring], n: 0 }));
  let winner = null, end = null;
  while (!winner) {
    queue.sort((a, b) => actTime(a.ring, a.n) - actTime(b.ring, b.n));
    const q = queue[0], p = q.p, t = actTime(q.ring, q.n); q.n++;
    if (t > RULES.maxTime) { end = RULES.maxTime; winner = total('mine') === total('theirs') ? 'nobody' : total('mine') > total('theirs') ? 'mine' : 'theirs'; break; }
    if (p.dark) continue;
    const foe = p.side === 'mine' ? 'theirs' : 'mine', job = JOBS[p.job];
    const amount = job.out[p.ring] + (job.growth ?? 0) * p.fired, act = { t, id: p.id, side: p.side, ring: p.ring, job: p.job, amount, nth: p.fired + 1, hits: [] };
    p.fired++;
    if (p.job === 'shield') {
      const to = lit(p.side).find((o) => o.ring > p.ring) ?? p;
      to.shield = Math.max(to.shield, amount); to.shieldBy = p; act.on = to.id;
    } else if (p.job === 'repair') {
      const to = lit(p.side).sort((a, b) => (b.max - b.hp) - (a.max - a.hp) || b.ring - a.ring)[0], n = Math.min(amount, to.max - to.hp);
      to.hp += n; p.did.repaired += n; act.on = to.id; act.gained = n;
    } else {
      for (const to of p.job === 'pulse' ? lit(foe) : [front(foe)]) {
        const blocked = Math.min(to.shield, amount), lost = Math.min(to.hp, amount - blocked), saved = blocked > 0 && amount >= to.hp && lost < to.hp;
        to.shield -= blocked; to.hp -= lost; if (to.hp === 0) { to.dark = true; to.darkAt = t; to.shield = 0; }
        if (blocked) to.shieldBy.did.blocked += blocked;
        p.did.damage += lost; p.did.wasted += amount - blocked - lost;
        act.hits.push({ to: to.id, blocked, lost, saved, dark: to.dark });
      }
      if (!lit(foe).length) { winner = p.side; end = t; }
    }
    act.after = snapshot(); act.score = { mine: total('mine'), theirs: total('theirs') }; acts.push(act);
  }
  return { match: match.id, order, start, acts, winner, end, planets: planets.map(({ shieldBy, ...p }) => p) };
}

// What a planet contributed, in buildings: knocked out, blocked, or rebuilt.
export const worth = (p) => p.did.damage + p.did.blocked + p.did.repaired;

export function permutations(list) {
  if (list.length < 2) return [list];
  return list.flatMap((x, i) => permutations([...list.slice(0, i), ...list.slice(i + 1)]).map((r) => [x, ...r]));
}
