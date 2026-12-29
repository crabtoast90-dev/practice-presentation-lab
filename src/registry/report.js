// The last page: what each preparation changed, and why each lost exchange was lost.
import { FOES, NATURES, SPIES, ENCOUNTERS, circle } from './cards.js';
import { name, natureOf } from './engine.js';
const list = (l) => (l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} and ${l.at(-1)}`);
export function report(N) {
  const at = (id) => N.done.find((d) => d.id === id), met = (id, f) => at(id)?.log.flatMap((x) => x.tries.filter((t) => t.foe === f).slice(-1)) ?? [], won = (t) => (t.win ? 'and won' : 'and lost');
  const preps = {
    watch: () => { const h = at('hollis'); if (!h) return ''; const s = N.watched.map((f) => { const t = met('hollis', f)[0]; return t ? `${FOES[f].name}: you met it with ${name(t.mine)} ${won(t)}.` : `${FOES[f].name}: she never got to play it.`; }); return `You knew ${list(N.watched.map((f) => FOES[f].name))} before you met her. ${s.join(' ')}`; },
    file: () => { const e = at('reyes'), t = e.log.flatMap((x) => x.tries).find((q) => q.mine === 'truth'); return `You could look up all three of his reasons from the start. ${t ? `You told him the truth about Ana against "${FOES[t.foe].name}" ${won(t)}${t.foe === 'ana' && t.win ? ', which counted as two' : ''}.` : 'You had the truth about Ana, and did not need it.'}`; },
    yard: () => { const e = at('yard'), a = at('reyes').log.flatMap((x) => x.tries).find((q) => q.mine === 'asylum' && q.foe === 'moved'); return `You knew all three dangers in the yard. ${N.helped.yard.length ? `When ${name(N.helped.yard[0])} beat you, you took the second way across and it did not count.` : e.log.some((x) => !x.win) ? 'The second way across was not needed: nothing that beat you scored.' : 'You never needed the second way across.'}${a ? ' It also made Asylum work against "You moved me twice".' : ''}`; },
    fog: () => { const hid = [...new Set(N.helped.fog)].filter((c) => !N.alarm); return `${N.helped.fogFirst ? `It spared you going first ${N.helped.fogFirst === 1 ? 'once' : `${N.helped.fogFirst} times`} at the terminal.` : 'You never had to go first at the terminal anyway.'} ${N.alarm ? 'The alarm told Hollis everything all the same.' : hid.length ? `What you played there (${list(hid.map(name))}) was not reported to Hollis.` : ''}`; },
  };
  const lost = N.done.flatMap((d) => d.log.filter((x) => !x.win).map((x) => {
    const a = natureOf(x.mine), b = natureOf(x.foe), c = circle(a, b), seen = x.first === 'foe' && x.foeShown.length === 1;
    const why = x.mine === 'seduction' && SPIES[N.spy].charm === 'poor' && !N.lent.includes('sweet') ? 'Not something Akane can do.' : x.foe === 'breath' && x.turned ? 'Last Breath beats anything once Hollis is one point from losing.' : x.odd ? `★ An exception: ${NATURES[a].name} normally beats ${NATURES[b].name}.` : c < 0 ? `${NATURES[b].name} beats ${NATURES[a].name}.` : 'Same nature: these two cards decide it.';
    return { where: ENCOUNTERS.find((e) => e.id === d.id).title, what: `${name(x.mine)} against ${FOES[x.foe].name}`, line: `${x.tries.length > 1 && x.tries[0].win ? `It beat ${FOES[x.tries[0].foe].name}, but Hollis was quick. ` : ''}${x.tries.at(-1).line}`, why: `${why}${seen ? ' Their card was already in view.' : x.first === 'me' ? ' You went first, so it was answered.' : ''}${x.points === 0 ? ' It did not cost you a point.' : x.points === 2 ? ' It cost two points.' : ''}` };
  }));
  return { preps: N.preps.map((id) => ({ id, text: preps[id]() })), lost };
}
