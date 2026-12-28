// Small helpers shared by the tables of worth: galaxy4-worth.mjs (resources, planets) and galaxy4-learned.mjs (technologies, callings).
export const FEW = { games: 100, systems: 30, model: 60, world: 60 }; // below these a number is marked as too few to read: games for a table, systems for a share, games for the four resources taken together, games for a world, systems for a technology or a calling
export const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length, pc = (x) => `${Math.round(x * 100)}%`, sign = (x, d = 0) => { const t = Math.abs(x).toFixed(d); return (+t === 0 ? '' : x > 0 ? '+' : '-') + t; }, many = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`, pts = (x) => sign(x * 100);
const EDGE = [10, 20, 30, 45, 60, 75]; export const cell = (t, s, p) => `${EDGE.filter((e) => t >= e).length}${s}${Math.min(2, p)}`; // a like moment: part of the game, standing in Strength, first / second / further back in Prestige
// Numbers already counted, kept as stretches [first, last].
export const has = (list = [], x) => list.some(([a, b]) => x >= a && x <= b);
export function mark(list, x) { list.push([x, x]); list.sort((a, b) => a[0] - b[0]); for (let i = list.length - 1; i > 0; i--) if (list[i][0] <= list[i - 1][1] + 1) { list[i - 1][1] = Math.max(list[i - 1][1], list[i][1]); list.splice(i, 1); } }
// Of n systems that won `won` games: how much more often than all systems at like moments. cells: how many of them stood where; all: { cell: [systems, wins] }. m: what chance alone does in 95 of 100 cases.
export function against(cells, all, n, won, wide = 1) { let like = 0, v = 0; for (const [c, k] of Object.entries(cells)) { const p = all[c][1] / all[c][0]; like += k * p; v += k * p * (1 - p); } return { fair: (won - like) / n, m: 1.96 * wide * Math.sqrt(v) / n }; }
