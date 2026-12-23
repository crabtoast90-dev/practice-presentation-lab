// Version H: version G plus polish. Every change sits behind one of these switches; with all of them off, H is G to the sample
// (scripts/strike-same.mjs proves it). ?off=mix,drop starts with some off, ?off=all with none on.
export const SWITCHES = [
  { id: 'tight', name: 'Instant press', what: 'Your hit skips the last sound filter, so it lands sooner' },
  { id: 'mix', name: 'Hits on top', what: 'Her spells are quieter, and the song leans back for a blink under each of your hits' },
  { id: 'grade', name: 'Clear grades', what: 'Perfect, good and miss each have their own word, colour and sound' },
  { id: 'square', name: 'Clear square', what: 'A dark plate behind the square, so it reads in every light' },
  { id: 'loops', name: 'Fresh repeats', what: 'When the song repeats a phrase, it comes back dressed differently each time' },
  { id: 'skip', name: 'Record skip', what: 'A missed press scratches the record (Kelly\'s idea)' },
  { id: 'ends', name: 'Start, win, loss', what: 'A count-in, a victory phrase in the song\'s own notes, and a loss that winds the song down' },
];
export function createPolish(query, active) {
  const off = (query.get('off') || '').split(','), set = Object.fromEntries(SWITCHES.map((s) => [s.id, !off.includes('all') && !off.includes(s.id)])), heard = [];
  const P = {
    list: SWITCHES, on: (id) => active() && !!set[id], get: (id) => set[id], count: () => SWITCHES.filter((s) => set[s.id]).length,
    set(id, v) { if (id === 'all') for (const s of SWITCHES) set[s.id] = v; else set[id] = v; P.apply(); },
    apply() { for (const s of SWITCHES) document.body.classList.toggle('p-' + s.id, P.on(s.id)); document.body.classList.toggle('vH', active()); for (const f of heard) f(); },
    changed: (f) => heard.push(f),
  };
  return P;
}
