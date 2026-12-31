// facts.js for a script: the same list of facts, told which size of screen it is for.
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../src/end-look/facts.js', import.meta.url), 'utf8').replace("import SIGNS from './signs.json';", `const SIGNS = ${readFileSync(new URL('../src/end-look/signs.json', import.meta.url), 'utf8')};`).replace('innerHeight > innerWidth', 'globalThis.__tall'), M = await import(`data:text/javascript;base64,${Buffer.from(src).toString('base64')}`);
export const facts = (F, tall) => { globalThis.__tall = tall; return M.facts(F); };
