// The numbers of the timed-press roguelike. Attacks are in attacks.js, Relics and supplies in items.js, events in events.js, enemies in foes.js.
// Times are milliseconds. "at" = when each press lands, counted from the moment you start the attack.
// "delay" = how long until that fighter's next turn: a quick attack brings it round sooner.
import { ATTACKS, FINISHERS } from './attacks.js';
import { EVENTS } from './events.js';
import { FOES, mirrorFoes } from './foes.js';
import { BOONS, MULTIPLY, RELICS, SUPPLIES } from './items.js';
import { MASTERY } from './mastery.js';

const HEROES = {
  knight: { name: 'Aldric', role: 'Steady blows. Easy', hp: 170, color: '#7FB4FF', feel: 'Even beats, like a march', counter: 62, taunt: 2, start: ['twin', 'split', 'bash'], blurb: 'Enemies go for him. He takes it, then gives it back.', way: 'Payback', how: 'Damage his guards stop is stored in his shield. His next heavy attack lets it all out with the last blow.' },
  rogue: { name: 'Wren', role: 'Fast strings. Hard', hp: 134, color: '#8FF0D0', feel: 'Rapid, almost a roll', counter: 52, start: ['fangs', 'flurry', 'knives'], blurb: 'Short turns and long runs of hits. The hardest to play, and the fastest to snowball.', way: 'Streak', how: 'Every press she lands in a row makes the next hit 2.5% harder, up to 20 presses, from turn to turn. A miss or an unguarded blow halves it.' },
  mage: { name: 'Odile', role: 'Late blows. Medium', hp: 128, color: '#FFB066', feel: 'Pauses, then a late hit', counter: 56, start: ['ember', 'meteor', 'hearth'], blurb: 'Her last blow hangs, then falls. The hardest single hits in the party.', way: 'Embers', how: 'Every late press she lands leaves an ember, up to 4. Her next heavy or special burns them all: 20% stronger for each.' },
  hunter: { name: 'Fenn', role: 'Hold and let go. Medium', hp: 128, color: '#9FC0FF', feel: 'Hold to draw, let go on the beat', counter: 54, start: ['loose', 'pierce', 'volley'], blurb: 'Press and hold to draw the bow, let go as the box closes. Marks prey for the whole party.', way: 'Marked prey', how: 'Every perfect press marks the target, up to 6 marks. Everyone hits it 8% harder for each. When it dies, half the marks jump to another.' },
  paladin: { name: 'Bram', role: 'Paired blows. Medium', hp: 175, color: '#FFD27A', feel: 'Short-long, like a heartbeat', counter: 60, blood: { heavy: 0.1, special: 0.07 }, start: ['knock', 'judge', 'ground'], blurb: 'No Focus at all. His big attacks cost health, and landing them in full gives most of it back.', way: 'Blood oath', how: 'The more he is hurt, the harder he hits: up to 50% more. What would give him Focus heals him instead.' },
  priest: { name: 'Isolde', role: 'Slow threes. Easy', hp: 118, color: '#FFE9A8', feel: 'One, two, three, like a waltz', counter: 48, start: ['chime', 'lance', 'hymn'], blurb: 'Slow threes that keep everyone standing, and hand her rhythm on to the next fighter.', way: 'Blessing', how: 'Every perfect press makes the next attack 11% stronger, whoever makes it, up to 60%.' },
};
const sheet = (h, more) => ({ a: [`${h}-pixel-blue`, 'attack'], b: [`${h}-pixel-blue`, 'special'], heavy: [`${h}-heavy-pixel-blue`, 'heavy'], fin: [`${h}-finisher-pixel-blue`, 'finisher'], wind: [`${h}-wind-pixel-blue`, 'wind'], base: [`${h}-pixel-blue`], ...more });
const F = (sets, hp, dmg, pace, gold, bg, more) => ({ sets, hp, dmg, pace, gold, bg, ...more });

