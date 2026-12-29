// The ferry terminal, seen from above: north is up. 37 by 14.
//   , floor indoors   . outdoors   _ the pier   = the ferry's deck   D the way out
//   # wall   V container or van (tall, blocks sight)   w glass   o something low   c a parked car   ~ water   + a locked gate (Walk the yard opens it)
export const ROWS = [
  '..##########.............' + '..~~~~~~~~~~',
  '..#,,,#,,,,#+VVVVVVVVVVVV' + '~_~~~~~~~~~~',
  '..#,o,#,o,,#.............' + '~_~~~~~~####',
  '..,,,,#,,,,#.cc.cc..cc.cc' + '~_~~~~~~#,,#',
  '..#,o,,,,o,,.............' + '____oo__,,,#',
  '..###,###,##..cc.VV.cc...' + 'o_____o_#,D#',
  '..#,,,,,,,,#.......o.....' + '__oo____#,D#',
  '..w,oo,,oo,w.cc..cc..cc.o' + '_____oo_,,,#',
  '..,,,,,,,,,,.............' + '~_~~~~~_####',
  '..,,oo,,oo,,..VV.cc.cc...' + '~=======~~~~',
  '..w,,,,,,,,w.........o...' + '~=o##o==~~~~',
  '..#,#,oo,#,#.cc.cc..VV.cc' + '~=======~~~~',
  '..#,,,,,,,,,.............' + '~#######~~~~',
  '..##########..cc..o.cc...' + '~~~~~~~~~~~~',
];
export const W = 37, H = 14;
export const PLACES = [{ id: 'terminal', name: 'The terminal', x: 0, to: 11 }, { id: 'yard', name: 'The yard', x: 12, to: 24 }, { id: 'pier', name: 'The pier', x: 25, to: 36 }];
export const START = [[1, 11], [0, 10], [1, 13], [0, 12]];          // Sayo, Mikage, Akane, Kaya
export const REYES_AT = [9, 1];
export const GATE = [12, 1];
// Who stands watch. route: they walk it round and round; one place only: they stand and look about
export const WATCH = [
  { at: [4, 8], route: [[4, 8], [9, 8], [9, 10], [4, 10]] },
  { at: [8, 6], route: [[8, 6], [3, 6]] },
  { at: [7, 4], route: [[7, 4]], looks: [[-1, 0], [0, 1], [1, 0], [0, 1]] },
  { at: [10, 9], route: [[10, 9], [10, 12], [5, 12]] },
  { at: [16, 4], route: [[13, 4], [22, 4]] },
  { at: [21, 8], route: [[22, 8], [13, 8]] },
  { at: [18, 12], route: [[13, 12], [18, 12], [18, 10], [13, 10]] },
  { at: [29, 7], route: [[29, 7], [29, 4]] },
];
export const VAN = [[12, 13], [13, 13], [12, 12], [12, 11], [13, 12], [12, 10]];
export const VAN_EAST = [[21, 13], [22, 13], [23, 13], [24, 13], [22, 12], [23, 12], [24, 12]]; // the later vans stop nearer the pier
export const HOLLIS_AT = [[24, 12], [24, 2], [15, 12], [28, 6]];
const FLOOR = ',._=D';
export const tile = (x, y) => ROWS[y]?.[x] ?? ' ';
export const floor = (c) => FLOOR.includes(c);
export const inside = (x, y) => { const c = tile(x, y); return c === ',' || c === 'D'; };
