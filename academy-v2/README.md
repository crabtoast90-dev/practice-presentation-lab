# Vesper Hall, second version

Three screens over the night Pharos campus: House overview, a fellow's page, and the Bond Rite with a full-screen payoff. The first draft stays untouched in `academy/`.

- Open: serve this folder (for example `python3 -m http.server 5180`) and open `index.html`. A fixed 1920x1200 stage scales to the window; the hall fills the rest.
- Style: `STYLE.md`. Files: `app.js` (screens), `payoff.js` (the payoff), `sfx.js` (sounds made in code), `tools/bake.py` (blinks, glows and tinted halls made from the existing art).
- Check: `node shots.mjs` plays the flow like a player, saves screenshots to `shots/` and fails on any error.
- Hooks: `?screen=student&cur=odette`, `?screen=pair&a=seraphine&b=liane`; `window.__ui.state()`, `window.__ui.payoff()`, `window.__rate = 0.2` slows the payoff.
