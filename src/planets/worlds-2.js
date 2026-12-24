// The second star map (planets-2.html): seven common worlds, one spare clip each, no music drop. Same fields as worlds.js; a clip's snd names the sound it borrows.
export const MAP_2 = { key: 'planets.two', title: 'The Near Reach', lanes: [['twochain', 'twosplit'], ['twosplit', 'twolight'], ['twolight', 'twogate'], ['twosplit', 'twoash'], ['twoash', 'twolamp'], ['twolamp', 'tworift'], ['twogate', 'tworift'], ['twoash', 'twolight']] };
const RING = { in: 1.55, out: 2.55, a: '#e6cfb6', b: '#a48f86', dense: .85 };
export const WORLDS_2 = [
  {
    id: 'twochain', rarity: 'common', type: 'Furnace world', name: 'Kiln', amb: 'fire', map: [.14, .36], tall: [.27, .19], lightAt: 88,
    teaser: 'Forty heat sources. All in one line.',
    traits: [['Volcano Chain', 'Forges here never need fuel.'], ['Black Glass', 'Armour made here is half the weight.']],
    clips: [{ src: 'two-chain', snd: 'cinder-1', trait: 0 }],
    globe: { seed: 104, freq: 1.5, warp: 1.4, mount: .9, rift: .55, c: ['#140d0b', '#2b1a14', '#4a2c20', '#6e4430', '#93664a'], crack: 1, crackFreq: 1.7, glow: '#ff5a10', glowDay: .6, glowNight: 1.4, flicker: 1, vary: .6, bump: .36, cloud: .26, cloudFreq: 1.5, cloudC: '#7a5648', cloudOn: .8, streak: 1.6, air: '#e0704a', airAbs: '#0a2030', airTop: .06, airDense: .5, airMie: 1.6, sun: '#ffd9b8', moons: [[.12, 5.2, '#8f6f62', 2.4, .3]], yaw: 1.4 },
  },
  {
    id: 'twosplit', rarity: 'common', type: 'Tide-split world', name: 'Sunder', amb: 'wind', map: [.32, .68], tall: [.73, .30],
    teaser: 'The sea level here is two different numbers.',
    traits: [['Parted Sea', 'Twice a day the sea floor lies open. Mine it dry.'], ['High Water', 'No fleet can land here at full tide.']],
    clips: [{ src: 'two-split', snd: 'vesper-2', trait: 0 }],
    globe: { seed: 118, freq: 1.3, warp: 1.2, mount: .8, sea: .58, c: ['#5b4a52', '#5a4650', '#7d6468', '#ab938c', '#e6dacf'], deep: '#1a1f52', shallow: '#4a78a8', cap: 1.2, vary: .5, bump: .3, trench: [.35, .3, .85, .55], cloud: .42, cloudFreq: 1.6, cloudC: '#fff0e4', storms: [[-.6, .4, .69, .2]], air: '#9a7cff', airTop: .07, airDense: 1.1, airMie: 1.4, sun: '#ffe6d2', ring: { ...RING, seed: 5 }, moons: [[.09, 5.4, '#b7a6a8', 2.5, .4]], tilt: .4, yaw: .5, spin: .009 },
  },
  {
    id: 'twolight', rarity: 'common', type: 'Polar light world', name: 'Vigil', amb: 'ice', map: [.47, .27], tall: [.27, .41],
    teaser: 'No sun behind it. Yet it is lit.',
    traits: [['Skyfire Canyon', 'Its light hides one fleet from every scanner.'], ['Black River', 'Water that never freezes. Cities grow here in the dark.']],
    clips: [{ src: 'two-light', snd: 'boreas-2', trait: 0 }],
    globe: { seed: 131, freq: 1.8, warp: 1.3, mount: .75, rift: .9, sea: .36, c: ['#5d7d92', '#86a8bb', '#b4ced9', '#d6e5ec', '#f2f8fb'], deep: '#051a2b', shallow: '#1d5f78', vary: .5, bump: .38, gloss: .5, cloud: .24, cloudFreq: 1.8, swirl: .8, cloudC: '#e4eef6', cloudOn: .7, air: '#4f93ff', airTop: .06, airDense: 1, sun: '#e9f0ff', aurora: '#3dffb0', moons: [[.08, 4.6, '#a9b4bd', 2.6, .3]], yaw: 2.4, tilt: .5 },
  },
  {
    id: 'twoash', rarity: 'common', type: 'Ash storm world', name: 'Cindral', amb: 'fire', map: [.56, .74], tall: [.73, .52], lightAt: 84,
    teaser: 'Radio noise. Loud, and very close together.',
    traits: [['Lightning Lake', 'Power for this whole system, free.'], ['Ash Veil', 'Enemies cannot see what you build here.']],
    clips: [{ src: 'two-ash', snd: 'cinder-2', trait: 0 }],
    globe: { seed: 142, freq: 2, warp: 1, mount: .5, rift: .4, c: ['#0c0a0b', '#181416', '#262024', '#3a3034', '#554649'], crack: 1, crackFreq: 3.2, glow: '#ff3a0a', glowDay: .6, glowNight: 1.5, flicker: 1, vary: .4, bump: .3, cloud: .52, cloudFreq: 1.5, cloudC: '#3f3338', cloudOn: .95, streak: .8, swirl: 1.2, storms: [[.3, .25, .9, .32], [-.6, -.3, .7, .24]], flash: 1.6, air: '#a04a4a', airAbs: '#0a2030', airTop: .07, airDense: .5, airMie: 1.6, sun: '#ffd0b0', moons: [], yaw: 3 },
  },
  {
    id: 'twolamp', rarity: 'common', type: 'Glowing sea world', name: 'Lumen', amb: 'legend', map: [.72, .57], tall: [.27, .63], lightAt: 104,
    teaser: 'Brighter at night than it is by day.',
    traits: [['Lamplit Sea', 'Farms here work through the night.'], ['Deep Swell', 'Ships built here launch a turn sooner.']],
    clips: [{ src: 'two-lamp', snd: 'vesper-1', trait: 0 }],
    globe: { seed: 155, freq: 1.7, warp: 1.1, mount: .7, sea: .74, c: ['#2c2834', '#3a3442', '#554c58', '#7d7078', '#c9bcb6'], deep: '#070a2a', shallow: '#17386a', cap: 1.2, vary: .5, bump: .3, glow: '#19d8ff', glowDay: .05, glowNight: 1.35, glowSea: 1, flicker: .6, cloud: .28, cloudFreq: 1.9, cloudC: '#e8e6ff', air: '#6a62ff', airTop: .07, airDense: 1.1, airMie: 1.4, sun: '#ffe6d2', ring: { ...RING, seed: 9 }, moons: [[.1, 5.8, '#8d8aa8', 2.6, .4]], tilt: .44, yaw: 2.6, spin: .009 },
  },
  {
    id: 'twogate', rarity: 'common', type: 'Ruin world', name: 'Threshold', amb: 'crystal', map: [.80, .24], tall: [.73, .74], lightAt: 100,
    teaser: 'One straight edge. Nature does not make those.',
    traits: [['The Old Gate', 'Study it for ten turns. Something may answer.'], ['Quiet Shore', 'Settlers here never rebel.']],
    clips: [{ src: 'two-gate', snd: 'vesper-3', trait: 0 }],
    globe: { seed: 169, freq: 1.4, warp: 1.4, mount: .9, sea: .5, c: ['#40333b', '#54434b', '#6f5a60', '#94807e', '#d8cbc2'], deep: '#0a0f30', shallow: '#1c4a78', cap: 1.2, vary: .6, bump: .34, glow: '#19d8ff', glowDay: .05, glowNight: .9, glowSea: 1, flicker: .4, ringMark: [.42, .20, .885, .06], cloud: .33, cloudFreq: 1.6, cloudC: '#f4ecf4', air: '#7a78e8', airTop: .065, airDense: 1, airMie: 1.4, sun: '#ffe6d2', ring: { ...RING, seed: 14 }, moons: [[.13, 6.2, '#a99fa6', 2.4, .5]], tilt: .46, yaw: 0, spin: .009 },
  },
  {
    id: 'tworift', rarity: 'common', type: 'Broken world', name: 'Scoria', amb: 'sulphur', map: [.90, .66], tall: [.27, .85], lightAt: 70,
    teaser: 'It is coming apart. Slowly, we think.',
    traits: [['Open Rift', 'Dig straight to the core. Rare metals at once.'], ['Restless Crust', 'Buildings here cost half, and last half as long.']],
    clips: [{ src: 'two-rift', snd: 'cinder-1', trait: 0 }],
    globe: { seed: 183, freq: 1.3, warp: 1.8, mount: .7, rift: 1.1, c: ['#2a1c16', '#4c3224', '#745038', '#9a7252', '#c4a07c'], crack: .6, crackFreq: 1.3, glow: '#ff6a18', glowDay: .7, glowNight: 1.2, flicker: 1, vary: .7, bump: .36, cloud: .2, cloudFreq: 1.4, cloudC: '#a88470', cloudOn: .7, streak: 1.8, air: '#d98a5a', airAbs: '#0a2030', airTop: .055, airDense: .5, airMie: 1.5, sun: '#ffe0c4', moons: [[.16, 5.6, '#94786a', 2.5, .32]], yaw: .4 },
  },
];
