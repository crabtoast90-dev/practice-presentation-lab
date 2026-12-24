// Every attack and finisher of the six heroes. Times are milliseconds from the start; damage is per press.
// slot does not matter any more: kind only says how it is paid. quick = builds Focus, heavy = costs most, special = costs less.
// hold = presses you hold down and let go of on the beat (the hunter's bow). late = the box hangs, then snaps shut.
// Rules an attack may carry:
//   bites ignores armour | all hits everyone | stun | execute (x under half health) | again | burn | rally (Focus for all) | crit (x on perfect)
//   crack (perfect breaks armour) | spread (share to the others) | block (n blows) | refund (Focus per perfect) | heal | ignite (fire per perfect)
//   slow (enemy turns come later) | pay (adds Payback) | grow (stronger each time it lands in full, this fight) | encore (last blow strikes n more times)
//   haste (own next turn sooner) | bounty (gold for a kill) | killAgain | embers (extra) | emberx (embers count x) | mark (extra marks per perfect)
//   perMark (extra strength per mark) | embolden (everyone's next attack) | leech (share healed) | mercy (share healed to all) | gift (heals the others)
//   healWeak (heals the weakest, each press) | blessx (blessing x) | low (x while he is under half health)
// fx = the effect on the last blow, fxe = on every blow. pose = [wind-up, hit drawing] per press
export const FINISHERS = {
  knight: { name: 'Dawnfall', kind: 'finisher', bites: true, delay: 110, fx: 'sword', at: [1700, 2320, 2940, 3560, 4180, 5420], dmg: [80, 80, 88, 88, 102, 338], pose: [['fin:3', 'fin:5'], ['fin:5', 'fin:6'], ['fin:4', 'fin:7'], ['fin:6', 'fin:5'], ['fin:5', 'fin:6'], ['fin:10', 'fin:12']], open: ['fin:0', 'fin:1', 'fin:2'], leap: ['fin:8', 'fin:9', 'fin:10', 'fin:11'], end: ['fin:13', 'fin:14', 'fin:15'] },
  rogue: { name: 'Hundred Cuts', kind: 'finisher', bites: true, delay: 100, fx: 'shadow', at: [1600, 1900, 2200, 2500, 2930, 3230, 3530, 4460], dmg: [54, 54, 58, 58, 64, 64, 74, 304], pose: [['fin:3', 'fin:4'], ['fin:4', 'fin:5'], ['fin:5', 'fin:6'], ['fin:6', 'fin:7'], ['fin:3', 'fin:4'], ['fin:4', 'fin:5'], ['fin:5', 'fin:7'], ['fin:10', 'fin:11']], open: ['fin:0', 'fin:1', 'fin:2'], leap: ['fin:7', 'fin:8', 'fin:9', 'fin:10'], end: ['fin:12', 'fin:13', 'fin:14', 'fin:15'] },
  mage: { name: 'Falling Sun', kind: 'finisher', bites: true, all: true, ranged: 'fire', big: 'meteor', delay: 115, fx: 'phoenix', at: [1700, 2200, 2700, 3200, 5300], late: [4], dmg: [54, 54, 62, 62, 244], pose: [['fin:3', 'fin:4'], ['fin:3', 'fin:5'], ['fin:3', 'fin:6'], ['fin:6', 'fin:4'], ['fin:11', 'fin:12']], open: ['fin:0', 'fin:1', 'fin:2'], leap: ['fin:7', 'fin:8', 'fin:9', 'fin:10', 'fin:11'], end: ['fin:13', 'fin:14', 'fin:15'] },
  hunter: { name: 'The Last Wolf', kind: 'finisher', bites: true, ranged: 'arrow', delay: 110, fx: 'wolf', at: [1700, 2450, 3200, 5000], hold: [0, 1, 2, 3], dmg: [110, 120, 140, 430], pose: [['fin:3', 'fin:4'], ['fin:5', 'fin:6'], ['fin:3', 'fin:7'], ['fin:11', 'fin:12']], open: ['fin:0', 'fin:1', 'fin:2'], leap: ['fin:8', 'fin:9', 'fin:10', 'fin:11'], end: ['fin:13', 'fin:14', 'fin:15'] },
  paladin: { name: 'Oathbreaker', kind: 'finisher', bites: true, delay: 118, fx: 'comet', at: [1700, 2020, 2900, 3220, 5000], dmg: [90, 120, 100, 140, 380], pose: [['fin:3', 'fin:5'], ['fin:5', 'fin:6'], ['fin:3', 'fin:5'], ['fin:6', 'fin:7'], ['fin:10', 'fin:12']], open: ['fin:0', 'fin:1', 'fin:2'], leap: ['fin:8', 'fin:9', 'fin:10', 'fin:11'], end: ['fin:13', 'fin:14', 'fin:15'] },
  priest: { name: 'Second Sunrise', kind: 'finisher', bites: true, all: true, ranged: 'light', delay: 112, fx: 'wings', mercy: 0.12, at: [1700, 2150, 2600, 3400, 3850, 5200], dmg: [46, 46, 54, 54, 62, 230], pose: [['fin:3', 'fin:4'], ['fin:3', 'fin:5'], ['fin:3', 'fin:6'], ['fin:6', 'fin:4'], ['fin:3', 'fin:5'], ['fin:11', 'fin:12']], open: ['fin:0', 'fin:1', 'fin:2'], leap: ['fin:7', 'fin:8', 'fin:9', 'fin:10', 'fin:11'], end: ['fin:13', 'fin:14', 'fin:15'] },
};
const K = { L: ['L', 'heavy:1'], C: ['C', 'heavy:3'], A: ['L', 'a:3'], O: ['O', 'heavy:6'], S: ['S', 'b:3'], F: ['S', 'fin:7'] };
const R = { a: ['R', 'a:3'], r: ['R', 'heavy:1'], l: ['L', 'heavy:2'], s: ['L', 'heavy:3'], u: ['R', 'heavy:4'], b: ['B', 'heavy:7'], k: ['K', 'b:3'], j: ['K', 'b:4'] };
const M = { s: ['S', 'a:3'], h: ['H', 'a:3'], o: ['O', 'a:3'], O: ['O', 'c:4'] };
const H = { d: ['D', 'heavy:0'], u: ['U', 'heavy:2'], k: ['K', 'heavy:3'], g: ['G', 'heavy:4'], j: ['D', 'heavy:5'], b: ['D', 'heavy:6'], h: ['U', 'heavy:7'], t: ['K', 'heavy:0'] };
const P = { l: ['L', 'heavy:0'], o: ['O', 'heavy:2'], s: ['S', 'heavy:4'], j: ['L', 'heavy:5'], f: ['F', 'heavy:7'], r: ['F', 'heavy:6'] };
const I = { t: ['S', 'heavy:0'], d: ['O', 'heavy:2'], h: ['H', 'heavy:3'], g: ['F', 'heavy:4'], a: ['F', 'heavy:5'], u: ['O', 'heavy:7'] };
export const ATTACKS = {
  // ---- Aldric: even beats
  twin: { hero: 'knight', name: 'Twin Cut', kind: 'quick', what: 'Two steady cuts', delay: 60, at: [1000, 1620], dmg: [56, 68], pose: [K.L, K.C] },
  split: { hero: 'knight', name: 'Shieldsplitter', kind: 'heavy', what: 'Cuts through armour', bites: true, delay: 101, fx: 'slash', at: [1000, 1620, 2240, 2860], dmg: [80, 92, 114, 172], pose: [K.L, K.C, K.A, K.O] },
  bash: { hero: 'knight', name: 'Shield Bash', kind: 'special', what: 'Land it all: they lose their next turn', bites: true, stun: true, delay: 80, fx: 'shield', at: [1000, 1620, 2240], dmg: [50, 60, 90], pose: [K.S, K.S, K.F] },
  ring: { hero: 'knight', name: 'Ringing Blow', kind: 'quick', found: true, what: 'A perfect press breaks armour: they take 25% more all fight', crack: true, delay: 62, fx: 'shatter', at: [1000, 2240], dmg: [58, 78], pose: [K.L, K.O] },
  march: { hero: 'knight', name: 'Long March', kind: 'heavy', found: true, what: 'Six even blows, each stronger than the last', bites: true, delay: 110, fx: 'slash', at: [1000, 1620, 2240, 2860, 3480, 4100], dmg: [46, 64, 86, 116, 154, 202], pose: [K.L, K.C, K.L, K.C, K.A, K.O] },
  bulwark: { hero: 'knight', name: 'Bulwark Blow', kind: 'heavy', found: true, what: 'Land it all: the next blow on the party is blocked', bites: true, block: 1, delay: 90, fx: 'shield', fxSelf: true, at: [1000, 1620, 2860], dmg: [92, 108, 188], pose: [K.S, K.L, K.O] },
  banner: { hero: 'knight', name: 'Banner Call', kind: 'special', found: true, what: 'Land it all: everyone gains 1 Focus', rally: 1, delay: 72, fx: 'banner', fxSelf: true, at: [1000, 1620, 2240], dmg: [68, 80, 104], pose: [K.L, K.C, K.O] },
  clap: { hero: 'knight', name: 'Thunderclap', kind: 'special', found: true, what: 'Hits every enemy. Land it all: their next turns come later', all: true, slow: 20, delay: 84, fx: 'thunder', at: [1000, 1620, 2240], dmg: [44, 52, 78], pose: [K.S, K.S, K.O] },
  answer: { hero: 'knight', name: 'Answering Cut', kind: 'quick', found: true, what: 'Land it all: his shield stores 70 Payback', pay: 70, delay: 58, at: [1000, 1620], dmg: [54, 64], pose: [K.S, K.C] },
  king: { hero: 'knight', name: 'Kingfall', kind: 'heavy', found: true, what: 'Every time you land it all, it hits 30% harder for the rest of the fight', bites: true, grow: 0.3, delay: 96, fx: 'sword', at: [1000, 1620, 2240, 3480], dmg: [74, 86, 104, 176], pose: [K.C, K.L, K.C, K.O] },

  // ---- Wren: rapid, almost a roll
  fangs: { hero: 'rogue', name: 'Twin Fangs', kind: 'quick', what: 'Two fast stabs', delay: 50, at: [1000, 1310], dmg: [46, 56], pose: [R.a, R.l] },
  flurry: { hero: 'rogue', name: 'Flurry', kind: 'heavy', what: 'Cuts through armour', bites: true, delay: 90, fx: 'stab', at: [1000, 1300, 1600, 2050, 2350], dmg: [62, 68, 72, 84, 146], pose: [R.r, R.l, R.u, R.s, R.b] },
  knives: { hero: 'rogue', name: 'Fan of Knives', kind: 'special', what: 'Hits every enemy', all: true, ranged: 'knife', delay: 78, fx: 'stab', at: [1000, 1290, 1580], dmg: [48, 52, 72], pose: [R.k, R.j, R.k] },
  needle: { hero: 'rogue', name: 'Needle', kind: 'quick', found: true, what: 'A perfect press is a critical hit: double damage', crit: 2, delay: 54, at: [1000, 1450], dmg: [48, 62], pose: [R.a, R.s] },
  dance: { hero: 'rogue', name: 'Splinter Dance', kind: 'heavy', found: true, what: 'Land it all: half the damage also hits every other enemy', bites: true, spread: 0.5, delay: 88, fx: 'blades', at: [1000, 1290, 1840, 2130, 2680], dmg: [68, 76, 84, 94, 156], pose: [R.r, R.l, R.s, R.u, R.b] },
  cut: { hero: 'rogue', name: 'Cutthroat', kind: 'special', found: true, what: 'Double damage to an enemy under half health', execute: 2, bites: true, delay: 74, fx: 'slash', at: [1000, 1290, 1850], dmg: [68, 76, 116], pose: [R.r, R.l, R.b] },
  step: { hero: 'rogue', name: 'Shadowstep', kind: 'special', found: true, what: 'Land it all: she acts again at once (once a turn)', again: true, delay: 58, fx: 'smoke', at: [1000, 1290, 1580, 1870], dmg: [50, 56, 62, 88], pose: [R.r, R.l, R.s, R.u] },
  vanish: { hero: 'rogue', name: 'Silent Cut', kind: 'quick', found: true, what: 'Land it all: her next turn comes twice as soon', haste: 0.5, delay: 56, fx: 'smoke', at: [1000, 1310, 1620], dmg: [30, 34, 44], pose: [R.a, R.s, R.u] },
  bounty: { hero: 'rogue', name: 'Bounty Cut', kind: 'special', found: true, what: 'If it kills: gain 10 gold and she gets 2 Focus back', bounty: 10, bites: true, delay: 72, fx: 'coins', at: [1000, 1300, 1600], dmg: [84, 92, 130], pose: [R.r, R.s, R.b] },
  storm: { hero: 'rogue', name: 'Blade Storm', kind: 'heavy', found: true, what: 'Land it all: the last cut strikes three more times', encore: 3, bites: true, delay: 96, fx: 'shadow', at: [1000, 1300, 1600, 1900, 2350, 2650, 2950], dmg: [46, 50, 54, 58, 62, 68, 96], pose: [R.r, R.l, R.u, R.s, R.r, R.l, R.b] },

  // ---- Odile: pauses, then a late hit
  ember: { hero: 'mage', name: 'Ember', kind: 'quick', what: 'A spark, then a late one', ranged: 'fire', delay: 62, at: [1000, 2000], late: [1], dmg: [50, 82], pose: [M.s, M.h] },
  meteor: { hero: 'mage', name: 'Meteor', kind: 'heavy', what: 'Burns through armour', bites: true, ranged: 'fire', big: 'meteor', delay: 104, fx: 'meteor', at: [1000, 1500, 2000, 3600], late: [3], dmg: [70, 76, 92, 288], pose: [M.s, M.h, M.s, M.O] },
  hearth: { hero: 'mage', name: 'Hearthlight', kind: 'special', what: 'Heals the whole party', heal: true, delay: 74, fx: 'heal', at: [1000, 1700, 2800], late: [2], dmg: [8, 11, 25], pose: [['G', 'heal:2'], ['G', 'heal:3'], ['G', 'heal:4']] },
  spark: { hero: 'mage', name: 'Spark', kind: 'quick', found: true, what: 'Each perfect press sets them on fire', ignite: 20, ranged: 'fire', delay: 60, at: [1250, 2450], late: [0, 1], dmg: [52, 72], pose: [M.h, M.s] },
  flare: { hero: 'mage', name: 'Soul Flare', kind: 'heavy', found: true, what: 'Each perfect press gives back 1 Focus', refund: 1, bites: true, ranged: 'fire', delay: 101, fx: 'soulfire', at: [1000, 2000, 2500, 3700], late: [1, 3], dmg: [90, 110, 116, 222], pose: [M.s, M.h, M.s, M.o] },
  rain: { hero: 'mage', name: 'Ember Rain', kind: 'special', found: true, what: 'Fire on every enemy', all: true, ranged: 'fire', delay: 86, fx: 'firerain', at: [1000, 1500, 2700], late: [2], dmg: [58, 64, 120], pose: [M.s, M.h, M.o] },
  kindle: { hero: 'mage', name: 'Kindle', kind: 'special', found: true, what: 'Land it all: they burn hard on their next 3 turns', burn: 70, bites: true, ranged: 'fire', delay: 64, fx: 'pillar', at: [1000, 2000], late: [1], dmg: [76, 116], pose: [M.h, M.o] },
  frost: { hero: 'mage', name: 'Frostfall', kind: 'special', found: true, what: 'Land it all: they freeze and lose their next turn', bites: true, stun: true, ranged: 'ice', delay: 78, fx: 'ice', at: [1000, 1500, 2700], late: [2], dmg: [54, 60, 118], pose: [M.h, M.s, M.o] },
  wick: { hero: 'mage', name: 'Candle Flick', kind: 'quick', found: true, what: 'Each late press leaves two embers', embers: 1, ranged: 'fire', delay: 58, at: [1250], late: [0], dmg: [96], pose: [M.h] },
  suns: { hero: 'mage', name: 'Twin Suns', kind: 'heavy', found: true, what: 'Embers count double for it', emberx: 2, bites: true, ranged: 'fire', big: 'meteor', delay: 106, fx: 'phoenix', at: [1300, 3000], late: [0, 1], dmg: [170, 262], pose: [M.h, M.O] },

  // ---- Fenn: hold, then let go
  loose: { hero: 'hunter', name: 'Loose', kind: 'quick', what: 'Draw, then let go. Twice', ranged: 'arrow', delay: 60, at: [1250, 2150], hold: [0, 1], dmg: [58, 74], pose: [H.d, H.b] },
  pierce: { hero: 'hunter', name: 'Piercing Shot', kind: 'heavy', what: 'Goes through armour', bites: true, ranged: 'arrow', delay: 102, fx: 'bluespear', at: [1250, 2050, 3350], hold: [0, 1, 2], dmg: [104, 122, 246], pose: [H.d, H.t, H.g] },
  volley: { hero: 'hunter', name: 'Volley', kind: 'special', what: 'Arrows on every enemy', all: true, ranged: 'arrow', delay: 82, fx: 'arrows', at: [1250, 1750, 2250], hold: [0], dmg: [62, 54, 72], pose: [H.k, H.u, H.u] },
  pin: { hero: 'hunter', name: 'Pinning Shot', kind: 'quick', found: true, what: 'A perfect release leaves two more marks', mark: 2, ranged: 'arrow', delay: 60, at: [1500], hold: [0], dmg: [124], pose: [H.d] },
  wolf: { hero: 'hunter', name: 'Wolf at the Throat', kind: 'heavy', found: true, what: '15% stronger for every mark on them', perMark: 0.15, bites: true, ranged: 'arrow', delay: 104, fx: 'wolf', at: [1250, 2050, 3700], hold: [0, 1, 2], dmg: [84, 96, 240], pose: [H.d, H.b, H.g] },
  black: { hero: 'hunter', name: 'Black Rain', kind: 'heavy', found: true, what: 'A storm of arrows on every enemy', all: true, bites: true, ranged: 'arrow', delay: 106, fx: 'arrows', at: [1300, 1800, 2300, 3500], hold: [0, 3], dmg: [58, 62, 66, 134], pose: [H.u, H.u, H.u, H.g] },
  snare: { hero: 'hunter', name: 'Snare Shot', kind: 'special', found: true, what: 'Land it all: they lose their next turn', bites: true, stun: true, ranged: 'arrow', delay: 78, fx: 'snare', at: [1250, 2250], hold: [0, 1], dmg: [96, 118], pose: [H.k, H.d] },
  howl: { hero: 'hunter', name: 'Howl', kind: 'special', found: true, what: 'Land it all: everyone\u2019s next attack hits 40% harder', embolden: 0.4, ranged: 'arrow', delay: 66, fx: 'howl', fxSelf: true, at: [1250, 1750, 2750], hold: [0, 2], dmg: [56, 56, 86], pose: [H.d, H.t, H.h] },
  last: { hero: 'hunter', name: 'Mercy Arrow', kind: 'special', found: true, what: 'Double damage to an enemy under half health', execute: 2, bites: true, ranged: 'arrow', delay: 76, fx: 'bluespear', at: [1900], hold: [0], dmg: [262], pose: [H.g] },
  chase: { hero: 'hunter', name: 'Running Shot', kind: 'quick', found: true, what: 'If it kills, he acts again at once', killAgain: true, ranged: 'arrow', delay: 58, at: [1250, 1800], hold: [0], dmg: [58, 70], pose: [H.j, H.b] },

  // ---- Bram: da-DUM, like a heartbeat
  knock: { hero: 'paladin', name: 'Hammer Beat', kind: 'quick', what: 'Two blows, close together', delay: 62, at: [1000, 1340], dmg: [48, 84], pose: [P.l, P.o] },
  judge: { hero: 'paladin', name: 'Judgement', kind: 'heavy', what: 'Crushes through armour', bites: true, delay: 104, fx: 'goldbolt', at: [1000, 1340, 2300, 2640], dmg: [78, 134, 92, 194], pose: [P.l, P.o, P.s, P.o] },
  ground: { hero: 'paladin', name: 'Groundbreaker', kind: 'special', what: 'Hits every enemy', all: true, delay: 86, fx: 'quake', at: [1000, 1340, 2500], dmg: [48, 64, 98], pose: [P.l, P.s, P.o] },
  leech: { hero: 'paladin', name: 'Blood Price', kind: 'heavy', found: true, what: 'Heals him for a tenth of the damage it does', leech: 0.1, bites: true, delay: 100, fx: 'blood', at: [1000, 1340, 2300, 2640], dmg: [76, 124, 90, 176], pose: [P.s, P.l, P.s, P.f] },
  brand: { hero: 'paladin', name: 'Brand', kind: 'quick', found: true, what: 'Each perfect press sets them on fire', ignite: 20, delay: 62, fx: 'pillar', at: [1000, 1340], dmg: [48, 78], pose: [P.l, P.f] },
  gift: { hero: 'paladin', name: 'Martyr\u2019s Gift', kind: 'special', found: true, what: 'Land it all: heals the others for twice what it cost him', gift: 2, delay: 66, fx: 'holy', at: [1000, 1340, 2300], dmg: [66, 90, 116], pose: [P.j, P.l, P.r] },
  stand: { hero: 'paladin', name: 'Last Stand', kind: 'heavy', found: true, what: 'Double damage while he is under half health', low: 2, bites: true, delay: 106, fx: 'redbolt', at: [1000, 1340, 2700, 3040], dmg: [72, 120, 88, 190], pose: [P.l, P.o, P.s, P.f] },
  temper: { hero: 'paladin', name: 'Tempering Blow', kind: 'quick', found: true, what: 'Every time you land it all, it hits 25% harder for the rest of the fight', grow: 0.25, delay: 64, at: [1000, 1340], dmg: [48, 82], pose: [P.j, P.o] },
  shatter: { hero: 'paladin', name: 'Shatter', kind: 'special', found: true, what: 'A perfect press breaks armour: they take 25% more all fight', crack: true, bites: true, delay: 78, fx: 'shatter', at: [1000, 1340, 2300], dmg: [66, 90, 122], pose: [P.l, P.s, P.o] },
  star: { hero: 'paladin', name: 'Falling Star', kind: 'heavy', found: true, what: 'Three heartbeats, each stronger than the last', bites: true, delay: 114, fx: 'comet', at: [1000, 1340, 2240, 2580, 3480, 3820], dmg: [50, 80, 74, 122, 108, 228], pose: [P.l, P.o, P.s, P.l, P.s, P.f] },

  // ---- Isolde: a slow waltz, one two three
  chime: { hero: 'priest', name: 'Chime', kind: 'quick', what: 'Each press heals the weakest hero by 4', healWeak: 4, ranged: 'light', delay: 62, at: [1000, 1450, 1900], dmg: [36, 38, 46], pose: [I.t, I.h, I.t] },
  lance: { hero: 'priest', name: 'Sun Lance', kind: 'heavy', what: 'Burns through armour', bites: true, ranged: 'light', delay: 100, fx: 'spear', at: [1000, 1450, 1900, 2800], dmg: [82, 88, 100, 184], pose: [I.t, I.h, I.t, I.u] },
  hymn: { hero: 'priest', name: 'Hymn', kind: 'special', what: 'Heals the whole party', heal: true, delay: 72, fx: 'heal', at: [1000, 1450, 1900], dmg: [11, 13, 20], pose: [I.g, I.a, I.a] },
  bells: { hero: 'priest', name: 'Three Bells', kind: 'special', found: true, what: 'Light on every enemy', all: true, ranged: 'light', delay: 80, fx: 'bell', at: [1000, 1450, 1900], dmg: [54, 58, 80], pose: [I.t, I.h, I.u] },
  verdict: { hero: 'priest', name: 'Verdict', kind: 'heavy', found: true, what: 'Two waltzes of light on every enemy', all: true, bites: true, ranged: 'light', delay: 106, fx: 'wings', at: [1000, 1450, 1900, 2800, 3250, 3700], dmg: [36, 38, 42, 50, 56, 98], pose: [I.t, I.h, I.t, I.h, I.t, I.u] },
  grace: { hero: 'priest', name: 'Grace Note', kind: 'quick', found: true, what: 'Land it all: a random friend gains 1 Focus', lend: 1, ranged: 'light', delay: 58, at: [1000, 1450, 1900], dmg: [34, 36, 44], pose: [I.h, I.t, I.h] },
  aegis: { hero: 'priest', name: 'Aegis', kind: 'special', found: true, what: 'Heals a little. Land it all: the next two blows are blocked', heal: true, block: 2, delay: 70, fx: 'shield', at: [1000, 1450, 2350], dmg: [5, 6, 9], pose: [I.g, I.a, I.g] },
  dawn: { hero: 'priest', name: 'Dawnsong', kind: 'special', found: true, what: 'The blessing it leaves is twice as strong', blessx: 2, ranged: 'light', delay: 60, fx: 'seal', at: [1000, 1450, 1900], dmg: [60, 66, 86], pose: [I.h, I.t, I.a] },
  psalm: { hero: 'priest', name: 'Long Psalm', kind: 'heavy', found: true, what: 'Six blows of light, each stronger than the last', bites: true, ranged: 'light', delay: 110, fx: 'holy', at: [1000, 1450, 1900, 2800, 3250, 3700], dmg: [44, 58, 78, 104, 138, 196], pose: [I.t, I.h, I.t, I.h, I.d, I.u] },
  mercy: { hero: 'priest', name: 'Mercy', kind: 'heavy', found: true, what: 'Heals everyone for a tenth of the damage it does', mercy: 0.1, bites: true, ranged: 'light', delay: 98, fx: 'heal', at: [1000, 1450, 1900, 2800], dmg: [70, 76, 88, 156], pose: [I.h, I.t, I.h, I.a] },
};
