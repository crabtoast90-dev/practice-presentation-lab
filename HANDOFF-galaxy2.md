# Handoff: the open galaxy, second version (galaxy-2.html)

Brian played 31 years of the first version (fun 4.4, look 4.3) and asked for a new structure for what planets put out, plus fixes to pausing, fights, buildings and the probe. His words: `DECISIONS.md`, "The open galaxy, second version". The first version (`galaxy.html`, `src/galaxy/`) is scored and stays as it is. $0 spent, no new footage.

## Where things are
- Numbers and element words `src/galaxy2/data.js`; technologies `tech.js`; the 46 worlds with their traits `worlds.js`; what a planet earns, how it fights and why (`read`) `core.js`; rules `game.js`; rivals `brain.js`; map `map.js`. No picture in any of them.
- Page `main.js`, map, systems and fights `view.js`, words and icons `words.js`, reveal `reveal.js`, `style.css`.
- Balance `npm run galaxy2-sim`, check `npm run check -- --only=galaxy2` in four parts. The check also holds the promises: the system never moves without a second press, sending a probe never moves it, arrivals and prompts stop the years, a fight takes no years, the result names the right winner, the reveal says rarity, earnings and fighting.

## State (newest last)
- 2026-12-25: rules, page, check, records.
- Building round your own two traits first lost badly to taking the best of everything (29% to 63%). The bonuses for two and four of a trait were raised until both won alike (`TWO` in `data.js`).
- Late fights ended in a blink, because strikes outgrow walls. `square` in `core.js` tries the fight and thickens both sides alike.
- The result box named the wrong winner until the check compared it with the rules: `fightEnd` carries 0 or 1 for side a or b, not a system.
- `.bar` belongs to the planet page's style; the little meters here are `.mtr`.
- Never moving a planet after placing it wins as often as sorting them (42%), so the choice sits in where you first put it.
- Thin: Energy builds still win most; the Bastion is hardly built by the automatic players; Light beats Water heavily; strength is optional for whoever stays out of reach.
