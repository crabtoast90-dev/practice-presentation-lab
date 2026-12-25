// Lightfast: the numbers are the grid fight's own (src/grid/data.js); only names differ.
import { GRID } from '../grid/data.js';
const D = structuredClone(GRID), name = (o, k) => Object.entries(k).forEach(([i, v]) => Object.assign(o[i], v));
name(D.kinds, { breaker: { name: 'Sunniva', cls: 'Sunblade' }, bulwark: { name: 'Brigid', cls: 'Greenward' }, lamp: { name: 'Isaure', cls: 'Nightmoth' }, skim: { name: 'Wick' }, diver: { name: 'Toller' } });
name(D.skills, { fall: { name: 'Falling Light' } });
export const LIGHT = D;
