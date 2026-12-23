// Every number for the sprite battlefield and the side-by-side page.
export const UNITS = {           // hit / total: seconds from the start of the attack to the blow, and to being free again
  knight: { name: 'Knight', hp: 200, dmg: 20, hit: 0.52, total: 0.98, rest: [0.55, 1.05], range: 205, speed: 250, ranged: false },
  sword: { name: 'Swordswoman', hp: 165, dmg: 30, hit: 0.86, total: 1.7, rest: [0.45, 0.95], range: 275, speed: 290, ranged: false },
  mage: { name: 'Mage', hp: 100, dmg: 17, hit: 0.58, total: 1.05, rest: [1.1, 1.9], range: 9999, speed: 220, ranged: true, bolt: 0.34 },
};
export const BATTLE = {
  swings: 3, casts: 2,            // most attacks in the air at once, so the eye can follow
  crit: 0.16, critX: 1.7, spread: 0.12, stagger: 0.34, walkOn: 1.5, walkSpeed: 120, endHold: 3.4, maxTime: 75,
  // left side's places; the right side mirrors them on the 1440-wide field
  slots: [{ k: 'front', x: 480, y: 578, mid: -160 }, { k: 'front', x: 480, y: 664, mid: 170 }, { k: 'front', x: 480, y: 750, mid: -40 }, { k: 'back', x: 210, y: 612 }, { k: 'back', x: 150, y: 716 }],   // mid: where that pair meets, off centre, so the three duels do not stack up
  rowCost: 8, lanes: [0, 48, -48, 80, -80], apart: 78,
};
export const VIEW = {
  smooth: 0.84,                  // drawn sprites: height on the field against the sheet (sheet knight stands 232 px)
  pixelZoom: 2.75,               // stage pixels per art pixel; rounded to whole screen pixels when drawn
  pose: 0.32, poseStand: 660,    // pose-swap heroes, same size as battle.html's front row
  depth: [0.88, 1], depthY: [580, 760],
  stop: { hit: 0.05, crit: 0.11, ko: 0.16 }, shake: { hit: 2.5, crit: 7, ko: 9 },
};
export const ART = {             // unit set -> sheet name per unit
  drawn: { label: 'Drawn knights', front: 'knight', knight: 'knight-drawn', mage: 'mage-drawn', finishes: ['smooth', 'pixel'] },
  anime: { label: 'Drawn anime', front: 'sword', knight: 'swordswoman-drawn', mage: 'animemage-drawn', finishes: ['pixel'] },
  repaint: { label: 'Repainted 3D', front: 'knight', knight: 'knight-repaint', mage: 'mage-repaint', finishes: ['smooth', 'pixel'] },
  '3d': { label: '3D render', front: 'knight', knight: 'knight-3d', mage: 'mage-3d', finishes: ['smooth', 'pixel'] },
  pose: { label: 'Pose-swap heroes', front: 'knight', knight: 'knight', mage: 'sorceress', finishes: [] },
};
export const COMPARE = {         // the side-by-side page; tries = pictures asked for per kept animation, cost = this knight, tries included
  cycle: 3.6, start: 0.7,        // one-shot animations play every `cycle` seconds, `start` seconds in
  scale: { field: 1, large: 1.6 },
  groups: [
    { title: 'Knight, smooth finish', rows: [
      { sheet: 'knight-drawn-smooth-blue', name: 'Drawn frames', tries: '1.4 tries per animation', cost: '$0.64 for the unit' },
      { sheet: 'knight-3d-smooth-blue', name: '3D render', tries: 'No paid tries', cost: '$0 for the unit' },
      { sheet: 'knight-repaint-smooth-blue', name: 'Repainted 3D', tries: '2.0 tries per animation', cost: '$0.87 for the unit' },
    ] },
    { title: 'Knight, pixel art, and the anime unit', rows: [
      { sheet: 'knight-3d-pixel-blue', name: '3D render', tries: 'No paid tries', cost: '$0 for the unit' },
      { sheet: 'knight-repaint-pixel-blue', name: 'Repainted 3D', tries: '2.0 tries per animation', cost: 'Free, converted from its smooth finish' },
      { sheet: 'knight-drawn-pixel-blue', name: 'Drawn frames', tries: '1.2 tries per animation', cost: '$0.48 for the unit' },
      { sheet: 'swordswoman-drawn-pixel-blue', name: 'Anime swordswoman, drawn frames', tries: '1.4 tries per animation', cost: '$0.79 for the unit', unit: 'sword', tall: true },
    ] },
    { title: 'New units, drawn frames', rows: [
      { sheet: 'mage-drawn-smooth-blue', name: 'Mage, smooth', tries: '1.0 tries per animation', cost: '$0.43 for the unit', unit: 'mage' },
      { sheet: 'mage-drawn-pixel-blue', name: 'Mage, pixel', tries: '1.0 tries per animation', cost: '$0.38 for the unit', unit: 'mage' },
      { sheet: 'animemage-drawn-pixel-blue', name: 'Anime mage', tries: '1.0 tries per animation', cost: '$0.45 for the unit', unit: 'mage', tall: true },
    ] },
  ],
};
