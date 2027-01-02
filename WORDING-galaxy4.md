# How a line is written in the open galaxy

For every line a player reads in `galaxy-4.html`: cards, buttons, notices, pop-up notes, How to play, the end page. Kelly rewrote all of it on 2027-01-01; Brian: "let's take his changes and apply their approach to new/ changed content also".

## Kelly's four rules

1. "i want the descriptions to be ACCURATE, but not overly linguistic, it doesnt NEED to be short, if it will sacrifice accuracy, but overly wordy lines will just distract or confuse the player" (Kelly)
2. Leave out what a player can't act on. Show the rule, don't point out the trap.
3. One word for one thing. Show only the amount a player has now, never the one before it ("75%", not "75%, not 50%").
4. How to play is the page for detail. Everywhere else stays short. A case that does not fit in a pop-up note goes there, never away.

From Brian (2027-01-01): a pop-up note never says what a set of two, four or six adds. The advice before a fight is the one reason that matters most, in one short line, without a tip.

## One word for one thing

| Write | Not |
|---|---|
| planet | world |
| Armor | Armour |
| heal, healing | mend, mending |
| has 25% more Strike; a hit is 70% stronger | strikes 25% harder |
| attacks faster | turns faster, strikes more often |
| neighboring planets | beside it, neighbours |
| knocked out; comes back | goes dark, lit, lights again, puts out |
| Upgraded; upgrade its Foundry | Great, make it Great |
| specialization | calling |
| capture (a planet) | take, carry |
| collect (a moon, comet, wreck) | fetch, catch, pick up |
| time runs, time is paused | the years run, wait |
| combat or fight, attack, hit | battle, blow |
| raises prices by 16% | makes the next one dearer |

**Specializations:** Free Market, Agrarian State, Technocracy, Monarchy, Military State, Protectorate.

**Names stay as they are:** planets, traits and their small verse ("Two worlds, one harvest"), technologies, buildings.

## How the usual lines go

- Full sentence, full stop, "you" and "your", short forms ("You're", "can't").
- A line that helps all your planets: "All your planets have 15% more Strike." Only some: "Your Fire planets attack 25% faster."
- Something that happens: "When an enemy planet is knocked out, …", "Each time you beat raiders, gain 30 Energy."
- Numbers are live: taken from the rules, never typed into a sentence.
- What a planet of yours does is said in numbers of that planet.

## Where the lines are, and the check

- The lines are in `src/galaxy4/wording.js`: technologies, sets, pop-up notes, unique powers, elements, resources, buildings, specializations, rivals. Everything else is where it is shown, mostly `main.js`. Texts in `tech.js`, `data.js`, `elements.js` and `words.js` are the old ones: the documents, the logs and the rules that can be switched back still use them, so they stay. **A new technology, unique power or building needs its line in `wording.js`**; without one the check fails.
- The check: `node scripts/galaxy4-wording.mjs` (a second) reads every written line, and every part of `npm run check -- --only=galaxy4` watches each page it opens, also what is drawn on the map. It fails on a word from the right-hand column. A new word that is out goes into `OUT` at the top of that file.
- Names in the code, the documents written from the data, records and the night's tables keep their words.
