// Act one numbers: every number the page uses lives here; ask for changes by name.
// Times are milliseconds. "at" = when each press lands, counted from the moment you start the attack.
// "late" = the box closes, hangs there, then snaps shut (the mage's late hit). Damage is per press.
// "delay" = how long until that fighter's next turn: a quick attack brings it round sooner.
// pose = [wind-up drawing, hit drawing] for each press: sheet:frame.
export const ACT = {
  press: { halfWindowMs: 75, perfectMs: 35, boxLeadMs: 800, bounceMs: 90, graceKeyMs: 25, graceTapMs: 60, lateLeadMs: 1150, lateHang: 0.34, lateFallMs: 480, lateSnapMs: 230 },
  // the cues: how the body, the sound and the camera say when. Every wind-up ends exactly on its press.
  // lunge = the last part of a wind-up, when the body or the fire travels; flyMs = how long fire and knives are in the air; creep = how far the camera moves in while the body coils
  cue: { lunge: 120, lungeLate: 160, lungeFoe: 140, flyMs: { fire: 200, knife: 130 }, deepAt: 0.3, pull: 58, lean: 9, squash: 0.09, creep: 0.2, reach: { wide: 330, tall: 270 }, volume: 0.5, whoosh: 0.55 },
  own: ['knight-wind-pixel-blue', 'rogue-wind-pixel-blue', 'mage-wind-pixel-blue'],
  // wind-ups by letter: [starting, fully coiled]. Knight: Low, Cross, Overhead, Shield. Rogue: Right, Left, Both, Knives. Mage: Staff, Hand, Overhead, Gather
  winds: { knight: { L: [0, 1], C: [2, 3], O: [4, 5], S: [6, 7] }, rogue: { R: [0, 1], L: [2, 3], B: [4, 5], K: [6, 7] }, mage: { S: [0, 1], H: [2, 3], O: [4, 5], G: [6, 7] } },
  perfectBonus: 1.15,
  // how deadly it is (Brian, 2026-12-24: "4x the damage for a first pass"): multiplies every damage number written below
  lethal: { heroes: 4, foes: 3, heal: 2.5 },      // heal = Odile's healing, raised so it still answers the harder blows
  level: { at: [2, 4], power: [1, 1.2, 1.4] },   // landed in full this many times -> level 2, level 3
  broken: 0.6,                                    // a broken attack costs this share of its time (rising to all of it)
  meter: 5,                                       // finisher marks needed
  armour: 0.1,                                   // what a light attack keeps against armour
  guard: { perfect: 0.25, good: 0.5, none: 1, off: 0.6 },   // share of the damage taken; off = the guard switch is off
  pace: { think: 4500, settle: 2000, enemy: 900 }, // only for the automatic players' minutes

  heroes: {
    knight: {
      name: 'Aldric', role: 'Steady', hp: 130, color: '#7FB4FF', feel: 'Even beats, like a march',
      attacks: {
        quick: { name: 'Twin Cut', kind: 'quick', what: 'Next turn comes sooner', delay: 60, marks: 1, at: [1000, 1620], dmg: [20, 23],
          pose: [['L', 'heavy:1'], ['C', 'heavy:3']], plus: { at: 620, dmg: 40, pose: ['L', 'a:3'] } },
        heavy: { name: 'Shieldsplitter', kind: 'heavy', what: 'Breaks through armour', bites: true, delay: 122, marks: 2, at: [1000, 1620, 2240, 2860], dmg: [15, 17, 21, 33],
          pose: [['L', 'heavy:1'], ['C', 'heavy:3'], ['L', 'a:3'], ['O', 'heavy:6']], plus: { at: 620, dmg: 80, pose: ['O', 'heavy:6'] } },
        special: { name: 'Shield Bash', kind: 'special', what: 'Stuns, armour or not: they lose their next turn', bites: true, stun: true, delay: 95, marks: 2, at: [1000, 1620, 2240], dmg: [9, 11, 16],
          pose: [['S', 'b:3'], ['S', 'b:3'], ['S', 'fin:7']], plus: { at: 620, dmg: 52, pose: ['S', 'fin:7'] } },
      },
      extra: {
        march: { name: 'Long March', kind: 'heavy', what: 'Six even blows, each harder', bites: true, delay: 135, marks: 2, at: [1000, 1620, 2240, 2860, 3480, 4100], dmg: [12, 17, 23, 30, 41, 54],
          pose: [['L', 'heavy:1'], ['C', 'heavy:3'], ['L', 'heavy:1'], ['C', 'heavy:3'], ['L', 'a:3'], ['O', 'heavy:6']] },
        banner: { name: 'Banner Call', kind: 'special', what: 'Land it all: 2 finisher marks for each ally', rally: 2, delay: 90, marks: 1, at: [1000, 1620, 2240], dmg: [15, 18, 23],
          pose: [['L', 'heavy:1'], ['C', 'heavy:3'], ['O', 'heavy:6']] },
      },
      finisher: { name: 'Dawnfall', kind: 'finisher', bites: true, delay: 110, at: [1700, 2320, 2940, 3560, 4180, 5420], dmg: [24, 24, 26, 26, 30, 100],
        pose: [['fin:3', 'fin:5'], ['fin:5', 'fin:6'], ['fin:4', 'fin:7'], ['fin:6', 'fin:5'], ['fin:5', 'fin:6'], ['fin:10', 'fin:12']], open: ['fin:0', 'fin:1', 'fin:2'], leap: ['fin:8', 'fin:9', 'fin:10', 'fin:11'], end: ['fin:13', 'fin:14', 'fin:15'] },
    },
    rogue: {
      name: 'Wren', role: 'Fast', hp: 95, color: '#8FF0D0', feel: 'Rapid, almost a roll',
      attacks: {
        quick: { name: 'Twin Fangs', kind: 'quick', what: 'Next turn comes sooner', delay: 50, marks: 1, at: [1000, 1270], dmg: [18, 20],
          pose: [['R', 'a:3'], ['L', 'heavy:2']], plus: { at: 270, dmg: 34, pose: ['B', 'heavy:7'] } },
        heavy: { name: 'Flurry', kind: 'heavy', what: 'Breaks through armour', bites: true, delay: 112, marks: 2, at: [1000, 1270, 1540, 1960, 2230], dmg: [11, 12, 13, 15, 27],
          pose: [['R', 'heavy:1'], ['L', 'heavy:2'], ['R', 'heavy:4'], ['L', 'heavy:3'], ['B', 'heavy:7']], plus: { at: 270, dmg: 68, pose: ['B', 'heavy:7'] } },
        special: { name: 'Fan of Knives', kind: 'special', what: 'Hits every enemy', all: true, ranged: 'knife', delay: 95, marks: 2, at: [1000, 1250, 1500], dmg: [11, 12, 17],
          pose: [['K', 'b:3'], ['K', 'b:4'], ['K', 'b:3']], plus: { at: 250, dmg: 30, pose: ['K', 'b:4'] } },
      },
      extra: {
        execute: { name: 'Cutthroat', kind: 'special', what: 'Double damage to an enemy under half health', execute: 2, bites: true, delay: 90, marks: 2, at: [1000, 1250, 1750], dmg: [17, 18, 30],
          pose: [['R', 'heavy:1'], ['L', 'heavy:2'], ['B', 'heavy:7']] },
        again: { name: 'Shadowstep', kind: 'special', what: 'Land it all: she acts again at once', again: true, delay: 75, marks: 1, at: [1000, 1250, 1500, 1750], dmg: [9, 11, 12, 18],
          pose: [['R', 'heavy:1'], ['L', 'heavy:2'], ['L', 'heavy:3'], ['R', 'heavy:4']] },
      },
      finisher: { name: 'Hundred Cuts', kind: 'finisher', bites: true, delay: 100, at: [1600, 1870, 2140, 2410, 2830, 3100, 3370, 4300], dmg: [16, 16, 17, 17, 19, 19, 22, 90],
        pose: [['fin:3', 'fin:4'], ['fin:4', 'fin:5'], ['fin:5', 'fin:6'], ['fin:6', 'fin:7'], ['fin:3', 'fin:4'], ['fin:4', 'fin:5'], ['fin:5', 'fin:7'], ['fin:10', 'fin:11']], open: ['fin:0', 'fin:1', 'fin:2'], leap: ['fin:7', 'fin:8', 'fin:9', 'fin:10'], end: ['fin:12', 'fin:13', 'fin:14', 'fin:15'] },
    },
    mage: {
      name: 'Odile', role: 'Late', hp: 90, color: '#FFB066', feel: 'Pauses, then a late hit',
      attacks: {
        quick: { name: 'Ember', kind: 'quick', what: 'Next turn comes sooner', ranged: 'fire', delay: 65, marks: 1, at: [1000, 2000], late: [1], dmg: [16, 28],
          pose: [['S', 'a:3'], ['H', 'a:3']], plus: { at: 1000, late: true, dmg: 52, pose: ['H', 'a:3'] } },
        heavy: { name: 'Meteor', kind: 'heavy', what: 'Breaks through armour', bites: true, ranged: 'fire', big: 'meteor', delay: 130, marks: 2, at: [1000, 1500, 2000, 3600], late: [3], dmg: [14, 15, 18, 58],
          pose: [['S', 'a:3'], ['H', 'a:3'], ['S', 'a:3'], ['O', 'c:4']], plus: { at: 1300, late: true, dmg: 88, pose: ['O', 'c:4'] } },
        special: { name: 'Hearthlight', kind: 'special', what: 'Heals the whole party', heal: true, delay: 105, marks: 2, at: [1000, 1700, 2800], late: [2], dmg: [3, 5, 12],
          pose: [['G', 'heal:2'], ['G', 'heal:3'], ['G', 'heal:4']], plus: { at: 1000, late: true, dmg: 12, pose: ['G', 'heal:4'] } },
      },
      extra: {
        rain: { name: 'Ember Rain', kind: 'special', what: 'Fire on every enemy', all: true, ranged: 'fire', delay: 110, marks: 2, at: [1000, 1500, 2700], late: [2], dmg: [14, 15, 36],
          pose: [['S', 'a:3'], ['H', 'a:3'], ['O', 'a:3']] },
        burn: { name: 'Kindle', kind: 'special', what: 'Land it all: they burn on each of their next 3 turns', burn: [22, 3], bites: true, ranged: 'fire', delay: 85, marks: 2, at: [1000, 2000], late: [1], dmg: [15, 24],
          pose: [['H', 'a:3'], ['O', 'a:3']] },
      },
      finisher: { name: 'Falling Sun', kind: 'finisher', bites: true, all: true, ranged: 'fire', big: 'meteor', delay: 115, at: [1700, 2200, 2700, 3200, 5300], late: [4], dmg: [16, 16, 18, 18, 72],
        pose: [['fin:3', 'fin:4'], ['fin:3', 'fin:5'], ['fin:3', 'fin:6'], ['fin:6', 'fin:4'], ['fin:11', 'fin:12']], open: ['fin:0', 'fin:1', 'fin:2'], leap: ['fin:7', 'fin:8', 'fin:9', 'fin:10', 'fin:11'], end: ['fin:13', 'fin:14', 'fin:15'] },
    },
  },
  order: ['knight', 'rogue', 'mage'],

  // ---- picture. Places are in stage units (wide 1600 x 900, tall 900 x 1600); a hero stands `size` units high
  sheets: {
    knight: { a: ['knight-drawn-pixel-blue', 'attack'], b: ['knight-drawn-pixel-blue', 'special'], heavy: ['knight-heavy-pixel-blue', 'heavy'], fin: ['knight-finisher-pixel-blue', 'finisher'], wind: ['knight-wind-pixel-blue', 'wind'], base: ['knight-drawn-pixel-blue'] },
    rogue: { a: ['rogue-pixel-blue', 'attack'], b: ['rogue-pixel-blue', 'special'], heavy: ['rogue-heavy-pixel-blue', 'heavy'], fin: ['rogue-finisher-pixel-blue', 'finisher'], wind: ['rogue-wind-pixel-blue', 'wind'], base: ['rogue-pixel-blue'] },
    mage: { a: ['mage-pixel-blue', 'attack'], c: ['mage-pixel-blue', 'cast'], heal: ['mage-heal-pixel-blue', 'heal'], fin: ['mage-finisher-pixel-blue', 'finisher'], wind: ['mage-wind-pixel-blue', 'wind'], base: ['mage-pixel-blue'] },
  },
  stage: {
    // backdrops with little floor: [cut this much of the sky, where the floor starts in the picture, where it should start on screen]
    floorTall: [0, 0.47, 0.3],
    floor: { 'rhythm/crypt.webp': [0.1, 0.72, 0.42], 'rhythm/shrine.webp': [0.08, 0.6, 0.42] },
    wide: { w: 1600, h: 900, size: 172, heroes: [[560, 430], [410, 525], [265, 622]], foes: [[1010, 430], [1185, 528], [1360, 622]], box: 118, zoom: 1.85, zoomFar: 1.62, zoomAll: 1.3, zoomFin: 1.62 },
    tall: { w: 900, h: 1600, size: 158, heroes: [[270, 480], [180, 745], [270, 1010]], foes: [[640, 480], [690, 755], [640, 1030]], box: 118, zoom: 1.72, zoomFar: 1.5, zoomAll: 1.12, zoomFin: 1.5 },
  },
  flow: { startMs: 0, afterFullMs: 760, afterMissMs: 720, afterFinMs: 1500, foeLeadMs: 260, foeAfterMs: 420, foeMoveMs: 760, koMs: 1300 },
  sound: { master: 0.6, music: 0.2, duck: 0.06 },
  calib: { key: 'party-timing-ms', maxMs: 200, taps: 10, gapMs: 1100 },

  // moves: dmg to one hero; charge = spends a turn winding up; all = hits every hero; ward = armour until its next turn
  // windMs = from the start of the enemy's swing to the moment it lands
  foes: {
    iron: { name: 'Ironclad', trait: 'Armoured: light attacks bounce off', tag: 'Armoured', sprite: 'paladin-pixel-red', hp: 700, delay: 115, armoured: true, size: 1.18, windMs: 1500, late: true,
      loop: ['charge', 'hammer', 'blow'], moves: { blow: { name: 'Hammer blow', dmg: 24 }, charge: { name: 'Winds up', charge: true }, hammer: { name: 'Hammerfall', dmg: 53, big: true } } },
    quick: { name: 'Quickshot', trait: 'Fast: acts twice as often', tag: 'Fast', sprite: 'hunter-pixel-red', hp: 370, delay: 52, size: 1, windMs: 950, ranged: 'arrow',
      loop: ['shot'], moves: { shot: { name: 'Arrow', dmg: 13 } } },
    priest: { name: 'Mender', trait: 'Healer: undoes your work', tag: 'Healer', sprite: 'priest-pixel-red', hp: 350, delay: 105, size: 1, windMs: 1150, ranged: 'light',
      loop: ['mend'], moves: { mend: { name: 'Mends', heal: 120 }, smite: { name: 'Smite', dmg: 14 } } },
    boss: { name: 'The Red Warden', trait: 'Raises a shield, then sweeps everyone', tag: 'Boss', sprite: 'knight-drawn-pixel-red', hp: 1300, delay: 78, size: 1.75, windMs: 1300, late: true, boss: true,
      loop: ['slash', 'ward', 'charge', 'sweep'], moves: { slash: { name: 'Greatsword', dmg: 26 }, ward: { name: 'Raises shield', ward: true }, charge: { name: 'Winds up', charge: true }, sweep: { name: 'Red Sweep', dmg: 41, all: true, big: true } } },
  },

  // the fights: which foes, and how much of their health and damage they bring
  single: { foes: ['iron', 'priest', 'quick'], hp: 0.9, dmg: 0.95, bg: 'backdrops/1b-ground.webp' },
  run: [
    { foes: ['quick', 'priest', 'iron'], hp: 1.05, dmg: 0.6, bg: 'backdrops/1b-ground.webp', name: 'The old road' },
    { foes: ['iron', 'priest', 'iron'], hp: 1.2, dmg: 0.65, bg: 'rhythm/shrine.webp', name: 'The shrine gate' },
    { foes: ['quick', 'boss', 'priest'], hp: 1.4, dmg: 0.68, bg: 'rhythm/crypt.webp', name: 'The Red Warden',
      at: { wide: [[890, 415], [1165, 545], [1420, 622]], tall: [[590, 440], [660, 785], [720, 1055]] } },
  ],
  between: { reviveAt: 0.3, heal: 0.25 },   // a fallen hero gets up with this much; the heal reward gives this much to everyone
};

// the numbers above are the first version's; this makes them the ones the page uses
{ const L = ACT.lethal, by = (n, k) => Math.round(n * k);
  for (const h of Object.values(ACT.heroes)) for (const a of [...Object.values(h.attacks), ...Object.values(h.extra), h.finisher]) {
    const k = a.heal ? L.heal : L.heroes; a.dmg = a.dmg.map((n) => by(n, k)); if (a.plus) a.plus.dmg = by(a.plus.dmg, k); if (a.burn) a.burn = [by(a.burn[0], k), a.burn[1]];
  }
  for (const f of Object.values(ACT.foes)) for (const m of Object.values(f.moves)) if (m.dmg) m.dmg = by(m.dmg, L.foes); }
