// Every number of the zoo loop (zoo.html): traits, animals, genes, cards, enemies, the fight and how it is shown.
// The design is DESIGN.md in KellyNToast1/prototypes/2026-12-23-animal-genes-hand. Numbers may be tuned here; the shape may not.
import { DRAWN } from './drawn.js';
export const GRADES = ['C', 'B', 'A', 'S'];
export const RARITY = ['Common', 'Uncommon', 'Rare', 'Epic'];
export const STATS = [
  { id: 'power', name: 'Power', does: 'damage' },
  { id: 'speed', name: 'Speed', does: 'who acts first' },
  { id: 'tough', name: 'Toughness', does: 'health' },
  { id: 'instinct', name: 'Instinct', does: 'signature move' },
];
export const TRAITS = {   // trait -> the stat it feeds (index in STATS)
  Fangs: 0, Claws: 0, Horns: 0, Talons: 0,
  Wings: 1, 'Long Legs': 1, Fins: 1, Hooves: 1,
  Shell: 2, Scales: 2, 'Thick Hide': 2, Fur: 2,
  Pack: 3, Nocturnal: 3, 'Cold-blooded': 3, Aquatic: 3, Venomous: 3, Giant: 3,
};
export const GENE_X = [1, 1.3, 1.65, 2.05];   // what a grade does to the species' base stat

// base: Power, Speed, Toughness, Instinct, 1 to 99. sig.kind: big (one huge hit), flurry (several hits), sweep (hits every enemy), drain (heals itself), venom (keeps hurting).
const sp = (name, rarity, needs, base, sig, kind) => ({ name, rarity, needs, base, sig: { name: sig, kind } });
export const SPECIES = {
  dog: sp('Dog', 0, ['Fur', 'Fangs'], [38, 42, 34, 30], 'Big Chomp', 'big'),
  cat: sp('Cat', 0, ['Fur', 'Claws'], [34, 52, 26, 32], 'Claw Flurry', 'flurry'),
  goat: sp('Goat', 0, ['Fur', 'Horns'], [34, 38, 42, 28], 'Headbutt', 'big'),
  boar: sp('Boar', 0, ['Thick Hide', 'Fangs'], [42, 30, 46, 24], 'Tusk Charge', 'big'),
  horse: sp('Horse', 0, ['Hooves', 'Long Legs'], [28, 58, 38, 22], 'Trample', 'sweep'),
  eagle: sp('Eagle', 0, ['Wings', 'Talons'], [40, 54, 20, 30], 'Sky Dive', 'big'),
  crab: sp('Crab', 0, ['Shell', 'Claws'], [36, 16, 60, 30], 'Crushing Claw', 'big'),
  lizard: sp('Lizard', 0, ['Scales', 'Cold-blooded'], [30, 44, 34, 36], 'Tail Whip', 'sweep'),
  frog: sp('Frog', 0, ['Long Legs', 'Cold-blooded'], [26, 50, 26, 42], 'Big Leap', 'big'),

  wolf: sp('Wolf', 1, ['Fur', 'Fangs', 'Pack'], [48, 52, 38, 38], 'Savage Bite', 'drain'),
  bear: sp('Bear', 1, ['Fur', 'Claws', 'Thick Hide'], [56, 26, 62, 30], 'Mighty Swipe', 'sweep'),
  bat: sp('Bat', 1, ['Wings', 'Fur', 'Nocturnal'], [34, 64, 26, 52], 'Blood Bite', 'drain'),
  owl: sp('Owl', 1, ['Wings', 'Talons', 'Nocturnal'], [46, 54, 28, 48], 'Silent Swoop', 'big'),
  bull: sp('Bull', 1, ['Horns', 'Hooves', 'Thick Hide'], [56, 38, 58, 22], 'Bull Rush', 'big'),
  stag: sp('Stag', 1, ['Horns', 'Hooves', 'Long Legs'], [44, 60, 42, 28], 'Antler Charge', 'big'),
  turtle: sp('Turtle', 1, ['Shell', 'Scales', 'Cold-blooded'], [24, 10, 90, 50], 'Shell Slam', 'sweep'),
  scorpion: sp('Scorpion', 1, ['Shell', 'Claws', 'Venomous'], [46, 34, 50, 58], 'Venom Sting', 'venom'),
  cobra: sp('Spitting cobra', 1, ['Scales', 'Fangs', 'Venomous'], [40, 42, 26, 68], 'Venom Burst', 'venom'),
  shark: sp('Shark', 1, ['Fins', 'Fangs', 'Aquatic'], [64, 52, 34, 26], 'Feeding Bite', 'drain'),

  cheetah: sp('Cheetah', 2, ['Fur', 'Claws', 'Fangs', 'Long Legs'], [58, 97, 30, 30], 'Full Sprint', 'flurry'),
  lion: sp('Lion', 2, ['Fur', 'Claws', 'Fangs', 'Pack'], [68, 56, 50, 40], "King's Pounce", 'big'),
  elephant: sp('Elephant', 2, ['Thick Hide', 'Horns', 'Giant', 'Pack'], [56, 16, 97, 46], 'Earth Stomp', 'sweep'),
  rhino: sp('Rhino', 2, ['Thick Hide', 'Horns', 'Hooves', 'Giant'], [72, 38, 80, 24], 'Horn Charge', 'big'),
  crocodile: sp('Crocodile', 2, ['Scales', 'Fangs', 'Cold-blooded', 'Aquatic'], [78, 28, 70, 38], 'Death Roll', 'flurry'),
  komodo: sp('Komodo dragon', 2, ['Scales', 'Fangs', 'Cold-blooded', 'Venomous'], [54, 34, 58, 68], 'Poison Bite', 'venom'),
  orca: sp('Orca', 2, ['Fins', 'Fangs', 'Aquatic', 'Pack'], [66, 60, 50, 38], 'Breaching Slam', 'sweep'),

  tiger: sp('Tiger', 3, ['Fur', 'Claws', 'Fangs', 'Long Legs', 'Nocturnal'], [84, 76, 48, 48], 'Ambush Pounce', 'big'),
  polarbear: sp('Polar bear', 3, ['Fur', 'Claws', 'Fangs', 'Thick Hide', 'Giant'], [82, 38, 92, 44], 'Crushing Paws', 'flurry'),
  hippo: sp('Hippo', 3, ['Thick Hide', 'Fangs', 'Hooves', 'Aquatic', 'Giant'], [92, 34, 96, 56], 'Giant Bite', 'big'),
  greatwhite: sp('Great white shark', 3, ['Fins', 'Fangs', 'Aquatic', 'Giant', 'Thick Hide'], [96, 62, 58, 40], 'Monster Bite', 'drain'),
};
export const KINDS = Object.keys(SPECIES);

