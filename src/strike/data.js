// Strike test numbers: every number the page uses lives here; ask for changes by name.
// Times in milliseconds unless they say beats. One beat = 400 ms (150 BPM).
export const STRIKE = {
  beatMs: 400, beatsPerBar: 4,

  // ---- the press (kept from practice-rpg's duel, fun 4.1)
  press: { halfWindowMs: 75, perfectMs: 35, squareLeadMs: 800, ignoreBeforeMs: 380, bounceMs: 110, graceKeyMs: 25, graceTapMs: 60, lookAheadFrames: 1 },

  // ---- the two combos. beats: when each press lands, counted from the bar the combo starts on (the last is a bar's first beat).
  // plainMs: the same presses with no music to follow (the duel's own spacing), used by version A and when "On the beat" is off.
  combos: {
    three: { name: 'Dawnbreak', beats: [4, 6, 8], plainMs: [1150, 1900, 2650], damage: [22, 28, 60], color: '#FFE27A', glow: '255,226,122' },
    five: { name: 'Sunfall Rush', beats: [3, 5, 6, 7, 8], plainMs: [1150, 1900, 2330, 2700, 3130], damage: [14, 16, 20, 25, 65], color: '#FFB26B', glow: '255,150,90' },
  },

  hero: { name: 'Ysolde', hp: 100 },
  enemy: { name: 'Morwenna', hp: 550, damage: [13, 17] },
  seed: 7,

  // ---- pacing
  flow: { startLeadMs: 380, plainLeadMs: 380, afterFinishMs: 1500, afterMissMs: 900, enemyWindupMs: 800, enemyFlightMs: 400, afterEnemyMs: 650, koMs: 1700 },

  // ---- the four ideas (version B). Version A is all of them off.
  ideas: [
    { id: 'beat', label: 'On the beat', hint: 'every press window lands on a beat' },
    { id: 'build', label: 'Music builds', hint: 'each press adds a layer, a miss strips it, the finisher ducks it' },
    { id: 'notes', label: 'Hits are notes', hint: 'the hits play a phrase in the track\'s key' },
    { id: 'motif', label: 'Signature', hint: 'each combo has its own tune' },
  ],

  // ---- sound
  sound: {
    master: 0.58, music: 0.85, hall: 0.55,
    thump: 0.8, hitDip: { to: 0.62, holdMs: 70, backMs: 160 }, // every hit, both versions: a low thump, and the band leans back for a blink
    // the track (bars counted in its 32-bar loop): quiet sections stay on E minor, choruses bring strings and brass in
    quietBars: [0, 16], chorusBars: [8, 24], loopBars: 32,
    full: { drums: 1, bass: 1, guitar: 1, melody: 1, lowpass: 20000 },
    between: { drums: 0.7, bass: 0.65, guitar: 0.4, melody: 0.5, lowpass: 20000 }, // between combos, music built
    afterMiss: { drums: 0.7, bass: 0, guitar: 0, melody: 0, lowpass: 420 },
    recover: { drums: 0.8, bass: 0.75, guitar: 0, melody: 0, lowpass: 5000 }, // the bar after a miss
    // level 0 = combo starts, level n = after press n (the last press launches the chorus at full)
    levels: {
      three: [
        { drums: 0.75, bass: 0.55, guitar: 0, melody: 0, lowpass: 900 },
        { drums: 0.95, bass: 0.95, guitar: 0.6, melody: 0, lowpass: 20000 },
        { drums: 1.05, bass: 1, guitar: 1.35, melody: 0, lowpass: 20000 },
      ],
      five: [
        { drums: 0.75, bass: 0, guitar: 0, melody: 0, lowpass: 900 },
        { drums: 0.8, bass: 0.9, guitar: 0, melody: 0, lowpass: 2600 },
        { drums: 0.95, bass: 0.95, guitar: 0.5, melody: 0, lowpass: 20000 },
        { drums: 1.05, bass: 1, guitar: 1.1, melody: 0, lowpass: 20000 },
        { drums: 1.1, bass: 1, guitar: 1.45, melody: 0, lowpass: 20000 },
      ],
    },
    chorus: { drums: 1.9, bass: 1.6, guitar: 1.9, melody: 2.2, lowpass: 20000 },
    // idea 4 without idea 2: the band still makes room for the tune (and more room when nothing is on the beat)
    motifBed: { drums: 0.8, bass: 0.75, guitar: 0, melody: 0, lowpass: 20000 }, motifBedLoose: { drums: 0.28, bass: 0.35, guitar: 0, melody: 0, lowpass: 900 },
    duck: { to: 0.06, holdMs: 400, backMs: 45 },          // idea 2's finisher: the music gets out of the way, then slams back
    plainDuck: { to: 0.4, holdMs: 250, backMs: 300 },    // the sound recipe's ordinary dip under a big hit
    // drums built from single taiko hits, added by level (idea 2): beats inside one beat, and loudness
    taiko: { three: [[], [0, 0.5], [0, 0.5, 0.75]], five: [[], [0], [0, 0.5], [0, 0.5], [0, 0.25, 0.5, 0.75]], gain: 0.5 },
    finisherCut: 0.36,                                   // the finisher's tail is cut so the band's return is heard
    pulse: 0.5,                                          // idea 1: the drum on every beat of a combo
    // idea 3: the note each hit plays (MIDI; the track is in E minor). three: B D E. five: E G A B E.
    hitNotes: { three: [71, 74, 76], five: [64, 67, 69, 71, 76] },
    hitHarmony: { three: [[59, 67], [62, 67], [64, 71]], five: [[59, 64], [62, 67], [64, 69], [67, 71], [71, 76]] }, // two brass notes under it
    motifUnderHit: 0.35,
    hitGain: { brass: 0.6, bell: 0.62, perfectBell: 0.85 },
    finisherChord: [52, 59, 64, 71, 76],
    // idea 4: [beat, MIDI, length in beats, loudness]. Dawnbreak = a broad horn call. Sunfall Rush = a racing violin run.
    motif: {
      three: { voice: 'horn', gain: 0.68, notes: [[0, 64, 1.4, 1], [1.5, 64, 0.45, 0.8], [2, 67, 0.95, 1], [3, 69, 0.95, 1], [4, 71, 1.4, 1], [5.5, 69, 0.45, 0.8], [6, 74, 1.4, 1], [7.5, 71, 0.45, 0.9], [8, 76, 3, 1.1], [8, 71, 3, 0.8]] },
      five: { voice: 'str', gain: 0.5, run: [[0, [76, 71, 76, 67]], [1, [76, 71, 76, 69]], [2, [76, 71, 79, 83]], [3, [76, 74, 71, 74]], [4, [71, 69, 71, 74]], [5, [79, 74, 79, 81]], [6, [81, 76, 81, 83]], [7, [83, 79, 83, 86]]], notes: [[8, 88, 0.5, 1.1], [8, 83, 0.5, 1]], brass: [[2.5, 71, 0.4, 0.55], [4.5, 74, 0.4, 0.55]] },
    },
  },

  // ---- round 2 (versions C and D): attacks that stay inside the music. Rules in flow.js.
  versions: [['A', 'Plain'], ['B', 'Round 1'], ['C', 'Accents'], ['D', 'Her own track'], ['E', 'It builds'], ['F', 'One long song'], ['G', 'Straight through'], ['H', 'Polished'], ['I', 'Drop streak'], ['J', 'Non-stop'], ['K', 'Finishers'], ['L', 'Readable']], startOn: 'L',
  tag: { name: 'Ysolde & partner', enter: ['Ysolde steps in', 'Partner steps in'], swapMs: 620 }, // the stand-in who alternates turns with Ysolde in version D's tag team
  looks: { neon: { three: { color: '#5CF2FF', glow: '92,242,255' }, five: { color: '#FF6BE6', glow: '255,90,225' } } },
  flow2: {
    minLeadMs: 1000,                       // shortest wait from choosing a combo to its first press; the last press always opens a bar
    topBars: { C: 2, e: 4, r: 4 },                            // how long the song stays at full height after a finisher
    tones: { Em: [4, 7, 11], G: [7, 11, 2], Am: [9, 0, 4], D: [2, 6, 9], Fsm: [6, 9, 1], E: [4, 8, 11], B: [11, 3, 6], Gsm: [8, 11, 3], Csm: [1, 4, 8], A: [9, 1, 4], AB: [11, 4, 6] }, // AB = the notes that fit both chords the track blends there
    chords: { // one per half bar, read off the tracks
      C: ['Em', 'Em', 'G', 'G', 'Am', 'Am', 'Am', 'Am', 'Em', 'Em', 'G', 'G', 'Am', 'Am', 'D', 'D'],
      e: ['Fsm', 'B', 'B', 'Gsm', 'Csm', 'A', 'A', 'AB'], r: ['E', 'B', 'B', 'Gsm', 'Csm', 'A', 'A', 'B'],
    },
    climb: { three: [66, 71, 76], five: [62, 66, 69, 73, 78] },   // how high each press reaches; the chord picks the exact note
    // the mix: resting, combo starts (leans back), each press climbs, the finisher tops it, and a lost fight.
    // C loops the battle track's two chorus sections; their strings and brass wait low until a finisher brings them out.
    C: { rest: { drums: 0.95, bass: 0.95, guitar: 0.7, melody: 0.4, lowpass: 20000 }, start: { drums: 0.86, bass: 0.9, guitar: 0.5, melody: 0.3, lowpass: 20000 }, startTau: 0.12,
      climb: [{ drums: 0.94, bass: 0.95, guitar: 0.65, melody: 0.38, lowpass: 20000 }, { drums: 1.05, bass: 1.05, guitar: 0.9, melody: 0.5, lowpass: 20000 }], top: { drums: 1.6, bass: 1.45, guitar: 1.6, melody: 1.9, lowpass: 20000 }, low: { drums: 0.3, bass: 0.5, guitar: 0.2, melody: 0.4, lowpass: 900 }, gap: { to: 0.4, beats: 0.75 } },
    e: { rest: { e_verse: 0.95 }, start: { e_verse: 0.88, high: 60 }, startTau: 0.06, climb: [{ e_verse: 0.92, high: 160 }, { e_verse: 0.92, high: 320 }, { e_verse: 0.92, high: 620 }], top: { e_drop: 1.4 }, low: { e_verse: 0.45, high: 300 }, gap: { to: 0.12, beats: 0.5 } },
    r: { rest: { r_verse: 0.6, e_verse: 0.6 }, start: { r_verse: 0.55, e_verse: 0.52 }, startTau: 0.12, climb: [{ r_verse: 0.62, e_verse: 0.55 }, { r_verse: 0.75, e_verse: 0.58 }], top: { r_drop: 0.85, e_drop: 0.8 }, low: { r_verse: 0.3, e_verse: 0.2, high: 300 }, gap: { to: 0.5, beats: 0.5 } },
    // r = the partner: Ysolde's track keeps running underneath and the partner's band plays on top, so the song stays one song
    // E = round 3: D's song in parts, and the fight's energy decides how many of them play. Only the player moves it: a finished
    // combo adds a step, a missed press takes one, the enemy never touches it. v_ = verse parts, d_ = drop parts, x_ = added on top.
    E: {
      steps: 3, holdBars: 3, afterMiss: 0.85,   // the highest step before the winning blow; a drop always plays 3 bars, and on until you act; after a miss the lower step's drop plays on, a little softer
      rest: [ // what a combo builds from at each step; the first is also how the fight opens
        { v_drums: 0.85, v_bass: 0.9, v_music: 0.85 },
        { v_drums: 0.92, v_bass: 0.92, v_music: 0.92, x_hat: 0.4 },
        { v_drums: 1, v_bass: 1, v_music: 1, x_hat: 0.55, x_arp: 0.4 },
        { v_drums: 1.1, v_bass: 1.05, v_music: 1.05, x_hat: 0.75, x_arp: 0.65 },
      ],
      top: [ // the drop a finished combo opens, by the step it reaches; the last one is the winning blow
        null,
        { d_drums: 1.3, d_bass: 1.3, d_music: 1.3 },
        { d_drums: 1.5, d_bass: 1.45, d_music: 1.55, x_hat: 1, x_arp: 1 },
        { d_drums: 1.75, d_bass: 1.6, d_music: 1.8, x_hat: 1.3, x_arp: 1.3, x_choir: 0.9 },
        { d_drums: 2, d_bass: 1.8, d_music: 2.05, x_hat: 1.5, x_arp: 1.5, x_choir: 2.2 },
      ],
      buildLean: 0.9, high: [60, 160, 320, 620], startTau: 0.06, gap: [{ to: 0.12, beats: 0.5 }, { to: 0.12, beats: 0.5 }, { to: 0.1, beats: 0.75 }, { to: 0.08, beats: 1 }],
      low: { v_bass: 0.4, v_music: 0.3, high: 300 }, rise: [0.85, 1, 1.15, 1.3], // the build's own roll and riser also grow
    },
    // F = round 4: one long song with five drops of its own. A combo skips to the build of a drop you have not heard yet; the last
    // drop is kept for the winning blow. Nothing plays on top of the song. Energy also gives power. Blocks: tools/strike-long.py.
    F: {
      rules: { enemy: { hp: 750 }, power: [1, 1.2, 1.4, 1.6, 1.8] }, // damage at each energy level: five finished combos in a row win; a miss makes it take longer
      gain: [1.1, 1.26, 1.41, 1.58, 1.74], win: 1.9, afterMiss: 0.85,  // how loud the song is at each level, and for the winning drop
      buildBars: 2, swell: 0.5, crash: 0.3, tail: 0.09, zap: 0.5,
      low: { f_song: 0.35, high: 300 },
    },
    // G = round 5: the same song in its own order, never cut. Energy opens the door to the next build; only the big combo gets a drop.
    // Stages are bars of the song: hold = the groove that repeats while energy is short, far = where a second repeat in a row starts, if the song has a spot that is not an old drop, build = its door, drop = where the big blow lands.
    G: {
      fromBar: 3, toBar: 103,
      stages: [{ hold: 3, build: 7, drop: 11 }, { hold: 23, far: 19, build: 27, drop: 31 }, { hold: 35, build: 39, drop: 43 }, { hold: 47, build: 51, drop: 55 }, { hold: 59, build: 67, drop: 71 }, { hold: 79, far: 75, build: 83, drop: 87 }],
      need: 2, startEnergy: 1,                 // finished combos to fill the energy; the fight opens with one already in
      minLeadBeats: 2.5, bigLeadBeats: 2, quickMs: 800, fitsBeats: 11, enemyBeats: 6.5, rideBeats: 11, // shortest wait to a first press (ordinary, big); how fast she is ready again when the build is near; room an ordinary combo must leave before a drop; length of the enemy's turn; room to pick the big combo
      gain: 1.8, zap: 0.22, fill: 0.3,
      answer: { hit: { air: 4, ms: 170, echo: 0.22, echoMs: 120 }, finish: { air: 6, ms: 420, echo: 0.6, echoMs: 380 } }, // the song brightens and throws an echo
      kit: { punch: 0.75, clap: 0.6, slam: 0.95, slamSmall: 0.6, stab: 0.34, big: 1.3, body: 0.3, climb: [60, 84], dur: 0.2 }, // hits tuned to the song: a drum, a clap and a short synth note the song is holding, rising through the combo; body = how much of the old impact is left
      ride: { sweep: [[8, 110], [4, 230], [2, 380]] }, // the last beats before the drop: the low end thins out step by step (beats before, Hz), then all of it comes back on the drop
      rules: { hero: { hp: 240 }, enemy: { hp: 1800, damage: [7, 9] }, parts: 6, chip: 0.45, chipFloor: 0.3, big: 1.3, need: 2, startEnergy: 1 }, // her health is six bars, one per drop. Ordinary hits do 45% damage and only scratch a bar that is below 30%; the big finisher takes all that is left of it
    },
    enterBars: 2, // a partner steps in at full height for this long, then the song settles
    blow: 0.6, zap: 0.45, hitGain: 0.85, brass: 0.42, saw: 0.42, reward: 0.5, answer: 0.42, pickup: 0.38, rollGain: 0.26, riser: 0.3, roll: [1, 0.5, 0.25], gapBeats: 0.5,
    missDip: { to: 0.45, holdMs: 180, backMs: 700 },
  },

  // ---- picture (stage units; the stage scales to the screen)
  stage: {
    wide: { w: 1440, h: 900, heroX: 445, enemyX: 950, groundY: 712, size: 0.42, square: 80, bgW: 1620, bgX: -90, bgY: 0 },
    tall: { w: 820, h: 1460, heroX: 215, enemyX: 600, groundY: 940, size: 0.43, square: 112, bgW: 2200, bgX: -760, bgY: -60 },
  },
  squareStartScale: 3, squareTurnDeg: 90, flashMs: 200,
};

