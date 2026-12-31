// What the new cards borrow from the game's own wording, in one place.
import { ARMOUR, BURN, MEND, TWO } from '../galaxy4/data.js';
import { effect } from '../galaxy4/words.js';
export { chip, emblem, fmt, homeRings, icon, key, keyed, pc, plural, signed } from '../galaxy4/words.js';
import { powersOf, powerWord } from '../galaxy4/words.js';
// What a planet of yours leaves behind with each strike as it stands now: the numbers of fights() in src/galaxy4/main.js, which is not open to other pages.
export function fights1(x, I) { const s = x.strike, T = I.T, t = x.w.war, has = (k) => x.k.includes(k), o = powersOf(t).map((q) => powerWord(q, true)); if (has('heat') || I.sets.heat > 1) o.push(effect('heat', s * BURN.leave * (has('heat') ? 1 : .6) * (1 + (t.burn ?? 0) + (I.sets.heat ? TWO.el : 0)) * (1 + (T.burn ?? 0)), true)); if (has('cold')) o.push(effect('cold', s * ARMOUR.put * (1 + (t.armour ?? 0) + (I.sets.cold ? TWO.el : 0)) * (1 + (T.armour ?? 0)), true)); if (has('water')) o.push(effect('water', s * MEND.put * (1 + (t.mend ?? 0) + (I.sets.water ? TWO.el : 0)) * (1 + (T.mend ?? 0)), true)); if (has('light')) o.push(effect('light', '', true)); if (has('shadow')) o.push(effect('shadow', '', true)); return o; }
