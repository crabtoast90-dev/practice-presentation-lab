// Strike test rules: pure and seeded. No screen, no sound, no clock, no Math.random.
export function rand(state) {
  let t = (state.rng = (state.rng + 0x6d2b79f5) | 0);
  t = Math.imul(t ^ (t >>> 15), 1 | t);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
export const createFight = (D, seed = D.seed) => ({ rng: seed, hero: D.hero.hp, enemy: D.enemy.hp, turn: 0, over: null, ...(D.power ? { energy: 0 } : {}) });
// Version F fights by its own rules: a tougher enemy, and energy that makes every hit stronger.
export const rulesFor = (D, version) => (version === 'F' ? { ...D, ...D.flow2.F.rules, enemy: { ...D.enemy, ...D.flow2.F.rules.enemy } } : D);
export const damageOf = (D, state, id) => D.combos[id].damage.map((d) => (D.power ? Math.round(d * D.power[state.energy]) : d));

// One press: how far it was from the perfect moment, in ms (negative = early, null = no press).
export function judge(D, ms) {
  if (ms === null || ms === undefined) return 'missed';
  if (Math.abs(ms) <= D.press.perfectMs) return 'perfect';
  if (Math.abs(ms) <= D.press.halfWindowMs) return 'good';
  return ms < 0 ? 'early' : 'late';
}
export const landed = (v) => v === 'perfect' || v === 'good';

// A whole combo from its presses. The first press that does not land ends it.
export function resolveCombo(D, state, id, presses) {
  const dmg = damageOf(D, state, id);
  const verdicts = [];
  let total = 0;
  for (let k = 0; k < dmg.length; k++) {
    const v = judge(D, presses[k]);
    verdicts.push(v);
    if (!landed(v)) break;
    total += dmg[k];
  }
  const s = { ...state, turn: state.turn + 1, enemy: Math.max(0, state.enemy - total) };
  if (s.enemy === 0) s.over = 'win';
  const complete = landed(verdicts[dmg.length - 1]);
  if (D.power && (complete || !s.over)) s.energy = Math.min(D.power.length - 1, Math.max(0, state.energy + (complete ? 1 : -1))); // only the player moves it
  return { state: s, verdicts, total, complete };
}
export function enemyTurn(D, state) {
  const s = { ...state };
  const [lo, hi] = D.enemy.damage;
  const damage = lo + Math.floor(rand(s) * (hi - lo + 1));
  s.hero = Math.max(0, s.hero - damage);
  if (s.hero === 0) s.over = 'loss';
  return { state: s, damage };
}
