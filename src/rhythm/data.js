// Rhythm fight: every number the page and the simulation use. Times in ms unless they say beats or bars. 150 BPM, so a beat is 400 ms and a bar 1600.
const BASE = {
  id: 'one', name: 'Fight one', title: 'Fast and bright',
  beatMs: 400, barMs: 1600,

  // ---- the song: songB2 (Lyria 3.5, made for the strike test), bars 19 to 103, played straight through, never cut.
  // Each stage is steady notes, then a build, then the drop. The rest runs from the drop to the first note after it.
  song: {
    raw: 'audio/strike/long-raw/songB2.mp3', notes: 'src/strike/song-notes.json', chartFile: 'src/rhythm/chart.json', kickHz: 48, notesFrom: 3,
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
  stats: { even: { name: 'Even fight', atk: 1, hp: 1, def: 1, mag: 1 }, over: { name: 'Over-levelled', atk: 1.3, hp: 1.3, def: 1.3, mag: 1.3 } },

  // ---- jobs (second test). Each lane's hero has one. Everything here multiplies with the heroes' stats; the scored fight without jobs uses none of it.
  jobs: {
    list: ['spark', 'guardian', 'marksman', 'striker'],                               // one of each, in the lanes whose colours they had in the first test
    striker: { name: 'Striker', does: 'Hits hardest. Each hit in a row in this lane hits harder; a miss starts over.', stat: 'atk', hit: 0.78, step: 0.09, cap: 8 },
    marksman: { name: 'Marksman', does: 'Perfect timing lands a critical hit.', stat: 'atk', hit: 0.37, crit: 2.2 },
    guardian: { name: 'Guardian', does: "Each hit builds a shield that soaks part of the boss's blows.", stat: 'def', hit: 0.15, guard: 0.8, share: 0.6, cap: 12 },
    spark: { name: 'Spark', does: 'Each hit fills the build meter, so the full burst comes easier.', stat: 'mag', hit: 0.15, charge: 0.0073 },
    rules: { bossBar: 1.3, bossHit: 1.17, hits: 1.2 },                               // this boss when the party has jobs; hits = how well ordinary hits get through its hide
  },

  // ---- the party: one unit per lane
  // left, down, up, right, as in Dance Dance Revolution; both sets of keys always work
  keys: [['KeyA', 'ArrowLeft'], ['KeyS', 'ArrowDown'], ['KeyW', 'ArrowUp'], ['KeyD', 'ArrowRight']], keyNames: ['A', 'S', 'W', 'D'], arrows: [180, 90, -90, 0],
  party: [
    { name: 'Vesper', kind: 'mage', color: '#B58CFF', coat: 268, cape: 325, hair: null },
    { name: 'Wren', kind: 'sword', color: '#5CC8FF', coat: 205, cape: null, hair: 225 },
    { name: 'Orin', kind: 'mage', color: '#6FE59A', coat: 150, cape: 50, hair: null },
    { name: 'Ember', kind: 'sword', color: '#FFB347', coat: 24, cape: 178, hair: null },
  ],
  boss: { name: 'Gorrath', tip: 'Big and slow: every steady hit counts. Strikers do well here.', kind: 'elephant', coat: [88, 72, 96], pronoun: 'He', zoom: 1.72 },

  // ---- the picture. World units: party stands on y 0 with one unit above each lane; the boss is to the right.
  view: {
    bg: ['arena/bg-ground.webp', 'arena/bg-far.webp'],
    heat: '255,120,60', ember: '#FFA04D',           // the glow and the sparks of a build
    spacing: 124, bossX: 700, unitZoom: 2.15, showDamage: 1000, breakMs: 650, noteH: 30,
    windupMs: 170, strikeMs: 300, lunge: 30,                       // ordinary hits
    payIn: 470, freeze: [40, 90, 160], shake: [4, 9, 17], zoom: [1.02, 1.07, 1.12],
    bigBlows: [[400, [1, 3]], [800, [0, 2]], [1200, [1, 3]], [1600, [0, 1, 2, 3]]], backAt: [420, 620, 1780], backMs: 480,
    bossWait: 260, resultMs: 3000, bigWinMs: 4300, dim: { groove: 0.12, build: 0.5, pay: 0.62 },
  },

  // ---- timing check
  calib: { beatMs: 500, listen: 4, taps: 12, key: 'rhythm-timing-ms', maxMs: 300 },

  sound: { master: 0.62, music: 1.45, punch: 0.42, clap: 0.2, note: 0.2, crit: 0.34, streak: 0.24, charge: 0.26, boom: [0.35, 0.7, 1], room: 0.55, shelf: -4, under: -4.5, block: 0.5, drumRate: 1, slam: [0.45, 0.75, 1], crash: [0, 0.35, 0.6], sweep: [[8, 110], [4, 230], [2, 380]] },
};

// ---- the fights. Fight one is the base above, untouched. Fight two changes only what its song and its boss need.
const two = {
  id: 'two', name: 'Fight two', title: 'Slow and sinister', beatMs: 60000 / 110, barMs: 240000 / 110,
  song: {
    raw: 'audio/rhythm/song2-raw/s2f.mp3', notes: 'src/rhythm/notes2.json', chartFile: 'src/rhythm/chart2.json', key: [3, 5, 6, 8, 10, 11, 1, 2], kickHz: 38.9, // Eb minor, with the raised seventh
    file: 'rhythm/song2.mp3', firstBeat: 0.11, fromBar: 2, toBar: 58, endBars: 2, notesFrom: 0,
    stages: [{ from: 2, build: 6, drop: 10 }, { from: 11.5, build: 18, drop: 22 }, { from: 23.5, build: 30, drop: 34 }, { from: 35.5, build: 48, drop: 52 }], lifts: [42], // the last verse is long: the boss rears up where the song lifts
    lead: 2700,
  },
  // slower beats, so it may use sixteenths: only on Hard, and never more than three notes in a row that close
  chart: { groove: [5, 5.5, 6, 6.5], build: [[6, 7, 8, 7], [7, 8, 9, 8], [7, 8, 10, 9], [8, 9, 10, 9]], lastBeforeDrop: 1, sameLaneMs: 400, levels: [0.5, 0.75], sixteenths: true, fixedRest: true },
  boss: { name: 'Nephra', tip: 'Her scales turn most hits aside, so the drops decide it. Sparks do well here.', kind: 'serpent', drawn: 'nephra', pronoun: 'She', zoom: 1.55, shot: { from: [-120, -250], color: '#C6F03C', core: '#F6FFD0', sound: 'spit' }, body: [[-62, -150], [-38, -205], [-80, -105], [-24, -262], [45, -105], [-60, -60]] }, // body: where hits may land on the drawing
  rules: { bossBar: 1.22 }, jobs: { rules: { bossBar: 1.22, bossHit: 1.25, hits: 0.88 } },
  view: { bg: ['rhythm/crypt.webp'], heat: '255,64,120', ember: '#FF7DB0', payIn: 420, bigBlows: [[545, [1, 3]], [1091, [0, 2]], [1636, [1, 3]], [2182, [0, 1, 2, 3]]], backAt: [420, 620, 2362], bigWinMs: 5000 }, sound: { drumRate: 0.891 },                                    // the drums are tuned to song one's F; this song sits two semitones lower
};
// ---- fight three: 130 beats a minute, six drops, a white fox spirit at a shrine
const three = {
  id: 'three', name: 'Fight three', title: 'Quick and proud', beatMs: 60000 / 130, barMs: 240000 / 130,
  song: {
    raw: 'audio/rhythm/song3-raw/s3h.mp3', notes: 'src/rhythm/notes3.json', chartFile: 'src/rhythm/chart3.json', key: [2, 3, 6, 7, 9, 10, 0, 5], kickHz: 36.7, notesFrom: 0, // D with the flat second
    file: 'rhythm/song3.mp3', firstBeat: 0.079, fromBar: 2, toBar: 73, endBars: 2,
    stages: [{ from: 2, build: 6, drop: 10 }, { from: 11.5, build: 18, drop: 22 }, { from: 23.5, build: 26, drop: 30 }, { from: 31.5, build: 42, drop: 46 }, { from: 47.5, build: 50, drop: 54 }, { from: 55.5, build: 62, drop: 66 }],
    lead: 2700,
  },
  chart: { groove: [4.5, 5, 5, 5.5, 5.5, 6], build: [[5, 6, 7, 6], [6, 7, 8, 7], [6, 7, 8, 7], [6, 8, 9, 8], [7, 8, 9, 8], [7, 9, 10, 9]], lastBeforeDrop: 1.5, sameLaneMs: 400, levels: [0.5, 0.75], sixteenths: true, fixedRest: true },
  boss: { name: 'Yorune', tip: 'Quick, with a weak spot: critical hits do double. Marksmen do well here.', kind: 'fox', drawn: 'yorune', pronoun: 'She', zoom: 1.6, shot: { from: [-30, -290], color: '#6CC8FF', core: '#F0FBFF', sound: 'fire' }, body: [[-54, -130], [13, -117], [-120, -140], [66, -143], [30, -235], [-20, -90]] },
  rules: { bossBar: 1.2 }, jobs: { rules: { bossBar: 1.235, bossHit: 1.17, hits: 0.82, weak: 2.1 } },
  view: { bg: ['rhythm/shrine.webp'], heat: '255,90,60', ember: '#FFB36B', payIn: 440, bigBlows: [[462, [1, 3]], [923, [0, 2]], [1385, [1, 3]], [1846, [0, 1, 2, 3]]], backAt: [420, 620, 2040], bigWinMs: 4700 }, sound: { drumRate: 0.841 },
};
// ---- fight four (2026-12-28): the first song made with Suno. 143 beats a minute, five drops, a fallen hero at a castle gate in the snow
const four = {
  id: 'four', name: 'Fight four', title: 'Tragic and defiant', beatMs: 60000 / 143, barMs: 240000 / 143,
  song: {
    raw: 'audio/suno/raw/rhythm-4.mp3', notes: 'src/rhythm/notes4.json', chartFile: 'src/rhythm/chart4.json', key: [0, 3, 7, 2, 5, 8, 10, 11], kickHz: 49, notesFrom: 0, // C minor, with the raised seventh
    file: 'rhythm/song4.mp3', firstBeat: 0.39, fromBar: 0, toBar: 81, endBars: 2,
    stages: [{ from: 0, build: 4, drop: 8 }, { from: 10, build: 20, drop: 24 }, { from: 26, build: 38, drop: 42 }, { from: 44, build: 59, drop: 63 }, { from: 65, build: 68, drop: 72 }], lifts: [32, 54],
    lead: 2700,
  },
  chart: { groove: [4, 5, 5.5, 5.5, 6], build: [[4, 5, 6, 5], [6, 7, 8, 7], [6, 8, 9, 8], [7, 8, 9, 8], [7, 9, 10, 9]], lastBeforeDrop: 1.5, sameLaneMs: 400, levels: [0.5, 0.75], sixteenths: true, fixedRest: true },
  boss: { name: 'Halvard', tip: 'He was a hero once, and his sword still falls hard. Guardians do well here.', kind: 'knight', drawn: 'fallen', pronoun: 'He', zoom: 3.5, shot: { from: [-90, -170], color: '#9FDCFF', core: '#F4FCFF', sound: 'fire' }, body: [[-20, -170], [-50, -120], [20, -110], [-10, -225], [35, -165], [-35, -65]] },
  rules: { bossBar: 1.205 }, jobs: { rules: { bossBar: 1.22, bossHit: 1.25, hits: 1.12 } },
  view: { bg: ['rhythm/snowgate.webp'], heat: '120,175,255', ember: '#DDEEFF', payIn: 440, bigBlows: [[420, [1, 3]], [839, [0, 2]], [1259, [1, 3]], [1678, [0, 1, 2, 3]]], backAt: [420, 620, 1860], bigWinMs: 4500 },
};
const merge = (a, b) => { const o = { ...a }; for (const [k, v] of Object.entries(b)) o[k] = v && typeof v === 'object' && !Array.isArray(v) && a[k] && !Array.isArray(a[k]) ? merge(a[k], v) : v; return o; };
// each job's figure: the two drawn heroes in the four colourings of the first test, so one of each looks the way that fight did
export const LOOK = {
  spark: { kind: 'mage', color: '#B58CFF', coat: 268, cape: 325, hair: null }, guardian: { kind: 'sword', color: '#5CC8FF', coat: 205, cape: null, hair: 225 },
  marksman: { kind: 'mage', color: '#6FE59A', coat: 150, cape: 50, hair: null }, striker: { kind: 'sword', color: '#FFB347', coat: 24, cape: 178, hair: null },
};
export const cast = (fight, jobs) => (jobs ? { ...fight, party: jobs.map((job, i) => ({ name: `${fight.jobs[job].name} ${i + 1}`, job, ...LOOK[job] })) } : fight); // the same fight with this party in its lanes
export const RHYTHM = BASE, FIGHTS = { one: BASE, two: merge(BASE, two), three: merge(BASE, three), four: merge(BASE, four) };
export const barMsFrom = (D, bar) => (bar - D.song.fromBar) * D.barMs; // a bar of the song as ms on the fight's timeline
