# Handoff: card look test (`card-look.html`)

**Question (Brian, 2026-12-30):** can a world's card answer "what is it", "should I want it" and "can I get it" each in its own place, so that a legendary world reads at a glance on a phone? **Answered (Brian, 2026-12-31): Two sides, now in the game** (`src/galaxy4/card.js`). My pick had been: One strip on a phone, the same card in two columns (Two sides) on a laptop.

## What is there
- Four layouts: Today (the game's own card, untouched), Two sides, One strip, What you get. Six moments cut from Brian's logs. The list and each bet: `src/card-look/data.js`.
- The game itself runs in a frame with a memory of its own (`card-look-game.html`), so today's card and every number are the game's. `facts.js` works out what a card says; `layouts.js` only arranges it. A new layout is one function there and one line in `data.js`.
- `facts.js` copies the rule of the game's `diff` (a change of Strength under 2%, or one a straight fight does not bear out, is not shown; nothing only added shows as a loss). If that rule changes in the game, change it here; the check compares both on all six moments.
- Everything but the card is blocked in the frame. Its button only says what it would do.

## Built into the game (2026-12-31)
- See "The card of a world, Two sides" in `HANDOFF-galaxy4.md`. Today on this page is a frozen copy of the old page (`src/card-look/today/`). Delete it together with the test.

## The same clutter elsewhere (phone, year 40, not touched)
1. A rival's panel, before a chase: about 150 words, type down to 10.5, scrolls.
2. The capital: about 80 words in view, scrolls, type 12.
3. The list of your technologies: about 95 words of plain sentences, scrolls.
4. Choosing a technology: 74 words, fits; each offer lists four or five changes, most of them the same for all three.
