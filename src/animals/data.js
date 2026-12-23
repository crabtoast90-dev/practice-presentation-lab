// Every number for the animal battlefield and the animal side-by-side page.
// Size rule: twice as tall in real life is one third taller on the field, and no animal is shorter than half a cheetah.
export const SIZE = { cheetah: 172, step: 1.33, floor: 0.5, real: { cheetah: 1.05, elephant: 3.3, eagle: 0.9, cobra: 0.75, frog: 0.13 } };   // cheetah: stage pixels tall on the 810-high field; real: metres to the top of the head as posed
const DRAWN = { cheetah: 79, elephant: 180, eagle: 80, cobra: 77, frog: 72 };   // the same height in the sheet's own pixels
export const heightOf = (k) => SIZE.cheetah * Math.max(SIZE.floor, Math.pow(SIZE.step, Math.log2(SIZE.real[k] / SIZE.real.cheetah)));
export const scaleOf = (k, gene) => (heightOf(k) / DRAWN[k]) * (gene?.size || 1);   // stage pixels per sheet pixel

export const UNITS = {   // hit / total: seconds to the blow and to being free again; reach + the other's half: how far apart they fight, in stage pixels; chest, top, mouth: sheet pixels from the feet
  cheetah: { name: 'Cheetah', hp: 125, dmg: 20, hit: 0.42, total: 0.85, rest: [0.35, 0.8], reach: 135, half: 78, speed: 430, chest: 46, top: 82, sig: { name: 'Full Sprint', pre: 1.15 } },
  elephant: { name: 'Elephant', hp: 300, dmg: 32, hit: 0.72, total: 1.4, rest: [0.9, 1.5], reach: 128, half: 118, speed: 125, chest: 96, top: 190, bar: 104, sig: { name: 'Earth Stomp', pre: 0.75 } },
  eagle: { name: 'Eagle', hp: 105, dmg: 24, hit: 0.6, total: 1.25, rest: [0.6, 1.1], reach: 130, half: 48, speed: 330, chest: 62, top: 116, dust: false, sig: { name: 'Sky Dive', pre: 1.05 } },
  cobra: { name: 'Cobra', hp: 100, dmg: 19, hit: 0.62, total: 1.12, rest: [0.8, 1.5], ranged: true, half: 72, speed: 120, bolt: 0.42, chest: 44, top: 82, mouth: [48, 74], dust: false, sig: { name: 'Venom Burst', pre: 0.7 } },
  frog: { name: 'Frog', hp: 95, dmg: 15, hit: 0.36, total: 0.8, rest: [0.3, 0.7], reach: 78, half: 36, speed: 230, chest: 36, top: 78, bar: 58, hop: { period: 0.58, from: 0.35, to: 0.86 }, dust: false, sig: { name: 'Big Leap', pre: 0.75 } },
};
export const TEAMS = [['cheetah', 'elephant', 'frog', 'eagle', 'cobra'], ['cheetah', 'elephant', 'frog', 'eagle', 'cobra']];
export const BATTLE = {   // the sprite battlefield's rules with wider places for wider bodies
  swings: 3, casts: 2, walkOn: 1.6, walkSpeed: 200, charge: 2.1,   // charge: seconds until both line-ups break and run at each other
  slots: [   // form: where it lines up, all blue on the left and all red on the right; x + mid: where it meets its opposite number, one duel to each part of the field
    { x: 613, y: 742, mid: -290, form: [440, 745] }, { x: 580, y: 632, mid: -60, form: [285, 630] }, { x: 663, y: 768, mid: 245, form: [530, 690] }, { x: 630, y: 600, mid: 405, form: [500, 590] }, { x: 125, y: 705, form: [125, 705] },
  ],
  lanes: [0, 46, -46, 78, -78],
};
// The readable fight: one blow at a time, answered by the animal that was hit, then the next pair. Seconds, except dmg (times stronger blows, as there are fewer) and every (each animal's nth turn is its signature move). run: slowest charge, stage pixels a second.
export const FOCUS = { dmg: 2.7, every: 2, answer: 0.4, next: 0.6, ko: 1.2, after: 0.3, run: 330 };
export const CLEAR = { dim: 0.4, field: 0.12, zoom: 1.14, ease: 7 };   // dim: how dark the animals that are not acting get
export const VIEW = { depth: [0.92, 1], depthY: [600, 760], stop: { hit: 0.05, crit: 0.11, ko: 0.16 }, shake: { hit: 2.5, crit: 7, ko: 9 } };