// Version H plays by version G's numbers; the polish has its own (each group is one switch in polish.js).
STRIKE.flow2.H = STRIKE.flow2.G;
// Version I = H plus the drop streak: land big combos in a row and she performs a move of her own in the bars after the drop.
// Her health is 12 bars. A drop breaks one; the moves break 1, 2, 3 and 6. After the song's sixth drop it goes back to an earlier groove (bar 99 to 59), so the fight can go on.
{ const G = STRIKE.flow2.G, [, , , , five, six] = G.stages;
  STRIKE.flow2.I = { ...G, stages: [...G.stages, ...Array.from({ length: 8 }, () => [{ ...five, wrap: 99 }, six]).flat()],
    rules: { ...G.rules, enemy: { hp: 3600, damage: [7, 9] }, parts: 12, chain: true } }; }
// each move: bars = where its last blow may land (bars after the drop, the song's hardest one wins), from = first beat a blow may land, hits, gap = eighths between blows at least,
// hush = beats of held breath before the last blow, after = beats to enjoy it, lift = how high she is thrown, sky 0 to 1
STRIKE.encore = {
  2: { name: 'First Light', damage: 300, bars: [2], from: 3.5, hits: 3, gap: 2, hush: 1.5, after: 3, lastShare: 0.5, lift: 60, sky: 0.55, color: '#FFE27A', glow: '255,226,122', loud: 0.85 },
  3: { name: 'Morning Star', damage: 600, bars: [3, 4], from: 5, hits: 6, gap: 2, hush: 2, after: 3.5, lastShare: 0.45, lift: 110, sky: 0.8, color: '#FF9BD8', glow: '255,120,200', loud: 1 },
  4: { name: 'Black Sun', damage: 900, bars: [5, 6], from: 6, hits: 11, gap: 1, hush: 2.5, after: 4, lastShare: 0.45, lift: 135, sky: 1, color: '#C79BFF', glow: '160,100,255', loud: 1.1 },
  5: { name: 'A Thousand Suns', damage: 1800, bars: [6, 7], from: 7, hits: 20, gap: 1, hush: 3, after: 5, lastShare: 0.5, lift: 150, sky: 1, color: '#FFD24A', glow: '255,190,60', loud: 1.2 },
};
// Version J = I, but the game deals the combos (Brian, 2026-12-24). Six rhythms, each with its place in the song (chart.js reads it). The song plays once, bar 3 to 103:
// win before it ends. A finished combo adds a step of power, a miss takes one away. Finishing the combo before her turn also takes the sting out of her attack.
STRIKE.flow2.J = { ...STRIKE.flow2.G, need: 4, startEnergy: 0, leadBeats: 2, restBeats: 2, foe: { at: 2.5, beats: 3.5 }, endBar: 102,
  stages: [31, 43, 55, 71, 87].map((drop) => ({ drop })), // the song's first drop (bar 11) opens the fight; the five after it are the ones that count, so five in a row ends on the last
  chart: [
    { end: 6, id: 'three' }, { end: 8, id: 'three' }, { end: 11, id: 'pairs', foe: 1 },
    { end: 15, id: 'five' }, { end: 17, id: 'pairs' }, { end: 19, id: 'three', foe: 1 }, { end: 23, id: 'bell' }, { end: 25, id: 'pairs' }, { end: 27, id: 'bell' }, { end: 31, id: 'five', big: 1, foe: 1 },
    { end: 35, id: 'six' }, { end: 37, id: 'bell' }, { end: 39, id: 'pairs' }, { end: 43, id: 'six', big: 1, foe: 1 },
    { end: 47, id: 'three' }, { end: 49, id: 'pairs' }, { end: 51, id: 'bell' }, { end: 55, id: 'rise', big: 1, foe: 1 },
    { end: 59, id: 'five' }, { end: 61, id: 'bell' }, { end: 63, id: 'pairs', foe: 1 }, { end: 67, id: 'six' }, { end: 71, id: 'five', big: 1, foe: 1 },
    { end: 75, id: 'five' }, { end: 77, id: 'pairs' }, { end: 79, id: 'bell', foe: 1 }, { end: 83, id: 'six' }, { end: 87, id: 'rise', big: 1, foe: 1 },
    { end: 91, id: 'five' }, { end: 93, id: 'pairs' }, { end: 95, id: 'bell', foe: 1 }, { end: 99, id: 'five' }, { end: 101, id: 'three' },
  ],
  rules: { hero: { hp: 240 }, enemy: { hp: 2500, damage: [32, 38] }, guard: 0.4, power: [1, 1.1, 1.2, 1.3, 1.4], big: 1.6, chain: true, floors: [0.86, 0.7, 0.53, 0.36, 0.2, 0], /* how far down her health can go before drop 1, 2, 3, 4, 5, and after: she never falls before the song's last drop */ moves: { 2: 250, 3: 450, 4: 700, 5: 1500 },
    combos: { ...STRIKE.combos, // same beats as before for the first two; art = whose cut-in and colours it borrows
      pairs: { name: 'Twin Rays', beats: [4, 5, 7, 8], damage: [18, 20, 22, 55], art: 'three' },
      bell: { name: 'Morning Bell', beats: [4, 5.5, 7, 8], damage: [18, 22, 24, 56], art: 'five' },
      six: { name: 'Skylark Dance', beats: [3, 4, 5, 6, 7, 8], damage: [12, 14, 16, 18, 20, 60], art: 'three' },
      rise: { name: 'Rising Dawn', beats: [4, 6, 8, 9, 10, 11, 12], damage: [14, 16, 18, 20, 22, 24, 70], art: 'five' } } } };
