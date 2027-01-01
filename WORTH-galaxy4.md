# What each resource, planet, technology and calling of the capital is worth, by difficulty

Made every night on GitHub's machines (`.github/workflows/nightly.yml`), or by `npm run galaxy4-sim -- --foes=fierce --kinds=std --n=200` (and with `--size=large`): the first player thinks like the rivals but has no bonus. The same between equals: `BALANCE-galaxy4.md`.

## Fierce, Standard map

### What each resource is worth

From 40 games on 40 maps (numbers 1 to 40), rules number 28. **Too few games to read: these numbers can be chance**. The games are played by the computer players, the four rivals with the bonus of Fierce, so this is what a resource is worth to them. A fifth is even.

| Worlds held that earn it | Year | Systems with none or one win | With two or three | With four or more | Goes together with winning | Sure |
|---|---|---|---|---|---|---|
| Energy | 30 | 22% (116) | 21% (73) | 0% (11, too few) | -0.09 | too few |
| Energy | 60 | 24% (91) | 18% (92) | 6% (17, too few) | -0.10 | too few |
| Food | 30 | 16% (95) | 20% (93) | 50% (12, too few) | +0.20 | too few |
| Food | 60 | 17% (84) | 17% (76) | 33% (40) | +0.14 | too few |
| Science | 30 | 20% (128) | 19% (63) | 22% (9, too few) | +0.06 | too few |
| Science | 60 | 23% (100) | 16% (87) | 23% (13, too few) | -0.06 | too few |
| Prestige | 30 | 21% (174) | 15% (26, too few) | - (0) | -0.02 | too few |
| Prestige | 60 | 17% (123) | 23% (66) | 36% (11, too few) | +0.09 | too few |

| Earned a year, all four taken together | Year | The winner earned | The others | Ten more a year goes with | The usual gap | That gap goes with | Sure |
|---|---|---|---|---|---|---|---|
| Energy | 30 | 55 | 51 | too few | - | too few | too few |
| Energy | 60 | 210 | 203 | too few | - | too few | too few |
| Food | 30 | 90 | 65 | too few | - | too few | too few |
| Food | 60 | 281 | 222 | too few | - | too few | too few |
| Science | 30 | 66 | 64 | too few | - | too few | too few |
| Science | 60 | 173 | 187 | too few | - | too few | too few |
| Prestige | 30 | 37 | 35 | too few | - | too few | too few |
| Prestige | 60 | 213 | 163 | too few | - | too few | too few |

How the numbers were reached:
- **Worlds held:** how many worlds earning the resource a system had on its rings, awake or not, counted at the start of the year; in brackets how many systems that was. "Goes together with winning" compares the five systems of the same game: 0 is no link at all, +1 would mean that whoever holds most always wins.
- **Earned a year:** what planets, capital and technologies bring in, with every planet awake. Fights, comets and wrecks are left out, and so is the bonus a rival gets from the difficulty, so its extra earnings are not read as worth.
- **Ten more a year:** how many points of chance out of a hundred go with ten more of it, while the other three stay as they are, comparing only systems of the same game. Ten is much in year 30 and little in year 60, so "the usual gap" says how far apart the systems of one game typically are, and what that much more goes with. Prestige is the score itself, so part of its number is no surprise.
- **Sure:** the margin (±) is where 95 of 100 redraws of the maps fall; "no" means that the number could be nothing but chance. Going together is not the same as causing: a system that is winning also has the Energy for more worlds.

### What each planet is worth

From 40 games, counted from run to run since rules number 28. **Too few games to read**. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even, and a world a system begins the game with is not counted as taken.

| Rarity | Its holder at the end won | Allowing for who took it | Worlds held at the end, all games |
|---|---|---|---|
| The Heart | 73% | - | 40 |
| Legendary | 28% | - | 345 |
| Rare | 18% | - | 304 |
| Common | 11% | - | 457 |

Fewer than 60 games stand behind each of these 143, so their numbers say little yet:

