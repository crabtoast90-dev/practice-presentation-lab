// The fights of the two look tests are replays under rules number 10, as Brian scored them: every building does what it does on a rare world, and four Food worlds give 16%. The game itself has moved on (rules number 11, 2026-12-30).
import { FIGHT, SITE, TWO } from '../galaxy4/data.js';
SITE.on = 0; TWO.fold = .16; FIGHT.turns = true; // and one side after the other, as it was until rules number 16
// Imported by the test pages alone. Never by bout.js or stage.js: the galaxy game loads those for its 3D fights, and this would change the numbers of the game being played.
