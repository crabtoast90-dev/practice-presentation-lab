// The ten worlds added for the wandering system: eight to find (no footage, so they get the short globe reveal) and the two home worlds. Globe fields as in src/planets/worlds.js.
export const MORE_WORLDS = [
  {
    id: 'bracken', rarity: 'common', type: 'Overgrown world', name: 'Bracken', amb: 'temperate',
    globe: { seed: 251, freq: 1.5, warp: 1.4, mount: .65, sea: .4, c: ['#16301a', '#234a1e', '#356329', '#5c7d36', '#9db068'], deep: '#05262c', shallow: '#1f8068', cap: 1.2, vary: .75, bump: .32, cloud: .44, cloudFreq: 1.8, cloudC: '#f1fff0', storms: [[-.4, .5, .77, .2]], air: '#6fe39a', airTop: .06, airDense: .9, airMie: 1.3, moons: [[.11, 5.1, '#8d9a83', 2.4, .3]], yaw: .9, tilt: .3 },
  },
  {
    id: 'verdane', rarity: 'common', type: 'Green giant', name: 'Verdane', amb: 'gasice',
    globe: { seed: 263, gas: 1, bands: 6, turb: .6, c: ['#0d4630', '#1c7449', '#46a468', '#8ccf96', '#d3f0cf'], spotC: '#0b3c2b', spots: [[.3, .3, .9, .2], [-.6, -.2, .75, .13], [.8, -.4, .4, .1]], vary: .5, bump: .06, cloudOn: 0, air: '#74e6a6', airTop: .045, airDense: .7, moons: [[.06, 3.4, '#b9cdb4', 2.4, .1], [.09, 5, '#8aa08a', .8, .05]], spin: .025, tilt: .22, yaw: 1.3 },
  },
  {
    id: 'rime', rarity: 'common', type: 'Cracked ice world', name: 'Rime', amb: 'ice',
    globe: { seed: 271, freq: 1.4, warp: 1.5, mount: .3, plates: 1, flat: .9, c: ['#7f9fbe', '#a8c4dc', '#cbdeec', '#e3eef6', '#f8fcff'], gloss: .75, vary: .45, bump: .16, crack: .32, crackFreq: 1.5, glow: '#3fa8ff', glowDay: .1, glowNight: .9, cloudOn: 0, air: '#79bcff', airTop: .05, airDense: .45, sun: '#f3f7ff', moons: [[.12, 4.9, '#a9b4bd', 2.5, .3]], yaw: 2, tilt: .3 },
  },
  {
    id: 'lodestar', rarity: 'common', type: 'Magnet world', name: 'Lodestar', amb: 'barren',
    globe: { seed: 283, freq: 1.3, warp: 1, mount: .3, crater: .75, rays: .5, c: ['#10182a', '#1e2e4c', '#33496f', '#567099', '#90a9c9'], gloss: .4, vary: .5, bump: .36, cloudOn: 0, air: '#5a8fe0', airTop: .06, airDense: .3, airMie: 1.3, aurora: '#5ab4ff', sun: '#eef3ff', moons: [[.08, 4.2, '#7f8ba0', 2.4, .2]], yaw: .5, tilt: .4 },
  },
  {
    id: 'maw', rarity: 'common', type: 'Red giant planet', name: 'Maw', amb: 'gas',
    globe: { seed: 293, gas: 1, bands: 5, turb: .95, c: ['#2a090b', '#681414', '#a52a1c', '#d85e38', '#f2ab7c'], spotC: '#180405', spots: [[.3, -.12, .94, .36], [-.7, .35, .6, .12], [.75, .5, -.4, .14]], vary: .8, bump: .08, cloudOn: 0, air: '#ff6b4a', airAbs: '#08182a', airTop: .045, airDense: .6, moons: [[.06, 3.2, '#a07a6c', 2.4, .1]], spin: .03, tilt: .16, yaw: 0 },
  },
  {
    id: 'saffron', rarity: 'common', type: 'Golden giant', name: 'Saffron', amb: 'gas',
    globe: { seed: 307, gas: 1, bands: 9, turb: .4, c: ['#7c4d10', '#bb8428', '#e4b64c', '#f5da8a', '#fff5d2'], spotC: '#a8641a', spots: [[-.5, .25, .83, .12], [.6, -.4, .7, .1]], vary: .45, bump: .05, cloudOn: 0, air: '#ffd37a', airAbs: '#081a30', airTop: .04, airDense: .6, ring: { in: 1.4, out: 2.2, a: '#f0d9a4', b: '#9a7a48', dense: .8, seed: 23 }, moons: [[.07, 4.6, '#d6c49a', 2.5, .2]], spin: .025, tilt: .4, yaw: .8 },
  },
  {
    id: 'tansy', rarity: 'common', type: 'Grassland world', name: 'Tansy', amb: 'temperate',
    globe: { seed: 311, freq: 1.25, warp: 1.1, mount: .4, flat: .6, sea: .43, c: ['#8c7428', '#b0902e', '#cba943', '#dcc36c', '#f3e6b4'], deep: '#0a3350', shallow: '#46aaa8', cap: 1.02, vary: .6, bump: .22, cloud: .3, cloudFreq: 1.6, air: '#a8ccff', airTop: .055, airDense: .8, sun: '#fff0cc', moons: [[.1, 5.4, '#b8ab8a', 2.4, .3]], yaw: 1.6, tilt: .28 },
  },
  {
    id: 'nacre', rarity: 'common', type: 'Pearl world', name: 'Nacre', amb: 'crystal',
    globe: { seed: 317, freq: 1.3, warp: 1.2, mount: .4, sea: .5, c: ['#c9b6a6', '#dccbb8', '#eadccb', '#f5ebdf', '#fffaf2'], deep: '#7f8fb0', shallow: '#cfd6e2', cap: 1.3, vary: .4, bump: .16, cloud: .72, cloudFreq: 1.25, swirl: 1.1, streak: 1.6, cloudC: '#fff3e4', storms: [[.4, .2, .9, .3], [-.6, -.3, .74, .22]], air: '#ffdcb8', airTop: .07, airDense: .8, airMie: 1.6, sun: '#fff0dc', moons: [[.13, 5, '#e6dccd', 2.5, .35]], yaw: 1.1, tilt: .3 },
  },
  {
    id: 'hearth', home: 0, rarity: 'common', type: 'Your home world', name: 'Hearth', amb: 'temperate',
    globe: { seed: 331, freq: 1.4, warp: 1.2, mount: .7, sea: .5, c: ['#a08c4a', '#5f7a34', '#6f7f3e', '#8f7d58', '#e2ddd2'], deep: '#04264a', shallow: '#1f8294', cap: .88, vary: .55, bump: .28, cloud: .34, cloudFreq: 1.8, storms: [[.5, -.4, .76, .18]], air: '#4f92ff', airTop: .055, glow: '#ffc46a', crack: .12, crackFreq: 4, glowNight: 1, moons: [], yaw: .4, tilt: .3 },
  },
  {
    id: 'kor', home: 1, rarity: 'common', type: 'Home of the Vanth', name: 'Kor', amb: 'barren',
    globe: { seed: 347, freq: 1.5, warp: 1.3, mount: .7, sea: .4, c: ['#1d0f1c', '#3c1a2c', '#622b3a', '#8f4746', '#c99478'], deep: '#160820', shallow: '#54285c', cap: 1.1, vary: .55, bump: .34, crack: .3, crackFreq: 3, glow: '#ff6a58', glowDay: .1, glowNight: 1.1, cloud: .3, cloudFreq: 1.6, cloudC: '#d8b4b8', cloudOn: .8, air: '#d8607e', airTop: .06, airDense: .8, airMie: 1.4, sun: '#ffd9c8', moons: [], yaw: 1.2, tilt: .3 },
  },
];