| World | Rarity | Earns | Its holder at the end won | Holder's place | Taken in year | Allowing for who took it | Games behind it | Taken in, of games it was in | |
|---|---|---|---|---|---|---|---|---|---|
| Cynosure | the Heart | Energy and Food and Science and Prestige | 73% | 1.4 | 65 | - | 40 | 40 of 40 | too few |
| Gemina | legendary | Energy and Science | 64% | 1.9 | 56 | - | 14 | 15 of 15 | too few |
| Nereid | legendary | Prestige | 60% | 1.8 | 56 | - | 10 | 10 of 10 | too few |
| Violane | rare | Science | 50% | 2.0 | 53 | - | 6 | 6 of 15 | too few |
| Iridane | rare | Prestige and Science | 50% | 2.2 | 45 | - | 6 | 7 of 12 | too few |
| Hibernia | rare | Food | 45% | 2.5 | 60 | - | 11 | 11 of 16 | too few |
| Pellucid | rare | Science | 43% | 2.7 | 49 | - | 7 | 8 of 15 | too few |
| Calypso | legendary | Food and Prestige | 43% | 2.1 | 48 | - | 14 | 15 of 17 | too few |
| Hestia | legendary | Food | 43% | 2.5 | 49 | - | 21 | 22 of 22 | too few |
| Dusken | common | Food | 43% | 2.3 | 45 | - | 7 | 13 of 27 | too few |
| Victrix | rare | Prestige | 42% | 1.8 | 49 | - | 12 | 12 of 17 | too few |
| Candela | common | Science | 40% | 2.0 | 21 | - | 5 | 13 of 25 | too few |
| Scoria | common | Prestige | 40% | 3.0 | 82 | - | 5 | 5 of 22 | too few |
| Thalor | rare | Food and Energy | 40% | 2.7 | 53 | - | 10 | 10 of 13 | too few |
| Celestine | legendary | Prestige and Food | 38% | 2.5 | 52 | - | 16 | 16 of 19 | too few |
| Phaedra | legendary | Food | 38% | 2.5 | 46 | - | 16 | 16 of 18 | too few |
| Magnolia | rare | Food and Prestige | 36% | 1.9 | 34 | - | 11 | 11 of 16 | too few |
| Isolde | legendary | Science | 36% | 2.6 | 49 | - | 14 | 15 of 17 | too few |
| Tourmaline | common | Food | 33% | 2.3 | 27 | - | 3 | 9 of 25 | too few |
| Tephra | common | Food | 33% | 2.8 | 42 | - | 9 | 14 of 26 | too few |
| Nautile | rare | Science | 33% | 2.8 | 50 | - | 6 | 6 of 9 | too few |
| Solenne | rare | Prestige | 33% | 3.2 | 50 | - | 6 | 7 of 11 | too few |
| Marigold | common | Food | 33% | 2.7 | 31 | - | 3 | 9 of 21 | too few |
| Tarantelle | rare | Food | 33% | 2.9 | 41 | - | 9 | 10 of 15 | too few |
| Ferrow | common | Science | 33% | 3.0 | 63 | - | 3 | 7 of 24 | too few |
| Auric | common | Food | 33% | 2.8 | 78 | - | 6 | 10 of 28 | too few |
| Eldrane | legendary | Energy | 33% | 2.7 | 58 | - | 15 | 16 of 18 | too few |
| Aurelune | legendary | Prestige and Food | 30% | 2.3 | 54 | - | 23 | 23 of 23 | too few |
| Coralie | common | Prestige | 29% | 2.4 | 70 | - | 7 | 9 of 27 | too few |
| Cordelia | legendary | Energy | 29% | 3.2 | 60 | - | 14 | 15 of 15 | too few |
| Helion | rare | Energy and Prestige | 29% | 2.6 | 57 | - | 7 | 8 of 12 | too few |
| Nephele | rare | Prestige and Food | 27% | 2.9 | 66 | - | 11 | 12 of 16 | too few |
| Proserpine | legendary | Prestige | 27% | 2.2 | 43 | - | 15 | 17 of 18 | too few |
| Mirk | common | Energy | 25% | 3.3 | 31 | - | 4 | 10 of 28 | too few |
| Damson | common | Food | 25% | 3.0 | 34 | - | 4 | 10 of 29 | too few |
| Rill | common | Prestige | 25% | 2.8 | 72 | - | 8 | 10 of 24 | too few |
| Oriel | common | Energy | 25% | 3.3 | 29 | - | 8 | 15 of 26 | too few |
| Valdris | legendary | Energy | 25% | 2.8 | 47 | - | 16 | 16 of 17 | too few |
| Cypress | common | Food | 25% | 3.3 | 76 | - | 4 | 8 of 22 | too few |
| Lumen | common | Prestige | 25% | 2.6 | 43 | - | 8 | 10 of 25 | too few |
| Halcyon | common | Food | 25% | 3.8 | 37 | - | 8 | 15 of 30 | too few |
| Saffron | common | Prestige | 25% | 2.3 | 76 | - | 4 | 5 of 25 | too few |
| Nivane | legendary | Food | 24% | 2.5 | 56 | - | 17 | 17 of 18 | too few |
| Skadi | rare | Prestige and Science | 23% | 3.2 | 45 | - | 13 | 15 of 17 | too few |
| Corvane | legendary | Science | 23% | 2.8 | 48 | - | 13 | 17 of 17 | too few |
| Tansy | common | Food | 22% | 3.1 | 52 | - | 9 | 18 of 31 | too few |
| Cascada | rare | Food | 22% | 3.1 | 47 | - | 9 | 9 of 11 | too few |
| Kharon | legendary | Energy | 22% | 3.1 | 59 | - | 18 | 18 of 20 | too few |
| Dewlight | common | Food | 22% | 3.2 | 52 | - | 9 | 15 of 29 | too few |
| Orpheon | legendary | Science | 21% | 2.9 | 55 | - | 14 | 16 of 19 | too few |
| Embry | common | Prestige | 20% | 2.7 | 68 | - | 10 | 10 of 25 | too few |
| Mirador | legendary | Prestige | 20% | 3.4 | 62 | - | 10 | 11 of 13 | too few |
| Vernelle | rare | Food and Energy | 20% | 3.6 | 45 | - | 10 | 11 of 15 | too few |
| Fontane | common | Food | 20% | 3.6 | 40 | - | 5 | 14 of 24 | too few |
| Isfell | common | Prestige | 20% | 3.2 | 41 | - | 5 | 6 of 22 | too few |
| Ondine | legendary | Food | 19% | 2.9 | 49 | - | 16 | 17 of 17 | too few |
| Aurelle | rare | Prestige | 18% | 2.9 | 47 | - | 11 | 11 of 13 | too few |
| Lazuline | rare | Energy | 17% | 2.8 | 49 | - | 6 | 8 of 17 | too few |
| Frostmere | common | Food | 17% | 2.7 | 16 | - | 6 | 9 of 28 | too few |
| Nocturne | rare | Food and Science | 17% | 2.8 | 64 | - | 6 | 7 of 12 | too few |
| Mirage | rare | Prestige | 17% | 2.3 | 72 | - | 6 | 6 of 9 | too few |
| Chiara | rare | Prestige | 17% | 2.9 | 53 | - | 12 | 12 of 16 | too few |
| Tally | common | Prestige | 17% | 2.7 | 52 | - | 6 | 8 of 31 | too few |
| Solfa | common | Food | 17% | 2.8 | 25 | - | 6 | 15 of 31 | too few |
| Elysia | common | Food | 17% | 3.0 | 36 | - | 6 | 10 of 23 | too few |
| Tarn | common | Energy | 17% | 3.7 | 45 | - | 6 | 9 of 26 | too few |
| Umbriel | rare | Energy | 14% | 3.3 | 52 | - | 7 | 9 of 9 | too few |
| Strata | common | Prestige | 14% | 2.9 | 45 | - | 7 | 7 of 28 | too few |
| Thetis | legendary | Science | 14% | 2.9 | 50 | - | 21 | 21 of 22 | too few |
| Verdane | common | Food | 14% | 3.7 | 64 | - | 7 | 13 of 29 | too few |
| Sirocco | common | Prestige | 14% | 3.1 | 68 | - | 7 | 9 of 25 | too few |
| Halden | common | Food | 14% | 3.6 | 44 | - | 7 | 13 of 27 | too few |
| Maren | common | Energy | 13% | 2.9 | 50 | - | 8 | 11 of 31 | too few |
| Quill | common | Science | 13% | 3.3 | 58 | - | 8 | 15 of 30 | too few |
| Dandelle | common | Food | 11% | 3.7 | 40 | - | 9 | 13 of 29 | too few |
| Cindral | common | Prestige | 11% | 2.3 | 48 | - | 9 | 10 of 25 | too few |
| Anvil | rare | Energy | 11% | 3.6 | 65 | - | 9 | 10 of 13 | too few |
| Maw | common | Prestige | 10% | 3.0 | 64 | - | 10 | 10 of 29 | too few |
| Perenna | legendary | Energy | 10% | 3.2 | 60 | - | 21 | 22 of 23 | too few |
| Morrow | legendary | Science | 8% | 3.4 | 56 | - | 13 | 16 of 18 | too few |
| Argent | legendary | Energy | 7% | 2.9 | 61 | - | 14 | 16 of 16 | too few |
| Gloam | common | Science | 0% | 3.3 | 74 | - | 3 | 10 of 28 | too few |
| Pinea | common | Science | 0% | 2.7 | 52 | - | 3 | 12 of 28 | too few |
| Bastion | common | Energy | 0% | 3.8 | 75 | - | 4 | 8 of 25 | too few |
| Varuna | common | Energy | 0% | 3.3 | 59 | - | 3 | 7 of 29 | too few |
| Hush | common | Science | 0% | 3.6 | 54 | - | 5 | 14 of 24 | too few |
| Librane | common | Energy | 0% | 3.8 | 80 | - | 5 | 10 of 28 | too few |
| Brimhold | common | Energy | 0% | 4.0 | 34 | - | 4 | 9 of 27 | too few |
| Pallas | common | Science | 0% | 4.0 | 49 | - | 2 | 6 of 28 | too few |
| Lorelei | common | Prestige | 0% | 3.0 | 63 | - | 3 | 7 of 26 | too few |
| Kiln | common | Science | 0% | 4.3 | 29 | - | 3 | 8 of 21 | too few |
| Aubade | common | Science | 0% | 3.4 | 39 | - | 5 | 9 of 26 | too few |
| Opaline | common | Energy | 0% | 3.3 | 44 | - | 7 | 13 of 26 | too few |
| Merrow | common | Food | 0% | 4.2 | 13 | - | 5 | 10 of 22 | too few |
| Kelda | common | Energy | 0% | 3.5 | 46 | - | 6 | 13 of 27 | too few |
| Obsid | common | Energy | 0% | 4.0 | 77 | - | 3 | 11 of 26 | too few |
| Crevane | common | Science | 0% | 4.8 | 21 | - | 4 | 10 of 25 | too few |
| Hollin | common | Science | 0% | 4.5 | 66 | - | 2 | 7 of 29 | too few |
| Hoar | common | Science | 0% | 3.8 | 82 | - | 6 | 10 of 24 | too few |
| Lagune | common | Science | 0% | 4.2 | 50 | - | 5 | 14 of 29 | too few |
| Gyre | common | Energy | 0% | 4.0 | 34 | - | 4 | 9 of 26 | too few |
| Ashlar | common | Science | 0% | 4.7 | 63 | - | 6 | 12 of 25 | too few |
| Calder | common | Food | 0% | 3.6 | 35 | - | 7 | 11 of 27 | too few |
| Vitrine | common | Science | 0% | 2.8 | 77 | - | 4 | 10 of 28 | too few |
| Hollowell | common | Food | 0% | 3.7 | 53 | - | 3 | 8 of 19 | too few |
| Halgrim | rare | Science | 0% | 3.7 | 43 | - | 6 | 9 of 20 | too few |
| Kindle | common | Food | 0% | 3.3 | 46 | - | 3 | 9 of 25 | too few |
| Fumara | common | Energy | 0% | 3.3 | 67 | - | 6 | 10 of 26 | too few |
| Amberley | common | Food | 0% | 3.6 | 51 | - | 5 | 14 of 26 | too few |
| Corrin | common | Energy | 0% | 4.4 | 48 | - | 5 | 12 of 26 | too few |
| Lucerne | rare | Prestige | 0% | 3.2 | 57 | - | 10 | 10 of 13 | too few |
| Rime | common | Science | 0% | 2.8 | 79 | - | 5 | 13 of 25 | too few |
| Threshold | common | Science | 0% | 4.5 | 41 | - | 4 | 13 of 27 | too few |
| Sunder | common | Energy | 0% | 4.0 | 46 | - | 5 | 13 of 26 | too few |
| Brasier | common | Prestige | 0% | 3.5 | 76 | - | 2 | 4 of 25 | too few |
| Marisol | common | Science | 0% | 4.0 | 5 | - | 3 | 8 of 32 | too few |
| Anthra | common | Energy | 0% | 4.2 | 58 | - | 6 | 15 of 34 | too few |
| Iris | common | Food | 0% | 3.0 | 42 | - | 2 | 11 of 33 | too few |
| Olympe | rare | Prestige and Energy | 0% | 3.5 | 58 | - | 13 | 14 of 17 | too few |
| Citrine | common | Prestige | 0% | 3.8 | 55 | - | 10 | 14 of 28 | too few |
| Heliodor | common | Energy | 0% | 4.0 | 53 | - | 7 | 11 of 32 | too few |
| Snowmere | common | Prestige | 0% | 3.5 | 63 | - | 4 | 5 of 25 | too few |
| Ravel | common | Prestige | 0% | 3.4 | 63 | - | 9 | 11 of 26 | too few |
| Pyrrha | rare | Energy | 0% | 3.8 | 55 | - | 13 | 14 of 18 | too few |
| Nacre | common | Prestige | 0% | 3.0 | 64 | - | 10 | 12 of 29 | too few |
| Cairn | rare | Food | 0% | 3.6 | 43 | - | 12 | 13 of 17 | too few |
| Silvane | rare | Energy and Science | 0% | 3.7 | 44 | - | 7 | 8 of 14 | too few |
| Vigil | common | Prestige | 0% | 2.8 | 47 | - | 5 | 6 of 31 | too few |
| Cataline | rare | Energy and Food | 0% | 3.8 | 50 | - | 4 | 6 of 10 | too few |
| Morwen | rare | Science | 0% | 3.6 | 35 | - | 10 | 11 of 14 | too few |
| Skerry | rare | Energy | 0% | 3.4 | 46 | - | 9 | 9 of 15 | too few |
| Umber | common | Prestige | 0% | 3.2 | 66 | - | 9 | 11 of 23 | too few |
| Zephyrine | rare | Energy and Prestige | 0% | 3.1 | 58 | - | 12 | 13 of 16 | too few |
| Bracken | common | Food | 0% | 4.8 | 27 | - | 4 | 7 of 23 | too few |
| Lodestar | common | Science | 0% | 3.5 | 76 | - | 2 | 11 of 27 | too few |
| Glasswing | common | Science | 0% | 3.4 | 18 | - | 5 | 11 of 25 | too few |
| Bellona | rare | Energy | 0% | 3.9 | 54 | - | 10 | 10 of 13 | too few |
| Pelagia | common | Science | 0% | 3.0 | 87 | - | 1 | 5 of 25 | too few |
| Floe | common | Energy | 0% | 4.3 | 47 | - | 4 | 15 of 28 | too few |
| Tenebra | rare | Science | 0% | 3.4 | 44 | - | 7 | 9 of 14 | too few |
| Dawnmere | common | Energy | 0% | 3.0 | 40 | - | 3 | 9 of 23 | too few |
| Meloria | common | Prestige | - | - | - | - | 0 | 3 of 24 | too few |
| Cenote | common | Science | - | - | - | - | 0 | 7 of 26 | too few |

