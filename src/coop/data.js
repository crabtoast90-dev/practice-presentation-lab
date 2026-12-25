// The two-player version: every number that differs. Laid over the slower progression, which is laid over the scored game. No other page loads this.
import { GAME as D } from '../roguelike/data.js';
import { slowDown } from '../roguelike/slow.js';
slowDown(D);
export const DUO = {
  help: { good: 0.15, perfect: 0.25 },   // the partner's press on the last beat adds this share of what the attack did (or healed)
  strike: { good: 1, perfect: 2 },       // on a guard: how many blows the partner strikes back with
  strikeBy: 1,                           // how hard those are, next to a hero's own counter-blow
  // enemies next to the slower solo version, by act: two heroes, not one to three
  hp: [0.95, 0.92, 0.91], dmg: [1.05, 0.98, 0.93], pace: [1, 1, 1], early: { hp: 1.35, dmg: 1.5 }, // early = act one's first two fights, which a lone hero walked into before
  offer: 3, ranks: 2,                    // how many attacks or ranks each player chooses from
  startWith: 2,                          // attacks each hero knows at first; slots 4, 5, 6 then leave two to learn in act one, one in each later act
  teach: [[0, 5], [3], [3]],             // which ordinary fights teach, by act
  bothGold: 30,                          // a one-try event landed by both pays this on top
  stops: [[0, 4, ['shop', 'event']], [1, 0, ['event', 'chest']]], // where a friend used to join
  online: true,                          // the link between two devices anywhere, through public introduction servers (Brian's yes, Dec 25, 2026)
  relays: 12,                            // how many introduction servers are asked at once; some are always down
  // Brian and Kelly, first evening: "Basic attacks are doing a bit too much damage, and it's a little too hard to get Focus."
  quickDmg: 0.78,                        // quick attacks next to the solo versions
  focus: { start: 2, eager: 3, lastGuard: 1, cost: { heavy: 5, special: 3 } }, // lastGuard: guarding the last blow of an enemy attack is worth one, even when it is not perfect
  room: 5,                               // letters in an invitation
};
D.focus = { ...D.focus, ...DUO.focus }; for (const a of Object.values(D.attacks)) if (a.kind === 'quick') a.dmg = a.dmg.map((x) => Math.round(x * DUO.quickDmg));
// Where everyone stands: further down than in the solo versions, on ground that starts higher up the picture, so nobody stands on a wall, a pillar or water
const st = D.stage; st.floorAt = 0.38; st.sky = 0.41; st.floorAtTall = 0.27;
st.wide = { ...st.wide, heroes: { ...st.wide.heroes, 2: [[560, 470], [370, 592]] }, foes: { 1: [[1160, 570]], 2: [[1060, 470], [1290, 600]], 3: [[1000, 455], [1190, 535], [1390, 615]], 4: [[1000, 452], [1280, 462], [1130, 615], [1415, 622]] }, big: { 1: [[1160, 600]], 2: [[1110, 565], [1385, 615]], 3: [[925, 458], [1165, 580], [1420, 618]] } };
// Where the open ground starts in each painting (a share of its height)
const GROUND = { 'coop/shrine-road.webp': 0.67, 'coop/moon-hall.webp': 0.72, 'backdrops/1a-ground.webp': 0.63, 'backdrops/2a-ground.webp': 0.6, 'rhythm/shrine.webp': 0.64, 'rhythm/crypt.webp': 0.73 };
for (const [src, h] of Object.entries(GROUND)) { st.floor[src] = [h - st.sky, h, st.floorAt]; st.groundTall[src] = h; }
st.floor['coop/shrine-road.webp'][0] = 0.19; st.floor['rhythm/shrine.webp'][0] = 0.15; // keeps the top of the red gate in the picture
D.acts[0].fights[0].bg = 'coop/shrine-road.webp'; D.acts[0].fights[7].bg = 'coop/moon-hall.webp'; // Kelly: the shrine is "the quality standard"
D.duo = DUO; D.slow = { ...D.slow, teach: DUO.teach };
for (const [a, y, row] of DUO.stops) D.acts[a].layers[y] = [...row];
export function scale(D, S = DUO) { D.acts.forEach((a, i) => { for (const [y, f] of Object.entries(a.fights)) for (const x of [f, f.elite]) if (x) { x.base ??= [x.hp, x.dmg, x.pace]; const e = i === 0 && y < 5; x.hp = x.base[0] * S.hp[i] * (e ? S.early.hp : 1); x.dmg = x.base[1] * S.dmg[i] * (e ? S.early.dmg : 1); x.pace = x.base[2] * S.pace[i]; } }); }
scale(D);
D.relics.thimble.what = 'Guarding the last blow of an attack gives 1 more Focus'; D.names.camp = 'Campfire'; D.what.camp = 'Each of you rests, or trains an attack'; D.what.chest = 'Take one Relic, together'; D.what.teach = 'Pays gold and teaches each of you an attack'; D.what.elite = 'Hard. Each of you learns or practises an attack, and you choose a Relic together'; D.what.shop = 'One purse. An attack each, Relics, supplies, healing, lessons';
export { D };