export const GAME = {
  mastery: MASTERY, mastered: Object.fromEntries(Object.entries(MASTERY).map(([id, [, more]]) => [id, { ...ATTACKS[id], ...more }])),
  press: { halfWindowMs: 75, perfectMs: 35, boxLeadMs: 800, bounceMs: 90, graceKeyMs: 25, graceTapMs: 60, lateLeadMs: 1150, lateHang: 0.34, lateFallMs: 480, lateSnapMs: 230,
    fastMs: 380, fastWide: 1.18, holdWide: 1.25, holdMinMs: 160, slackMs: 350, ahead: 3 }, // a press that comes sooner than fastMs after the last one has a wider window; so has letting go of a bow. ahead = how many boxes show at once
  // the cues: how the body, the sound and the camera say when. Every wind-up ends exactly on its press.
  cue: { lunge: 170, lungeLate: 200, lungeFoe: 200, cutAt: 0.35, flyMs: { fire: 200, knife: 130, arrow: 110, light: 180, ice: 200 }, deepAt: 0.3, pull: 58, lean: 9, squash: 0.09, creep: 0.2, reach: { wide: 330, tall: 270 }, volume: 0.5, whoosh: 0.55 },
  // wind-ups by letter: [starting, fully coiled]
  winds: { knight: { L: [0, 1], C: [2, 3], O: [4, 5], S: [6, 7] }, rogue: { R: [0, 1], L: [2, 3], B: [4, 5], K: [6, 7] }, mage: { S: [0, 1], H: [2, 3], O: [4, 5], G: [6, 7] }, hunter: { D: [0, 1], U: [2, 3], K: [4, 5], G: [6, 7] }, paladin: { L: [0, 1], O: [2, 3], S: [4, 5], F: [6, 7] }, priest: { S: [0, 1], O: [2, 3], H: [4, 5], F: [6, 7] } },
  counterPose: { knight: ['heavy:3', 'heavy:6'], rogue: ['heavy:2', 'heavy:7'], mage: ['a:3', 'c:4'], hunter: ['heavy:5', 'heavy:6'], paladin: ['heavy:4', 'heavy:2'], priest: ['heavy:2', 'heavy:3'] },
  perfectBonus: 1.15,
  // an attack's rank: landed in full this many times, and +1 each time it is trained at a campfire. Each rank adds this much damage
  rank: { joins: [1, 2, 3], at: [2, 5, 9, 15], step: 0.15, max: 8, master: 4 },   // at rank 'master' an attack gains its second effect (mastery.js)
  // Focus. A quick attack builds 2, however many presses it has; a perfect guard 1; ordinary guards nothing
  focus: { max: 6, start: 2, eager: 3, quick: 2, perfectGuard: 1, cost: { heavy: 4, special: 3 } },
  // each hero's own way
  mech: { payback: 1.4, payMax: 260, streak: 0.025, streakMax: 20, ember: 0.2, emberMax: 4, mark: 0.08, markMax: 6, bless: 0.11, blessMax: 0.6, wound: 0.5, oathFocus: 4, oathQuick: 0.038, oathBack: 0.75 },
  broken: 0.6,                                    // a broken attack costs this share of its time (rising to all of it)
  finRank: 0.075,                                 // a finisher grows by this for every rank the hero's carried attacks have gained
  meter: 5, meterStart: 2,                        // finisher marks needed, and how many each hero brings to a boss; only counted there
  armour: 0.12,                                   // what a light attack keeps against armour
  crack: 1.25,                                    // damage to an enemy whose armour has been broken
  guard: { perfect: 0, good: 0.5, none: 1 },     // share of the damage taken
  counterScale: [1, 1.5, 2.1],                    // counter-attacks keep up with the acts
  burnTurns: 3,
  slots: [4, 5, 5],                               // attacks a hero carries into a fight, by act. Any kind, as long as one is quick
  pouch: 3,                                       // supplies you can carry
  pace: { think: 4500, settle: 2000, enemy: 900, map: 6000, stop: 14000 }, // only for the automatic players' minutes

  heroes: HEROES, order: ['knight', 'rogue', 'mage', 'hunter', 'paladin', 'priest'],
  attacks: ATTACKS, finishers: FINISHERS, relics: RELICS, multiply: MULTIPLY, supplies: SUPPLIES, boons: BOONS, events: EVENTS,
  foes: { ...FOES, ...mirrorFoes(Object.fromEntries(Object.entries(HEROES).map(([k, h]) => [k, h.name]))) },

  // ---- picture. Places are in stage units (wide 1600 x 900, tall 900 x 1600); a hero stands `size` units high
  sheets: {
    knight: { a: ['knight-drawn-pixel-blue', 'attack'], b: ['knight-drawn-pixel-blue', 'special'], heavy: ['knight-heavy-pixel-blue', 'heavy'], fin: ['knight-finisher-pixel-blue', 'finisher'], wind: ['knight-wind-pixel-blue', 'wind'], base: ['knight-drawn-pixel-blue'] },
    rogue: sheet('rogue'), mage: { a: ['mage-pixel-blue', 'attack'], c: ['mage-pixel-blue', 'cast'], heal: ['mage-heal-pixel-blue', 'heal'], fin: ['mage-finisher-pixel-blue', 'finisher'], wind: ['mage-wind-pixel-blue', 'wind'], base: ['mage-pixel-blue'] },
    hunter: sheet('hunter'), paladin: sheet('paladin'), priest: sheet('priest'),
  },
  from: { act: /^(knight|rogue|mage)-wind/, own: /^(hunter|paladin|priest)-.*blue$|^(mire|thorn|stump|wisp|ferryman|antler|cinder|seer|gargoyle|duelist|headsman|queen|cutpurse|archer|mender|hexer|boar|gilded|warden|drummer|brother|shepherd|snapper|clockwork|moth|hound|hollow)-/ },
  stage: {
    // backdrops with little floor: [cut this much of the sky, where the floor starts in the picture, where it should start on screen]
    floorTall: [0, 0.47, 0.3],
    floor: { 'rhythm/crypt.webp': [0.1, 0.72, 0.42], 'rhythm/shrine.webp': [0.08, 0.6, 0.42] },
    ground: { marsh: 0.6, wood: 0.62, ferry: 0.55, antlers: 0.58, ashfield: 0.6, gate: 0.69, gallery: 0.63, throne: 0.6 }, groundTall: { 'backdrops/1b-ground.webp': 0.56, 'backdrops/1a-ground.webp': 0.63, 'backdrops/2a-ground.webp': 0.6, 'backdrops/2b-ground.webp': 0.6, 'rhythm/shrine.webp': 0.66, 'rhythm/crypt.webp': 0.73 }, // where the floor starts in our own backdrops
    wide: { w: 1600, h: 900, size: 180, heroes: { 1: [[430, 540]], 2: [[560, 440], [370, 565]], 3: [[620, 400], [400, 470], [535, 585]] }, foes: { 1: [[1160, 540]], 2: [[1060, 440], [1290, 570]], 3: [[1000, 405], [1190, 495], [1390, 585]], 4: [[1010, 380], [1290, 392], [1120, 580], [1410, 588]] }, big: { 1: [[1160, 565]], 2: [[1110, 540], [1385, 585]], 3: [[920, 405], [1165, 545], [1420, 588]] }, box: 118, zoom: 1.85, zoomFar: 1.62, zoomAll: 1.3, zoomFin: 1.62 },
    tall: { w: 900, h: 1600, size: 168, heroes: { 1: [[230, 740]], 2: [[255, 560], [215, 860]], 3: [[275, 440], [165, 665], [255, 890]] }, foes: { 1: [[665, 720]], 2: [[640, 530], [675, 850]], 3: [[590, 395], [750, 650], [590, 915]], 4: [[575, 402], [745, 562], [575, 735], [745, 908]] }, big: { 1: [[640, 760]], 2: [[640, 660], [700, 920]], 3: [[480, 385], [745, 620], [690, 905]] }, box: 118, zoom: 1.72, zoomFar: 1.5, zoomAll: 1.12, zoomFin: 1.5 },
  },
  flow: { afterFullMs: 760, afterMissMs: 720, foeLeadMs: 220, foeAfterMs: 380, foeMoveMs: 720, counterMs: 170 },
  sound: { master: 0.6, music: 0.2, duck: 0.06 },
  calib: { key: 'act-timing-ms', old: 'party-timing-ms', maxMs: 200, taps: 10, gapMs: 1100 },

  // ---- the run
  wins: { queen: 'The Queen is ash', hollow: 'The King lies empty' },
  names: { fight: 'Fight', elite: 'Elite', boss: 'Boss', shop: 'Shop', camp: 'Campfire', event: 'Event', chest: 'Chest', join: 'A friend waits' },
  what: { fight: 'Pays gold, and now and then a supply', elite: 'Hard. Pays an attack, a Relic and gold', boss: 'The end of the act', shop: 'Attacks, Relics, supplies, healing', camp: 'Rest, or train an attack', event: 'Something on the road', chest: 'Take one of three', join: 'Another hero joins you' },
  // some ordinary fights are harder in one plain way and pay better for it. At most one in a row of the map, so there is always a plain road beside it
  twistChance: 0.7, twistFrom: [5, 1, 1],
  twists: {
    bounty: { name: 'Bounty', what: 'Enemies hit 25% harder. Pays three times the gold', dmg: 1.25, gold: 3 },
    ambush: { name: 'Ambush', what: 'Two enemies act before you do. Pays twice the gold and a supply', first: 2, supply: true, gold: 2 },
    drill: { name: 'Proving ground', short: 'Proving', what: 'Enemies act sooner. Afterwards you learn an attack and practise one too', pace: 0.84, both: true },
    hoard: { name: 'Guarded hoard', short: 'Hoard', what: 'Enemies hit 15% harder and act sooner. Pays a Relic as well', dmg: 1.15, pace: 0.88, relic: 2 },
  },
  // layers: the stops each can hold; a list inside means "one of these". Six fights on every road through an act.
  // fights by layer: which enemies; hp and dmg multiply the enemy's own numbers; pace multiplies the time between its turns (lower = sooner). Never raise danger with health
  // how hard the road is, chosen at the start of a run. dmg multiplies what enemies do, pace the time between their turns, window how wide the presses are
  roads: { calm: { name: 'Calm', what: 'Press windows are 35% wider and enemies hit 30% softer. For learning the rhythms.', dmg: 0.7, pace: 1, window: 1.35 }, normal: { name: 'Normal', what: 'The road as it is meant to be.', dmg: 1.02, pace: 1, window: 1 }, harsh: { name: 'Harsh', what: 'Enemies hit 50% harder and act sooner. For hands that rarely miss.', dmg: 1.5, pace: 0.8, window: 1 } },
  acts: [
    { name: 'The Broken Road', line: 'Bandits hold the road, and someone worse holds the bandits.', songs: { fight: 'battle-C', map: 'menu-B', boss: 'battle-D' },
      layers: [['fight', 'fight'], ['event', ['chest', 'shop'], 'event'], ['fight', 'fight', 'fight'], ['camp', 'shop'], ['join'], ['fight', 'fight', 'fight'], ['chest', 'event', 'shop'], ['elite', 'fight'], ['event', 'shop', 'chest'], ['fight', 'fight'], ['camp'], ['boss']],
      fights: {
        0: F([['quick', 'priest'], ['cut', 'quick'], ['hex', 'priest']], 0.85, 0.5, 1, 34, 'backdrops/1b-ground.webp'),
        2: F([['cut', 'hex'], ['iron', 'quick'], ['cut', 'cut'], ['quick', 'hex']], 0.85, 0.52, 1, 38, 'backdrops/1a-ground.webp'),
        5: F([['iron', 'priest', 'quick'], ['cut', 'hex', 'quick'], ['cut', 'priest', 'cut'], ['hex', 'iron', 'cut']], 1.0, 0.82, 0.8, 42, 'backdrops/2a-ground.webp'),
        7: F([['iron', 'cut', 'hex', 'quick'], ['cut', 'quick', 'cut', 'priest'], ['hex', 'quick', 'iron', 'priest']], 1.0, 0.85, 0.82, 46, 'backdrops/2b-ground.webp', { elite: F([['captain', 'quick', 'priest'], ['brother', 'brother2']], 1.0, 0.95, 0.8, 60, 'rhythm/shrine.webp') }),
        9: F([['iron', 'hex', 'cut', 'quick'], ['hex', 'quick', 'hex', 'cut'], ['iron', 'quick', 'iron', 'priest'], ['cut', 'hex', 'cut', 'quick']], 1.0, 0.89, 0.78, 50, 'rhythm/shrine.webp'),
        11: F([['quick', 'boss', 'priest'], ['cut', 'drummer', 'cut']], 1.18, 1.47, 0.72, 0, 'rhythm/crypt.webp'),
      } },
    { name: 'The Drowned Wood', line: 'The road goes under water, and the trees keep count of who walks here.', songs: { fight: 'battle-A', map: 'menu-C', boss: 'battle-D' },
      layers: [['join'], ['fight', 'fight'], ['event', 'chest', 'event'], ['fight', 'fight', 'fight'], ['camp', 'shop'], ['event', 'event', 'chest'], ['elite', 'fight'], ['shop', 'event', 'chest'], ['fight', 'fight', 'fight'], ['event', ['chest', 'shop'], 'event'], ['fight', 'fight'], ['camp'], ['boss']],
      fights: {
        1: F([['mire', 'wisp'], ['mire', 'thorn', 'mire'], ['wisp', 'thorn', 'wisp'], ['moth', 'mire'], ['moth', 'wisp', 'thorn']], 1.92, 1.79, 0.72, 46, 'roguelike/bg/marsh.webp'),
        3: F([['stump', 'wisp', 'mire'], ['mire', 'thorn', 'wisp'], ['stump', 'thorn', 'mire'], ['wisp', 'mire', 'wisp'], ['moth', 'stump', 'mire'], ['moth', 'moth', 'wisp']], 2.03, 1.89, 0.7, 50, 'roguelike/bg/marsh.webp'),
        6: F([['stump', 'mire', 'thorn', 'mire'], ['wisp', 'wisp', 'mire', 'thorn'], ['stump', 'wisp', 'stump', 'thorn'], ['moth', 'mire', 'stump', 'moth']], 2.03, 1.89, 0.7, 54, 'roguelike/bg/wood.webp', { elite: F([['wisp', 'ferryman', 'mire'], ['thorn', 'snapper', 'mire']], 2.15, 2.02, 0.66, 74, 'roguelike/bg/ferry.webp') }),
        8: F([['stump', 'wisp', 'mire', 'thorn'], ['mire', 'mire', 'wisp', 'wisp'], ['stump', 'mire', 'thorn', 'wisp'], ['moth', 'wisp', 'mire', 'thorn']], 2.23, 2.02, 0.68, 58, 'roguelike/bg/wood.webp'),
        10: F([['stump', 'thorn', 'stump', 'wisp'], ['mire', 'wisp', 'stump', 'mire'], ['wisp', 'thorn', 'mire', 'mire'], ['stump', 'moth', 'moth', 'thorn']], 2.35, 2.11, 0.66, 62, 'roguelike/bg/ferry.webp'),
        12: F([['thorn', 'antler', 'mire'], ['wisp', 'shepherd', 'wisp']], 2.49, 2.34, 0.62, 0, 'roguelike/bg/antlers.webp'),
      } },
    { name: 'The Ashen Court', line: 'Past the wood the sky is red. The Queen has been expecting someone. Not you, she says.', songs: { fight: 'battle-B', map: 'menu-D', boss: 'battle-D' },
      layers: [['shop', 'camp'], ['fight', 'fight'], ['event', 'chest', 'event'], ['fight', 'fight', 'fight'], ['camp', 'shop'], ['event', 'chest', 'event'], ['elite', 'fight'], ['shop', 'event', 'chest'], ['fight', 'fight', 'fight'], ['event', ['chest', 'shop'], 'event'], ['fight', 'fight'], ['camp'], ['boss']],
      fights: {
        1: F([['cinder', 'duelist', 'seer'], ['duelist', 'cinder', 'duelist'], ['cinder', 'seer', 'cinder'], ['hound', 'hound', 'seer'], ['hound', 'cinder', 'duelist']], 3.55, 2.58, 0.62, 58, 'roguelike/bg/ashfield.webp'),
        3: F([['gargoyle', 'duelist', 'seer'], ['cinder', 'gargoyle', 'duelist'], ['duelist', 'seer', 'cinder'], ['hound', 'gargoyle', 'hound']], 3.71, 2.69, 0.6, 62, 'roguelike/bg/ashfield.webp'),
        6: F([['gargoyle', 'cinder', 'seer', 'duelist'], ['duelist', 'duelist', 'cinder', 'seer'], ['gargoyle', 'seer', 'gargoyle', 'duelist'], ['hound', 'cinder', 'hound', 'seer']], 3.71, 2.69, 0.62, 66, 'roguelike/bg/gate.webp', { elite: F([['seer', 'headsman', 'duelist'], ['cinder', 'clockwork', 'seer']], 3.71, 2.73, 0.6, 90, 'roguelike/bg/gate.webp') }),
        8: F([['cinder', 'gargoyle', 'duelist', 'seer'], ['duelist', 'cinder', 'cinder', 'seer'], ['gargoyle', 'duelist', 'duelist', 'cinder'], ['hound', 'duelist', 'gargoyle', 'seer']], 4.02, 2.81, 0.6, 70, 'roguelike/bg/gallery.webp'),
        10: F([['gargoyle', 'cinder', 'gargoyle', 'seer'], ['cinder', 'duelist', 'seer', 'cinder'], ['duelist', 'gargoyle', 'duelist', 'seer'], ['hound', 'hound', 'cinder', 'gargoyle']], 4.18, 2.93, 0.58, 74, 'roguelike/bg/gallery.webp'),
        12: F([['duelist', 'queen', 'seer'], ['hound', 'hollow', 'seer']], 3.8, 2.6, 0.56, 0, 'roguelike/bg/throne.webp'),
      } },
  ],
  bounceBy: 0.6, jumpBy: 0.36, // how hard a bounce and a jump of lightning hit, next to the press they came from
  trialBonus: { presses: 5, gold: 30 }, wellGold: 15, notAgain: 4, // a long attack at a one-try event pays extra; gold instead of healing nobody needs; stops before something you passed up is offered again
  gold: { byAct: [1, 1.35, 1.7], start: 30, attack: 55, relic: 70, supply: 28, heal: 30, healBy: 0.35, lesson: 60, lessonUp: 1.6 },
  blockMax: 6,          // blows that can be blocked ahead
  boonFights: 3,        // how many fights an event's gift lasts
  supplyChance: 0.4,    // how often a won fight finds one
  rest: 0.5,            // a campfire rest gives back this share of full health
  reviveAt: 0.3,        // a fallen hero whose friend wins gets up with this much
  joinHeal: 0.35,       // everyone catches their breath when a friend joins
  actHeal: 0.6,         // and between acts
};