How the numbers were reached:
- **Its holder at the end won:** of the games in which some system took the world and still held it in year 90, the share that this system won, with its average place and the average year it took the world. "Games behind it" counts those games; the other column also counts games in which it was given up again.
- **Allowing for who took it:** a strong system takes more and better worlds, so the plain number flatters some. This one takes everybody who ever took the world, kept or not, and holds them against all systems that took any world at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that those who took it won 5 games in a hundred more than such systems do. It cannot allow for everything: who can pay for a legendary world has saved more.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases, a little wider where several games share a map. With 143 worlds, about 7 fall outside their margin by luck. A world is marked "too few" below 60 games.

### How often each technology wins

From 40 games, counted from run to run since rules number 28. **Too few games to read**. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Technology | Belongs to | A system that learned it won | Allowing for who learned it | Among its first three | With two or more planets of its element | Learned in year | Systems that learned it | |
|---|---|---|---|---|---|---|---|---|
| First Light | Light | 28% | - | - | - | 47 | 96 of 200 |  |
| Wildfire | Fire | 28% | - | - | - | 43 | 86 of 200 |  |
| Great Lenses | Light | 28% | - | - | - | 49 | 76 of 200 |  |
| Focus | Light | 25% | - | - | - | 45 | 112 of 200 |  |
| Undertow | Water | 24% | - | - | - | 40 | 79 of 200 |  |
| Star Drive | none | 24% | - | - | - | 31 | 104 of 200 |  |
| Terraforming | none | 24% | - | - | - | 26 | 123 of 200 |  |
| Kindling | Fire | 23% | - | - | - | 42 | 91 of 200 |  |
| Deep Wells | Water | 22% | - | - | - | 42 | 67 of 200 |  |
| Famous Skies | Prestige | 22% | - | - | - | 48 | 94 of 200 |  |
| Survey Corps | Science | 22% | - | - | - | 20 | 140 of 200 |  |
| Monuments | Prestige | 22% | - | - | - | 56 | 104 of 200 |  |
| Heralds | Prestige | 22% | - | - | - | 39 | 114 of 200 |  |
| Applied Theory | Science | 22% | - | - | - | 27 | 169 of 200 |  |
| Metropolis | Food | 22% | - | - | - | 41 | 160 of 200 |  |
| Flashover | Fire | 22% | - | - | - | 38 | 134 of 200 |  |
| Irrigation | Food | 21% | - | - | - | 18 | 128 of 200 |  |
| Shared Archives | Science | 21% | - | - | - | 17 | 121 of 200 |  |
| Settlers | Food | 20% | - | - | - | 24 | 157 of 200 |  |
| Ambush | fighting | 20% | - | - | - | 40 | 105 of 200 |  |
| Glacier Plates | Ice | 20% | - | - | - | 31 | 101 of 200 |  |
| Resonance | Shadow | 20% | - | - | - | 47 | 66 of 200 |  |
| Bulk Orders | Energy | 19% | - | - | - | 25 | 152 of 200 |  |
| The Long Loan | Energy | 19% | - | - | - | 35 | 138 of 200 |  |
| Flood | Water | 18% | - | - | - | 43 | 109 of 200 |  |
| Brittle Cold | Ice | 18% | - | - | - | 46 | 78 of 200 |  |
| Chorus | Shadow | 17% | - | - | - | 42 | 81 of 200 |  |
| Nightfall | Shadow | 17% | - | - | - | 44 | 70 of 200 |  |
| Arcologies | none | 17% | - | - | - | 28 | 132 of 200 |  |
| Shining Capital | none | 16% | - | - | - | 17 | 164 of 200 |  |
| Star Collectors | Energy | 16% | - | - | - | 24 | 122 of 200 |  |

