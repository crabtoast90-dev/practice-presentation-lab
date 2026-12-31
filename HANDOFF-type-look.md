# Handoff: the lettering test of the open galaxy (`type-look.html`)

**State, 2026-12-31:** built, checked on laptop and phone, live. Brian chose set 2, Nature film (2026-12-30); over the films he took B, and D for legendary worlds. Nothing in the game changed.

**What it is.** The game's own page runs in a frame (`type-look-game.html`), walled off from kept games as in the fight look test. `src/type-look/game.js` brings it to a moment and gives the names of the game's two faces to other files, so every word, also on the map, changes at once. The treatments of the lettering over the films are style only, in `src/type-look/data.js`.

**Six sets, four treatments.** Sets: 1 today, 2 Nature film, 3 Moon plaque, 4 Ship's instruments, 5 Epic poster, 6 Big and round. Over the films: A today, B Clean edge, C Title card, D Lit by the world.

**My pick.** Set 2 (Newsreader with Source Sans 3) with B; D only for legendary worlds, if they like it.

**Why today's looks blocky and low focus.** Found and measured; in `DECISIONS.md`, "Lettering test".

**In the game since 2026-12-31.** `galaxy-4.html` links only `src/galaxy4/type.css`, which brings in the look (`src/galaxy4/style.css`, and through it `src/planets/base.css` and `card.css`) and then sets the faces and the treatment. The tests link `src/galaxy4/plain.css` instead. In the look's files the faces are written `var(--names, Marcellus)` and `var(--text, Figtree)`: a page without `type.css` (the older galaxies, the look tests, this test) keeps the old pair. The font files are made by `tools/galaxy4/fonts.py`; anything the letters of the test files do not hold (Chinese, accents beyond Latin) falls back to the device's own.

**Not done.** The films do not move on this page (stills cut from them); a number does not count up; nobody who reads Chinese has seen the sample. The Chinese files hold only the letters of the sample.

**Licence detail for the game.** The faces here are cut to the letters they need. Marcellus, Source and Plex have reserved names, so their cut files carry another name inside. Do the same for any file cut anew (Chinese above all), and ship the licence texts with the game.
