// Strike test rules: pure and seeded. No screen, no sound, no clock, no Math.random.
export function rand(state) {
  let t = (state.rng = (state.rng + 0x6d2b79f5) | 0);
  t = Math.imul(t ^ (t >>> 15), 1 | t);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
export const createFight = (D, seed = D.seed) => ({ rng: seed, hero: D.hero.hp, enemy: D.enemy.hp, turn: 0, over: null, ...(D.levels ? { energy: 0, part: 0 } : D.floors ? { energy: 0, part: 0 } : D.power ? { energy: 0 } : D.parts ? { energy: D.startEnergy, part: 0 } : {}), ...(D.chain ? { chain: 0, mark: D.enemy.hp } : {}) });
// Version F fights by its own rules: a tougher enemy, and energy that makes every hit stronger.
export const rulesFor = (D, version) => ('FGHIJKL'.includes(version) ? { ...D, ...D.flow2[version].rules, hero: { ...D.hero, ...D.flow2[version].rules.hero }, enemy: { ...D.enemy, ...D.flow2[version].rules.enemy } } : D);
// Version G: her health is six bars. An ordinary combo chips the one in play; the big combo's last blow takes the rest of it.
function partDamage(D, state, id, big) {
  const size = D.enemy.hp / D.parts, line = D.chain ? Math.max(0, state.mark - size) : size * (D.parts - 1 - state.part), /* what the next drop leaves */ floor = line + (big ? 1 : size * D.chipFloor); let left = state.enemy;
  return D.combos[id].damage.map((d, k, a) => { const n = big && k === a.length - 1 ? left - line : Math.min(Math.max(Math.min(2, left - line - 1), Math.floor(left - floor)), Math.round(d * (big ? D.big : D.chip))); left -= n; return n; });
}
export const damageOf = (D, state, id, big = false) => D.parts ? partDamage(D, state, id, big) : D.combos[id].damage.map((d) => (D.levels ? Math.round(d * D.levels[state.part].power * (big ? D.big : 1)) : D.power ? Math.round(d * D.power[state.energy] * (big ? D.big : 1)) : d));

// One press: how far it was from the perfect moment, in ms (negative = early, null = no press).
// wide = how much wider than usual this press's window is (version L: a press hard on the heels of the last)
export const windowOf = (D, id, k) => { const b = D.combos[id].beats; return D.press.fastMs && k && (b[k] - b[k - 1]) * D.beatMs < D.press.fastMs ? D.press.fastWide : 1; };
export function judge(D, ms, wide = 1) {
  if (ms === null || ms === undefined) return 'missed';
  if (Math.abs(ms) <= D.press.perfectMs * wide) return 'perfect';
  if (Math.abs(ms) <= D.press.halfWindowMs * wide) return 'good';
  return ms < 0 ? 'early' : 'late';
}
export const landed = (v) => v === 'perfect' || v === 'good';

// Version J: the lowest her health can go right now. part = how many of the song's drops have passed, landed or not
export const floorOf = (D, state, past = 0) => (D.floors ? Math.round(D.enemy.hp * D.floors[Math.min(D.floors.length - 1, state.part + (D.levels ? 0 : past))]) : 0);
// A whole combo from its presses. The first press that does not land ends it.
export function resolveCombo(D, state, id, presses, big = false) {
  const dmg = damageOf(D, state, id, big);
  const verdicts = [];
  let total = 0, left = state.enemy;
  for (let k = 0; k < dmg.length; k++) {
    const v = judge(D, presses[k], windowOf(D, id, k));
    verdicts.push(v);
    if (!landed(v)) break;
    total += dmg[k]; left = Math.max(floorOf(D, state, big && k === dmg.length - 1 ? 1 : 0), left - dmg[k]);
  }
  const s = { ...state, turn: state.turn + 1, enemy: Math.max(0, D.floors ? left : state.enemy - total) };
  if (s.enemy === 0) s.over = 'win';
  const complete = landed(verdicts[dmg.length - 1]);
  if (D.power && (complete || !s.over)) s.energy = Math.min(D.power.length - 1, Math.max(0, state.energy + (complete ? 1 : -1))); // only the player moves it
  if (D.floors && big && !D.levels) { s.chain = complete ? state.chain + 1 : 0; s.part++; } // version J: the song moves on, landed or not
  if (D.parts) { // ordinary: a finish adds energy, a miss earns none. Big: a finish spends it all and breaks a bar, a miss costs one
    if (big) { s.energy = complete ? 0 : D.need - 1; if (complete) s.part++; if (D.chain) { s.chain = complete ? state.chain + 1 : 0; if (complete) s.mark = s.enemy; } }
    else if (complete) s.energy = Math.min(D.need, state.energy + 1);
  }
  return { state: s, verdicts, total, complete };
}
// Version I: the move earned by drops in a row. It always lands in full.
export function streakMove(state, damage, D = {}) { const enemy = Math.max(floorOf(D, state), state.enemy - damage); return { ...state, enemy, mark: enemy, chain: state.chain >= 5 ? 0 : state.chain, over: enemy ? null : 'win' }; }
export function enemyTurn(D, state, guarded = false) { // guarded = version J: she finished the combo just before, so the blow is weak
  const s = { ...state };
  const [lo, hi] = D.enemy.damage;
  const damage = Math.round((lo + Math.floor(rand(s) * (hi - lo + 1))) * (guarded && D.guard ? D.guard : 1));
  s.hero = Math.max(0, s.hero - damage);
  if (s.hero === 0) s.over = 'loss';
  return { state: s, damage };
}