Fewer than 60 systems stand behind each of these 4, so their numbers say little yet:

| Technology | Belongs to | A system that learned it won | Allowing for who learned it | Among its first three | With two or more planets of its element | Learned in year | Systems that learned it | |
|---|---|---|---|---|---|---|---|---|
| Hardened Crust | fighting | 28% | - | - | - | 37 | 18 of 200 | too few |
| Tempered Ice | Ice | 23% | - | - | - | 42 | 35 of 200 | too few |
| Siege Craft | fighting | 17% | - | - | - | 44 | 12 of 200 | too few |
| Slingshot | fighting | 13% | - | - | - | 50 | 38 of 200 | too few |

How the numbers were reached:
- **A system that learned it won:** of all systems that learned the technology, the share that won their game. A technology nearly everybody learns has to come out near a fifth, and a late one comes out high, because systems that are ahead get further.
- **Allowing for who learned it:** reached the same way as for planets. The systems that learned it are held against all systems that learned any technology at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that they won 5 games in a hundred more than such systems do. It cannot allow for the choice itself: a player takes the one of three that suits it best.
- **Among its first three, and with two or more planets of its element:** the same number for only these systems, held against others like them (those learning one of their first three; those with as many planets of that element at that moment). In brackets how many systems that is.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 35 technologies, about 2 fall outside their margin by luck.

### How often each calling of the capital wins

From 40 games, counted from run to run since rules number 28. **Too few games to read**. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Calling | Systems that chose it | Raised to, on average | Raised to the top | It won | Allowing for who chose it | |
|---|---|---|---|---|---|---|
| Exchange | 93 of 200 | level 4.9 | 96% | 24% | - |  |
| Granary | 63 of 200 | level 4.8 | 89% | 19% | - |  |
| Academy | 44 of 200 | level 4.8 | 89% | 14% | - | too few |
| Court | 0 of 200 | - | - | - | - | nobody chose it |
| War Council | 0 of 200 | - | - | - | - | nobody chose it |
| Citadel | 0 of 200 | - | - | - | - | nobody chose it |

How the numbers were reached:
- **Raised to:** the level at the end, from 1 to 5. **Allowing for who chose it:** the systems that chose it are held against all systems that chose any calling at a like moment (same part of the game, same place in Strength, first, second or further back in Prestige), as for planets.
- This table shows only what the players chose. The computer players of Tough and Fierce choose among the three that bring Energy, Food and Science, whichever they earn least of; so it cannot say whether one calling is better than another. The fair test can.

The fair test of the callings (the first player is dealt one by lot) is not part of an ordinary run: it is played every night on GitHub's machines, or with `--callings=200`.

### How often each set bonus wins

From 40 games, rules number 28. **Too few games to read: these numbers can be chance**. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even. Each cell: how often such a system won, then how much more often than systems holding as many planets, then how many systems that was.

| In year 30 | Without it | The bonus of two | Of four | Of six |
|---|---|---|---|---|
| Fire | 18% (-1 ±7, 124) | 24% (+3 ±10, 66) | 20% (-4 ±26, 10, too few) | - (0) |
| Ice | 19% (0 ±7, 135) | 22% (0 ±11, 58) | 29% (+4 ±32, 7, too few) | - (0) |
| Water | 18% (-2 ±7, 120) | 18% (-2 ±9, 73) | 71% (+46 ±32, 7, too few) | - (0) |
| Light | 19% (-1 ±7, 131) | 21% (+1 ±10, 66) | 33% (+12 ±46, 3, too few) | - (0) |
| Shadow | 19% (-1 ±7, 124) | 20% (-2 ±9, 71) | 60% (+35 ±38, 5, too few) | - (0) |
| Energy | 22% (+3 ±7, 116) | 21% (-1 ±9, 72) | 0% (-27 ±25, 12, too few) | - (0) |
| Food | 15% (-4 ±8, 92) | 21% (0 ±8, 96) | 45% (+23 ±24, 11, too few) | 100% (+71 ±89, 1, too few) |
| Science | 20% (+1 ±7, 128) | 18% (-3 ±10, 62) | 30% (+8 ±26, 10, too few) | - (0) |
| Prestige | 21% (+1 ±6, 174) | 15% (-8 ±16, 26, too few) | - (0) | - (0) |

| In year 60 | Without it | The bonus of two | Of four | Of six |
|---|---|---|---|---|
| Fire | 19% (+1 ±8, 77) | 17% (-3 ±8, 98) | 33% (+11 ±17, 24, too few) | 0% (-23 ±82, 1, too few) |
| Ice | 20% (+1 ±8, 96) | 18% (-3 ±8, 89) | 36% (+13 ±22, 14, too few) | 0% (-23 ±82, 1, too few) |
| Water | 21% (+1 ±9, 81) | 17% (-3 ±8, 99) | 31% (+12 ±19, 16, too few) | 25% (+2 ±41, 4, too few) |
| Light | 12% (-7 ±8, 86) | 26% (+5 ±8, 89) | 25% (+3 ±16, 24, too few) | 100% (+77 ±82, 1, too few) |
| Shadow | 18% (-2 ±8, 101) | 20% (0 ±9, 75) | 26% (+4 ±17, 23, too few) | 100% (+77 ±82, 1, too few) |
| Energy | 24% (+5 ±8, 89) | 19% (-1 ±8, 93) | 6% (-17 ±19, 18, too few) | - (0) |
| Food | 16% (-4 ±9, 81) | 18% (-2 ±9, 78) | 31% (+11 ±13, 35) | 33% (+11 ±33, 6, too few) |
| Science | 22% (+2 ±8, 99) | 17% (-3 ±8, 87) | 21% (0 ±21, 14, too few) | - (0) |
| Prestige | 17% (-3 ±7, 120) | 23% (+2 ±9, 69) | 36% (+14 ±25, 11, too few) | - (0) |

How the numbers were reached:
- **Which bonus:** the highest one a system had at the start of that year, as the game counts it, with every planet awake. A system with the bonus of six is not counted again under four or two, so a column shows what stopping there goes with.
- **More often than systems holding as many planets:** a system that is ahead holds more planets and so reaches more bonuses, which flatters the plain number. This one holds each system against all systems with the same number of planets in that year: +5 means 5 games in a hundred more than those. It cannot allow for everything: who reaches six of a kind has often chosen its worlds well in other ways too.
- **Elements carry resources:** the worlds of an element do not earn all resources equally often, so an element's numbers are partly those of its resources. Most often: Fire with Energy (14 worlds) and least with Science (5), Ice with Science (11 worlds) and least with Food (7), Water with Food (16 worlds) and least with Energy (9), Light with Prestige (12 worlds) and least with Energy (6), Shadow with Science (11 worlds) and least with Prestige (7).
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 54 cells in a table, about 3 fall outside their margin by luck.
## Fierce, Large map

