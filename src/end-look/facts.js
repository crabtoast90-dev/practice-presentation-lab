// What the end screen says, as a list of single facts, each with a name of its own. Every version puts the name on the element that shows the fact (data-f), so the check can compare word by word with today's screen.
import SIGNS from './signs.json';
export const ICON = SIGNS.icons, NAME = SIGNS.names, tall = () => innerHeight > innerWidth;
export const numsOf = (F, i) => (tall() ? F.short[i] : F.board.slots[i].nums);
const after = (F) => { const c = F.after.find((t) => t.startsWith('Your capital was')), t = F.after.find((x) => x.startsWith('You learned')); return { call: c?.match(/was (.+), level (\d+)\.$/)?.slice(1) ?? null, tech: t ? t.replace(/^You learned |\.$/g, '').split(/, | and /) : [] }; };
const war = (F) => F.fights?.match(/you won ([\d.k]+) Prestige and lost ([\d.k]+) Prestige/)?.slice(1) ?? null;
export const more = (F) => ({ ...after(F), war: war(F) });
export const splitBest = (b) => { const [rarity, kept] = b.say.split(', '); return { ...b, rarity: rarity.toLowerCase(), word: rarity, kept: !!kept }; };
export function facts(F) {
  const o = { title: F.title, lead: F.lead, year: F.year }, m = more(F);
  F.stand.forEach((x, i) => { o[`stand.${i}.place`] = String(x.place); o[`stand.${i}.name`] = x.name; o[`stand.${i}.build`] = x.build; o[`stand.${i}.score`] = x.score; });
  F.graph.forEach((n, i) => { o[`mark.${i}`] = n; }); for (const y of [0, 30, 60, 90]) o[`axis.${y}`] = `Year ${y}`;
  F.turns.forEach((t, i) => { o[`turn.${i}.year`] = t.year; o[`turn.${i}.text`] = t.text; });
  F.earn.forEach((e, i) => { o[`earn.${i}.name`] = e.name; o[`earn.${i}.v`] = e.v; }); if (m.war) { o['war.won'] = m.war[0]; o['war.lost'] = m.war[1]; }
  o['sum.might'] = F.board.sum[0].split(' ')[0]; o['sum.wall'] = F.board.sum[1].split(' ')[0]; F.board.sets.forEach((s) => { o[`set.${s.k}`] = s.text; });
  F.board.slots.forEach((s, i) => { if (s.empty) return; o[`slot.${i}.name`] = s.name; if (s.rarity) o[`slot.${i}.rarity`] = s.rarity; o[`slot.${i}.pop`] = s.pop; numsOf(F, i).forEach((n) => { o[`slot.${i}.${n.k}`] = n.v; }); if (s.home) o[`slot.${i}.home`] = s.home; if (s.front) o[`slot.${i}.front`] = s.front; });
  F.best.map(splitBest).forEach((b, i) => { o[`best.${i}.name`] = b.name; o[`best.${i}.rarity`] = b.word; if (b.kept) o[`best.${i}.kept`] = 'with you to the end'; });
  F.tallies.forEach((t, i) => { o[`tally.${i}.v`] = t.v; o[`tally.${i}.say`] = t.say; }); if (m.call) { o['call.name'] = m.call[0]; o['call.lv'] = `level ${m.call[1]}`; } m.tech.forEach((t, i) => { o[`tech.${i}`] = t; });
  return o;
}
// The worlds of a game in one list each: the six with you at the end, joined with what they earned and whether they are among the finds; and whatever is left over.
export function worlds(F) {
  const best = F.best.map(splitBest), six = F.board.slots.map((s, i) => (s.empty ? null : { i, s, w: F.mine[i], e: F.earn.findIndex((x) => x.name === s.name), b: best.findIndex((x) => x.name === s.name) }));
  const used = (n) => six.some((x) => x?.s.name === n), rest = []; F.earn.forEach((e, i) => { if (!used(e.name)) rest.push({ name: e.name, id: e.id, e: i, b: best.findIndex((x) => x.name === e.name) }); }); best.forEach((b, i) => { if (!used(b.name) && !rest.some((r) => r.name === b.name)) rest.push({ name: b.name, id: b.id, e: -1, b: i }); });
  return { six, rest, best };
}
// An element that shows one or more facts.
export const f = (keys, text, tag = 'span', cls = '') => `<${tag} data-f="${keys}"${cls ? ` class="${cls}"` : ''}>${text}</${tag}>`;
export const sign = (k, color) => `<i class="sg" style="color:${color ?? NAME[k]?.color ?? '#cdd6e8'}" title="${NAME[k]?.name ?? k}">${ICON[k]}</i>`;
export const buildSigns = (b) => b.split(' and ').map((n) => Object.entries(NAME).find(([, v]) => v.name === n)?.[0]).filter(Boolean);
export const portrait = (id) => `./end-look/portraits/${id}.webp`;
export const NUMS = { energy: 'Energy', food: 'Food', science: 'Science', prestige: 'Prestige', strike: 'Strike', wall: 'Health' };
