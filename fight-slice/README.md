# Fight slice (source for the 2D fight slice v2 test)

A one-file fight scene built in a chat session on 2026-12-20. Brian scored it 2.8:
the effects were fine, but each hero was one still image slid around, which did
not read as a character acting.

- `index.html`: the whole scene. Fixed 1440x900 stage scaled to fit, HUD, three
  knight moves (Dawn Slash, Aegis, Judgment), the sorceress's reply (Hex Bolt),
  hit-stop, screen shake, damage numbers, health bars, sound made in code, and a
  win or loss screen. Effects are drawn on one canvas.
- `knight.webp`, `sorceress.webp`: the two heroes cut out of hero/heroknight.png
  and hero/herosorceress.png, 1100 px tall.

Test hooks: `?speed=0.1` runs in slow motion. `?manual` stops the frame loop so a
test can step it with `window.__tick(1/60)`. `window.__act('slash' | 'aegis' |
'judge')` plays a move. Do not `await` or return `__act` from a Playwright
`evaluate`; it resolves only when the whole exchange ends.

Each hero is posed by `pose()` from a small state object (x, y, rot, scale,
flash, glow). That is the place to add a current pose image per hero.

**v2 (2026-12-21):** the scene now lives in the lab as `fight.html` (linked as **Fight** from the tab bar) with pose swaps instead of sliding. This folder is kept as the original source. Extra test hooks there: `window.__state()` (current drawing per hero, health, hits with the drawing shown on each hit frame) and `?hp=30,120` to start at given health.