### What each resource is worth

From 28 games on 28 maps (numbers 1 to 28), rules number 28. **Too few games to read: these numbers can be chance**. The games are played by the computer players, the four rivals with the bonus of Fierce, so this is what a resource is worth to them. A fifth is even.

| Worlds held that earn it | Year | Systems with none or one win | With two or three | With four or more | Goes together with winning | Sure |
|---|---|---|---|---|---|---|
| Energy | 30 | 13% (80) | 30% (53) | 29% (7, too few) | +0.21 | too few |
| Energy | 60 | 13% (60) | 27% (67) | 15% (13, too few) | +0.15 | too few |
| Food | 30 | 18% (72) | 20% (56) | 33% (12, too few) | +0.08 | too few |
| Food | 60 | 22% (59) | 15% (53) | 25% (28, too few) | -0.04 | too few |
| Science | 30 | 19% (79) | 20% (51) | 30% (10, too few) | +0.08 | too few |
| Science | 60 | 19% (67) | 21% (61) | 17% (12, too few) | +0.02 | too few |
| Prestige | 30 | 20% (118) | 19% (21, too few) | 0% (1, too few) | +0.07 | too few |
| Prestige | 60 | 17% (87) | 26% (43) | 20% (10, too few) | +0.19 | too few |

| Earned a year, all four taken together | Year | The winner earned | The others | Ten more a year goes with | The usual gap | That gap goes with | Sure |
|---|---|---|---|---|---|---|---|
| Energy | 30 | 68 | 52 | too few | - | too few | too few |
| Energy | 60 | 302 | 220 | too few | - | too few | too few |
| Food | 30 | 77 | 67 | too few | - | too few | too few |
| Food | 60 | 301 | 209 | too few | - | too few | too few |
| Science | 30 | 80 | 69 | too few | - | too few | too few |
| Science | 60 | 242 | 202 | too few | - | too few | too few |
| Prestige | 30 | 43 | 37 | too few | - | too few | too few |
| Prestige | 60 | 295 | 174 | too few | - | too few | too few |

How the numbers were reached:
- **Worlds held:** how many worlds earning the resource a system had on its rings, awake or not, counted at the start of the year; in brackets how many systems that was. "Goes together with winning" compares the five systems of the same game: 0 is no link at all, +1 would mean that whoever holds most always wins.
- **Earned a year:** what planets, capital and technologies bring in, with every planet awake. Fights, comets and wrecks are left out, and so is the bonus a rival gets from the difficulty, so its extra earnings are not read as worth.
- **Ten more a year:** how many points of chance out of a hundred go with ten more of it, while the other three stay as they are, comparing only systems of the same game. Ten is much in year 30 and little in year 60, so "the usual gap" says how far apart the systems of one game typically are, and what that much more goes with. Prestige is the score itself, so part of its number is no surprise.
- **Sure:** the margin (±) is where 95 of 100 redraws of the maps fall; "no" means that the number could be nothing but chance. Going together is not the same as causing: a system that is winning also has the Energy for more worlds.

### What each planet is worth

From 28 games, counted from run to run since rules number 28. **Too few games to read**. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even, and a world a system begins the game with is not counted as taken.

| Rarity | Its holder at the end won | Allowing for who took it | Worlds held at the end, all games |
|---|---|---|---|
| The Heart | 61% | - | 28 |
| Legendary | 24% | - | 316 |
| Rare | 16% | - | 278 |
| Common | 15% | - | 190 |

Fewer than 60 games stand behind each of these 143, so their numbers say little yet:

