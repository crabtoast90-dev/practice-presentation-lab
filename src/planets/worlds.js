// Every number and word of the planet reveal. One entry per world: its place on the map, its teaser, its traits, and the trait list its globe is built from.
// Globe fields not given fall back to BASE. Colours c run from low ground to high ground. rarity decides which reveal plays (see REVEAL).
export const BASE = {
  seed: 1, freq: 1.5, warp: 1, mount: .5, crater: 0, dune: 0, rift: 0, flow: 0, crack: 0, crackFreq: 3, vents: 0, flat: 0, plates: 0, haze: 0, eye: 0, gas: 0, bands: 6, turb: .5, spots: [],
  c: ['#3a3029', '#6b5847', '#8f7a63', '#b3a08a', '#d8cdbd'], deep: '#06223f', shallow: '#1f6f86', ice: '#e9f1f6', spotC: '#a5482c', sea: 0, cap: 2, capRough: .4, gloss: 0, rays: 0, vary: .5, pools: 0, bump: .6,
  glow: '#ff5a14', glowDay: 0, glowNight: 0, glowSea: 0, flicker: 0, ringMark: null,
  cloud: .5, cloudFreq: 2, cloudOn: 1, cloudC: '#ffffff', swirl: 1, streak: .4, storms: [], flash: 0,
  air: '#4f86ff', airAbs: '#000000', airTop: .06, airDense: 1, airMie: 1, sun: '#fff4e2', sunPow: 1.75,
  ring: null, moons: [], spin: .012, tilt: .3, yaw: 0, spec: '#ffffff',
};

export const RARITY = { common: 'Common', rare: 'Rare', legendary: 'Legendary' };

