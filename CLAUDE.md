# Presentation Lab

When the user asks for ideas, options, or a plan, give them that and stop.

## What this is
A practice lab that answers one question: which in-game format sells an adult anime character as attractive and alive, for the least effort? One page, two heroes (sorceress gets every format, knight gets A and C), tabs per format (A shader card, B shader puppet, C Kling reveal, D toon 3D, E optional Unity), a CARD / SHOWCASE size toggle and a SCORE panel. No game, no sim.
- Content: the character is clearly adult, suggestive but covered, no nudity. Discard any generated output that is off-model, looks younger or shows more than the source.
- Out of scope goes in `IDEAS.md`.

The user (Brian) is a game designer, not a programmer: report in plain language, no code. He makes taste calls; you make every technical call. Log his calls in `DECISIONS.md`, and yours marked *(my call)*.

## How it's built
- Vite + three.js (pinned), plain JS. `src/main.js` switches hero / tab / size; each format is one file in `src/formats/`. Every number lives in `src/lab/data.js` (`?tune=foil.strength:0.5` tries one).
- SHARED files (name them in PLAN items): tab bar + hero switch `src/ui/tab-bar.js`, size toggle `src/ui/size-toggle.js`, score panel `src/ui/score-panel.js`, showcase framing `src/formats/fit.js`, plus `src/main.js`, `index.html`, `src/style.css`, `scripts/check.mjs`.
- Hero sources in `hero/`; web copies in `public/heroes/`, reveal clips in `public/reveal/`. Tools in `tools/` (Kling call, seam test, encoders).
- Hooks: `?test` (clock moves only on `window.__game.advance(ms)`), `?hero=knight`, `?tab=C`, `?size=showcase`, `?take=N` (another Kling attempt), `?clip=sway` (another Meshy idle), `window.__game.pose({blink: 1})` (B close-ups), `?debug` (FPS), `window.__game.state() / show({hero,tab,size})`.
- Animal pages (`animals.html`, `animalbattle.html`): numbers and turn timing `src/animals/data.js`, individuals `genes.js`, picture `battle.js`, sheets rebuilt by `tools/animals/build.sh`. Hooks: `?manual`, `?seed=N`, `?v=all` (everyone at once), `?debug`; `npm run check -- --only=animals`.
- Strike page (`strike.html`, timed presses with the music built in): numbers `src/strike/data.js`, rules `sim.js` (`npm run sim` writes `BALANCE.md`), sound `audio.js`, picture `view.js`, music rules of versions C to E `flow.js`, of version F (one long song, skipped through on bar lines) `flow-long.js` with its song blocks cut by `tools/strike-long.py`, of version G (the same song played straight through) `flow-straight.js` with the song's stages in `data.js` and its turns in `song-path.js`, levels by `tools/strike-straight.py`, hits tuned to it by `tools/strike-kit.py`, notes for an added part fitted to what a track really holds `tools/strike-fit.py`. Version H (G plus switchable polish, G stays frozen): switches `polish.js`, music `flow-polish.js`, record `POLISH-LOG.md`; `?off=mix,drop` or `?off=all`; recorder `scripts/strike-lab.mjs`, numbers `tools/strike-lab.py`, proof that G has not changed `scripts/strike-same.mjs`. Hooks: `?test`, `?v=A` to `H`, `?v=D&tag`, `?ideas=beat,build,notes,motif`, `?debug`; `npm run check -- --only=strike` (add `--no-build --device=laptop --part=early|long|straight|polish|real` to run pieces side by side). Listening test `listen.html` (recordings, not playable): built by `tools/strike-medley.py` (run it, then again with `one`) from songs made by `tools/strike-lyria.py`; page in `src/strike/listen.js`.
- Rhythm fight (`rhythm.html`, three fights): numbers `src/rhythm/data.js` (fight one is the base; `two` and `three` hold only what differs), rules `sim.js` (`npm run rhythm-sim` writes `BALANCE-rhythm.md`; `--quick`), sound `audio.js`, picture and both layouts `view.js`. Fight one played without jobs is the scored version: anything new in picture or sound sits behind `plus()`. A new song: `tools/strike-lyria.py`, then `rhythm-measure.py` (tempo, drops, key), stages into `data.js`, `rhythm-chart.py three`, `rhythm-song.py three`. A new boss or backdrop: words in `hero/rhythm/words.json`, `rhythm-art.py`, `rhythm-boss.py`. Job sounds `rhythm-kit.py`. Hooks: `?test`, `?fight=one|two|three`, `?party=striker,marksman,guardian,spark` or `none`, `?layout=split|under`, `?stats=over`, `?level=easy|medium|hard`, `?auto=0.9` (plays itself), `?debug`; `npm run check -- --only=rhythm`; pictures `node scripts/rhythm-shots.mjs`.

## Money (hard rules)
Budget $20: $10 fal (`FAL_KEY`), $10 RunPod (`RUNPOD_API_KEY`), injected by the cloud proxy. Log every paid call in `COSTS.md` (date, service, what, cost, running total). Ask before any single call over $2, and again at $16 total. Shut down every RunPod pod as soon as its job ends and confirm it is off. Never create accounts, enter payment details or buy anything. fal's checker flags words like "nudity" even in a negative prompt: keep prompts neutral.

## Self-check
`npm run check` builds and shows every hero x tab x size on laptop and phone, saving screenshots and `summary.txt` to `check-output/`. It fails on console errors, failed requests, a frozen format, a card out of frame, broken controls or score saving, and a phone load over 5 s. Phone FPS (target 30) is reported; the cloud has no GPU, so low FPS is a note to confirm on the phone with `?debug`. `npm run check -- --url=https://crabtoast90-dev.github.io/practice-presentation-lab/` checks the live site. Open the screenshots and describe them in one line before calling anything done.

## Deploy and merge rule
Every push to `main` deploys to https://crabtoast90-dev.github.io/practice-presentation-lab/. Work on your own branch. The check must pass and you must open its screenshots. Rebase on main, recheck if main moved, merge one branch at a time.

## Files to keep up to date
`PLAN.md` (tick items), `DECISIONS.md`, `COSTS.md`, `RESULTS.md` (scores + effort per format: Brian's minutes, agent sessions, dollars), `CREDITS.md` (every tool and model, same day), `IDEAS.md`.

## End of every session
Do not ask for a fun score: this lab is a looks test with no game. Ask for a look score only when the session produced something new that `PLAN.md` says to score; otherwise the score columns are `-`. Ask "Anything annoy you this session?" (his words go in the notes). Write the `LOG.md` row (time columns `-`), commit, and as the very last step run `npm run log-time -- --row="<session name>" --session=<session id>`, then commit and merge `timelog/` and `LOG.md`.