| World | Rarity | Earns | Its holder at the end won | Holder's place | Taken in year | Allowing for who took it | Games behind it | Taken in, of games it was in | |
|---|---|---|---|---|---|---|---|---|---|
| Bastion | common | Energy | 100% | 1.0 | 68 | - | 3 | 7 of 20 | too few |
| Rill | common | Prestige | 100% | 1.0 | 84 | - | 1 | 4 of 16 | too few |
| Pelagia | common | Science | 100% | 1.0 | 69 | - | 2 | 7 of 22 | too few |
| Verdane | common | Food | 100% | 1.0 | 82 | - | 1 | 5 of 13 | too few |
| Damson | common | Food | 100% | 1.0 | 85 | - | 1 | 3 of 12 | too few |
| Isfell | common | Prestige | 75% | 1.3 | 32 | - | 4 | 5 of 11 | too few |
| Vitrine | common | Science | 67% | 1.7 | 44 | - | 3 | 10 of 22 | too few |
| Cynosure | the Heart | Energy and Food and Science and Prestige | 61% | 1.6 | 64 | - | 28 | 28 of 28 | too few |
| Marisol | common | Science | 50% | 3.0 | 9 | - | 2 | 2 of 19 | too few |
| Mirk | common | Energy | 50% | 3.0 | 78 | - | 2 | 6 of 19 | too few |
| Coralie | common | Prestige | 50% | 3.0 | 30 | - | 2 | 4 of 15 | too few |
| Floe | common | Energy | 50% | 2.5 | 80 | - | 2 | 5 of 15 | too few |
| Kindle | common | Food | 50% | 1.5 | 47 | - | 2 | 6 of 21 | too few |
| Gemina | legendary | Energy and Science | 47% | 2.3 | 50 | - | 15 | 15 of 15 | too few |
| Celestine | legendary | Prestige and Food | 47% | 2.1 | 56 | - | 15 | 16 of 17 | too few |
| Nereid | legendary | Prestige | 45% | 2.3 | 49 | - | 20 | 20 of 20 | too few |
| Morwen | rare | Science | 43% | 2.9 | 56 | - | 7 | 8 of 18 | too few |
| Helion | rare | Energy and Prestige | 38% | 2.3 | 49 | - | 8 | 8 of 17 | too few |
| Cordelia | legendary | Energy | 36% | 2.4 | 62 | - | 11 | 11 of 15 | too few |
| Hestia | legendary | Food | 36% | 2.7 | 60 | - | 14 | 15 of 15 | too few |
| Calypso | legendary | Food and Prestige | 35% | 2.2 | 62 | - | 17 | 17 of 18 | too few |
| Silvane | rare | Energy and Science | 33% | 3.0 | 59 | - | 6 | 11 of 14 | too few |
| Opaline | common | Energy | 33% | 3.7 | 39 | - | 3 | 5 of 13 | too few |
| Cataline | rare | Energy and Food | 33% | 2.0 | 42 | - | 9 | 11 of 18 | too few |
| Tarn | common | Energy | 33% | 2.7 | 39 | - | 3 | 7 of 17 | too few |
| Auric | common | Food | 33% | 1.7 | 57 | - | 3 | 6 of 17 | too few |
| Aurelle | rare | Prestige | 33% | 2.2 | 51 | - | 9 | 10 of 17 | too few |
| Solenne | rare | Prestige | 33% | 2.7 | 50 | - | 6 | 7 of 12 | too few |
| Morrow | legendary | Science | 30% | 3.3 | 41 | - | 10 | 13 of 15 | too few |
| Tansy | common | Food | 29% | 2.9 | 29 | - | 7 | 8 of 15 | too few |
| Corvane | legendary | Science | 28% | 2.8 | 54 | - | 18 | 18 of 18 | too few |
| Ondine | legendary | Food | 28% | 2.9 | 55 | - | 18 | 18 of 19 | too few |
| Aurelune | legendary | Prestige and Food | 27% | 2.4 | 58 | - | 15 | 15 of 16 | too few |
| Maren | common | Energy | 25% | 2.5 | 85 | - | 4 | 8 of 21 | too few |
| Citrine | common | Prestige | 25% | 2.0 | 43 | - | 4 | 5 of 18 | too few |
| Skadi | rare | Prestige and Science | 25% | 3.5 | 50 | - | 4 | 5 of 16 | too few |
| Proserpine | legendary | Prestige | 23% | 2.5 | 66 | - | 13 | 15 of 18 | too few |
| Hibernia | rare | Food | 22% | 3.2 | 68 | - | 9 | 10 of 16 | too few |
| Lucerne | rare | Prestige | 22% | 2.9 | 53 | - | 9 | 10 of 17 | too few |
| Magnolia | rare | Food and Prestige | 22% | 3.0 | 30 | - | 9 | 11 of 15 | too few |
| Valdris | legendary | Energy | 21% | 2.9 | 61 | - | 14 | 14 of 17 | too few |
| Nivane | legendary | Food | 21% | 3.3 | 50 | - | 14 | 15 of 16 | too few |
| Thetis | legendary | Science | 21% | 3.4 | 52 | - | 14 | 15 of 17 | too few |
| Victrix | rare | Prestige | 20% | 3.2 | 70 | - | 5 | 6 of 17 | too few |
| Cascada | rare | Food | 20% | 2.9 | 48 | - | 10 | 11 of 17 | too few |
| Bracken | common | Food | 20% | 2.8 | 49 | - | 5 | 7 of 17 | too few |
| Umber | common | Prestige | 20% | 2.4 | 70 | - | 5 | 6 of 13 | too few |
| Dandelle | common | Food | 20% | 2.8 | 61 | - | 5 | 6 of 16 | too few |
| Eldrane | legendary | Energy | 18% | 3.1 | 64 | - | 11 | 11 of 15 | too few |
| Nephele | rare | Prestige and Food | 18% | 2.8 | 56 | - | 11 | 11 of 23 | too few |
| Tenebra | rare | Science | 18% | 2.9 | 35 | - | 11 | 11 of 15 | too few |
| Argent | legendary | Energy | 17% | 3.3 | 65 | - | 12 | 12 of 14 | too few |
| Vernelle | rare | Food and Energy | 17% | 3.2 | 45 | - | 12 | 13 of 21 | too few |
| Mirage | rare | Prestige | 17% | 2.7 | 63 | - | 6 | 8 of 20 | too few |
| Iridane | rare | Prestige and Science | 14% | 2.7 | 57 | - | 7 | 10 of 18 | too few |
| Zephyrine | rare | Energy and Prestige | 14% | 2.6 | 48 | - | 14 | 15 of 20 | too few |
| Pyrrha | rare | Energy | 14% | 3.9 | 32 | - | 7 | 9 of 13 | too few |
| Phaedra | legendary | Food | 14% | 3.3 | 58 | - | 14 | 14 of 17 | too few |
| Chiara | rare | Prestige | 13% | 3.1 | 50 | - | 8 | 9 of 16 | too few |
| Tarantelle | rare | Food | 13% | 2.8 | 54 | - | 8 | 9 of 15 | too few |
| Lazuline | rare | Energy | 11% | 3.2 | 52 | - | 9 | 13 of 21 | too few |
| Thalor | rare | Food and Energy | 11% | 3.3 | 34 | - | 9 | 11 of 16 | too few |
| Nocturne | rare | Food and Science | 10% | 3.3 | 44 | - | 10 | 12 of 16 | too few |
| Pellucid | rare | Science | 10% | 4.1 | 27 | - | 10 | 10 of 14 | too few |
| Anvil | rare | Energy | 9% | 3.1 | 35 | - | 11 | 12 of 19 | too few |
| Bellona | rare | Energy | 9% | 3.4 | 59 | - | 11 | 12 of 13 | too few |
| Isolde | legendary | Science | 9% | 3.5 | 62 | - | 11 | 13 of 16 | too few |
| Orpheon | legendary | Science | 8% | 3.8 | 57 | - | 12 | 12 of 18 | too few |
| Kharon | legendary | Energy | 6% | 3.5 | 53 | - | 17 | 17 of 18 | too few |
| Tally | common | Prestige | 0% | 3.0 | 52 | - | 3 | 4 of 21 | too few |
| Kelda | common | Energy | 0% | 3.5 | 81 | - | 2 | 5 of 15 | too few |
| Lorelei | common | Prestige | 0% | 4.5 | 45 | - | 2 | 3 of 17 | too few |
| Lagune | common | Science | 0% | 4.0 | 30 | - | 2 | 8 of 19 | too few |
| Heliodor | common | Energy | 0% | 3.0 | 56 | - | 2 | 6 of 18 | too few |
| Cypress | common | Food | 0% | 4.0 | 88 | - | 1 | 4 of 18 | too few |
| Librane | common | Energy | 0% | 4.0 | 46 | - | 2 | 6 of 20 | too few |
| Iris | common | Food | 0% | 3.7 | 64 | - | 3 | 10 of 17 | too few |
| Solfa | common | Food | 0% | 3.7 | 4 | - | 3 | 7 of 14 | too few |
| Brasier | common | Prestige | 0% | 4.0 | 60 | - | 4 | 5 of 17 | too few |
| Tourmaline | common | Food | 0% | 4.4 | 28 | - | 5 | 10 of 17 | too few |
| Halden | common | Food | 0% | 5.0 | 45 | - | 2 | 5 of 15 | too few |
| Rime | common | Science | 0% | 4.0 | 9 | - | 1 | 4 of 15 | too few |
| Hollowell | common | Food | 0% | 2.0 | 17 | - | 1 | 6 of 17 | too few |
| Aubade | common | Science | 0% | 4.0 | 4 | - | 1 | 6 of 15 | too few |
| Elysia | common | Food | 0% | 4.0 | 56 | - | 6 | 9 of 20 | too few |
| Pinea | common | Science | 0% | 4.0 | 78 | - | 4 | 6 of 19 | too few |
| Ferrow | common | Science | 0% | 5.0 | 52 | - | 2 | 4 of 15 | too few |
| Hush | common | Science | 0% | 5.0 | 70 | - | 2 | 5 of 16 | too few |
| Nacre | common | Prestige | 0% | 3.8 | 61 | - | 4 | 6 of 15 | too few |
| Nautile | rare | Science | 0% | 3.1 | 57 | - | 7 | 9 of 17 | too few |
| Oriel | common | Energy | 0% | 4.0 | 70 | - | 5 | 8 of 23 | too few |
| Sunder | common | Energy | 0% | 5.0 | 53 | - | 1 | 6 of 19 | too few |
| Olympe | rare | Prestige and Energy | 0% | 2.9 | 61 | - | 8 | 11 of 16 | too few |
| Dawnmere | common | Energy | 0% | 3.0 | 70 | - | 1 | 7 of 17 | too few |
| Fontane | common | Food | 0% | 3.0 | 11 | - | 2 | 6 of 16 | too few |
| Varuna | common | Energy | 0% | 3.5 | 80 | - | 2 | 6 of 14 | too few |
| Lodestar | common | Science | 0% | 4.0 | 71 | - | 2 | 7 of 17 | too few |
| Cindral | common | Prestige | 0% | 5.0 | 63 | - | 2 | 5 of 15 | too few |
| Sirocco | common | Prestige | 0% | 5.0 | 84 | - | 1 | 3 of 13 | too few |
| Candela | common | Science | 0% | 5.0 | 5 | - | 1 | 7 of 13 | too few |
| Glasswing | common | Science | 0% | 3.0 | 61 | - | 4 | 8 of 20 | too few |
| Fumara | common | Energy | 0% | 4.0 | 90 | - | 1 | 6 of 18 | too few |
| Kiln | common | Science | 0% | 3.0 | 44 | - | 1 | 6 of 14 | too few |
| Saffron | common | Prestige | 0% | 3.0 | 84 | - | 2 | 6 of 16 | too few |
| Amberley | common | Food | 0% | 4.3 | 12 | - | 3 | 9 of 14 | too few |
| Halgrim | rare | Science | 0% | 3.0 | 38 | - | 5 | 8 of 17 | too few |
| Dewlight | common | Food | 0% | 4.0 | 85 | - | 3 | 6 of 17 | too few |
| Calder | common | Food | 0% | 4.0 | 36 | - | 4 | 9 of 18 | too few |
| Frostmere | common | Food | 0% | 3.0 | 84 | - | 1 | 3 of 16 | too few |
| Dusken | common | Food | 0% | 4.5 | 63 | - | 2 | 10 of 19 | too few |
| Gyre | common | Energy | 0% | 4.3 | 13 | - | 3 | 7 of 15 | too few |
| Perenna | legendary | Energy | 0% | 3.5 | 64 | - | 16 | 16 of 18 | too few |
| Violane | rare | Science | 0% | 3.4 | 55 | - | 5 | 6 of 12 | too few |
| Ashlar | common | Science | 0% | 4.0 | 55 | - | 4 | 9 of 15 | too few |
| Mirador | legendary | Prestige | 0% | 2.8 | 61 | - | 15 | 15 of 19 | too few |
| Vigil | common | Prestige | 0% | 4.0 | 75 | - | 2 | 4 of 14 | too few |
| Strata | common | Prestige | 0% | 3.5 | 60 | - | 2 | 2 of 12 | too few |
| Pallas | common | Science | 0% | 3.5 | 6 | - | 2 | 5 of 13 | too few |
| Quill | common | Science | 0% | 3.0 | 43 | - | 1 | 6 of 12 | too few |
| Halcyon | common | Food | 0% | 3.3 | 43 | - | 3 | 6 of 16 | too few |
| Umbriel | rare | Energy | 0% | 3.6 | 46 | - | 7 | 8 of 19 | too few |
| Cairn | rare | Food | 0% | 3.0 | 44 | - | 6 | 9 of 15 | too few |
| Meloria | common | Prestige | 0% | 3.5 | 57 | - | 2 | 5 of 19 | too few |
| Obsid | common | Energy | 0% | 5.0 | 36 | - | 1 | 4 of 16 | too few |
| Hoar | common | Science | 0% | 4.0 | 47 | - | 3 | 5 of 14 | too few |
| Skerry | rare | Energy | 0% | 3.0 | 30 | - | 5 | 7 of 10 | too few |
| Maw | common | Prestige | 0% | 2.0 | 44 | - | 2 | 5 of 17 | too few |
| Ravel | common | Prestige | 0% | 2.5 | 66 | - | 2 | 2 of 16 | too few |
| Merrow | common | Food | 0% | 5.0 | 76 | - | 1 | 3 of 13 | too few |
| Embry | common | Prestige | 0% | 3.0 | 89 | - | 1 | 4 of 15 | too few |
| Scoria | common | Prestige | 0% | 3.0 | 2 | - | 3 | 5 of 14 | too few |
| Snowmere | common | Prestige | 0% | 3.0 | 2 | - | 1 | 3 of 15 | too few |
| Lumen | common | Prestige | 0% | 3.0 | 52 | - | 3 | 4 of 17 | too few |
| Threshold | common | Science | - | - | - | - | 0 | 7 of 20 | too few |
| Anthra | common | Energy | - | - | - | - | 0 | 3 of 15 | too few |
| Tephra | common | Food | - | - | - | - | 0 | 5 of 12 | too few |
| Gloam | common | Science | - | - | - | - | 0 | 6 of 18 | too few |
| Marigold | common | Food | - | - | - | - | 0 | 0 of 12 | too few |
| Cenote | common | Science | - | - | - | - | 0 | 3 of 16 | too few |
| Hollin | common | Science | - | - | - | - | 0 | 4 of 18 | too few |
| Crevane | common | Science | - | - | - | - | 0 | 7 of 17 | too few |
| Corrin | common | Energy | - | - | - | - | 0 | 4 of 12 | too few |
| Brimhold | common | Energy | - | - | - | - | 0 | 4 of 16 | too few |

