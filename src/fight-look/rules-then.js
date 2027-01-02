// The fights of the two look tests are replays under rules number 10, as Brian scored them: every building does what it does on a rare world, and each person adds 10%, 16% with four Food worlds, 20% with six. The game itself has moved on (rules number 11, 2026-12-30).
import { BONUS, FIGHT, NEXT, POP, SAME, SITE, SIX, TWO } from '../galaxy4/data.js';
import { techBy } from '../galaxy4/tech.js';
import { byId } from '../galaxy4/worlds.js';
SAME.on = NEXT.on = false; SITE.on = 0; TWO.fold = .16; FIGHT.turns = true; POP.apart = false; BONUS.times = false; POP.each = .1; SIX.fold = .2; techBy.metropolis.fx.metro = .2; // one side after the other, as it was until rules number 23, and people in one sum with everything else, as until rules number 20
const aurelune = byId.vesper; aurelune.war.pow = 14; aurelune.war.el = aurelune.kinds = ['light']; // Light alone, as in the fight he scored; since rules number 22 she is Water and Light
// Imported by the test pages alone. Never by bout.js or stage.js: the galaxy game loads those for its 3D fights, and this would change the numbers of the game being played.
