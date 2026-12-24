// Version H: version G plus polish. Every change sits behind one of these switches; with all of them off, H is G to the sample
// (scripts/strike-same.mjs proves it). ?off=mix,drop starts with some off, ?off=all with none on.
export const SWITCHES = [
  { id: 'tight', name: 'Instant press', what: 'Your hit skips the last sound filter, so it lands sooner' },
  { id: 'mix', name: 'Hits on top', what: 'Her spells are quieter, and the song leans back for a blink under each of your hits' },
  { id: 'grade', name: 'Clear grades', what: 'Perfect, good and miss each have their own word, colour and sound' },
  { id: 'square', name: 'Clear square', what: 'A dark plate behind the square, so it reads in every light' },
  { id: 'build', name: 'Build on the beat', what: 'While you ride the build, the camera, embers and edge light push on every beat, and the field darkens sooner' },
  { id: 'drop', name: 'Hero in the light', what: 'The flash of a finisher is held back from the hero, so you see her land it' },
  { id: 'enemy', name: 'She feels it', what: 'A sharper flinch on every hit, and her health bar shatters on each drop' },
  { id: 'steady', name: 'Steady phone', what: 'On a device that falls behind, effects are drawn a little softer to keep the drop smooth. If a call takes the sound away, the fight waits for your next tap' },
  { id: 'clean', name: 'Clean finish', what: 'The last blow and the end screen keep both faces clear: soft light, the number beside her, the banner lower' },
  { id: 'idle', name: 'Alive at rest', what: 'Between attacks both fighters shift their weight and breathe deeper, on the beat' },
  { id: 'loops', name: 'Fresh repeats', what: 'When the song repeats a phrase, it comes back dressed differently each time' },
  { id: 'meter', name: 'Energy and build', what: 'A bigger energy meter, and a road to the drop once the energy is full' },
  { id: 'guide', name: 'First-fight tips', what: 'One short tip at a time in your first fight, then never again' },
  { id: 'result', name: 'Result card', what: 'Combos, perfects and drops at the end of a fight' },
  { id: 'skip', name: 'Record skip', what: 'A missed press scratches the record (Kelly\'s idea)' },
  { id: 'ends', name: 'Start, win, loss', what: 'A count-in, a victory phrase in the song\'s own notes, and a loss that winds the song down' },
];
export function createPolish(query, active) {
  const off = (query.get('off') || '').split(','), set = Object.fromEntries(SWITCHES.map((s) => [s.id, !off.includes('all') && !off.includes(s.id)])), heard = [];
  const P = {
    list: SWITCHES, isH: active, on: (id) => active() && !!set[id], get: (id) => set[id], count: () => SWITCHES.filter((s) => set[s.id]).length,
    set(id, v) { if (id === 'all') for (const s of SWITCHES) set[s.id] = v; else set[id] = v; P.apply(); },
    apply() { for (const s of SWITCHES) document.body.classList.toggle('p-' + s.id, P.on(s.id)); document.body.classList.toggle('vH', active()); for (const f of heard) f(); },
    changed: (f) => heard.push(f),
  };
  return P;
}