export const WORLDS = [
  {
    id: 'thessaly', rarity: 'common', type: 'Temperate world', name: 'Halden', amb: 'temperate', map: [.12, .30], tall: [0.27, 0.145],
    teaser: 'Water vapour. Oxygen. A great deal of both.',
    traits: [['Deep Topsoil', 'Farms here feed two worlds.'], ['Mild Seasons', 'People settle here twice as fast.']],
    globe: { seed: 21, freq: 1.35, warp: 1.2, mount: .75, sea: .53, c: ['#8a8354', '#3d5a2b', '#4d6233', '#7d7050', '#d9d6d0'], deep: '#041a35', shallow: '#17697a', cap: .86, vary: .55, bump: .28, cloud: .36, cloudFreq: 1.7, storms: [[.5, .55, .7, .2], [-.6, -.5, .5, .17]], air: '#3f7dff', airTop: .055, moons: [[.13, 5.5, '#8d8983', 2.2, .3]], yaw: 2.2 },
  },
  {
    id: 'cinder', rarity: 'rare', type: 'Rift world', name: 'Pyrrha', amb: 'fire', map: [.30, .70], tall: [0.73, 0.47],
    teaser: 'Heat, where the maps say there should be none.',
    traits: [['Molten Core', 'Forges here produce double.'], ['Dirty Thunder', 'Ash storms charge the sky. This world powers three others for free.']],
    clips: [{ src: 'cinder-1', trait: 0 }, { src: 'cinder-2', trait: 1 }],
    globe: { seed: 5, freq: 1.7, warp: 1.1, mount: .8, rift: .8, c: ['#0e0b0b', '#1b1614', '#2c2320', '#43332d', '#6a5146'], crack: 1, crackFreq: 2.5, glow: '#ff4a0c', glowDay: .7, glowNight: 1.5, flicker: 1, vary: .5, bump: .34, cloud: .33, cloudFreq: 1.8, cloudC: '#5b403a', cloudOn: .85, streak: 1.2, swirl: .5, flash: 1.1, air: '#d9623a', airAbs: '#0a2030', airTop: .06, airDense: .42, airMie: 1.6, sun: '#ffd9b8', moons: [[.2, 6.2, '#8f6f62', .9, .28]], yaw: .6 },
  },
  {
    id: 'sahel', rarity: 'common', type: 'Dune world', name: 'Oriel', amb: 'desert', map: [.21, .52], tall: [0.74, 0.19],
    teaser: 'Nothing but wind. A very old wind.',
    traits: [['Glass Sands', 'Shipyards here build hulls at half price.'], ['Endless Noon', 'Solar farms never go dark.']],
    globe: { seed: 33, freq: 1.2, warp: 1.5, mount: .45, dune: 1, rift: .35, c: ['#7a4524', '#a8683a', '#c68b52', '#d9a86e', '#ecd0a0'], vary: .6, bump: .2, flat: .7, gloss: .25, cap: .96, ice: '#efe2cf', cloud: .22, cloudFreq: 1.6, cloudC: '#f1dcc0', cloudOn: .6, streak: 2.5, air: '#d9a27a', airAbs: '#0b2540', airTop: .05, airDense: .7, airMie: 1.4, moons: [[.07, 3.6, '#a08a78', 2.4, .2], [.05, 4.6, '#8c7d72', .4, -.15]], yaw: 1.1 },
  },
  {
    id: 'jove', rarity: 'common', type: 'Gas giant', name: 'Bastion', amb: 'gas', map: [.42, .24], tall: [0.24, 0.285],
    teaser: 'Something large is bending the light.',
    traits: [['Fuel Seas', 'Fleets refuel here for nothing.'], ['Heavy Shadow', 'Enemy scouts cannot see past it.']],
    globe: { seed: 8, gas: 1, bands: 7, turb: .75, c: ['#6d4129', '#a8764f', '#d8b48b', '#efdcc0', '#f6ecdc'], spotC: '#b0492a', spots: [[.62, -.36, .69, .24], [-.5, .3, .8, .1], [-.85, -.42, -.2, .12], [.1, .55, -.8, .09]], vary: .7, bump: .07, cloudOn: 0, air: '#c9a27c', airAbs: '#081a30', airTop: .035, airDense: .5, moons: [[.05, 2.6, '#c8b27a', 2.35, .12], [.08, 4.1, '#b9b4ab', .7, .05], [.06, 5.6, '#7d6e63', 3.6, -.1]], spin: .03, tilt: .1, yaw: .7 },
  },
  {
    id: 'boreas', rarity: 'rare', type: 'Storm-bound ice world', name: 'Skadi', amb: 'ice', map: [.61, .58], tall: [0.25, 0.565],
    teaser: 'The signal fades every nine minutes, then returns.',
    traits: [['Endless Gale', 'Wind stations here never stop. Everything you build in this system finishes a turn sooner.'], ['Skyfire Poles', 'The light at the poles jams every enemy scanner within four stars.']],
    clips: [{ src: 'boreas-1', trait: 0 }, { src: 'boreas-2', trait: 1 }],
    globe: { seed: 14, freq: 1.5, warp: 1.1, mount: .7, rift: .6, sea: .4, c: ['#7fa6bd', '#a9c6d6', '#cfe0e8', '#e6eff4', '#f7fbfd'], deep: '#0a2c45', shallow: '#3f8fae', vary: .5, bump: .35, gloss: .5, cloud: .56, cloudFreq: 1.6, swirl: .8, storms: [[.35, .3, .88, .36], [-.7, -.35, .55, .28], [.75, -.55, -.3, .24]], cloudC: '#eef4fa', flash: .7, air: '#5fa2ff', airTop: .065, airDense: 1.1, sun: '#f1f5ff', aurora: '#3dffb0', moons: [[.1, 5, '#a9b4bd', 2.6, .35]], yaw: .2, tilt: .42 },
  },
  {
    id: 'mare', rarity: 'common', type: 'Barren world', name: 'Tally', amb: 'barren', map: [.73, .80], tall: [0.73, 0.75],
    teaser: 'Cold, quiet, and hit many times.',
    traits: [['Open Veins', 'Old impacts left the metal on the surface. Mines start at full output.'], ['Long Silence', 'Listening posts here hear fleets three stars away.']],
    globe: { seed: 42, freq: 1.1, warp: .8, mount: .12, crater: 1, c: ['#35332f', '#57534d', '#77726a', '#8f8a81', '#a9a49a'], rays: .9, vary: .5, gloss: .12, bump: .36, cloudOn: 0, air: '#8899bb', airDense: 0, moons: [[.17, 5.4, '#6f6a64', 2.5, -.3]], spin: .006, yaw: 1.4, sunPow: 2.1 },
  },
  {
    id: 'vesper', rarity: 'legendary', type: 'Lantern ocean world', name: 'Aurelune', amb: 'legend', map: [.48, .79], tall: [0.28, 0.705],
    teaser: 'A pulse. The same pulse, over and over.',
    traits: [['Lantern Sea', 'The ocean stores daylight. This world works through its night, so it produces twice as much as any other.'], ['Breathing Tide', 'Twice a day the sea opens to its floor. Each time, it gives up one resource you do not own.'], ['The Drowned Gate', 'Every world you own now counts as next door to every other.']],
    clips: [{ src: 'vesper-1', trait: 0 }, { src: 'vesper-2', trait: 1 }, { src: 'vesper-3', trait: 2 }],
    globe: { seed: 77, freq: 1.5, warp: 1.3, mount: .85, sea: .6, c: ['#5b4a52', '#4a3b4d', '#6f5a63', '#a08a86', '#e2d6cd'], deep: '#0a0b2e', shallow: '#1f3f78', cap: 1.2, vary: .5, bump: .3, glow: '#19d8ff', glowDay: .05, glowNight: 1.25, glowSea: 1, flicker: .6, ringMark: [.42, .20, .885, .06], trench: [.35, .82, -.45, .55], cloud: .40, cloudFreq: 1.7, cloudC: '#fff0ea', storms: [[-.6, .4, .69, .2]], air: '#7d6cff', airTop: .07, airDense: 1.15, airMie: 1.4, sun: '#ffe6d2', ring: { in: 1.55, out: 2.55, a: '#e6cfb6', b: '#a48f86', dense: .85, seed: 3 }, moons: [[.16, 6.4, '#b7a6a8', 2.5, .5], [.07, 4.4, '#7b87a8', .7, .3]], tilt: .46, yaw: 0, spin: .009 },
  },
  {
    id: 'titan', rarity: 'common', type: 'Veiled world', name: 'Mirk', amb: 'haze', map: [.84, .34], tall: [0.76, 0.33],
    teaser: 'No surface found. We are still looking.',
    traits: [['Closed Sky', 'Bombardment cannot reach the ground.'], ['Rain of Fuel', 'Refineries here need no workers.']],
    globe: { seed: 60, freq: 1.4, c: ['#4a2f16', '#6e4820', '#8a6130', '#a27a45', '#b8945e'], cloud: .92, cloudFreq: 1.1, cloudC: '#d99a4a', haze: 1, streak: 3, swirl: .4, storms: [[.2, .75, .6, .22]], air: '#ff9d42', airAbs: '#06142c', airTop: .10, airDense: 1.05, airMie: 1.8, sun: '#ffe9c8', moons: [], ring: null, yaw: 1, spin: .01 },
  },
  {
    id: 'eyeball', rarity: 'common', type: 'Locked world', name: 'Iris', amb: 'wind', map: [.67, .26], tall: [0.28, 0.425],
    teaser: 'It does not turn. It only watches its star.',
    traits: [['Twilight Belt', 'One narrow ring of perfect weather. Its cities never sleep.'], ['Two Faces', 'Grows hot-world crops and cold-world crops at once.']],
    globe: { seed: 29, freq: 1.7, warp: 1.1, mount: .6, sea: .47, eye: 1, c: ['#4e5b38', '#5b6b3e', '#8a7044', '#a9632f', '#cf8a4c'], deep: '#07304a', shallow: '#2a7f8c', ice: '#e4eef5', vary: .5, bump: .3, cloud: .24, cloudFreq: 1.9, streak: .2, swirl: .7, storms: [], air: '#5b92ff', airTop: .05, sun: '#ffcf9f', sunPow: 1.8, spin: 0, moons: [], locked: 1, view: 68 },
  },
  {
    id: 'selene', rarity: 'common', type: 'Crystal flats', name: 'Quill', amb: 'crystal', map: [.88, .60], tall: [0.76, 0.61],
    teaser: 'Every pulse we send comes back brighter.',
    traits: [['Mirror Plains', 'Lenses cut here double the reach of your lasers.'], ['Brine Pools', 'Rare salts. Medicine costs half as much.']],
    globe: { seed: 51, freq: 1.6, warp: 1.8, mount: .4, flow: .22, c: ['#b7a7ad', '#d8bfc2', '#ead6d3', '#f3e8e2', '#fdfaf5'], deep: '#0b5f6e', shallow: '#3fc3bf', pools: .37, gloss: .8, vary: .6, bump: .12, flat: .95, plates: 1, glow: '#7fe6ff', glowDay: 0, glowNight: .5, cloud: .2, cloudFreq: 2.2, cloudOn: .6, air: '#ff9fb8', airAbs: '#00121a', airTop: .045, airDense: .6, sun: '#fff1ea', moons: [[.1, 4.7, '#d7c6c4', 2.3, .3]], yaw: 2.6 },
  },
  {
    id: 'io', rarity: 'common', type: 'Sulphur world', name: 'Brimhold', amb: 'sulphur', map: [.56, .43], tall: [0.25, 0.845],
    teaser: 'The colour is wrong. We checked twice.',
    traits: [['Acid Lakes', 'Refineries here work at double speed.'], ['Restless Ground', 'Shifts by the hour. No invader can dig in.']],
    globe: { seed: 17, freq: 1.8, warp: 1.6, mount: .35, flow: .3, vents: 1, c: ['#5f4a1c', '#a8862c', '#d4b548', '#e6d58a', '#f3efd2'], glow: '#ff7a1a', glowDay: .15, glowNight: .9, vary: 1, bump: .11, flat: .85, rays: -1, cloudOn: 0, air: '#b9c86a', airDense: .22, airTop: .05, moons: [[.09, 4.4, '#b9ad95', 2.5, .2]], yaw: 1.9 },
  },
  {
    id: 'cyan', rarity: 'common', type: 'Ringed ice giant', name: 'Maren', amb: 'gasice', map: [.36, .43], tall: [0.75, 0.885],
    teaser: 'A shadow with a line drawn through it.',
    traits: [['Ring Harvest', 'Stations in the rings mine ice for a whole fleet.'], ['Calm Depths', 'Floating cities never see a storm.']],
    globe: { seed: 90, gas: 1, bands: 4, turb: .28, c: ['#1f5f86', '#3f8fb0', '#6db8cc', '#96d3dc', '#c3e8ea'], spotC: '#123f66', spots: [[.4, .28, .85, .13], [-.7, -.3, .5, .08]], vary: .22, bump: .04, cloudOn: 0, air: '#58c0ff', airTop: .045, airDense: .8, ring: { in: 1.4, out: 2.35, a: '#cfd6d8', b: '#6d7a85', dense: .75, seed: 12 }, moons: [[.06, 4, '#c3cdd2', 2.3, .1]], spin: .02, tilt: .46, yaw: .4 },
  },
];

// Beats of each reveal, in seconds. The third beat (first light) waits for the clips if they are still downloading.
export const REVEAL = {
  common: { arrive: 1.7, light: 1.7, trait: .8 },
  single: { arrive: 1.9, light: 2.2, clip: 4.2, stampAt: 1, land: 2, quick: true }, // a common world with one clip: no music, no drop
  rare: { arrive: 2.9, light: 3.8, clip: 4.6, stampAt: 2.6, breath: 1.2, land: 4.6, music: 'rare' },
  legendary: { arrive: 4.8, light: 7.2, clip: 5.3, stampAt: 3.1, breath: 1.9, land: 7.4, music: 'leg' },
};

// How this galaxy names things. A generated name is one start and one end, chosen by the world's seed.
export const NAME_PARTS = [['Ash', 'Vel', 'Cor', 'Ila', 'Tha', 'Mor', 'Sen', 'Ery', 'Kal', 'Ost', 'Nim', 'Bren', 'Ysa', 'Dor'], ['mere', 'andra', 'wick', 'ione', 'hold', 'aris', 'eth', 'une', 'over', 'is', 'adan', 'reach']];
