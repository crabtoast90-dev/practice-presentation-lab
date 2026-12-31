# Handoff: the lettering test of the open galaxy (`type-look.html`)

**State, 2026-12-31:** built, checked on laptop and phone, live. Brian chose set 2, Nature film (2026-12-30); the treatment over the films is not named yet. Nothing in the game changed.

**What it is.** The game's own page runs in a frame (`type-look-game.html`), walled off from kept games as in the fight look test. `src/type-look/game.js` brings it to a moment and gives the names of the game's two faces to other files, so every word, also on the map, changes at once. The treatments of the lettering over the films are style only, in `src/type-look/data.js`.

**Six sets, four treatments.** Sets: 1 today, 2 Nature film, 3 Moon plaque, 4 Ship's instruments, 5 Epic poster, 6 Big and round. Over the films: A today, B Clean edge, C Title card, D Lit by the world.

**My pick.** Set 2 (Newsreader with Source Sans 3) with B; D only for legendary worlds, if they like it.

**Why today's looks blocky and low focus.** Found and measured; in `DECISIONS.md`, "Lettering test".

**When a set is chosen, in the game:**
1. Put the files of `public/type-look/fonts/` into the game and take out the link to Google (`src/planets/style.css`, `src/galaxy4/style.css`), so that the game needs no other site for its letters.
2. Bold (700, 800) becomes real bold; even figures switched on everywhere; curly apostrophes in `words.js` and wherever names are written.
3. The treatment's rules from `data.js` into `src/galaxy4/style.css` in place of today's shadows, smudge and box.
4. The sizes in `data.js` (`scale`) keep the new faces as large as today's; sets 3, 5 and 6 also need the boxes named in `DECISIONS.md` widened.
5. Run the game's own check with all cards.

**Not done.** The films do not move on this page (stills cut from them); a number does not count up; nobody who reads Chinese has seen the sample. The Chinese files hold only the letters of the sample.

**Licence detail for the game.** The faces here are cut to the letters they need. Marcellus, Source and Plex have reserved names, so their cut files carry another name inside. Do the same for any file cut anew (Chinese above all), and ship the licence texts with the game.
