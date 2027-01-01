// Who did what in a fight, for the report after it (Brian, 2026-12-31): a planet's Damage is what its strikes and bounces took off the other side, plus its part of what the Burn took off. Its part of the Burn: of all the Burn your planets laid, the share it laid. All planets together come to everything your system took off the enemy; scripts/galaxy4-report.mjs holds that against the Health the enemy really lost.
// It only listens. The Burn is counted in core.js, where it hurts, into sys.fire while a page asks for it: laid, by ring, as strikes and bounces leave it (Burn that passes on is not laid anew), and took, the Health it really took.
export const begin = (sys) => { sys.fire = { laid: {}, took: 0 }; return { side: sys.side, hit: {}, fire: sys.fire }; };
export const close = (sys) => { delete sys.fire; };
// One act of either side, as the rules told it.
export function add(T, e) {
  if (e.burnt) return; // the tick of Burn that put a planet out: it is in took already, and no planet's own
  for (const h of e.hits) if (h.side !== T.side) { const r = e.side === T.side ? e.r : h.back; if (r != null) T.hit[r] = (T.hit[r] ?? 0) + h.lost; } // in an act of theirs: what your mirror (Mirador) threw back at them. What a planet of yours takes is never counted
}
export function result(T) { const all = Object.values(T.fire.laid).reduce((a, x) => a + x, 0), of = (r) => { const hit = T.hit[r] ?? 0, burn = all ? T.fire.took * (T.fire.laid[r] ?? 0) / all : 0; return { hit, burn, all: hit + burn }; }; return { of, burn: T.fire.took }; }
