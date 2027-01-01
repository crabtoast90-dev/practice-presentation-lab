// Where the probes that stand still will fly to (Brian, 2026-12-31: "We should show the normal indicators they have once they start moving right away"). Page side only: the rules send a probe off once the years run; until then this asks the same rule (scout) on copies of the probes, so what is drawn is what will happen, and the game itself never hears of the question.
import { scout } from './game.js';
const free = (p) => p.auto && p.at != null && !p.path.length && !p.queue.length && !p.goal;
// Copies of the resting probes that have somewhere to go, each with its way (path) and its place (to). Whoever may leave first chooses first, as in the rules.
export function heading(G, i = 0) {
  const s = G.sys[i]; if (G.over || !s.probes.some(free)) return [];
  const probes = s.probes.map((p) => ({ ...p })), sys = G.sys.slice(); sys[i] = { ...s, probes }; const T = { ...G, sys };
  return probes.filter(free).sort((a, b) => Math.max(G.t, a.next ?? 0) - Math.max(G.t, b.next ?? 0) || a.n - b.n).filter((p) => scout(T, i, p));
}
