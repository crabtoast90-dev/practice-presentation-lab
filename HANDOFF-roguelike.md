# Timed-press roguelike, the bigger version (roguelike.html)

Started Dec 24, 2026, 13:34 Los Angeles (21:34 UTC). Work on it for at least four hours: until 01:34 UTC. The first version (act.html) is scored 4.4 and frozen, like party.html.

## What Brian asked, in his words
"Note: You are ending attacks when the enemy dies, but this actually punishes the player for some things that give bonuses for completing them. Let them finish the combo before having the enemy die/fall over."

"Yes. The first run I did Wren and it felt quite difficult. The second run I did Aldric and it felt much easier and was more enjoyable. Not saying Wren is bad, they feel like a hard to play/high skill character right now. This gives me hope for feel differentiation between characters though!" / "Yes, it was better, though it's still very hard to react to very fast timing windows." / "reasonably so, tuning was solid. A little too easy but no changes needed right now." / "Resource was good, I just had too much of it and was able to use Focus attacks very frequently." / "I think we can just give the character X slots for attacks of any type, don't think we need slot types." / Campfire training: "Keep, I think this worked great." / Most exciting reward: "New attacks with cool effects."

"Nothing annoyed me except for the kiss-curse relics being too frequent/prominent. Lets flesh this out, I want you to spend the next 4 hours at least expanding and polishing this: Lets add the per character mechanics, add 3 new characters, add a 2nd and 3rd act, and lots more item and event content."

## What is built
- Six heroes, each with a way of getting stronger and ten attacks: Aldric (Payback), Wren (Streak), Odile (Embers), Fenn (hold and release, Marked prey), Bram (pays in health, Blood oath), Isolde (Blessing).
- Three acts with their own places, enemies, elite and boss; the second hero joins in act one, the third at the start of act two.
- 60 attacks, 52 Relics, 8 supplies, 26 events.
- The combo always finishes; coming presses are shown early; fast presses have a wider window.
- Focus: quick attacks build 2 in all, only perfect guards give 1; heavy 4, special 3.
- Slots of any type: 4 in act one, 5 after; one quick attack must stay.
- The two Relics with a price come only from one event.

## Where things are
src/roguelike: numbers data.js, attacks.js, items.js, events.js, foes.js; rules sim.js (fight) and run.js (map, stops); automatic players players.js; page main.js, picture view.js, sound audio.js, pages between fights stops.js. Art and sound tools in tools/roguelike, raw drawings in hero/roguelike. Robot scripts/roguelike-check.mjs (parts knight knight2 knight3 rogue mage hunter hunter2 hunter3 paladin priest live, on laptop and phone). Quick tuning look: node scripts/roguelike-tune.mjs 30 GAME.path:value.
Look at any moment: roguelike.html?test&seed=8&hero=paladin&act=3&layer=4&friends=priest,mage&relics=fifth&supplies=pot&learn=star

## Still to do
See the open items under R6 in PLAN.md.
