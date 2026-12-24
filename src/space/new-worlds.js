// The three worlds added for this game: one legendary, two rare. Same fields as src/planets/worlds.js, plus game: [signal, price, traits]. ready: false keeps a world off the map until its clips exist.
export const NEW_WORLDS = [
  {
    id: 'morrow', ready: false, rarity: 'legendary', type: 'Broken moon world', name: 'Morrow', amb: 'barren', lightAt: 98, teaser: 'Something is falling. It has been for years.',
    clips: [{ src: 'morrow-1', snd: 'boreas-1', trait: 0 }, { src: 'morrow-2', snd: 'cinder-1', trait: 1 }, { src: 'morrow-3', snd: 'vesper-3', trait: 2 }],
    game: ['shadow', null, ['Falling Sky', 'It rains metal here, every night.', { s: 2, gs: 18 }], ['Glass Craters', 'Each strike leaves a lake of light.', { p: 4 }], ['The Broken Moon', 'Its heart is open, and it feeds everything you have.', { double: 2 }]],
    globe: { seed: 211, freq: 1.3, warp: 1.1, mount: .35, crater: .9, rays: .7, c: ['#1b1d24', '#30323b', '#4b4a50', '#6d6865', '#9a8f85'], crack: .55, crackFreq: 2.1, vents: .8, glow: '#ff9a2e', glowDay: .5, glowNight: 1.7, flicker: 1, vary: .5, bump: .4, cloud: .2, cloudFreq: 1.6, cloudC: '#8a7f86', cloudOn: .6, streak: 1.6, air: '#6f8fd8', airAbs: '#101018', airTop: .05, airDense: .6, airMie: 1.4, sun: '#ffe8d0', ring: { in: 1.7, out: 2.15, a: '#c9a27c', b: '#6d5a50', dense: .7, seed: 31 }, moons: [[.34, 3.3, '#a88f80', 2.45, .5], [.06, 3.0, '#8c7466', 2.2, .42], [.045, 3.7, '#8c7466', 2.62, .4], [.03, 3.05, '#a08472', 2.62, .62]], tilt: .3, yaw: 1.2, spin: .008 },
  },
  {
    id: 'helion', ready: false, rarity: 'rare', type: 'Flare world', name: 'Helion', amb: 'desert', lightAt: 80, teaser: 'The star reaches out and touches it.',
    clips: [{ src: 'helion-1', snd: 'boreas-1', trait: 0 }, { src: 'helion-2', snd: 'cinder-1', trait: 1 }],
    game: ['heat', null, ['Red Horizon', 'The star fills half the sky.', { s: 4 }], ['Touch of the Star', 'Hold on to its fire, and it pays you back.', { hoard: 5, p: 2 }]],
    globe: { seed: 227, freq: 1.4, warp: 1.6, mount: .4, flow: .2, plates: 1, flat: .85, c: ['#23110c', '#4a2114', '#7a3a1e', '#a85a2c', '#d08a4c'], gloss: .85, crack: .22, crackFreq: 1.6, glow: '#ff9a50', glowDay: .3, glowNight: .9, flicker: .8, vary: .6, bump: .16, cloud: .2, cloudFreq: 1.4, cloudC: '#ffb890', cloudOn: .45, streak: 2.6, air: '#e8683a', airAbs: '#0c1c28', airTop: .055, airDense: .32, airMie: 1.7, sun: '#ffc49a', sunPow: 2, aurora: '#ff3a50', moons: [[.08, 4.8, '#7a4a38', 2.5, .3]], yaw: 1.7, tilt: .2 },
  },
  {
    id: 'thalor', ready: false, rarity: 'rare', type: 'Waterspout world', name: 'Thalor', amb: 'wind', lightAt: 74, teaser: 'The sea is standing up.',
    clips: [{ src: 'thalor-1', snd: 'vesper-2', trait: 0 }, { src: 'thalor-2', snd: 'cinder-2', trait: 1 }],
    game: ['water', null, ['Pillars of the Sea', 'Whole oceans, lifted within reach.', { s: 2, p: 3 }], ['The Launching Storm', 'It throws ships straight into orbit.', { ships: 2 }]],
    globe: { seed: 239, freq: 1.6, warp: 1.2, mount: .6, sea: .78, c: ['#26352f', '#35483c', '#51604c', '#77806a', '#aeb39f'], deep: '#03262c', shallow: '#0f6a66', cap: 1.2, vary: .5, bump: .3, cloud: .42, cloudFreq: 1.7, swirl: .75, cloudC: '#dfe6ee', cloudOn: 1, storms: [[.45, .25, .86, .3], [-.55, .45, .7, .22], [.1, -.5, .86, .26], [.85, -.2, .45, .2], [-.8, -.25, .5, .24]], flash: 1.5, glow: '#b48cff', glowNight: .2, air: '#58c8c8', airTop: .06, airDense: .85, airMie: 1.3, sun: '#fff0dc', moons: [[.14, 5.2, '#8fa0a0', 2.5, .4]], yaw: .8, tilt: .35 },
  },
];
