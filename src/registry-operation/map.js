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
// where the squad can start. west is always open, the others need the job "Find a way in"; on the pier's nights the road is the plain one
export const WAYS = { west: [[1, 11], [0, 10], [1, 13], [0, 12]], quay: [[13, 0], [14, 0], [15, 0], [16, 0]], road: [[19, 13], [22, 13], [19, 12], [22, 12]], pier: [[26, 1], [26, 0], [25, 0], [24, 0]] }, WAY0 = 'road';
export const GATE = [12, 1];
export const WARD_AT = { reyes: [9, 1], imani: [3, 1], teddy: [18, 6], shed: [35, 3] };
// Who stands watch. route: they walk it round and round; one place only: they stand and look about
export const WATCH = [
  { at: [4, 8], route: [[4, 8], [9, 8], [9, 10], [4, 10]] },
  { at: [8, 6], route: [[8, 6], [3, 6]] },
  { at: [7, 4], route: [[7, 4]], looks: [[-1, 0], [0, 1], [1, 0], [0, 1]] },
  { at: [10, 9], route: [[10, 9], [10, 12], [5, 12]] },
  { at: [16, 4], route: [[13, 4], [22, 4]] },
  { at: [21, 8], route: [[22, 8], [13, 8]] },
  { at: [18, 12], route: [[13, 12], [18, 12], [18, 10], [13, 10]] },
  { at: [28, 7], route: [[28, 7], [28, 4]] },
  { at: [27, 9], route: [[27, 9], [31, 9]] },
  { at: [32, 5], route: [[32, 5], [32, 7]] },
];
// who goes home first when the watch is thinned; who is added when there is heat; who stands over somebody who is always watched
export const THIN = [1, 3, 6, 4, 0, 5, 9, 2];
export const MORE = [{ at: [24, 6], route: [[24, 6]], looks: [[-1, 0], [0, -1], [-1, 0], [0, 1]] }, { at: [6, 8], route: [[6, 8], [6, 10]] }];
export const GUARDS = [{ at: [5, 1], route: [[5, 1]], looks: [[-1, 0], [0, 1], [-1, 0], [0, 1]] }, { at: [4, 3], route: [[4, 3]], looks: [[-1, 0], [0, -1], [0, 1], [-1, 0]] }];
// the nights on the pier: the shed, where Lantern keeps people, and the moored ferry, where the ace is alone
export const POSTS = {
  back: [{ at: [34, 4], route: [[34, 4]], looks: [[-1, 0], [0, 1], [-1, 0], [0, -1]], kind: 'soldier' }, { at: [35, 6], route: [[35, 6]], looks: [[0, -1], [-1, 0]], kind: 'soldier' }, { at: [32, 4], route: [[32, 4], [32, 7]] }, { at: [28, 7], route: [[28, 7], [28, 4]] }, { at: [21, 8], route: [[22, 8], [13, 8]] }, { at: [22, 4], route: [[13, 4], [22, 4]] }],
  hunt: [{ at: [31, 11], route: [[31, 11]], looks: [[-1, 0], [0, -1], [-1, 0]], kind: 'soldier' }, { at: [27, 9], route: [[27, 9], [31, 9]] }, { at: [28, 7], route: [[28, 7], [28, 4]] }, { at: [21, 8], route: [[22, 8], [13, 8]] }],
};
export const SECOND = { // two more on the second night, whatever was thinned out
  yard: [{ at: [20, 8], route: [[20, 8]], looks: [[-1, 0], [0, -1], [1, 0], [0, -1]], kind: 'soldier' }, { at: [23, 9], route: [[23, 9]], looks: [[-1, 0], [0, -1], [-1, 0]], kind: 'soldier' }],
  pier: [{ at: [31, 6], route: [[31, 6]], looks: [[-1, 0], [0, 1], [0, -1]], kind: 'soldier' }, { at: [29, 5], route: [[29, 5], [26, 5]], kind: 'caller' }],
};
export const ACE_POST = { hunt: { at: [32, 10], route: [[32, 10]], looks: [[0, -1], [-1, 0], [0, 1], [-1, 0]] }, waiting: { at: [23, 5], route: [[23, 5], [23, 10]] } };
export const CACHES = { yard: [[12, 6], [22, 3]], pier: [[27, 7], [23, 6]] }; // where a planted cache lies: gold on the ground
const SHED = [[35, 5], [35, 6]], HEAD = [[25, 6], [25, 7]], LANDING = [[32, 8]], ROAD = [[16, 13], [17, 13]], BOAT = [[22, 0], [23, 0]];
// the ways out of a night: { id, name, at, shut }
export const EXITS = (o) => { const l = []; if (o.kind === 'extract') { l.push({ id: 'shed', name: 'The shed door', at: SHED, shut: !o.exit }); if (o.exit > 1) l.push({ id: 'head', name: 'The pier door', at: HEAD }); } else { l.push({ id: 'road', name: 'The road', at: ROAD }); if (o.exit) l.push({ id: 'head', name: 'The pier door', at: HEAD }); if (o.exit > 1 && o.kind === 'back') l.push({ id: 'landing', name: 'The south landing', at: LANDING }); } if (o.boat) l.push({ id: 'boat', name: 'The boat', at: BOAT }); return l; };
export const VAN = [[12, 13], [13, 13], [12, 12], [12, 11], [13, 12], [12, 10]];
export const VAN_EAST = [[22, 11], [22, 13], [23, 13], [24, 13], [22, 12], [23, 12], [24, 12]]; // the later vans stop nearer the pier
export const HOLLIS_AT = [[24, 12], [24, 2], [15, 12], [29, 6]];
const FLOOR = ',._=D';
// a yard full of cars, when the harbour clerk has held the ferry: more low cover, nothing taller
export const CARS = [[15, 2], [16, 2], [19, 2], [20, 2], [14, 6], [15, 6], [20, 6], [21, 6], [19, 10], [20, 10]];
let more = new Set(); export const park = (on) => { more = new Set(on ? CARS.map(([x, y]) => y * 64 + x) : []); };
export const tile = (x, y) => (more.size && more.has(y * 64 + x) ? 'c' : ROWS[y]?.[x] ?? ' ');
export const floor = (c) => FLOOR.includes(c);
export const inside = (x, y) => { const c = tile(x, y); return c === ',' || c === 'D'; };
