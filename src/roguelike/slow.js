// The slower progression (roguelike-slow.html), laid over the numbers of the scored version. roguelike.html never loads these.
// Brian after two acts: "I was getting so many new attacks and attack upgrades thrown at me that it kind of just felt like I had everything",
// offers that replace an attack felt "lose/lose", and "I had too much [Focus] still".
// The rule: a new attack always has an empty place waiting. Nothing is ever offered to a hero without one, so nothing is ever replaced.
export const SLOW = {
  slots: [4, 5, 6],                 // everyone starts with three attacks; a place opens when you meet, and after each boss
  teach: [[2], [3], [3]],           // which layer of ordinary fights teaches an attack, by act (elites and bosses always do)
  // four ranks instead of eight; the last one is mastery. "at" = full landings for ranks 2, 3 and 4
  rank: { joins: [0, 0, 1], at: [3, 8, 15], step: 0.2, max: 4, master: 4 },
  friendTrained: [0, 0, 0], friendBrings: [0, 1, 1], // what a hero who joins has: ranks above the first, attacks besides the usual three
  focus: { max: 6, start: 1, eager: 2, quick: 2, perfectGuard: 1, wholeGuard: true, cost: { heavy: 5, special: 3 } }, // wholeGuard: one Focus for guarding a whole enemy attack perfectly, not one a blow
  gold: { lesson: 90 }, goldBy: 0.75,
  shop: { attack: 1, relic: 1, supply: 2 },
  camps: [[1, 5, 2], [2, 5, 1]],    // [act, layer, stop]: a campfire where a chest or an event was. Fewer Relics, more training by hand
  hp: [0.9, 0.82, 0.72], dmg: [0.92, 0.95, 0.93], // enemies next to the scored version, by act: the party grows slower, so they do too
};
export function slowDown(D, S = SLOW) {
  D.slow = S; D.drawEarly = true; D.slots = S.slots; D.rank = S.rank; D.focus = S.focus; D.gold = { ...D.gold, ...S.gold };
  D.relics.fifth.off = D.relics.anvil.off = true; // one more attack, and two ranks at a time: both undo the point
  D.what.fight = 'Pays gold, and now and then a supply'; D.what.teach = 'Pays gold and teaches an attack'; D.what.shop = 'An attack, Relics, supplies, healing, a lesson';
  D.twists.drill.what = 'Enemies act sooner. Afterwards an attack of your choice gains a rank';
  for (const [a, y, x] of S.camps) D.acts[a].layers[y][x] = 'camp';
  D.acts.forEach((a, i) => { for (const f of Object.values(a.fights)) for (const x of [f, f.elite]) if (x) { x.hp *= S.hp[i]; x.dmg *= S.dmg[i]; x.gold = Math.round(x.gold * S.goldBy); } });
}