How the numbers were reached:
- **Its holder at the end won:** of the games in which some system took the world and still held it in year 90, the share that this system won, with its average place and the average year it took the world. "Games behind it" counts those games; the other column also counts games in which it was given up again.
- **Allowing for who took it:** a strong system takes more and better worlds, so the plain number flatters some. This one takes everybody who ever took the world, kept or not, and holds them against all systems that took any world at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that those who took it won 5 games in a hundred more than such systems do. It cannot allow for everything: who can pay for a legendary world has saved more.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases, a little wider where several games share a map. With 143 worlds, about 7 fall outside their margin by luck. A world is marked "too few" below 60 games.

### How often each technology wins

From 28 games, counted from run to run since rules number 28. **Too few games to read**. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Technology | Belongs to | A system that learned it won | Allowing for who learned it | Among its first three | With two or more planets of its element | Learned in year | Systems that learned it | |
|---|---|---|---|---|---|---|---|---|
| Undertow | Water | 29% | - | - | - | 41 | 63 of 140 |  |
| Flood | Water | 28% | - | - | - | 37 | 68 of 140 |  |
| Ambush | fighting | 25% | - | - | - | 41 | 76 of 140 |  |
| Famous Skies | Prestige | 25% | - | - | - | 49 | 60 of 140 |  |
| First Light | Light | 25% | - | - | - | 46 | 77 of 140 |  |
| Monuments | Prestige | 24% | - | - | - | 56 | 82 of 140 |  |
| Heralds | Prestige | 24% | - | - | - | 42 | 85 of 140 |  |
| Focus | Light | 23% | - | - | - | 47 | 79 of 140 |  |
| Applied Theory | Science | 23% | - | - | - | 27 | 120 of 140 |  |
| Flashover | Fire | 22% | - | - | - | 40 | 89 of 140 |  |
| The Long Loan | Energy | 22% | - | - | - | 35 | 103 of 140 |  |
| Bulk Orders | Energy | 22% | - | - | - | 25 | 114 of 140 |  |
| Star Collectors | Energy | 22% | - | - | - | 22 | 96 of 140 |  |
| Shining Capital | none | 22% | - | - | - | 18 | 110 of 140 |  |
| Shared Archives | Science | 21% | - | - | - | 17 | 90 of 140 |  |
| Terraforming | none | 21% | - | - | - | 27 | 86 of 140 |  |
| Metropolis | Food | 21% | - | - | - | 44 | 112 of 140 |  |
| Chorus | Shadow | 20% | - | - | - | 50 | 60 of 140 |  |
| Survey Corps | Science | 19% | - | - | - | 20 | 103 of 140 |  |
| Wildfire | Fire | 19% | - | - | - | 44 | 68 of 140 |  |
| Arcologies | none | 19% | - | - | - | 27 | 102 of 140 |  |
| Glacier Plates | Ice | 18% | - | - | - | 34 | 67 of 140 |  |
| Settlers | Food | 17% | - | - | - | 24 | 110 of 140 |  |
| Irrigation | Food | 17% | - | - | - | 19 | 87 of 140 |  |
| Kindling | Fire | 17% | - | - | - | 38 | 70 of 140 |  |
| Star Drive | none | 14% | - | - | - | 30 | 69 of 140 |  |