// Individuals. coat, mark, pale: colours; pattern: 0 none, 1 as drawn, 2 heavy; size: 1 as drawn; top: carries a top-grade gene (gold outline, markings that shine gold)
export const HERDS = {
  cheetah: [
    { name: 'Juno', note: 'As drawn', gene: {} },
    { name: 'Biscuit', note: 'Cream coat, faint spots, small', gene: { coat: [226, 202, 164], pattern: 0.4, size: 0.86 } },
    { name: 'Saffron', note: 'Red-gold coat', gene: { coat: [206, 112, 52], pattern: 1 } },
    { name: 'Duke', note: 'Heavy joined spots, large', gene: { coat: [214, 170, 104], pattern: 1.5, size: 1.14 } },
    { name: 'Rook', note: 'Dark coat', gene: { coat: [104, 80, 66], mark: [30, 22, 24], pale: [176, 146, 118], pattern: 1 } },
    { name: 'Sol', note: 'Top-grade gene', gene: { top: true, size: 1.05 } },
  ],
  frog: [
    { name: 'Pickle', note: 'As drawn', gene: {} },
    { name: 'Dot', note: 'Pale green, faint blotches, small', gene: { coat: [160, 190, 120], pattern: 0.3, size: 0.86 } },
    { name: 'Mustard', note: 'Yellow coat', gene: { coat: [206, 170, 52], pattern: 1 } },
    { name: 'Bog', note: 'Brown coat, heavy blotches, large', gene: { coat: [132, 98, 58], pattern: 1.6, size: 1.14 } },
    { name: 'Rusty', note: 'Rust-red coat', gene: { coat: [176, 78, 44], mark: [74, 26, 22], pattern: 1 } },
    { name: 'Clover', note: 'Top-grade gene', gene: { top: true, size: 1.05 } },
  ],
};
const f = (kind, name, gene = {}) => ({ kind, name, gene });
export const FIGHTERS = [   // blue five then red five, in TEAMS order
  f('cheetah', 'Sol', HERDS.cheetah[5].gene), f('elephant', 'Tembo'), f('frog', 'Pickle'), f('eagle', 'Liberty'), f('cobra', 'Hiss'),
  f('cheetah', 'Rook', HERDS.cheetah[4].gene), f('elephant', 'Mabel', { coat: [150, 128, 112], size: 0.94 }), f('frog', 'Rusty', HERDS.frog[4].gene), f('eagle', 'Baron', { coat: [104, 66, 40] }), f('cobra', 'Slate', { coat: [112, 108, 98] }),
].map((x, i) => ({ ...x, red: i > 4 }));

export const COMPARE = {
  cycle: 3.6, start: 0.7,
  rows: [   // tries: pictures asked for, over animations kept
    { kind: 'cheetah', name: 'Cheetah', shape: 'Four legs, fast' },
    { kind: 'cheetah', smooth: true, name: 'Cheetah, smooth finish', shape: 'Same animal, painted' },
    { kind: 'elephant', wide: true, name: 'Elephant', shape: 'Very large and heavy' },
    { kind: 'eagle', name: 'Eagle', shape: 'Flyer' },
    { kind: 'cobra', name: 'Spitting cobra', shape: 'No legs, attacks from range' },
    { kind: 'frog', name: 'Frog', shape: 'Very small, hops' },
  ],
};
