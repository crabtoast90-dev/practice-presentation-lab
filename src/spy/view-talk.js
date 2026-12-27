// Setting up, the picture: Lena at the bar.
import { TALK as N } from './data.js'; import { TALK as T } from './words.js'; import { h, back, load, button, press, tell } from './ui.js'; import { audio } from './audio.js';
import * as R from './talk.js';
export async function play(s, root) {
  ['pleased', 'afraid', 'tempted', 'suspicious', 'leaving'].forEach((e) => load(`lena-${e}`)); const face = (e) => back(e === 'guarded' ? 'lena' : `lena-${e}`, { at: '78% 20%' });
  const line = h('p.line'), you = h('p.you'), box = h('div.lines'), read = h('p.read', { ariaLive: 'polite' }), steps = h('ol.trust'), sus = h('div.sus', {}, h('i'), h('b', { style: `left:${N.leaves}%` })), count = h('p.count');
  root.append(h('div.talkbox', {}, h('div.meters', {}, h('div', {}, h('small', {}, 'What she gives you'), steps), h('div', {}, h('small', {}, 'Suspicion (at the line she leaves)'), sus)), count, you, line, read, box));
  const meters = () => { steps.replaceChildren(...[['time', 'The time', 0], ['room', 'The room', N.time], ['door', 'A door left open', N.room]].map(([k, n, from]) => h(`li${s.trust >= N[k] && (k !== 'door' || s.suspicion < N.doorSuspicion) ? '.on' : ''}`, {}, h('i', { style: `--k:${Math.max(0, Math.min(1, (s.trust - from) / (N[k] - from)))}` }), n))); sus.firstChild.style.width = `${s.suspicion}%`; sus.classList.toggle('high', s.suspicion >= N.leaves * .6); };
  await face('guarded'); meters();
  while (!s.over) {
    count.textContent = `Exchange ${s.n + 1} of 4`; you.textContent = ''; read.textContent = ''; line.textContent = T.asks[s.n]; tell(T.asks[s.n]);
    const id = await new Promise((ok) => box.replaceChildren(...R.offers(s).map((o) => { const b = button(T.lines[o.id][0], () => ok(o.id), { cls: o.mark ? 'marked' : 'plain', note: o.early ? 'Her money. This ends it.' : o.mark ? `Pulls ${T.lever[o.mark]}` : null, sound: 'glass' }); b.dataset.id = o.id; return b; })));
    const x = R.say(s, id), [mine, reply, mood] = T.lines[id]; face(s.over === 'left' ? 'leaving' : x.again ? 'suspicious' : mood); you.textContent = mine; line.textContent = x.again ? T.again[x.lever] : reply; tell(line.textContent); meters(); if (x.s > 15) audio.play('phone', .6);
    read.className = `read ${x.t && !x.again ? 'good' : 'bad'}`; read.textContent = x.early ? 'She takes the deal.' : x.again ? `The same lever twice, ${T.lever[x.lever]}. She noticed. Suspicion +${x.s}.` : x.lever ? `That pulled ${T.lever[x.lever]}. Trust +${x.t}${x.s ? `, suspicion +${x.s}` : ''}.` : `${T.miss}. Suspicion +${x.s}.`;
    const [b, p] = press('Go on', { cls: 'go' }); box.replaceChildren(b); await p;
  }
}