Fewer than 60 systems stand behind each of these 9, so their numbers say little yet:

| Technology | Belongs to | A system that learned it won | Allowing for who learned it | Among its first three | With two or more planets of its element | Learned in year | Systems that learned it | |
|---|---|---|---|---|---|---|---|---|
| Great Lenses | Light | 30% | - | - | - | 45 | 53 of 140 | too few |
| Deep Wells | Water | 29% | - | - | - | 41 | 58 of 140 | too few |
| Slingshot | fighting | 26% | - | - | - | 46 | 31 of 140 | too few |
| Nightfall | Shadow | 25% | - | - | - | 42 | 55 of 140 | too few |
| Brittle Cold | Ice | 21% | - | - | - | 45 | 58 of 140 | too few |
| Tempered Ice | Ice | 19% | - | - | - | 37 | 32 of 140 | too few |
| Resonance | Shadow | 18% | - | - | - | 43 | 45 of 140 | too few |
| Siege Craft | fighting | 13% | - | - | - | 49 | 15 of 140 | too few |
| Hardened Crust | fighting | 10% | - | - | - | 36 | 10 of 140 | too few |

How the numbers were reached:
- **A system that learned it won:** of all systems that learned the technology, the share that won their game. A technology nearly everybody learns has to come out near a fifth, and a late one comes out high, because systems that are ahead get further.
- **Allowing for who learned it:** reached the same way as for planets. The systems that learned it are held against all systems that learned any technology at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that they won 5 games in a hundred more than such systems do. It cannot allow for the choice itself: a player takes the one of three that suits it best.
- **Among its first three, and with two or more planets of its element:** the same number for only these systems, held against others like them (those learning one of their first three; those with as many planets of that element at that moment). In brackets how many systems that is.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 35 technologies, about 2 fall outside their margin by luck.

### How often each calling of the capital wins

From 28 games, counted from run to run since rules number 28. **Too few games to read**. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Calling | Systems that chose it | Raised to, on average | Raised to the top | It won | Allowing for who chose it | |
|---|---|---|---|---|---|---|
| Exchange | 71 of 140 | level 4.9 | 90% | 15% | - |  |
| Academy | 35 of 140 | level 4.9 | 91% | 23% | - | too few |
| Granary | 34 of 140 | level 4.8 | 88% | 26% | - | too few |
| Court | 0 of 140 | - | - | - | - | nobody chose it |
| War Council | 0 of 140 | - | - | - | - | nobody chose it |
| Citadel | 0 of 140 | - | - | - | - | nobody chose it |

How the numbers were reached:
- **Raised to:** the level at the end, from 1 to 5. **Allowing for who chose it:** the systems that chose it are held against all systems that chose any calling at a like moment (same part of the game, same place in Strength, first, second or further back in Prestige), as for planets.
- This table shows only what the players chose. The computer players of Tough and Fierce choose among the three that bring Energy, Food and Science, whichever they earn least of; so it cannot say whether one calling is better than another. The fair test can.

The fair test of the callings (the first player is dealt one by lot) is not part of an ordinary run: it is played every night on GitHub's machines, or with `--callings=200`.

### How often each set bonus wins

From 28 games, rules number 28. **Too few games to read: these numbers can be chance**. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even. Each cell: how often such a system won, then how much more often than systems holding as many planets, then how many systems that was.

| In year 30 | Without it | The bonus of two | Of four | Of six |
|---|---|---|---|---|
| Fire | 19% (+1 ±8, 88) | 23% (+2 ±12, 43) | 11% (-17 ±29, 9, too few) | - (0) |
| Ice | 17% (0 ±8, 86) | 23% (-1 ±12, 48) | 33% (+1 ±36, 6, too few) | - (0) |
| Water | 13% (-4 ±8, 77) | 25% (+3 ±11, 52) | 45% (+15 ±26, 11, too few) | - (0) |
| Light | 17% (-1 ±8, 93) | 25% (+1 ±12, 44) | 33% (+8 ±47, 3, too few) | - (0) |
| Shadow | 17% (-1 ±8, 90) | 27% (+4 ±12, 44) | 17% (-10 ±35, 6, too few) | - (0) |
| Energy | 13% (-3 ±8, 80) | 29% (+4 ±11, 52) | 38% (+5 ±32, 8, too few) | - (0) |
| Food | 18% (-1 ±9, 72) | 18% (-3 ±10, 55) | 38% (+16 ±22, 13, too few) | - (0) |
| Science | 18% (0 ±8, 77) | 21% (0 ±10, 53) | 30% (+2 ±27, 10, too few) | - (0) |
| Prestige | 19% (+1 ±7, 115) | 25% (-1 ±17, 24, too few) | 0% (-40 ±96, 1, too few) | - (0) |

| In year 60 | Without it | The bonus of two | Of four | Of six |
|---|---|---|---|---|
| Fire | 17% (-1 ±10, 59) | 22% (+1 ±10, 60) | 25% (+2 ±19, 20, too few) | 0% (-23 ±83, 1, too few) |
| Ice | 19% (0 ±10, 62) | 24% (+4 ±10, 62) | 6% (-16 ±20, 16, too few) | - (0) |
| Water | 9% (-11 ±10, 58) | 20% (0 ±10, 55) | 42% (+23 ±15, 26, too few) | 100% (+77 ±83, 1, too few) |
| Light | 14% (-6 ±10, 58) | 24% (+4 ±10, 63) | 24% (+3 ±19, 17, too few) | 50% (+27 ±59, 2, too few) |
| Shadow | 17% (-1 ±9, 66) | 22% (0 ±11, 54) | 25% (+3 ±18, 20, too few) | - (0) |
| Energy | 12% (-5 ±9, 57) | 26% (+5 ±10, 68) | 14% (-9 ±22, 14, too few) | 100% (+77 ±83, 1, too few) |
| Food | 22% (+3 ±10, 58) | 13% (-7 ±11, 52) | 28% (+7 ±14, 29, too few) | 0% (-23 ±83, 1, too few) |
| Science | 18% (-1 ±9, 65) | 20% (-1 ±10, 61) | 29% (+10 ±20, 14, too few) | - (0) |
| Prestige | 17% (-2 ±8, 86) | 24% (+3 ±12, 42) | 25% (+2 ±24, 12, too few) | - (0) |

How the numbers were reached:
- **Which bonus:** the highest one a system had at the start of that year, as the game counts it, with every planet awake. A system with the bonus of six is not counted again under four or two, so a column shows what stopping there goes with.
- **More often than systems holding as many planets:** a system that is ahead holds more planets and so reaches more bonuses, which flatters the plain number. This one holds each system against all systems with the same number of planets in that year: +5 means 5 games in a hundred more than those. It cannot allow for everything: who reaches six of a kind has often chosen its worlds well in other ways too.
- **Elements carry resources:** the worlds of an element do not earn all resources equally often, so an element's numbers are partly those of its resources. Most often: Fire with Energy (14 worlds) and least with Science (5), Ice with Science (11 worlds) and least with Food (7), Water with Food (16 worlds) and least with Energy (9), Light with Prestige (12 worlds) and least with Energy (6), Shadow with Science (11 worlds) and least with Prestige (7).
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 54 cells in a table, about 3 fall outside their margin by luck.