export const HAND = { size: 7, play: 5, redraw: 3 };
export const RUN = { lives: 3, fights: 8, squad: 5, offers: 3 };
// The deck a run starts with: two of every body part except Fins, and a few of the six nature traits, different every run (Fins come along with Aquatic).
// The traits it lacks can only come from beaten enemies, so gene cards open new animals. grades: how many cards of each grade are dealt over it at random.
export const DECK = {
  body: 2, natures: 3, natureCopies: 1,
  grades: [13, 9, 3, 0],
};
export const STARTERS = { commons: 3, grades: [0, 0, 1, 1] };   // three different commons, each with these four grades in random order

// The birth. Needed cards set the grade: the best of them, with a chance to land one higher or one lower. Everything else only nudges the chance to go up.
export const BIRTH = {
  up: 0.14, down: 0.14,        // for a stat with a needed card
  second: 0.16,                // each further needed card of the same stat
  extra: 0.045,                // each extra or duplicate card, times 1 for a C up to 4 for an S
  capUp: 0.65,
  parentUp: 0.04, parentDown: 0.3,   // for a stat no needed card feeds: it takes after the parent
  pull: 2,                     // how strongly better cards pull the species roll towards the animal that needs them
};

export const EDGE = 1.2;      // damage by an animal carrying a trait the enemy squad is weak to
// Enemy squads. weak: the traits that do well against them.
export const FOES = [
  { id: 'fliers', name: 'Fliers', line: 'Quick and fragile. They strike before slow animals can move.', kinds: ['eagle', 'bat', 'owl'], weak: ['Wings', 'Long Legs', 'Venomous'] },
  { id: 'armoured', name: 'Armoured', line: 'Slow, with a lot of health behind shell and hide.', kinds: ['crab', 'boar', 'turtle', 'scorpion', 'rhino', 'crocodile'], weak: ['Horns', 'Giant', 'Venomous'] },
  { id: 'pack', name: 'A pack', line: 'They hunt together: even, fast and all bite.', kinds: ['dog', 'wolf', 'lion', 'orca'], weak: ['Shell', 'Thick Hide', 'Giant'] },
  { id: 'venom', name: 'Venomous', line: 'Weak bites, nasty signature moves.', kinds: ['lizard', 'frog', 'scorpion', 'cobra', 'komodo'], weak: ['Talons', 'Hooves', 'Thick Hide'] },
  { id: 'sea', name: 'Sea hunters', line: 'Huge bites and soft bellies.', kinds: ['crab', 'shark', 'orca', 'crocodile'], weak: ['Wings', 'Shell', 'Pack'] },
  { id: 'herd', name: 'A horned herd', line: 'They charge in and soak up hits.', kinds: ['goat', 'horse', 'bull', 'stag', 'rhino'], weak: ['Fangs', 'Pack', 'Nocturnal'] },
  { id: 'cats', name: 'Cats', line: 'Fast claws, thin fur.', kinds: ['cat', 'cheetah', 'lion'], weak: ['Horns', 'Thick Hide', 'Scales'] },
  { id: 'cold', name: 'Cold bloods', line: 'Tough skins and slow starts.', kinds: ['lizard', 'frog', 'turtle', 'crocodile', 'komodo'], weak: ['Claws', 'Talons', 'Fur'] },
  { id: 'apex', boss: true, name: 'The apex', line: 'The biggest hunters there are.', kinds: ['tiger', 'polarbear', 'hippo', 'greatwhite', 'elephant'], weak: ['Venomous', 'Wings', 'Pack'] },
];
// Fight by fight: the rarity of each enemy animal and the average grade of its genes (0 = C, 3 = S).
export const LADDER = [
  { rarity: [0, 0, 0], grade: 0.2 },
  { rarity: [0, 0, 0, 1], grade: 0.4 },
  { rarity: [0, 0, 1, 1], grade: 0.8 },
  { rarity: [0, 1, 1, 1, 0], grade: 1.0 },
  { rarity: [1, 1, 1, 2, 0], grade: 1.15 },
  { rarity: [1, 1, 2, 2, 1], grade: 1.2 },
  { rarity: [1, 2, 2, 2, 1], grade: 1.25 },
  { rarity: [3, 3, 2, 3, 2], grade: 0.9 },
];

