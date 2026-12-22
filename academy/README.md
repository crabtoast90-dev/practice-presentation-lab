# Vesper Hall: academy UI test

Three screens over the night Pharos campus: House overview, a fellow's page, and the Bond Rite (pairing) with its payoff.

- Open: serve this folder (for example `python3 -m http.server 5180`) and open `index.html`. It scales a fixed 1920x1200 stage to the window.
- Style and the five principles behind it: `STYLE.md`.
- Check: `node shots.mjs` plays the whole flow like a player and saves settled and mid-animation screenshots to `shots/`, failing loudly on console errors.
- Hooks: `?screen=student&cur=odette`, `?screen=pair&a=seraphine&b=liane`; `window.__ui.state()`.