// Version K = J with Brian's notes on it (2026-12-24). Energy is the way to the four finishers: each fires the first time its level is reached (levels.js), and the
// last one wins the fight. A drop has to be earned: the song has a big and a quiet version of every part (song-k.py), and only a landed combo opens the big one.
// Nobody hits her; the song running out is the only way to lose. The lane shows every press on its way (lane.js), and a new rhythm is played to her once before she plays it.
STRIKE.flow2.K = { ...STRIKE.flow2.G, need: 1, startEnergy: 0, leadBeats: 1, restBeats: 2, endBar: 102, rideBeats: 6,
  stages: [[7, 11], [27, 31], [39, 43], [51, 55], [67, 71], [83, 87]].map(([build, drop]) => ({ build, drop })),
  two: { low: 1.35, warm: 0.16, warmMax: 2, lift: 0.9, air: 2 }, // the quiet song: its loudness, how much of the full one each finished combo brings back, and up to how often; the big song: loudness of its extra part, brightness
  laneUp: { wide: 48, flat: 26, tall: 46 },              // how far down the fighters stand, in screen pixels, so the lane fits between their heads and the health bars
    call: { times: 2, gain: 0.6, after: 0.75 },            // a combo's rhythm is played to her before she has to play it, the first times she meets it; after = beats of quiet since the last press
  chart: [
    [6, 'three'], [9, 'pairs'], [11, 'pairs', 1],
    [13, 'three'], [15, 'pairs'], [17, 'three'], [21, 'five'], [23, 'three'], [27, 'bell'], [31, 'five', 1],
    [33, 'three'], [35, 'bell'], [39, 'six'], [41, 'bell'], [43, 'six', 1],
    [45, 'three'], [51, 'rise'], [55, 'rise', 1],
    [57, 'pairs'], [59, 'five'], [61, 'bell'], [63, 'six'], [65, 'pairs'], [67, 'five'], [69, 'bell'], [71, 'six', 1],
    [73, 'bell'], [75, 'five'], [77, 'pairs'], [79, 'six'], [81, 'three'], [83, 'five'], [87, 'rise', 1],
    [89, 'three'], [91, 'five'], [93, 'pairs'], [95, 'six'], [97, 'bell'], [99, 'five'], [101, 'three'],
  ].map(([end, id, big]) => ({ end, id, ...(big ? { big } : {}) })),
  rules: { enemy: { hp: 3000 }, big: 1.6, gain: 1, bigGain: 3, miss: 0,
    levels: [{ need: 3, power: 1, move: 2 }, { need: 6, power: 1.15, move: 3 }, { need: 7, power: 1.3, move: 4 }, { need: 5, power: 1.5, move: 5 }, { need: 1, power: 1.5 }], // steps of energy to each finisher, and how hard she hits on the way there
    floors: [0.85, 0.65, 0.42, 0.18, 0], // her health cannot fall below this before the finisher that takes it further
    moves: { 2: 250, 3: 450, 4: 700, 5: 1500 }, combos: STRIKE.flow2.J.rules.combos } };
