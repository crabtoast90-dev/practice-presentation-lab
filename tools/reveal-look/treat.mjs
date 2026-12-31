// Freezes three treatments of the lettering test (type-look.html) for the three new reveal sequences, each under its own sequence's name: element is "Lit by the world", descent is "Title card", rule is "Clean edge". Run: node tools/reveal-look/treat.mjs
import { TREATMENTS } from '../../src/type-look/data.js'; import { writeFileSync } from 'node:fs';
const of = { element: 'lit', descent: 'title', rule: 'edge' }; let keys = '', out = '/* Frozen by tools/reveal-look/treat.mjs on 2026-12-31. Not edited by hand. */\n';
for (const [seq, id] of Object.entries(of)) {
  let css = TREATMENTS.find((t) => t.id === id).css; css = css.replace(/@keyframes [\w-]+ \{(?:[^{}]*\{[^{}]*\})+ *\}/g, (m) => { keys += m + '\n'; return ''; });
  css = css.replaceAll('#film::after {', '#film::after { opacity: 0; transition: opacity .35s;').replace(/(#stamp\.in)/g, '$1'); out += `html[data-treat='${seq}'] {\n${css}\n#film:has(~ #stamp.in)::after { opacity: 1; }\n}\n`;
}
writeFileSync('src/reveal-look/treat.css', out + keys); console.log(out.length);
