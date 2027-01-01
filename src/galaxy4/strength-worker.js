// Measures Strength beside the page, so that the picture never waits for a trial fight. Same rules, same code, same switches (the page's own address line is handed on), so the number is the one the page would have worked out itself.
import { measureRun, proofRun } from './strength.js';
onmessage = ({ data: { k, a, b } }) => { const run = b ? proofRun(a, b) : measureRun(a); let r; do r = run.next(); while (!r.done); postMessage({ k, v: r.value }); };