STRIKE.polish = {
  tight: { makeup: 1.2413 },                                   // the limiter lifts everything a little; a hit that skips it needs the same lift
  mix: { foe: 0.5, miss: 0.6, dip: { to: 0.74, holdMs: 70, backMs: 150 } }, // her sounds and the miss, against version G; the song's lean under a press
  build: { push: 0.05, snap: 5, dark: 0.7 },                 // riding the build: the camera's push on each beat, how fast it lets go, how dark the field gets
  drop: { clear: 0.9 },                                      // how much of the light is kept off the hero at a finisher
  enemy: { push: 1.7, last: 1.15, lastTall: 0.3, lean: 9, squash: 0.12, break: 0.5 }, // her flinch against version G, and the shatter one beat after a drop; lastTall: on an upright phone there is less room behind her
  steady: { frames: 10, slowMs: 25, share: 0.25, step: 0.7, least: 0.49 }, // effects drawn with fewer dots once a quarter of the frames in one burst of effects come late
  idle: { sway: 0.9 },                                       // degrees each figure leans while waiting, over two bars
  // what a repeated phrase wears, in turn. thin = the low end stays out for the first bars; hat / ohat / clap = beats inside a bar
  loops: { looks: {
    hats: { ohat: [0.5, 1.5, 2.5, 3.5], air: 3 },
    thin: { thinFrom: 0, thinBars: 1, high: 200, hat: [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5] },
    claps: { clap: [1, 3], hat: [0.75, 1.75, 2.75, 3.5, 3.75] },
    breath: { thinFrom: -1, thinBars: 1, high: 200, ohat: [1.5, 3.5] },   // the last bar leans out, so the next phrase lands
    drive: { hat: [0, 0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 2.25, 2.5, 2.75, 3, 3.25, 3.5, 3.75], clap: [1, 3], air: 3 },
  }, gain: { hat: 1, ohat: 1.1, clap: 0.6 } },
  skip: { gain: 0.75, dip: { to: 0.3, holdMs: 330, backMs: 500 } },
  ends: { countBeats: 4, count: 0.5, windMs: 1500, sting: [[0, 0], [0.5, 1], [1, 2], [1.5, 3], [2, 4]], stingGain: 0.5 }, // [beat, step up the song's own notes]
  grade: { ting: 0.5 },                                      // the bright note only a perfect press adds
};

// Version L: version K, but a fast attack can be read as it comes, without the lane (the studio recipe "Making fast timed presses readable").
// The press rules differ in one way: a press that comes sooner than fastMs after the one before has a wider window.
// The recipe says 380; this song's quickest presses are one beat apart, 400 ms, so the line sits just above them.
{ const K = STRIKE.flow2.K; STRIKE.flow2.L = { ...K, rules: { ...K.rules, press: { ...STRIKE.press, bounceMs: 90, fastMs: 410, fastWide: 1.18 } },
  cue: { ahead: 3, leadMs: 1240, turnDeg: 29,                     // boxes on screen at once, how early the later ones open, how far a box is turned 800 ms out
    holdMs: 230, holdPart: 0.36, first: 460, dashMs: 280,         // hold the last blow, then coil; before the first press: run in, then coil for this long
    lunge: 170, lungePart: 0.36, cutAt: 0.35,                     // the lunge ends on the press; the blade's trail starts this far into it
    pull: 58, lean: 9, squash: 0.09, creep: 0.09,                 // the coil: back, leaning, pressed down; the camera moves in
    rise: { gain: 0.36, from: 60, step: 2 } } }; }                // the tone that climbs to the note the song holds at the press
