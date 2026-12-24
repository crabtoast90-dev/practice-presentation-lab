// Tidewatch: every number of the grid fight. Which were published by players, read off screenshots or guessed: the table in REPORT-grid.md.
export const GRID = {
  line: { max: 100, half: 50, burst: 100 }, ap: 100, step: 7, diag: 10,
  arc: { side: 60, back: 150, sideX: 1.25, backX: 1.5, sideDodge: 0.5, backDodge: 0 }, minHit: 5,
  // '.' floor, '#' stone (blocks steps and shots), '~' pool (blocks steps only), ' ' sea. Row 0 is the far side.
  board: [
    '  ....~...  ',
    ' ...#...... ',
    '........##..',
    '..#.........',
    '.....~~.....',
    '....~~~...#.',
    '.#..........',
    '.#....#.....',
    '........#...',
    ' ...........',
    '  ........  ',
  ],
  kinds: {
    breaker: { side: 'hero', name: 'Maren', cls: 'Breaker', hp: 540, arm: 19, dodge: 12, dmg: 72, crit: 5, critX: 1.38, start: 14, skills: ['cleave', 'fall'] },
    bulwark: { side: 'hero', name: 'Otta', cls: 'Bulwark', hp: 600, arm: 60, dodge: 2, dmg: 72, crit: 5, critX: 1.38, start: 20, steady: true, skills: ['thrust', 'ram'] },
    lamp: { side: 'hero', name: 'Wren', cls: 'Lamplighter', hp: 466, arm: 27, dodge: 11, dmg: 72, crit: 5, critX: 1.38, start: 0, skills: ['volley', 'cover'] },
    skim: { side: 'foe', name: 'Skim', hp: 260, arm: 8, dodge: 10, dmg: 0, crit: 5, critX: 1.38, move: 6, back: 40, ai: 'pack', hit: { n: 2, base: 88 } },
    diver: { side: 'foe', name: 'Diver', hp: 700, arm: 30, dodge: 0, dmg: 0, crit: 5, critX: 1.38, move: 4, back: 55, ai: 'near', hit: { n: 1, base: 320 }, wind: { base: 380, after: 25, push: 20 }, counter: { base: 120 } },
  },
  skills: {
    cleave: { name: 'Cleave', kind: 'instant', ap: 30, reach: 1, n: 1, base: 590, k: 1, turns: true },
    fall: { name: 'Falling Tide', kind: 'delayed', ap: 30, after: 30, n: 1, base: 800, k: 1, tiles: 2 },
    thrust: { name: 'Triple Thrust', kind: 'instant', ap: 30, reach: 1, n: 3, base: 164, k: 1 / 3, turns: true },
    ram: { name: 'Ram', kind: 'instant', ap: 20, reach: 1, n: 1, base: 60, k: 1 / 3, push: 25, turns: true, always: true },
    volley: { name: 'Volley', kind: 'instant', ap: 25, reach: 5, n: 3, base: 50, k: 1 / 3, sight: true, holds: true },
    cover: { name: 'Covering Shot', kind: 'interruption', hp: 0.1, reach: 10, n: 2, base: 50, k: 1 / 3 },
  },
  // where everyone begins, and what the tide brings: at = timeline units from the start, seen `ahead` units before it lands
  heroes: [['lamp', 4, 9], ['breaker', 5, 9], ['bulwark', 4, 8]],
  foes: [['skim', 3, 2, 30], ['skim', 8, 1, 36], ['skim', 6, 1, 42], ['diver', 9, 3, 48], ['diver', 2, 1, 54]],
  ahead: 45,
  waves: [
    { at: 95, foes: [['skim', 0, 3], ['skim', 11, 7], ['diver', 3, 0], ['skim', 11, 5]] },
    { at: 190, foes: [['skim', 11, 3], ['diver', 8, 0], ['diver', 0, 6], ['skim', 0, 3]] },
  ],
  arriveInit: [20, 26, 32, 38],
};
