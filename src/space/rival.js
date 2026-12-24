// How a computer side decides. It plays by the player's rules with what it can see: signals like everyone, and a world's worth only once its own ship has surveyed it.
// Each turn: survey where its ships are; settle the world it wants most, or save up for it; send idle ships to the signal it likes best for the distance. S.plan says in words what it is after.
import { GAME as G, byId } from './data.js';
import * as R from './rules.js';

// What a surveyed world is worth to side i if settled now, in Prosperity by the end.
export function worth(S, i, id, taste, love = 1) {
  const f = byId[id].fx, left = G.turns - S.turn + 1, mine = R.owned(S, i).length, open = S.worlds.filter((w) => w.owner < 0).length, su = Math.max(0, Math.min(1.1, (left - 5) * .085)); // Supply is worth less and less as the game runs out of turns to spend it
  let v = (f.p ?? 0) * left + (f.gp ?? 0) + (f.s ?? 0) * left * su + (f.gs ?? 0) * su; if (f.each) v += f.each * (mine + 2) * left * su; if (f.perSurvey) { const n = S.worlds.filter((w) => !w.seen[i]).length; v += f.perSurvey * (S.worlds.length - n + Math.min(left / 2, n) * .8); } if (f.speed) v += left; if (f.gate) v += Math.min(open, left / 2) * 5 * su + left; if (f.hoard) v += left * 2; if (f.ships) v += f.ships * 10 * su; if (f.double) { const g = R.income(S, i); v += Math.max(0, g.p - G.home.p) * left + left * 2; }
  return v * (taste && byId[id].signal === taste ? love : 1);
}

export function think({ taste, save = G.rival.save, third = G.rival.third, like = G.rival.taste, fickle = 0, rnd, first = 0, love = taste === 'state' ? G.rival.love : 1 } = {}) {
  return (S, i) => {
    const me = S.sides[i], t = taste === 'state' ? S.taste : taste, left = G.turns - S.turn + 1; let plan = null; if (first && S.turn >= first && me.ships.length < 3) R.build(S, i);
    for (const s of me.ships) if (s.at && s.at !== 'home' && !s.to && R.world(S, s.at).owner < 0 && R.canSurvey(S, i, s.at)) R.survey(S, i, s.at);
    for (let go = true; go;) {
      go = false; const inc = R.income(S, i).s, list = S.worlds.filter((w) => w.owner < 0 && w.seen[i]).map((w) => { const c = R.settleCost(S, i, w.id), wait = Math.max(0, Math.ceil((c - me.supply) / inc)), v = worth(S, i, w.id, t, love) * (1 - wait / left); return { w, c, wait, v, net: v - c * .8 * Math.max(0, Math.min(1.1, (left - 5) * .085)) }; }).filter((o) => o.net > 0 && o.wait < left && o.wait <= save).sort((a, b) => b.v / (b.c + 3 * b.wait) - a.v / (a.c + 3 * a.wait));
      const best = list.find((o) => o.w.id === me.want) ?? list[0]; me.want = best?.wait ? best.w.id : null; if (best) { if (!best.wait) { R.settle(S, i, best.w.id); go = true; } else plan = { k: 'save', id: best.w.id, wait: best.wait }; }
    }
    if (!plan && S.turn >= third && left > 9 && me.ships.length < 3 && R.canBuild(S, i)) R.build(S, i);
    // Ships: a target that was taken is given up; anything else is flown to the end.
    for (const s of me.ships) if (s.to && (R.world(S, s.to).owner >= 0 || R.world(S, s.to).seen[i])) s.to = null;
    for (const s of me.ships) {
      if (s.to) continue; const busy = me.ships.map((o) => o.to); const list = S.worlds.filter((w) => w.owner < 0 && !w.seen[i] && !busy.includes(w.id)).map((w) => { const d = R.turnsTo(S, i, s, w), first = S.sides[1 - i]?.ships.some((o) => o.to === w.id && R.turnsTo(S, 1 - i, o, w) < d - 1); return { w, d, v: (byId[w.id].signal === t ? like : 1) * (first ? .6 : 1) / (d + .8) * (1 + (rnd ? rnd() * fickle : 0)) }; }).filter((o) => o.d < left).sort((a, b) => b.v - a.v);
      if (list[0]) R.send(S, i, s, list[0].w.id);
    }
    if (i === 1) S.plan = plan ?? (() => { const a = me.ships.filter((s) => s.to).sort((a, b) => (byId[b.to].signal === t) - (byId[a.to].signal === t))[0]; return a ? { k: 'go', id: a.to, turns: R.turnsTo(S, i, a, R.world(S, a.to)), liked: byId[a.to].signal === t } : { k: 'rest' }; })();
  };
}
