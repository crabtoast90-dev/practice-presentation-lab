// The fights of the two look tests are replays under rules number 10, as Brian scored them: every building does what it does on a rare world, and four Food worlds give 16%. The game itself has moved on (rules number 11, 2026-12-30).
import { SITE, TWO } from '../galaxy4/data.js';
import { byId } from '../galaxy4/worlds.js';
SITE.on = 0; TWO.fold = .16;
const aurelune = byId.vesper; aurelune.war.pow = 14; aurelune.war.el = aurelune.kinds = ['light']; // Light alone, as in the fight he scored; since rules number 21 she is Water and Light
// Imported by the test pages alone. Never by bout.js or stage.js: the galaxy game loads those for its 3D fights, and this would change the numbers of the game being played.
