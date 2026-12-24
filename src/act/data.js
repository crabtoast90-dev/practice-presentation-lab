// Act one numbers: every number the page uses lives here; ask for changes by name.
// Times are milliseconds. "at" = when each press lands, counted from the moment you start the attack.
// "late" = the box closes, hangs there, then snaps shut (the mage's late hit). Damage is per press.
// "delay" = how long until that fighter's next turn: a quick attack brings it round sooner.
// pose = [wind-up, hit drawing] for each press: a letter from `winds`, or sheet:frame.
export const ACT = {
  press: { halfWindowMs: 75, perfectMs: 35, boxLeadMs: 800, bounceMs: 90, graceKeyMs: 25, graceTapMs: 60, lateLeadMs: 1150, lateHang: 0.34, lateFallMs: 480, lateSnapMs: 230 },
  // the cues: how the body, the sound and the camera say when. Every wind-up ends exactly on its press.
  // lunge = the last part of a wind-up, when the body or the fire travels; flyMs = how long fire and knives are in the air; creep = how far the camera moves in while the body coils
  cue: { lunge: 120, lungeLate: 160, lungeFoe: 140, flyMs: { fire: 200, knife: 130 }, deepAt: 0.3, pull: 58, lean: 9, squash: 0.09, creep: 0.2, reach: { wide: 330, tall: 270 }, volume: 0.5, whoosh: 0.55 },
  own: ['knight-wind-pixel-blue', 'rogue-wind-pixel-blue', 'mage-wind-pixel-blue'],
  // wind-ups by letter: [starting, fully coiled]. Knight: Low, Cross, Overhead, Shield. Rogue: Right, Left, Both, Knives. Mage: Staff, Hand, Overhead, Gather
  winds: { knight: { L: [0, 1], C: [2, 3], O: [4, 5], S: [6, 7] }, rogue: { R: [0, 1], L: [2, 3], B: [4, 5], K: [6, 7] }, mage: { S: [0, 1], H: [2, 3], O: [4, 5], G: [6, 7] } },
  perfectBonus: 1.15,
  // an attack's rank: landed in full this many times, and +1 each time it is trained at a campfire. Each rank adds this much damage
  rank: { at: [3, 8, 15], step: 0.15, max: 6 },
  // Focus: the one meter. A quick attack gives 1 for each landed press; a guard gives some; heavy attacks and specials are paid for with it
  focus: { max: 6, start: 2, quick: 1, guard: 1, perfectGuard: 2, cost: { heavy: 3, special: 2 } },
  broken: 0.6,                                    // a broken attack costs this share of its time (rising to all of it)
  meter: 5, meterStart: 2,                        // finisher marks needed, and how many each hero brings to the boss; only counted there. A full attack gives 1 or 2, a perfect guard 1
  armour: 0.12,                                   // what a light attack keeps against armour
  crack: 1.25,                                    // damage to an enemy whose armour has been broken
  guard: { perfect: 0, good: 0.5, none: 1 },     // share of the damage taken
  pace: { think: 4500, settle: 2000, enemy: 900, map: 6000, stop: 14000 }, // only for the automatic players' minutes

  heroes: {
    knight: { name: 'Aldric', role: 'Steady', hp: 150, color: '#7FB4FF', feel: 'Even beats, like a march', counter: 62, start: ['twin', 'split', 'bash'], blurb: 'Tough. Stuns with his shield, cracks armour, and his longest attacks hit harder with every blow.' },
    rogue: { name: 'Wren', role: 'Fast', hp: 115, color: '#8FF0D0', feel: 'Rapid, almost a roll', counter: 52, start: ['fangs', 'flurry', 'knives'], blurb: 'Quick turns and quick fingers. Rapid strings, knives for a whole group, and rewards for perfect timing.' },
    mage: { name: 'Odile', role: 'Late', hp: 110, color: '#FFB066', feel: 'Pauses, then a late hit', counter: 56, start: ['ember', 'meteor', 'hearth'], blurb: 'Her last blow hangs, then falls. Sets fires, heals, and can hit the hardest single blow.' },
  },
  order: ['knight', 'rogue', 'mage'],
  finishers: {
    knight: { name: 'Dawnfall', kind: 'finisher', bites: true, delay: 110, at: [1700, 2320, 2940, 3560, 4180, 5420], dmg: [80, 80, 88, 88, 102, 338],
        pose: [['fin:3', 'fin:5'], ['fin:5', 'fin:6'], ['fin:4', 'fin:7'], ['fin:6', 'fin:5'], ['fin:5', 'fin:6'], ['fin:10', 'fin:12']], open: ['fin:0', 'fin:1', 'fin:2'], leap: ['fin:8', 'fin:9', 'fin:10', 'fin:11'], end: ['fin:13', 'fin:14', 'fin:15'] },
    rogue: { name: 'Hundred Cuts', kind: 'finisher', bites: true, delay: 100, at: [1600, 1870, 2140, 2410, 2830, 3100, 3370, 4300], dmg: [54, 54, 58, 58, 64, 64, 74, 304],
        pose: [['fin:3', 'fin:4'], ['fin:4', 'fin:5'], ['fin:5', 'fin:6'], ['fin:6', 'fin:7'], ['fin:3', 'fin:4'], ['fin:4', 'fin:5'], ['fin:5', 'fin:7'], ['fin:10', 'fin:11']], open: ['fin:0', 'fin:1', 'fin:2'], leap: ['fin:7', 'fin:8', 'fin:9', 'fin:10'], end: ['fin:12', 'fin:13', 'fin:14', 'fin:15'] },
    mage: { name: 'Falling Sun', kind: 'finisher', bites: true, all: true, ranged: 'fire', big: 'meteor', delay: 115, at: [1700, 2200, 2700, 3200, 5300], late: [4], dmg: [54, 54, 62, 62, 244],
        pose: [['fin:3', 'fin:4'], ['fin:3', 'fin:5'], ['fin:3', 'fin:6'], ['fin:6', 'fin:4'], ['fin:11', 'fin:12']], open: ['fin:0', 'fin:1', 'fin:2'], leap: ['fin:7', 'fin:8', 'fin:9', 'fin:10', 'fin:11'], end: ['fin:13', 'fin:14', 'fin:15'] },
  },

  // every attack. slot = quick, heavy or special. what = the one line on its card.
  // rules an attack may carry: bites (ignores armour), all, stun, execute, again, burn, rally, crit, crack, spread, block, refund, heal
  attacks: {
    twin: { hero: 'knight', name: 'Twin Cut', kind: 'quick', what: 'Two steady cuts', delay: 60, at: [1000, 1620], dmg: [50, 60], pose: [['L', 'heavy:1'], ['C', 'heavy:3']] },
    split: { hero: 'knight', name: 'Shieldsplitter', kind: 'heavy', what: 'Cuts through armour', bites: true, delay: 101, at: [1000, 1620, 2240, 2860], dmg: [80, 92, 114, 172], pose: [['L', 'heavy:1'], ['C', 'heavy:3'], ['L', 'a:3'], ['O', 'heavy:6']] },
    bash: { hero: 'knight', name: 'Shield Bash', kind: 'special', what: 'Land it all: they lose their next turn', bites: true, stun: true, delay: 80, at: [1000, 1620, 2240], dmg: [50, 60, 90], pose: [['S', 'b:3'], ['S', 'b:3'], ['S', 'fin:7']] },
    ring: { hero: 'knight', name: 'Ringing Blow', kind: 'quick', found: true, what: 'A perfect press breaks armour: they take 25% more all fight', crack: true, delay: 62, at: [1000, 2240], dmg: [56, 74], pose: [['L', 'heavy:1'], ['O', 'heavy:6']] },
    march: { hero: 'knight', name: 'Long March', kind: 'heavy', found: true, what: 'Six even blows, each stronger than the last', bites: true, delay: 110, at: [1000, 1620, 2240, 2860, 3480, 4100], dmg: [46, 64, 86, 116, 154, 202], pose: [['L', 'heavy:1'], ['C', 'heavy:3'], ['L', 'heavy:1'], ['C', 'heavy:3'], ['L', 'a:3'], ['O', 'heavy:6']] },
    bulwark: { hero: 'knight', name: 'Bulwark Blow', kind: 'heavy', found: true, what: 'Land it all: the next blow on the party is blocked', bites: true, block: true, delay: 90, at: [1000, 1620, 2860], dmg: [92, 108, 188], pose: [['S', 'b:3'], ['L', 'heavy:1'], ['O', 'heavy:6']] },
    banner: { hero: 'knight', name: 'Banner Call', kind: 'special', found: true, what: 'Land it all: everyone gains 2 Focus', rally: 2, delay: 72, at: [1000, 1620, 2240], dmg: [68, 80, 104], pose: [['L', 'heavy:1'], ['C', 'heavy:3'], ['O', 'heavy:6']] },

    fangs: { hero: 'rogue', name: 'Twin Fangs', kind: 'quick', what: 'Two fast stabs', delay: 50, at: [1000, 1270], dmg: [44, 54], pose: [['R', 'a:3'], ['L', 'heavy:2']] },
    flurry: { hero: 'rogue', name: 'Flurry', kind: 'heavy', what: 'Cuts through armour', bites: true, delay: 90, at: [1000, 1270, 1540, 1960, 2230], dmg: [62, 68, 72, 84, 146], pose: [['R', 'heavy:1'], ['L', 'heavy:2'], ['R', 'heavy:4'], ['L', 'heavy:3'], ['B', 'heavy:7']] },
    knives: { hero: 'rogue', name: 'Fan of Knives', kind: 'special', what: 'Hits every enemy', all: true, ranged: 'knife', delay: 78, at: [1000, 1250, 1500], dmg: [48, 52, 72], pose: [['K', 'b:3'], ['K', 'b:4'], ['K', 'b:3']] },
    needle: { hero: 'rogue', name: 'Needle', kind: 'quick', found: true, what: 'A perfect press is a critical hit: double damage', crit: 2, delay: 54, at: [1000, 1420], dmg: [46, 60], pose: [['R', 'a:3'], ['L', 'heavy:3']] },
    dance: { hero: 'rogue', name: 'Splinter Dance', kind: 'heavy', found: true, what: 'Land it all: half the damage also hits every other enemy', bites: true, spread: 0.5, delay: 88, at: [1000, 1250, 1750, 2000, 2500], dmg: [68, 76, 84, 94, 156], pose: [['R', 'heavy:1'], ['L', 'heavy:2'], ['L', 'heavy:3'], ['R', 'heavy:4'], ['B', 'heavy:7']] },
    cut: { hero: 'rogue', name: 'Cutthroat', kind: 'special', found: true, what: 'Double damage to an enemy under half health', execute: 2, bites: true, delay: 74, at: [1000, 1250, 1750], dmg: [68, 76, 116], pose: [['R', 'heavy:1'], ['L', 'heavy:2'], ['B', 'heavy:7']] },
    step: { hero: 'rogue', name: 'Shadowstep', kind: 'special', found: true, what: 'Land it all: she acts again at once (once a turn)', again: true, delay: 58, at: [1000, 1250, 1500, 1750], dmg: [50, 56, 62, 88], pose: [['R', 'heavy:1'], ['L', 'heavy:2'], ['L', 'heavy:3'], ['R', 'heavy:4']] },

    ember: { hero: 'mage', name: 'Ember', kind: 'quick', what: 'A spark, then a late one', ranged: 'fire', delay: 62, at: [1000, 2000], late: [1], dmg: [46, 76], pose: [['S', 'a:3'], ['H', 'a:3']] },
    meteor: { hero: 'mage', name: 'Meteor', kind: 'heavy', what: 'Burns through armour', bites: true, ranged: 'fire', big: 'meteor', delay: 104, at: [1000, 1500, 2000, 3600], late: [3], dmg: [70, 76, 92, 288], pose: [['S', 'a:3'], ['H', 'a:3'], ['S', 'a:3'], ['O', 'c:4']] },
    hearth: { hero: 'mage', name: 'Hearthlight', kind: 'special', what: 'Heals the whole party', heal: true, delay: 74, at: [1000, 1700, 2800], late: [2], dmg: [8, 11, 25], pose: [['G', 'heal:2'], ['G', 'heal:3'], ['G', 'heal:4']] },
    spark: { hero: 'mage', name: 'Spark', kind: 'quick', found: true, what: 'Each perfect press sets them on fire', ignite: 20, ranged: 'fire', delay: 60, at: [1250, 2450], late: [0, 1], dmg: [50, 68], pose: [['H', 'a:3'], ['S', 'a:3']] },
    flare: { hero: 'mage', name: 'Soul Flare', kind: 'heavy', found: true, what: 'Each perfect press gives back 1 Focus', refund: 1, bites: true, ranged: 'fire', delay: 101, at: [1000, 2000, 2500, 3700], late: [1, 3], dmg: [90, 110, 116, 222], pose: [['S', 'a:3'], ['H', 'a:3'], ['S', 'a:3'], ['O', 'a:3']] },
    rain: { hero: 'mage', name: 'Ember Rain', kind: 'special', found: true, what: 'Fire on every enemy', all: true, ranged: 'fire', delay: 86, at: [1000, 1500, 2700], late: [2], dmg: [58, 64, 120], pose: [['S', 'a:3'], ['H', 'a:3'], ['O', 'a:3']] },
    kindle: { hero: 'mage', name: 'Kindle', kind: 'special', found: true, what: 'Land it all: they burn hard on their next 3 turns', burn: 70, bites: true, ranged: 'fire', delay: 64, at: [1000, 2000], late: [1], dmg: [76, 116], pose: [['H', 'a:3'], ['O', 'a:3']] },
  },
  burnTurns: 3,

  // Relics: for the whole party, one of each. price in the shop is `gold.relic`. risk = also makes every press window tighter
  relics: {
    whet: { name: 'Whetstone', what: 'Perfect presses hit 30% harder', perfect: 0.3 },
    coal: { name: 'Ember Coal', what: 'Each hero\u2019s first full attack in a fight sets its target on fire', burn: 34 },
    thimble: { name: 'Iron Thimble', what: 'Every guard gives 1 more Focus', guardFocus: 1 },
    bell: { name: 'Duelist\u2019s Bell', what: 'Counter-attacks hit 60% harder', counter: 1.6 },
    thread: { name: 'Red Thread', what: 'Every kill heals the party by 6', killHeal: 6 },
    purse: { name: 'Full Purse', what: 'Fights pay half as much gold again', gold: 1.5 },
    vial: { name: 'Quicksilver Vial', what: 'Everyone starts each fight with 3 more Focus', startFocus: 3 },
    drum: { name: 'Marching Drum', what: 'Attacks of five presses or more hit 40% harder', long: 0.4 },
    key: { name: 'Warden\u2019s Key', what: 'Stunned enemies take double damage', stunned: 1 },
    feather: { name: 'Phoenix Feather', what: 'Once in this run, a hero who would fall stands up with 30% health', revive: 0.3 },
    glass: { name: 'Glass Needle', what: 'All attacks hit 45% harder, but every press window is a quarter tighter', all: 0.45, window: 0.75, risk: true },
    razor: { name: 'Razor Ring', what: 'Perfect presses hit twice as hard, but every press window is a fifth tighter', perfect: 1, window: 0.8, risk: true },
  },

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
    // heroes by how many there are; enemies by how many there are
    wide: { w: 1600, h: 900, size: 180, heroes: { 1: [[430, 560]], 2: [[545, 455], [360, 595]] }, foes: { 1: [[1160, 560]], 2: [[1060, 455], [1290, 600]], 3: [[1000, 425], [1190, 528], [1375, 622]], 4: [[1010, 372], [1290, 392], [1100, 630], [1400, 645]] }, big: { 1: [[1160, 590]], 2: [[1110, 560], [1385, 622]], 3: [[930, 425], [1165, 560], [1420, 622]] }, box: 118, zoom: 1.85, zoomFar: 1.62, zoomAll: 1.3, zoomFin: 1.62 },
    tall: { w: 900, h: 1600, size: 168, heroes: { 1: [[230, 780]], 2: [[255, 600], [215, 930]] }, foes: { 1: [[665, 760]], 2: [[640, 570], [675, 930]], 3: [[640, 480], [690, 755], [640, 1030]], 4: [[575, 425], [745, 590], [575, 765], [745, 935]] }, big: { 1: [[640, 800]], 2: [[640, 700], [700, 1020]], 3: [[590, 440], [650, 740], [755, 900]] }, box: 118, zoom: 1.72, zoomFar: 1.5, zoomAll: 1.12, zoomFin: 1.5 },
  },
  flow: { afterFullMs: 760, afterMissMs: 720, foeLeadMs: 220, foeAfterMs: 380, foeMoveMs: 720, counterMs: 170 },
  sound: { master: 0.6, music: 0.2, duck: 0.06 },
  calib: { key: 'act-timing-ms', old: 'party-timing-ms', maxMs: 200, taps: 10, gapMs: 1100 },

  // moves: dmg to one hero for each blow; at = when the later blows of a string land after the first; charge = spends a turn winding up for the next move;
  // all = hits every hero; ward = armour until its next turn. windMs = from the start of the swing to its first blow
  foes: {
    quick: { name: 'Quickshot', tag: 'Fast', sprite: 'hunter-pixel-red', hp: 290, delay: 50, size: 1, windMs: 900, ranged: 'arrow',
      loop: ['shot', 'shot', 'pair'], moves: { shot: { name: 'Arrow', dmg: 24 }, pair: { name: 'Two arrows', dmg: 19, at: [0, 420] } } },
    cut: { name: 'Cutpurse', tag: '3 stabs', sprite: 'rogue-pixel-red', hp: 310, delay: 66, size: 1, windMs: 1050,
      loop: ['string'], moves: { string: { name: 'Three stabs', dmg: 16, at: [0, 360, 720] } } },
    priest: { name: 'Mender', tag: 'Healer', sprite: 'priest-pixel-red', hp: 300, delay: 72, size: 1, windMs: 1150, ranged: 'light',
      loop: ['mend', 'smite'], moves: { mend: { name: 'Mends', heal: 110 }, smite: { name: 'Smite', dmg: 24 } } },
    hex: { name: 'Hexer', tag: 'Hits everyone', sprite: 'mage-pixel-red', hp: 300, delay: 64, size: 1, windMs: 1350, ranged: 'fire', late: true,
      loop: ['charge', 'nova', 'bolt'], moves: { bolt: { name: 'Hex bolt', dmg: 24 }, charge: { name: 'Winds up', charge: 'nova' }, nova: { name: 'Hexstorm', dmg: 50, all: true, big: true } } },
    iron: { name: 'Ironclad', tag: 'Armoured', sprite: 'paladin-pixel-red', hp: 480, delay: 76, armoured: true, size: 1.18, windMs: 1400, late: true,
      loop: ['charge', 'hammer', 'blow'], moves: { blow: { name: 'Hammer blow', dmg: 30 }, charge: { name: 'Winds up', charge: 'hammer' }, hammer: { name: 'Hammerfall', dmg: 72, big: true } } },
    captain: { name: 'The Gilded Captain', tag: 'Elite', sprite: 'paladin-pixel-red', hp: 1000, delay: 58, size: 1.6, windMs: 1250, big: true,
      loop: ['string', 'charge', 'hammer', 'ward'], moves: { string: { name: 'Three hammers', dmg: 23, at: [0, 520, 1040] }, charge: { name: 'Winds up', charge: 'hammer' }, hammer: { name: 'Gilded Fall', dmg: 82, big: true, late: true }, ward: { name: 'Raises shield', ward: true } } },
    boss: { name: 'The Red Warden', tag: 'Boss', sprite: 'knight-drawn-pixel-red', hp: 2200, delay: 50, size: 1.75, windMs: 1200, big: true, boss: true,
      loop: ['string', 'charge', 'sweep', 'slash', 'ward', 'string', 'charge', 'sweep'], moves: { slash: { name: 'Greatsword', dmg: 36, late: true }, string: { name: 'Four cuts', dmg: 20, at: [0, 400, 800, 1400] }, ward: { name: 'Raises shield', ward: true }, charge: { name: 'Winds up', charge: 'sweep' }, sweep: { name: 'Red Sweep', dmg: 62, all: true, big: true, late: true } } },
    dummy: { name: 'Sparring partner', tag: '', sprite: 'knight-drawn-pixel-red', hp: 99999, delay: 100, size: 1.05, windMs: 1000, dummy: true, loop: ['idle'], moves: { idle: { name: 'Waits' } } },
  },

  // ---- the run
  map: {
    // each layer: the stops it can hold. A list inside means "one of these". Six fights on every road
    layers: [['fight', 'fight'], ['event', ['chest', 'shop'], 'event'], ['fight', 'fight', 'fight'], ['camp', 'shop'], ['join'], ['fight', 'fight', 'fight'], ['chest', 'event', 'shop'], ['elite', 'fight'], ['event', 'shop', 'chest'], ['fight', 'fight'], ['camp'], ['boss']],
    names: { fight: 'Fight', elite: 'Elite', boss: 'Boss', shop: 'Shop', camp: 'Campfire', event: 'Event', chest: 'Chest', join: 'A friend waits' },
    what: { fight: 'Pays gold', elite: 'Hard. Pays an attack, a Relic and gold', boss: 'The end of the act', shop: 'Attacks, Relics, healing', camp: 'Rest, or train an attack', event: 'Something on the road', chest: 'Take one of three', join: 'A second hero joins you' },
  },
  // which enemies, by layer (0 is the first). hp and dmg multiply the enemy's own numbers; pace multiplies the time between its turns (lower = it acts sooner). Never raise danger with health
  fights: {
    0: { sets: [['quick', 'priest'], ['cut', 'quick'], ['hex', 'priest']], hp: 0.85, dmg: 0.5, pace: 1, gold: 34, bg: 'backdrops/1b-ground.webp' },
    2: { sets: [['cut', 'hex'], ['iron', 'quick'], ['cut', 'cut'], ['quick', 'hex']], hp: 0.85, dmg: 0.52, pace: 1, gold: 38, bg: 'backdrops/1a-ground.webp' },
    5: { sets: [['iron', 'priest', 'quick'], ['cut', 'hex', 'quick'], ['cut', 'priest', 'cut'], ['hex', 'iron', 'cut']], hp: 1, dmg: 0.72, pace: 0.8, gold: 42, bg: 'backdrops/2a-ground.webp' },
    7: { sets: [['iron', 'cut', 'hex', 'quick'], ['cut', 'quick', 'cut', 'priest'], ['hex', 'quick', 'iron', 'priest']], hp: 1, dmg: 0.75, pace: 0.82, gold: 46, bg: 'backdrops/2b-ground.webp', elite: { set: ['captain', 'quick', 'priest'], hp: 1, dmg: 0.83, pace: 0.8, gold: 60, bg: 'rhythm/shrine.webp' } },
    9: { sets: [['iron', 'hex', 'cut', 'quick'], ['hex', 'quick', 'hex', 'cut'], ['iron', 'quick', 'iron', 'priest'], ['cut', 'hex', 'cut', 'quick']], hp: 1, dmg: 0.78, pace: 0.78, gold: 50, bg: 'rhythm/shrine.webp' },
    11: { sets: [['quick', 'boss', 'priest']], hp: 1, dmg: 1.3, pace: 0.72, gold: 0, bg: 'rhythm/crypt.webp' },
  },
  gold: { start: 30, attack: 55, relic: 70, heal: 30, healBy: 0.35 },
  rest: 0.5,            // a campfire rest gives back this share of full health
  reviveAt: 0.3,        // a fallen hero whose friend wins gets up with this much
  joinHeal: 0.35,       // and everyone catches their breath when the friend joins
  chestHeal: 0.2,
  // events: each choice is [button, what it does, effects]. hp is a share of full health for everyone; attack = pick one of two; relic = a random one; risk = a random risky one; rank = one more rank on an attack you use
  events: {
    master: { name: 'The old swordmaster', text: 'A grey fighter sits on a wall, tapping a rhythm on the stone. \u201cI can teach you one. It will hurt.\u201d', choices: [['Take the lesson', 'Learn one of two attacks. Lose 15% health', { attack: 2, hp: -0.15 }], ['Ask for a drink instead', 'Get back 20% health', { hp: 0.2 }]] },
    shrine: { name: 'The blood shrine', text: 'A bowl, a blade, and a niche with something shining in it.', choices: [['Give blood', 'Lose 25% health. Gain a Relic', { hp: -0.25, relic: 1 }], ['Take the coins in the bowl', 'Gain 45 gold', { gold: 45 }], ['Walk on', 'Nothing happens', {}]] },
    trader: { name: 'The robbed trader', text: 'A trader stands by an empty cart. One locked box is left.', choices: [['Buy the box for 40 gold', 'Gain a Relic', { gold: -40, relic: 1 }], ['Help push the cart', 'Lose 10% health. Gain 40 gold', { hp: -0.1, gold: 40 }]] },
    drill: { name: 'The empty drill yard', text: 'Straw figures, worn posts, and nobody watching.', choices: [['Drill until your hands ache', 'One attack you use gains a rank. Lose 12% health', { rank: 1, hp: -0.12 }], ['Sleep in the hay', 'Get back 25% health', { hp: 0.25 }]] },
    cursed: { name: 'The singing blade', text: 'It hums when you reach for it. It would make you stronger. It would also make you careful.', choices: [['Take it', 'Gain a risky Relic: more power, tighter press windows', { risk: 1 }], ['Sell it to a passer-by', 'Gain 55 gold', { gold: 55 }]] },
    players: { name: 'The travelling players', text: 'Drums, a stage on a wagon, and a dancer who fights better than most soldiers.', choices: [['Pay 25 gold for a lesson', 'Learn one of two attacks', { gold: -25, attack: 2 }], ['Join the dance', 'Get back 15% health and find 20 gold', { hp: 0.15, gold: 20 }]] },
  },
};
