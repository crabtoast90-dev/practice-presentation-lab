// Who did what in a fight, for the report after it (Brian, 2026-12-31): a planet's Damage is what its strikes and bounces took off the other side, plus what the Burn it laid took off. Every bit of Burn is followed from the planet that laid it to where it hurt, also when it passes on (Brian, 2027-01-01; for a few hours before, all Burn was shared out by how much each had laid). All planets together come to everything your system took off the enemy; scripts/galaxy4-report.mjs holds that against the Health the enemy really lost.
// It only listens. The Burn is followed in core.js (laid, burnt, passed), into sys.fire, while a page asks for it.
// What Tinderbox lit belongs to no planet: it is counted for 'start' (opening in core.js).
export const begin = (sys) => { sys.fire = { on: {}, took: {} }; return { side: sys.side, hit: {}, fire: sys.fire }; };
export const close = (sys) => { delete sys.fire; };
// One act of either side, as the rules told it.
export function add(T, e) {
  if (e.burnt) return; // the tick of Burn that put a planet out: it is in took already, and no planet's own
  for (const h of e.hits) if (h.side !== T.side) { const r = e.side === T.side ? e.r : h.back; if (r != null) T.hit[r] = (T.hit[r] ?? 0) + h.lost; } // in an act of theirs: what your mirror (Mirador) threw back at them. What a planet of yours takes is never counted
}
export function result(T) { const of = (r) => { const hit = T.hit[r] ?? 0, burn = T.fire.took[r] ?? 0; return { hit, burn, all: hit + burn }; }; return { of, burn: Object.values(T.fire.took).reduce((a, x) => a + x, 0) }; }
