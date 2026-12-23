// Rhythm fight: every number the page and the simulation use. Times in ms unless they say beats or bars. 150 BPM, so a beat is 400 ms and a bar 1600.
export const RHYTHM = {
  beatMs: 400, barMs: 1600,

  // ---- the song: songB2 (Lyria 3.5, made for the strike test), bars 19 to 103, played straight through, never cut.
  // Each stage is steady notes, then a build, then the drop. The rest runs from the drop to the first note after it.
  song: {
    file: 'rhythm/song.mp3', firstBeat: 1.172, fromBar: 19, toBar: 103, endBars: 2, // endBars: the fight is decided this long after the last drop
    stages: [{ from: 19, build: 27, drop: 31 }, { from: 33, build: 39, drop: 43 }, { from: 45, build: 51, drop: 55 }, { from: 57, build: 67, drop: 71 }, { from: 73, build: 83, drop: 87 }],
    lead: 2400,                                    // quiet time before bar 19, so the first notes can be seen coming
  },
  // ---- the chart: how many notes a bar may carry. Which ones is measured from the song (tools/rhythm-chart.py).
  chart: {
    groove: [3.5, 4.5, 5, 5, 5.5], build: [[5, 6, 7, 6], [5, 7, 8, 7], [6, 7, 8, 8], [6, 8, 9, 8], [7, 8, 10, 9]],
    lastBeforeDrop: 1.5, sameLaneMs: 400, levels: [0.5, 0.75], // beats of silence before a drop; shortest gap between two notes in one lane; share of each bar's notes that Easy and Medium keep
  },

  // ---- the press
  press: { perfectMs: 45, goodMs: 105, earlyMs: 165 },     // a press earlier than good but inside early spends the note: mashing does not pay
  approachMs: 1200,                                // how long a note is on screen before it is due

  // ---- the fight. Damage = stats x performance. Every stage's health and payoff grow with the number of notes in it.
  rules: {
    hit: 0.5,                                      // an ordinary hit, small on purpose: the payoffs take the big bites
    good: 0.85,                                    // a good hit does this much of a perfect one
    tiers: [{ id: 'basic', name: 'Quick strike', from: 0, power: 0.72 }, { id: 'solid', name: 'Team strike', from: 0.6, power: 0.9 }, { id: 'big', name: 'FULL BURST', from: 0.88, power: 1.5 }],
    bossBar: 1.21, floor: 0.08,                     // one health bar = this x the stage's notes; ordinary hits stop short of breaking a bar, only a payoff can
    bossHit: 1, strayHit: 0.35, partyHp: 120, fullNotes: 341,      // health lost per missed note, and per press in an empty lane
  },
  levels: [{ id: 'easy', name: 'Easy' }, { id: 'medium', name: 'Medium' }, { id: 'hard', name: 'Hard' }], // Hard plays every note. With fewer notes a miss costs more (fullNotes / notes), so the fight stays as fair
  stats: { even: { name: 'Even fight', atk: 1, hp: 1, def: 1 }, over: { name: 'Over-levelled', atk: 1.3, hp: 1.3, def: 1.3 } },

  // ---- the party: one unit per lane
  // left, down, up, right, as in Dance Dance Revolution; both sets of keys always work
  keys: [['KeyA', 'ArrowLeft'], ['KeyS', 'ArrowDown'], ['KeyW', 'ArrowUp'], ['KeyD', 'ArrowRight']], keyNames: ['A', 'S', 'W', 'D'], arrows: [180, 90, -90, 0],
  party: [
    { name: 'Vesper', kind: 'mage', color: '#B58CFF', coat: 268, cape: 325, hair: null },
    { name: 'Wren', kind: 'sword', color: '#5CC8FF', coat: 205, cape: null, hair: 225 },
    { name: 'Orin', kind: 'mage', color: '#6FE59A', coat: 150, cape: 50, hair: null },
    { name: 'Ember', kind: 'sword', color: '#FFB347', coat: 24, cape: 178, hair: null },
  ],
  boss: { name: 'Gorrath', coat: [88, 72, 96] },

  // ---- the picture. World units: party stands on y 0 with one unit above each lane; the boss is to the right.
  view: {
    spacing: 124, bossX: 700, unitZoom: 2.15, bossZoom: 1.72, showDamage: 1000, breakMs: 650, noteH: 30,
    windupMs: 170, strikeMs: 300, lunge: 30,                       // ordinary hits
    payIn: 470, freeze: [40, 90, 160], shake: [4, 9, 17], zoom: [1.02, 1.07, 1.12],
    bigBlows: [[400, [1, 3]], [800, [0, 2]], [1200, [1, 3]], [1600, [0, 1, 2, 3]]], backAt: [420, 620, 1780], backMs: 480,
    bossWait: 260, resultMs: 3000, bigWinMs: 4300, dim: { groove: 0.12, build: 0.5, pay: 0.62 },
  },

  // ---- timing check
  calib: { beatMs: 500, listen: 4, taps: 12, key: 'rhythm-timing-ms', maxMs: 300 },

  sound: { master: 0.62, music: 1.45, punch: 0.42, clap: 0.2, note: 0.2, slam: [0.45, 0.75, 1], crash: [0, 0.35, 0.6], sweep: [[8, 110], [4, 230], [2, 380]] },
};
export const barMsFrom = (D, bar) => (bar - D.song.fromBar) * D.barMs; // a bar of the song as ms on the fight's timeline