// The fight. Everyone acts once a round, fastest first; whoever is hit answers at once if it has not acted yet this round.
export const FIGHT = {
  hp: [125, 2.1], dmg: [8, 0.55], spread: 0.1, every: 2, quick: 0.6,   // hp = a + b x Toughness; dmg = a + b x Power; every: each animal's nth action is its signature; quick: extra damage per 100 Speed above the target's
  sig: { base: 8, power: 0.3, instinct: 0.85, big: 1.25, flurry: [3, 0.42], sweep: 0.29, drain: [0.85, 0.4], venom: [0.85, 2, 0.32] },
  rounds: 14,
};

// ---- how it looks. tall: stage pixels tall on the 810-high field (the animal test's size rule: twice as tall in life is a third taller, nothing under half a cheetah; long low bodies a little under it).
// hit, total: seconds to the blow and to being free again. style: how the signature move is staged (dash, dive, leap, stomp, wind, spit). mark: the blow's effect. drawn: has a sprite sheet; without it the animal is a token.
const lk = (tall, hit, total, style, mark, more = {}) => ({ tall, hit, total, style, mark, speed: 430, ...more });
export const LOOK = {
  dog: lk(142, 0.42, 0.9, 'dash', 'bite'), cat: lk(104, 0.4, 0.85, 'leap', 'claw'), goat: lk(152, 0.5, 1, 'dash', 'ram'), boar: lk(146, 0.46, 0.95, 'dash', 'ram'), horse: lk(232, 0.55, 1.1, 'dash', 'stomp', { speed: 480 }),
  eagle: lk(160, 0.6, 1.25, 'dive', 'claw', { fly: true, drawn: true, coat: [84, 58, 44], reach: 130, half: 48, chest: 62, top: 116 }), crab: lk(92, 0.5, 1, 'wind', 'claw'), lizard: lk(82, 0.42, 0.9, 'wind', 'ram'),
  frog: lk(86, 0.36, 0.8, 'leap', 'tongue', { drawn: true, coat: [122, 150, 58], reach: 78, half: 36, chest: 36, top: 78, hop: { period: 0.58, from: 0.35, to: 0.86 } }),
  wolf: lk(158, 0.44, 0.9, 'dash', 'bite'), bear: lk(196, 0.56, 1.15, 'wind', 'claw', { speed: 340 }), bat: lk(196, 0.5, 1.05, 'dive', 'bite', { fly: true }), owl: lk(214, 0.56, 1.15, 'dive', 'claw', { fly: true }), bull: lk(184, 0.5, 1.05, 'dash', 'ram'), stag: lk(226, 0.5, 1.05, 'dash', 'ram', { speed: 470 }),
  turtle: lk(100, 0.6, 1.2, 'stomp', 'ram', { speed: 330 }), scorpion: lk(100, 0.48, 1, 'wind', 'sting'),
  cobra: lk(153, 0.62, 1.12, 'spit', 'venom', { drawn: true, coat: [150, 98, 66], ranged: true, bolt: 0.42, half: 72, reach: 110, chest: 44, top: 82, mouth: [48, 74] }),
  shark: lk(118, 0.5, 1.05, 'dash', 'bite', { water: true }),
  cheetah: lk(172, 0.42, 0.85, 'dash', 'claw', { drawn: true, coat: [214, 164, 100], speed: 520, reach: 135, half: 78, chest: 46, top: 82 }), lion: lk(184, 0.46, 0.95, 'leap', 'claw'),
  elephant: lk(276, 0.72, 1.4, 'stomp', 'stomp', { drawn: true, coat: [136, 128, 122], speed: 330, reach: 128, half: 118, chest: 96, top: 190 }), rhino: lk(208, 0.55, 1.1, 'dash', 'ram', { speed: 400 }),
  crocodile: lk(112, 0.5, 1.05, 'dash', 'bite', { speed: 340 }), komodo: lk(112, 0.48, 1, 'dash', 'bite', { speed: 340 }), orca: lk(158, 0.52, 1.1, 'leap', 'bite', { water: true }),
  tiger: lk(180, 0.44, 0.95, 'leap', 'claw'), polarbear: lk(212, 0.56, 1.15, 'wind', 'claw', { speed: 360 }), hippo: lk(196, 0.56, 1.15, 'wind', 'bite', { speed: 330 }), greatwhite: lk(152, 0.52, 1.1, 'leap', 'bite', { water: true }),
};
for (const k of DRAWN) LOOK[k].drawn = true;
export const SHOW = {   // the playback, in seconds and stage pixels
  slots: [[405, 712], [262, 764], [318, 612], [108, 700], [146, 598]],   // where the blue side waits, the smallest animal in front; red is mirrored
  meet: 86, rowMin: 630, rowMax: 705,   // a pair meets this far on the target's side of the middle
  pre: { dash: 1.05, dive: 1.05, leap: 0.75, stomp: 0.75, wind: 0.65, spit: 0.7 },
  pace: 1.3, answer: 0.2, next: 0.06, ko: 0.5, flurry: 0.16, walkOn: 1.3, venom: 0.6, end: 1.6, fast: 3.5,
  dim: 0.4, field: 0.12, zoom: 1.12, stop: { hit: 0.05, crit: 0.11, ko: 0.16 }, shake: { hit: 2.5, crit: 7, ko: 9 }, depth: [0.92, 1], depthY: [600, 760],
};
for (const k of ['dog', 'boar', 'horse', 'crab', 'wolf', 'bear', 'bat', 'bull', 'stag', 'turtle', 'shark', 'lion', 'rhino', 'komodo', 'orca', 'polarbear', 'hippo', 'greatwhite']) LOOK[k].plain = true;   // their dark parts are manes, saddles and noses, not a pattern that may fade
LOOK.polarbear.pale = true;   // stays a white bear
