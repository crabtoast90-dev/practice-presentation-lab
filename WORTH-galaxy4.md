# What each resource, planet, technology and calling of the capital is worth, by difficulty

Made every night on GitHub's machines (`.github/workflows/nightly.yml`), or by `npm run galaxy4-sim -- --foes=fierce --kinds=std --n=200` (and with `--size=large`): the first player thinks like the rivals but has no bonus. The same between equals: `BALANCE-galaxy4.md`.

## Fierce, Standard map

### What each resource is worth

From 40 games on 40 maps (numbers 1 to 40), rules number 25. **Too few games to read: these numbers can be chance**. The games are played by the computer players, the four rivals with the bonus of Fierce, so this is what a resource is worth to them. A fifth is even.

| Worlds held that earn it | Year | Systems with none or one win | With two or three | With four or more | Goes together with winning | Sure |
|---|---|---|---|---|---|---|
| Energy | 30 | 16% (112) | 24% (79) | 33% (9, too few) | +0.07 | too few |
| Energy | 60 | 16% (96) | 26% (90) | 14% (14, too few) | +0.04 | too few |
| Food | 30 | 17% (89) | 21% (103) | 38% (8, too few) | +0.10 | too few |
| Food | 60 | 11% (71) | 24% (108) | 29% (21, too few) | +0.23 | too few |
| Science | 30 | 21% (112) | 18% (84) | 25% (4, too few) | -0.07 | too few |
| Science | 60 | 22% (103) | 17% (87) | 20% (10, too few) | -0.05 | too few |
| Prestige | 30 | 20% (161) | 18% (39) | - (0) | -0.04 | too few |
| Prestige | 60 | 26% (106) | 15% (75) | 5% (19, too few) | -0.17 | too few |

| Earned a year, all four taken together | Year | The winner earned | The others | Ten more a year goes with | The usual gap | That gap goes with | Sure |
|---|---|---|---|---|---|---|---|
| Energy | 30 | 70 | 69 | too few | - | too few | too few |
| Energy | 60 | 380 | 301 | too few | - | too few | too few |
| Food | 30 | 102 | 87 | too few | - | too few | too few |
| Food | 60 | 584 | 305 | too few | - | too few | too few |
| Science | 30 | 89 | 95 | too few | - | too few | too few |
| Science | 60 | 381 | 268 | too few | - | too few | too few |
| Prestige | 30 | 37 | 48 | too few | - | too few | too few |
| Prestige | 60 | 340 | 343 | too few | - | too few | too few |

How the numbers were reached:
- **Worlds held:** how many worlds earning the resource a system had on its rings, awake or not, counted at the start of the year; in brackets how many systems that was. "Goes together with winning" compares the five systems of the same game: 0 is no link at all, +1 would mean that whoever holds most always wins.
- **Earned a year:** what planets, capital and technologies bring in, with every planet awake. Fights, comets and wrecks are left out, and so is the bonus a rival gets from the difficulty, so its extra earnings are not read as worth.
- **Ten more a year:** how many points of chance out of a hundred go with ten more of it, while the other three stay as they are, comparing only systems of the same game. Ten is much in year 30 and little in year 60, so "the usual gap" says how far apart the systems of one game typically are, and what that much more goes with. Prestige is the score itself, so part of its number is no surprise.
- **Sure:** the margin (±) is where 95 of 100 redraws of the maps fall; "no" means that the number could be nothing but chance. Going together is not the same as causing: a system that is winning also has the Energy for more worlds.

### What each planet is worth

From 40 games, counted from run to run since rules number 25. **Too few games to read**. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even, and a world a system begins the game with is not counted as taken.

| Rarity | Its holder at the end won | Allowing for who took it | Worlds held at the end, all games |
|---|---|---|---|
| The Heart | 92% | - | 39 |
| Legendary | 30% | - | 291 |
| Rare | 14% | - | 301 |
| Common | 12% | - | 522 |

Fewer than 60 games stand behind each of these 143, so their numbers say little yet:

| World | Rarity | Earns | Its holder at the end won | Holder's place | Taken in year | Allowing for who took it | Games behind it | Taken in, of games it was in | |
|---|---|---|---|---|---|---|---|---|---|
| Kiln | common | Science | 100% | 1.0 | 52 | - | 1 | 7 of 21 | too few |
| Cynosure | the Heart | Energy and Food and Science and Prestige | 92% | 1.1 | 64 | - | 39 | 40 of 40 | too few |
| Kharon | legendary | Energy | 69% | 1.9 | 42 | - | 13 | 13 of 16 | too few |
| Hoar | common | Science | 67% | 2.0 | 45 | - | 3 | 7 of 24 | too few |
| Gemina | legendary | Energy and Science | 60% | 2.0 | 62 | - | 10 | 11 of 11 | too few |
| Celestine | legendary | Prestige and Food | 54% | 1.8 | 49 | - | 13 | 13 of 14 | too few |
| Nereid | legendary | Prestige | 50% | 1.7 | 41 | - | 6 | 6 of 6 | too few |
| Snowmere | common | Prestige | 50% | 1.8 | 51 | - | 4 | 4 of 25 | too few |
| Lucerne | rare | Prestige | 50% | 2.2 | 48 | - | 6 | 6 of 13 | too few |
| Meloria | common | Prestige | 50% | 2.0 | 55 | - | 4 | 6 of 24 | too few |
| Phaedra | legendary | Food | 50% | 1.9 | 56 | - | 14 | 15 of 15 | too few |
| Candela | common | Science | 50% | 2.1 | 67 | - | 8 | 13 of 25 | too few |
| Cataline | rare | Energy and Food | 50% | 1.8 | 26 | - | 6 | 7 of 10 | too few |
| Ondine | legendary | Food | 47% | 2.5 | 51 | - | 15 | 15 of 16 | too few |
| Cascada | rare | Food | 43% | 2.7 | 32 | - | 7 | 8 of 11 | too few |
| Corvane | legendary | Science | 43% | 1.9 | 53 | - | 14 | 15 of 17 | too few |
| Elysia | common | Food | 40% | 2.2 | 45 | - | 10 | 11 of 23 | too few |
| Nautile | rare | Science | 40% | 2.4 | 52 | - | 5 | 5 of 9 | too few |
| Fumara | common | Energy | 40% | 3.4 | 43 | - | 5 | 7 of 26 | too few |
| Verdane | common | Food | 40% | 2.6 | 22 | - | 5 | 12 of 29 | too few |
| Dandelle | common | Food | 38% | 2.8 | 47 | - | 8 | 13 of 29 | too few |
| Umbriel | rare | Energy | 38% | 3.3 | 50 | - | 8 | 9 of 9 | too few |
| Orpheon | legendary | Science | 36% | 2.3 | 66 | - | 11 | 12 of 16 | too few |
| Sirocco | common | Prestige | 36% | 2.6 | 68 | - | 11 | 14 of 25 | too few |
| Nivane | legendary | Food | 33% | 2.8 | 56 | - | 12 | 13 of 15 | too few |
| Dusken | common | Food | 33% | 3.3 | 33 | - | 3 | 13 of 27 | too few |
| Iris | common | Food | 33% | 2.7 | 57 | - | 3 | 12 of 33 | too few |
| Perenna | legendary | Energy | 29% | 3.2 | 55 | - | 17 | 17 of 18 | too few |
| Gyre | common | Energy | 29% | 3.3 | 36 | - | 7 | 10 of 26 | too few |
| Mirador | legendary | Prestige | 29% | 2.3 | 49 | - | 7 | 7 of 10 | too few |
| Tarantelle | rare | Food | 29% | 3.0 | 41 | - | 14 | 14 of 15 | too few |
| Solfa | common | Food | 25% | 2.8 | 45 | - | 4 | 12 of 31 | too few |
| Gloam | common | Science | 25% | 2.8 | 64 | - | 4 | 11 of 28 | too few |
| Obsid | common | Energy | 25% | 3.5 | 43 | - | 4 | 14 of 26 | too few |
| Halden | common | Food | 25% | 2.8 | 47 | - | 8 | 13 of 27 | too few |
| Calypso | legendary | Food and Prestige | 25% | 2.7 | 46 | - | 12 | 12 of 15 | too few |
| Opaline | common | Energy | 25% | 3.5 | 28 | - | 8 | 9 of 26 | too few |
| Cypress | common | Food | 25% | 3.0 | 32 | - | 4 | 8 of 22 | too few |
| Valdris | legendary | Energy | 25% | 2.5 | 48 | - | 12 | 12 of 16 | too few |
| Hestia | legendary | Food | 24% | 3.1 | 58 | - | 17 | 18 of 20 | too few |
| Magnolia | rare | Food and Prestige | 23% | 2.4 | 45 | - | 13 | 14 of 16 | too few |
| Vernelle | rare | Food and Energy | 22% | 3.1 | 56 | - | 9 | 10 of 15 | too few |
| Ravel | common | Prestige | 22% | 2.6 | 27 | - | 9 | 11 of 26 | too few |
| Bellona | rare | Energy | 22% | 3.3 | 50 | - | 9 | 9 of 13 | too few |
| Aurelle | rare | Prestige | 22% | 2.7 | 47 | - | 9 | 9 of 13 | too few |
| Citrine | common | Prestige | 22% | 3.2 | 55 | - | 9 | 10 of 28 | too few |
| Nephele | rare | Prestige and Food | 22% | 2.2 | 61 | - | 9 | 11 of 16 | too few |
| Vigil | common | Prestige | 22% | 3.1 | 36 | - | 9 | 11 of 31 | too few |
| Morrow | legendary | Science | 21% | 2.7 | 60 | - | 14 | 14 of 16 | too few |
| Aurelune | legendary | Prestige and Food | 21% | 2.7 | 52 | - | 19 | 20 of 20 | too few |
| Thetis | legendary | Science | 21% | 2.7 | 55 | - | 19 | 20 of 20 | too few |
| Lagune | common | Science | 20% | 2.8 | 41 | - | 5 | 11 of 29 | too few |
| Hibernia | rare | Food | 20% | 2.8 | 51 | - | 10 | 10 of 16 | too few |
| Nocturne | rare | Food and Science | 20% | 3.0 | 56 | - | 5 | 9 of 12 | too few |
| Calder | common | Food | 20% | 3.0 | 36 | - | 5 | 13 of 27 | too few |
| Morwen | rare | Science | 20% | 3.5 | 48 | - | 10 | 11 of 14 | too few |
| Heliodor | common | Energy | 20% | 2.8 | 44 | - | 10 | 13 of 32 | too few |
| Fontane | common | Food | 17% | 2.7 | 39 | - | 6 | 14 of 24 | too few |
| Isfell | common | Prestige | 17% | 3.3 | 64 | - | 6 | 7 of 22 | too few |
| Librane | common | Energy | 17% | 2.8 | 51 | - | 6 | 10 of 28 | too few |
| Isolde | legendary | Science | 15% | 2.8 | 45 | - | 13 | 15 of 16 | too few |
| Bracken | common | Food | 14% | 3.9 | 59 | - | 7 | 9 of 23 | too few |
| Violane | rare | Science | 14% | 3.1 | 33 | - | 7 | 10 of 15 | too few |
| Merrow | common | Food | 14% | 3.4 | 30 | - | 7 | 11 of 22 | too few |
| Lorelei | common | Prestige | 14% | 3.4 | 45 | - | 7 | 7 of 26 | too few |
| Embry | common | Prestige | 13% | 3.5 | 68 | - | 8 | 9 of 25 | too few |
| Lumen | common | Prestige | 13% | 3.1 | 54 | - | 8 | 8 of 25 | too few |
| Proserpine | legendary | Prestige | 12% | 3.1 | 55 | - | 17 | 17 of 17 | too few |
| Pellucid | rare | Science | 11% | 3.7 | 38 | - | 9 | 10 of 15 | too few |
| Dewlight | common | Food | 11% | 3.2 | 46 | - | 9 | 14 of 29 | too few |
| Zephyrine | rare | Energy and Prestige | 11% | 2.7 | 55 | - | 9 | 11 of 16 | too few |
| Scoria | common | Prestige | 10% | 3.2 | 65 | - | 10 | 10 of 22 | too few |
| Saffron | common | Prestige | 10% | 2.9 | 62 | - | 10 | 10 of 25 | too few |
| Chiara | rare | Prestige | 10% | 3.2 | 59 | - | 10 | 10 of 16 | too few |
| Victrix | rare | Prestige | 10% | 2.8 | 45 | - | 10 | 10 of 17 | too few |
| Cairn | rare | Food | 10% | 3.0 | 47 | - | 10 | 12 of 17 | too few |
| Maw | common | Prestige | 10% | 3.1 | 48 | - | 10 | 11 of 29 | too few |
| Argent | legendary | Energy | 9% | 3.5 | 52 | - | 11 | 12 of 14 | too few |
| Anthra | common | Energy | 9% | 3.0 | 44 | - | 11 | 18 of 34 | too few |
| Skadi | rare | Prestige and Science | 9% | 3.5 | 34 | - | 11 | 12 of 17 | too few |
| Lazuline | rare | Energy | 9% | 3.2 | 51 | - | 11 | 12 of 17 | too few |
| Quill | common | Science | 8% | 3.9 | 46 | - | 12 | 16 of 30 | too few |
| Tenebra | rare | Science | 8% | 2.9 | 35 | - | 12 | 13 of 14 | too few |
| Halcyon | common | Food | 8% | 3.2 | 55 | - | 12 | 18 of 30 | too few |
| Coralie | common | Prestige | 8% | 3.0 | 57 | - | 12 | 12 of 27 | too few |
| Tally | common | Prestige | 8% | 3.4 | 46 | - | 12 | 15 of 31 | too few |
| Cordelia | legendary | Energy | 8% | 3.1 | 67 | - | 12 | 12 of 15 | too few |
| Eldrane | legendary | Energy | 8% | 3.0 | 62 | - | 13 | 15 of 17 | too few |
| Kelda | common | Energy | 0% | 3.3 | 37 | - | 4 | 18 of 27 | too few |
| Hollowell | common | Food | 0% | 4.3 | 46 | - | 3 | 10 of 19 | too few |
| Corrin | common | Energy | 0% | 4.3 | 56 | - | 4 | 10 of 26 | too few |
| Tansy | common | Food | 0% | 3.8 | 39 | - | 5 | 15 of 31 | too few |
| Amberley | common | Food | 0% | 3.8 | 59 | - | 4 | 12 of 26 | too few |
| Crevane | common | Science | 0% | 3.7 | 53 | - | 3 | 12 of 25 | too few |
| Pallas | common | Science | 0% | 4.7 | 52 | - | 3 | 8 of 28 | too few |
| Marigold | common | Food | 0% | 4.2 | 65 | - | 5 | 9 of 21 | too few |
| Dawnmere | common | Energy | 0% | 4.4 | 48 | - | 5 | 7 of 23 | too few |
| Floe | common | Energy | 0% | 3.8 | 47 | - | 5 | 15 of 28 | too few |
| Mirk | common | Energy | 0% | 3.5 | 80 | - | 2 | 6 of 28 | too few |
| Rill | common | Prestige | 0% | 2.9 | 37 | - | 8 | 9 of 24 | too few |
| Silvane | rare | Energy and Science | 0% | 3.8 | 52 | - | 9 | 10 of 14 | too few |
| Vitrine | common | Science | 0% | 4.0 | 35 | - | 2 | 14 of 28 | too few |
| Brimhold | common | Energy | 0% | 4.3 | 56 | - | 9 | 15 of 27 | too few |
| Pyrrha | rare | Energy | 0% | 3.3 | 55 | - | 13 | 13 of 18 | too few |
| Tarn | common | Energy | 0% | 4.2 | 40 | - | 5 | 10 of 26 | too few |
| Ashlar | common | Science | 0% | 3.3 | 73 | - | 6 | 9 of 25 | too few |
| Threshold | common | Science | 0% | 4.7 | 62 | - | 3 | 11 of 27 | too few |
| Solenne | rare | Prestige | 0% | 3.5 | 57 | - | 4 | 5 of 11 | too few |
| Hush | common | Science | 0% | 4.0 | 48 | - | 5 | 14 of 24 | too few |
| Auric | common | Food | 0% | 4.3 | 28 | - | 4 | 12 of 28 | too few |
| Damson | common | Food | 0% | 3.8 | 49 | - | 4 | 16 of 29 | too few |
| Lodestar | common | Science | 0% | 3.0 | 52 | - | 1 | 9 of 27 | too few |
| Iridane | rare | Prestige and Science | 0% | 3.4 | 44 | - | 9 | 9 of 12 | too few |
| Maren | common | Energy | 0% | 3.4 | 49 | - | 7 | 16 of 31 | too few |
| Nacre | common | Prestige | 0% | 4.0 | 71 | - | 9 | 13 of 29 | too few |
| Mirage | rare | Prestige | 0% | 3.0 | 51 | - | 6 | 6 of 9 | too few |
| Bastion | common | Energy | 0% | 4.3 | 85 | - | 3 | 8 of 25 | too few |
| Brasier | common | Prestige | 0% | 3.4 | 64 | - | 7 | 9 of 25 | too few |
| Anvil | rare | Energy | 0% | 4.3 | 39 | - | 4 | 5 of 13 | too few |
| Marisol | common | Science | 0% | 3.8 | 56 | - | 8 | 14 of 32 | too few |
| Pelagia | common | Science | 0% | 4.5 | 46 | - | 2 | 6 of 25 | too few |
| Halgrim | rare | Science | 0% | 4.0 | 48 | - | 8 | 13 of 20 | too few |
| Frostmere | common | Food | 0% | 4.2 | 65 | - | 6 | 12 of 28 | too few |
| Aubade | common | Science | 0% | 3.4 | 59 | - | 5 | 9 of 26 | too few |
| Tephra | common | Food | 0% | 3.5 | 53 | - | 4 | 11 of 26 | too few |
| Cindral | common | Prestige | 0% | 3.8 | 55 | - | 12 | 14 of 25 | too few |
| Pinea | common | Science | 0% | 3.2 | 52 | - | 6 | 12 of 28 | too few |
| Oriel | common | Energy | 0% | 3.1 | 49 | - | 11 | 17 of 26 | too few |
| Glasswing | common | Science | 0% | 4.1 | 37 | - | 7 | 13 of 25 | too few |
| Sunder | common | Energy | 0% | 3.8 | 71 | - | 5 | 13 of 26 | too few |
| Thalor | rare | Food and Energy | 0% | 3.3 | 51 | - | 8 | 8 of 13 | too few |
| Skerry | rare | Energy | 0% | 3.8 | 39 | - | 8 | 10 of 15 | too few |
| Strata | common | Prestige | 0% | 3.4 | 61 | - | 8 | 12 of 28 | too few |
| Umber | common | Prestige | 0% | 3.3 | 57 | - | 8 | 9 of 23 | too few |
| Kindle | common | Food | 0% | 3.2 | 54 | - | 5 | 8 of 25 | too few |
| Ferrow | common | Science | 0% | 3.0 | 57 | - | 4 | 6 of 24 | too few |
| Rime | common | Science | 0% | 4.0 | 85 | - | 1 | 10 of 25 | too few |
| Helion | rare | Energy and Prestige | 0% | 3.2 | 67 | - | 10 | 10 of 12 | too few |
| Varuna | common | Energy | 0% | 3.4 | 37 | - | 5 | 7 of 29 | too few |
| Olympe | rare | Prestige and Energy | 0% | 3.1 | 56 | - | 13 | 13 of 17 | too few |
| Tourmaline | common | Food | 0% | 3.8 | 48 | - | 5 | 11 of 25 | too few |
| Hollin | common | Science | - | - | - | - | 0 | 7 of 29 | too few |
| Cenote | common | Science | - | - | - | - | 0 | 11 of 26 | too few |

How the numbers were reached:
- **Its holder at the end won:** of the games in which some system took the world and still held it in year 90, the share that this system won, with its average place and the average year it took the world. "Games behind it" counts those games; the other column also counts games in which it was given up again.
- **Allowing for who took it:** a strong system takes more and better worlds, so the plain number flatters some. This one takes everybody who ever took the world, kept or not, and holds them against all systems that took any world at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that those who took it won 5 games in a hundred more than such systems do. It cannot allow for everything: who can pay for a legendary world has saved more.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases, a little wider where several games share a map. With 143 worlds, about 7 fall outside their margin by luck. A world is marked "too few" below 60 games.

### How often each technology wins

From 40 games, counted from run to run since rules number 25. **Too few games to read**. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Technology | Belongs to | A system that learned it won | Allowing for who learned it | Among its first three | With two or more planets of its element | Learned in year | Systems that learned it | |
|---|---|---|---|---|---|---|---|---|
| Resonance | Shadow | 35% | - | - | - | 41 | 66 of 200 |  |
| Great Lenses | Light | 32% | - | - | - | 45 | 82 of 200 |  |
| Undertow | Water | 31% | - | - | - | 41 | 80 of 200 |  |
| Focus | Light | 31% | - | - | - | 47 | 101 of 200 |  |
| First Light | Light | 28% | - | - | - | 44 | 115 of 200 |  |
| Nightfall | Shadow | 27% | - | - | - | 40 | 84 of 200 |  |
| Chorus | Shadow | 27% | - | - | - | 40 | 78 of 200 |  |
| Deep Wells | Water | 26% | - | - | - | 43 | 78 of 200 |  |
| Flood | Water | 25% | - | - | - | 37 | 87 of 200 |  |
| Wildfire | Fire | 25% | - | - | - | 42 | 88 of 200 |  |
| Metropolis | Food | 25% | - | - | - | 41 | 159 of 200 |  |
| Kindling | Fire | 24% | - | - | - | 39 | 96 of 200 |  |
| Ambush | fighting | 23% | - | - | - | 40 | 101 of 200 |  |
| Settlers | Food | 22% | - | - | - | 25 | 160 of 200 |  |
| Star Collectors | Energy | 21% | - | - | - | 26 | 149 of 200 |  |
| Irrigation | Food | 21% | - | - | - | 22 | 142 of 200 |  |
| Brittle Cold | Ice | 21% | - | - | - | 41 | 77 of 200 |  |
| Shining Capital | none | 21% | - | - | - | 19 | 159 of 200 |  |
| Applied Theory | Science | 20% | - | - | - | 27 | 176 of 200 |  |
| The Long Loan | Energy | 20% | - | - | - | 35 | 157 of 200 |  |
| Glacier Plates | Ice | 20% | - | - | - | 30 | 100 of 200 |  |
| Bulk Orders | Energy | 19% | - | - | - | 25 | 154 of 200 |  |
| Heralds | Prestige | 18% | - | - | - | 37 | 134 of 200 |  |
| Flashover | Fire | 18% | - | - | - | 37 | 147 of 200 |  |
| Arcologies | none | 17% | - | - | - | 32 | 154 of 200 |  |
| Survey Corps | Science | 17% | - | - | - | 21 | 145 of 200 |  |
| Famous Skies | Prestige | 17% | - | - | - | 47 | 115 of 200 |  |
| Terraforming | none | 16% | - | - | - | 29 | 134 of 200 |  |
| Shared Archives | Science | 16% | - | - | - | 16 | 123 of 200 |  |
| Monuments | Prestige | 16% | - | - | - | 55 | 121 of 200 |  |
| Star Drive | none | 13% | - | - | - | 30 | 93 of 200 |  |

Fewer than 60 systems stand behind each of these 4, so their numbers say little yet:

| Technology | Belongs to | A system that learned it won | Allowing for who learned it | Among its first three | With two or more planets of its element | Learned in year | Systems that learned it | |
|---|---|---|---|---|---|---|---|---|
| Slingshot | fighting | 31% | - | - | - | 57 | 39 of 200 | too few |
| Tempered Ice | Ice | 21% | - | - | - | 50 | 48 of 200 | too few |
| Siege Craft | fighting | 17% | - | - | - | 50 | 12 of 200 | too few |
| Hardened Crust | fighting | 14% | - | - | - | 40 | 14 of 200 | too few |

How the numbers were reached:
- **A system that learned it won:** of all systems that learned the technology, the share that won their game. A technology nearly everybody learns has to come out near a fifth, and a late one comes out high, because systems that are ahead get further.
- **Allowing for who learned it:** reached the same way as for planets. The systems that learned it are held against all systems that learned any technology at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that they won 5 games in a hundred more than such systems do. It cannot allow for the choice itself: a player takes the one of three that suits it best.
- **Among its first three, and with two or more planets of its element:** the same number for only these systems, held against others like them (those learning one of their first three; those with as many planets of that element at that moment). In brackets how many systems that is.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 35 technologies, about 2 fall outside their margin by luck.

### How often each calling of the capital wins

From 40 games, counted from run to run since rules number 25. **Too few games to read**. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Calling | Systems that chose it | Raised to, on average | Raised to the top | It won | Allowing for who chose it | |
|---|---|---|---|---|---|---|
| Exchange | 103 of 200 | level 4.9 | 91% | 15% | - |  |
| Granary | 54 of 200 | level 4.8 | 89% | 24% | - | too few |
| Academy | 43 of 200 | level 4.7 | 86% | 28% | - | too few |
| Court | 0 of 200 | - | - | - | - | nobody chose it |
| War Council | 0 of 200 | - | - | - | - | nobody chose it |
| Citadel | 0 of 200 | - | - | - | - | nobody chose it |

How the numbers were reached:
- **Raised to:** the level at the end, from 1 to 5. **Allowing for who chose it:** the systems that chose it are held against all systems that chose any calling at a like moment (same part of the game, same place in Strength, first, second or further back in Prestige), as for planets.
- This table shows only what the players chose. The computer players of Tough and Fierce choose among the three that bring Energy, Food and Science, whichever they earn least of; so it cannot say whether one calling is better than another. The fair test can.

The fair test of the callings (the first player is dealt one by lot) is not part of an ordinary run: it is played every night on GitHub's machines, or with `--callings=200`.

### How often each set bonus wins

From 40 games, rules number 25. **Too few games to read: these numbers can be chance**. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even. Each cell: how often such a system won, then how much more often than systems holding as many planets, then how many systems that was.

| In year 30 | Without it | The bonus of two | Of four | Of six |
|---|---|---|---|---|
| Fire | 23% (+3 ±7, 124) | 15% (-6 ±10, 65) | 18% (-3 ±24, 11, too few) | - (0) |
| Ice | 20% (+1 ±7, 120) | 19% (-2 ±9, 75) | 40% (+20 ±35, 5, too few) | - (0) |
| Water | 18% (-2 ±7, 117) | 23% (+3 ±9, 75) | 25% (+3 ±28, 8, too few) | - (0) |
| Light | 16% (-3 ±7, 123) | 25% (+4 ±9, 69) | 38% (+15 ±29, 8, too few) | - (0) |
| Shadow | 20% (+1 ±7, 118) | 21% (0 ±9, 77) | 0% (-22 ±36, 5, too few) | - (0) |
| Energy | 16% (-2 ±7, 112) | 24% (+2 ±9, 78) | 30% (+8 ±25, 10, too few) | - (0) |
| Food | 17% (-2 ±8, 89) | 21% (+1 ±8, 103) | 43% (+22 ±30, 7, too few) | 0% (-27 ±87, 1, too few) |
| Science | 21% (+1 ±7, 112) | 18% (-2 ±9, 83) | 20% (0 ±35, 5, too few) | - (0) |
| Prestige | 20% (+1 ±6, 161) | 18% (-4 ±13, 39) | - (0) | - (0) |

| In year 60 | Without it | The bonus of two | Of four | Of six |
|---|---|---|---|---|
| Fire | 22% (+2 ±9, 79) | 20% (0 ±8, 94) | 15% (-7 ±15, 27, too few) | - (0) |
| Ice | 19% (-1 ±8, 86) | 18% (-2 ±8, 98) | 33% (+11 ±21, 15, too few) | 100% (+78 ±81, 1, too few) |
| Water | 16% (-4 ±8, 95) | 21% (+1 ±9, 82) | 35% (+15 ±17, 20, too few) | 33% (+11 ±47, 3, too few) |
| Light | 17% (-3 ±9, 72) | 16% (-4 ±8, 105) | 48% (+28 ±16, 23, too few) | - (0) |
| Shadow | 15% (-5 ±9, 80) | 24% (+3 ±8, 97) | 22% (+2 ±16, 23, too few) | - (0) |
| Energy | 15% (-5 ±8, 95) | 24% (+3 ±8, 88) | 29% (+10 ±19, 17, too few) | - (0) |
| Food | 10% (-9 ±9, 69) | 22% (+2 ±8, 107) | 37% (+15 ±19, 19, too few) | 40% (+18 ±36, 5, too few) |
| Science | 21% (+2 ±8, 100) | 17% (-4 ±8, 88) | 33% (+15 ±21, 12, too few) | - (0) |
| Prestige | 25% (+6 ±7, 104) | 17% (-4 ±9, 77) | 5% (-17 ±19, 19, too few) | - (0) |

How the numbers were reached:
- **Which bonus:** the highest one a system had at the start of that year, as the game counts it, with every planet awake. A system with the bonus of six is not counted again under four or two, so a column shows what stopping there goes with.
- **More often than systems holding as many planets:** a system that is ahead holds more planets and so reaches more bonuses, which flatters the plain number. This one holds each system against all systems with the same number of planets in that year: +5 means 5 games in a hundred more than those. It cannot allow for everything: who reaches six of a kind has often chosen its worlds well in other ways too.
- **Elements carry resources:** the worlds of an element do not earn all resources equally often, so an element's numbers are partly those of its resources. Most often: Fire with Energy (14 worlds) and least with Science (5), Ice with Science (11 worlds) and least with Food (7), Water with Food (16 worlds) and least with Energy (9), Light with Prestige (12 worlds) and least with Energy (6), Shadow with Science (11 worlds) and least with Prestige (7).
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 54 cells in a table, about 3 fall outside their margin by luck.
## Fierce, Large map

### What each resource is worth

From 24 games on 24 maps (numbers 1 to 24), rules number 25. **Too few games to read: these numbers can be chance**. The games are played by the computer players, the four rivals with the bonus of Fierce, so this is what a resource is worth to them. A fifth is even.

| Worlds held that earn it | Year | Systems with none or one win | With two or three | With four or more | Goes together with winning | Sure |
|---|---|---|---|---|---|---|
| Energy | 30 | 18% (68) | 24% (45) | 14% (7, too few) | +0.02 | too few |
| Energy | 60 | 18% (56) | 25% (57) | 0% (7, too few) | -0.02 | too few |
| Food | 30 | 22% (59) | 15% (52) | 33% (9, too few) | +0.02 | too few |
| Food | 60 | 22% (51) | 16% (50) | 26% (19, too few) | -0.01 | too few |
| Science | 30 | 15% (60) | 23% (56) | 50% (4, too few) | +0.14 | too few |
| Science | 60 | 19% (54) | 16% (57) | 56% (9, too few) | +0.15 | too few |
| Prestige | 30 | 23% (91) | 11% (28, too few) | 0% (1, too few) | -0.14 | too few |
| Prestige | 60 | 22% (55) | 18% (44) | 19% (21, too few) | -0.09 | too few |

| Earned a year, all four taken together | Year | The winner earned | The others | Ten more a year goes with | The usual gap | That gap goes with | Sure |
|---|---|---|---|---|---|---|---|
| Energy | 30 | 79 | 73 | too few | - | too few | too few |
| Energy | 60 | 446 | 332 | too few | - | too few | too few |
| Food | 30 | 92 | 96 | too few | - | too few | too few |
| Food | 60 | 654 | 369 | too few | - | too few | too few |
| Science | 30 | 145 | 105 | too few | - | too few | too few |
| Science | 60 | 664 | 328 | too few | - | too few | too few |
| Prestige | 30 | 47 | 57 | too few | - | too few | too few |
| Prestige | 60 | 924 | 491 | too few | - | too few | too few |

How the numbers were reached:
- **Worlds held:** how many worlds earning the resource a system had on its rings, awake or not, counted at the start of the year; in brackets how many systems that was. "Goes together with winning" compares the five systems of the same game: 0 is no link at all, +1 would mean that whoever holds most always wins.
- **Earned a year:** what planets, capital and technologies bring in, with every planet awake. Fights, comets and wrecks are left out, and so is the bonus a rival gets from the difficulty, so its extra earnings are not read as worth.
- **Ten more a year:** how many points of chance out of a hundred go with ten more of it, while the other three stay as they are, comparing only systems of the same game. Ten is much in year 30 and little in year 60, so "the usual gap" says how far apart the systems of one game typically are, and what that much more goes with. Prestige is the score itself, so part of its number is no surprise.
- **Sure:** the margin (±) is where 95 of 100 redraws of the maps fall; "no" means that the number could be nothing but chance. Going together is not the same as causing: a system that is winning also has the Energy for more worlds.

### What each planet is worth

From 24 games, counted from run to run since rules number 25. **Too few games to read**. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even, and a world a system begins the game with is not counted as taken.

| Rarity | Its holder at the end won | Allowing for who took it | Worlds held at the end, all games |
|---|---|---|---|
| The Heart | 83% | - | 24 |
| Legendary | 24% | - | 209 |
| Rare | 15% | - | 260 |
| Common | 14% | - | 206 |

Fewer than 60 games stand behind each of these 143, so their numbers say little yet:

| World | Rarity | Earns | Its holder at the end won | Holder's place | Taken in year | Allowing for who took it | Games behind it | Taken in, of games it was in | |
|---|---|---|---|---|---|---|---|---|---|
| Tourmaline | common | Food | 100% | 1.0 | 2 | - | 1 | 8 of 15 | too few |
| Cynosure | the Heart | Energy and Food and Science and Prestige | 83% | 1.2 | 64 | - | 24 | 24 of 24 | too few |
| Skerry | rare | Energy | 75% | 1.8 | 22 | - | 4 | 5 of 9 | too few |
| Thetis | legendary | Science | 75% | 1.4 | 47 | - | 12 | 12 of 13 | too few |
| Tansy | common | Food | 50% | 2.0 | 25 | - | 4 | 5 of 11 | too few |
| Maw | common | Prestige | 50% | 2.5 | 45 | - | 2 | 3 of 14 | too few |
| Quill | common | Science | 50% | 2.5 | 73 | - | 2 | 4 of 11 | too few |
| Pelagia | common | Science | 50% | 3.0 | 40 | - | 2 | 8 of 19 | too few |
| Hoar | common | Science | 50% | 3.0 | 60 | - | 2 | 6 of 12 | too few |
| Nereid | legendary | Prestige | 47% | 1.7 | 45 | - | 15 | 16 of 16 | too few |
| Hibernia | rare | Food | 40% | 2.0 | 38 | - | 5 | 6 of 14 | too few |
| Umber | common | Prestige | 40% | 2.6 | 58 | - | 5 | 7 of 13 | too few |
| Tarn | common | Energy | 40% | 3.0 | 59 | - | 5 | 9 of 14 | too few |
| Pellucid | rare | Science | 38% | 2.8 | 42 | - | 8 | 9 of 11 | too few |
| Umbriel | rare | Energy | 38% | 2.8 | 48 | - | 8 | 8 of 15 | too few |
| Gemina | legendary | Energy and Science | 36% | 2.4 | 61 | - | 11 | 11 of 14 | too few |
| Phaedra | legendary | Food | 36% | 2.2 | 52 | - | 11 | 11 of 15 | too few |
| Dewlight | common | Food | 33% | 3.7 | 36 | - | 3 | 5 of 14 | too few |
| Amberley | common | Food | 33% | 2.3 | 22 | - | 3 | 8 of 12 | too few |
| Tarantelle | rare | Food | 33% | 3.0 | 46 | - | 9 | 9 of 14 | too few |
| Aurelune | legendary | Prestige and Food | 33% | 2.9 | 55 | - | 12 | 12 of 13 | too few |
| Solfa | common | Food | 33% | 3.7 | 52 | - | 3 | 5 of 12 | too few |
| Tally | common | Prestige | 33% | 2.0 | 59 | - | 3 | 5 of 19 | too few |
| Saffron | common | Prestige | 33% | 2.5 | 46 | - | 6 | 7 of 13 | too few |
| Auric | common | Food | 33% | 2.7 | 39 | - | 3 | 4 of 14 | too few |
| Fontane | common | Food | 33% | 3.0 | 80 | - | 6 | 9 of 13 | too few |
| Nivane | legendary | Food | 30% | 2.7 | 50 | - | 10 | 11 of 16 | too few |
| Magnolia | rare | Food and Prestige | 30% | 2.7 | 26 | - | 10 | 10 of 15 | too few |
| Proserpine | legendary | Prestige | 30% | 1.9 | 60 | - | 10 | 10 of 13 | too few |
| Isfell | common | Prestige | 25% | 2.5 | 23 | - | 4 | 6 of 11 | too few |
| Eldrane | legendary | Energy | 25% | 3.8 | 65 | - | 4 | 4 of 10 | too few |
| Nacre | common | Prestige | 25% | 3.3 | 48 | - | 4 | 4 of 11 | too few |
| Silvane | rare | Energy and Science | 25% | 3.3 | 63 | - | 4 | 7 of 11 | too few |
| Citrine | common | Prestige | 25% | 2.8 | 77 | - | 4 | 6 of 15 | too few |
| Pyrrha | rare | Energy | 25% | 2.5 | 59 | - | 4 | 7 of 11 | too few |
| Cascada | rare | Food | 25% | 3.3 | 58 | - | 4 | 6 of 15 | too few |
| Dusken | common | Food | 25% | 3.0 | 56 | - | 4 | 8 of 17 | too few |
| Celestine | legendary | Prestige and Food | 23% | 2.7 | 51 | - | 13 | 13 of 16 | too few |
| Victrix | rare | Prestige | 22% | 3.0 | 51 | - | 9 | 11 of 14 | too few |
| Lazuline | rare | Energy | 22% | 2.8 | 37 | - | 9 | 11 of 19 | too few |
| Valdris | legendary | Energy | 20% | 2.8 | 50 | - | 10 | 10 of 13 | too few |
| Embry | common | Prestige | 20% | 2.8 | 60 | - | 5 | 6 of 13 | too few |
| Elysia | common | Food | 20% | 3.8 | 60 | - | 5 | 6 of 18 | too few |
| Ondine | legendary | Food | 20% | 3.0 | 69 | - | 10 | 11 of 14 | too few |
| Olympe | rare | Prestige and Energy | 20% | 3.4 | 52 | - | 10 | 11 of 14 | too few |
| Sirocco | common | Prestige | 20% | 3.2 | 66 | - | 5 | 6 of 12 | too few |
| Mirage | rare | Prestige | 18% | 3.0 | 56 | - | 11 | 11 of 17 | too few |
| Kharon | legendary | Energy | 18% | 2.5 | 59 | - | 11 | 11 of 14 | too few |
| Helion | rare | Energy and Prestige | 17% | 3.3 | 41 | - | 6 | 7 of 14 | too few |
| Bellona | rare | Energy | 17% | 2.7 | 35 | - | 6 | 6 of 11 | too few |
| Cordelia | legendary | Energy | 17% | 3.2 | 42 | - | 6 | 8 of 12 | too few |
| Iridane | rare | Prestige and Science | 15% | 3.2 | 47 | - | 13 | 14 of 16 | too few |
| Solenne | rare | Prestige | 14% | 2.9 | 52 | - | 7 | 7 of 11 | too few |
| Skadi | rare | Prestige and Science | 13% | 3.0 | 41 | - | 8 | 8 of 15 | too few |
| Mirador | legendary | Prestige | 13% | 3.4 | 65 | - | 8 | 9 of 13 | too few |
| Perenna | legendary | Energy | 13% | 3.4 | 56 | - | 8 | 8 of 11 | too few |
| Meloria | common | Prestige | 13% | 3.3 | 45 | - | 8 | 9 of 16 | too few |
| Hestia | legendary | Food | 13% | 2.9 | 58 | - | 8 | 8 of 10 | too few |
| Lucerne | rare | Prestige | 11% | 3.4 | 36 | - | 9 | 9 of 13 | too few |
| Anvil | rare | Energy | 11% | 3.3 | 40 | - | 9 | 11 of 16 | too few |
| Isolde | legendary | Science | 11% | 2.6 | 48 | - | 9 | 9 of 14 | too few |
| Calypso | legendary | Food and Prestige | 10% | 3.3 | 59 | - | 10 | 11 of 13 | too few |
| Lumen | common | Prestige | 10% | 3.5 | 60 | - | 10 | 11 of 14 | too few |
| Zephyrine | rare | Energy and Prestige | 9% | 3.5 | 55 | - | 11 | 13 of 17 | too few |
| Corvane | legendary | Science | 9% | 2.7 | 54 | - | 11 | 11 of 13 | too few |
| Vernelle | rare | Food and Energy | 8% | 3.5 | 46 | - | 13 | 16 of 17 | too few |
| Nephele | rare | Prestige and Food | 8% | 2.7 | 32 | - | 13 | 14 of 20 | too few |
| Varuna | common | Energy | 0% | 5.0 | 75 | - | 1 | 3 of 11 | too few |
| Vitrine | common | Science | 0% | 5.0 | 82 | - | 1 | 5 of 18 | too few |
| Candela | common | Science | 0% | 4.5 | 44 | - | 2 | 8 of 12 | too few |
| Pallas | common | Science | 0% | 5.0 | 87 | - | 1 | 4 of 12 | too few |
| Marisol | common | Science | 0% | 4.5 | 59 | - | 2 | 4 of 15 | too few |
| Lagune | common | Science | 0% | 5.0 | 59 | - | 1 | 7 of 15 | too few |
| Bastion | common | Energy | 0% | 4.0 | 89 | - | 1 | 4 of 17 | too few |
| Glasswing | common | Science | 0% | 4.3 | 34 | - | 3 | 6 of 17 | too few |
| Bracken | common | Food | 0% | 4.3 | 66 | - | 4 | 10 of 15 | too few |
| Scoria | common | Prestige | 0% | 4.0 | 52 | - | 4 | 5 of 10 | too few |
| Morwen | rare | Science | 0% | 4.5 | 38 | - | 4 | 5 of 15 | too few |
| Oriel | common | Energy | 0% | 4.0 | 67 | - | 1 | 5 of 19 | too few |
| Nautile | rare | Science | 0% | 3.4 | 53 | - | 5 | 8 of 15 | too few |
| Maren | common | Energy | 0% | 3.5 | 46 | - | 4 | 8 of 19 | too few |
| Verdane | common | Food | 0% | 3.0 | 58 | - | 2 | 7 of 12 | too few |
| Sunder | common | Energy | 0% | 3.0 | 71 | - | 3 | 6 of 17 | too few |
| Gloam | common | Science | 0% | 4.0 | 83 | - | 1 | 7 of 15 | too few |
| Brasier | common | Prestige | 0% | 3.7 | 53 | - | 3 | 4 of 15 | too few |
| Mirk | common | Energy | 0% | 4.0 | 64 | - | 2 | 2 of 16 | too few |
| Strata | common | Prestige | 0% | 3.7 | 60 | - | 3 | 3 of 10 | too few |
| Pinea | common | Science | 0% | 3.5 | 58 | - | 2 | 7 of 18 | too few |
| Dawnmere | common | Energy | 0% | 5.0 | 5 | - | 1 | 5 of 16 | too few |
| Halcyon | common | Food | 0% | 2.7 | 43 | - | 3 | 8 of 14 | too few |
| Ravel | common | Prestige | 0% | 3.2 | 53 | - | 5 | 5 of 12 | too few |
| Rill | common | Prestige | 0% | 3.5 | 60 | - | 4 | 4 of 15 | too few |
| Gyre | common | Energy | 0% | 4.3 | 80 | - | 3 | 7 of 12 | too few |
| Tephra | common | Food | 0% | 2.7 | 21 | - | 3 | 5 of 11 | too few |
| Nocturne | rare | Food and Science | 0% | 3.6 | 46 | - | 7 | 10 of 12 | too few |
| Librane | common | Energy | 0% | 4.0 | 44 | - | 4 | 7 of 16 | too few |
| Cindral | common | Prestige | 0% | 3.5 | 54 | - | 4 | 5 of 13 | too few |
| Tenebra | rare | Science | 0% | 4.2 | 50 | - | 5 | 7 of 13 | too few |
| Violane | rare | Science | 0% | 3.2 | 25 | - | 5 | 7 of 11 | too few |
| Kindle | common | Food | 0% | 5.0 | 41 | - | 1 | 5 of 17 | too few |
| Hollin | common | Science | 0% | 3.0 | 85 | - | 1 | 6 of 17 | too few |
| Frostmere | common | Food | 0% | 3.0 | 8 | - | 1 | 4 of 13 | too few |
| Argent | legendary | Energy | 0% | 3.8 | 69 | - | 5 | 5 of 10 | too few |
| Lodestar | common | Science | 0% | 3.7 | 33 | - | 3 | 8 of 15 | too few |
| Orpheon | legendary | Science | 0% | 3.8 | 63 | - | 5 | 6 of 14 | too few |
| Obsid | common | Energy | 0% | 2.0 | 40 | - | 1 | 5 of 15 | too few |
| Ashlar | common | Science | 0% | 2.0 | 67 | - | 1 | 7 of 13 | too few |
| Calder | common | Food | 0% | 5.0 | 26 | - | 2 | 4 of 16 | too few |
| Dandelle | common | Food | 0% | 3.5 | 71 | - | 2 | 4 of 13 | too few |
| Aubade | common | Science | 0% | 3.5 | 52 | - | 2 | 6 of 14 | too few |
| Snowmere | common | Prestige | 0% | 4.3 | 26 | - | 3 | 3 of 14 | too few |
| Cairn | rare | Food | 0% | 4.3 | 43 | - | 8 | 9 of 12 | too few |
| Halgrim | rare | Science | 0% | 4.5 | 26 | - | 2 | 6 of 15 | too few |
| Iris | common | Food | 0% | 5.0 | 80 | - | 2 | 6 of 13 | too few |
| Morrow | legendary | Science | 0% | 2.9 | 56 | - | 10 | 11 of 14 | too few |
| Lorelei | common | Prestige | 0% | 2.8 | 48 | - | 4 | 4 of 13 | too few |
| Aurelle | rare | Prestige | 0% | 2.9 | 51 | - | 12 | 12 of 14 | too few |
| Hollowell | common | Food | 0% | 4.0 | 59 | - | 1 | 7 of 15 | too few |
| Kiln | common | Science | 0% | 2.0 | 86 | - | 1 | 3 of 11 | too few |
| Chiara | rare | Prestige | 0% | 3.3 | 51 | - | 11 | 11 of 16 | too few |
| Cypress | common | Food | 0% | 4.0 | 80 | - | 1 | 4 of 17 | too few |
| Brimhold | common | Energy | 0% | 5.0 | 46 | - | 1 | 6 of 16 | too few |
| Halden | common | Food | 0% | 5.0 | 5 | - | 1 | 3 of 13 | too few |
| Vigil | common | Prestige | 0% | 3.0 | 84 | - | 3 | 4 of 11 | too few |
| Thalor | rare | Food and Energy | 0% | 3.7 | 22 | - | 7 | 8 of 13 | too few |
| Fumara | common | Energy | 0% | 5.0 | 86 | - | 1 | 4 of 15 | too few |
| Coralie | common | Prestige | 0% | 3.0 | 49 | - | 3 | 4 of 13 | too few |
| Kelda | common | Energy | 0% | 5.0 | 3 | - | 1 | 6 of 12 | too few |
| Cataline | rare | Energy and Food | 0% | 3.5 | 38 | - | 4 | 7 of 15 | too few |
| Merrow | common | Food | 0% | 2.7 | 56 | - | 3 | 4 of 12 | too few |
| Anthra | common | Energy | - | - | - | - | 0 | 2 of 13 | too few |
| Threshold | common | Science | - | - | - | - | 0 | 7 of 17 | too few |
| Opaline | common | Energy | - | - | - | - | 0 | 4 of 10 | too few |
| Ferrow | common | Science | - | - | - | - | 0 | 4 of 13 | too few |
| Heliodor | common | Energy | - | - | - | - | 0 | 4 of 15 | too few |
| Crevane | common | Science | - | - | - | - | 0 | 8 of 15 | too few |
| Floe | common | Energy | - | - | - | - | 0 | 5 of 12 | too few |
| Rime | common | Science | - | - | - | - | 0 | 4 of 15 | too few |
| Cenote | common | Science | - | - | - | - | 0 | 4 of 14 | too few |
| Hush | common | Science | - | - | - | - | 0 | 6 of 14 | too few |
| Damson | common | Food | - | - | - | - | 0 | 2 of 9 | too few |
| Marigold | common | Food | - | - | - | - | 0 | 2 of 10 | too few |
| Corrin | common | Energy | - | - | - | - | 0 | 3 of 10 | too few |

How the numbers were reached:
- **Its holder at the end won:** of the games in which some system took the world and still held it in year 90, the share that this system won, with its average place and the average year it took the world. "Games behind it" counts those games; the other column also counts games in which it was given up again.
- **Allowing for who took it:** a strong system takes more and better worlds, so the plain number flatters some. This one takes everybody who ever took the world, kept or not, and holds them against all systems that took any world at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that those who took it won 5 games in a hundred more than such systems do. It cannot allow for everything: who can pay for a legendary world has saved more.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases, a little wider where several games share a map. With 143 worlds, about 7 fall outside their margin by luck. A world is marked "too few" below 60 games.

### How often each technology wins

From 24 games, counted from run to run since rules number 25. **Too few games to read**. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Technology | Belongs to | A system that learned it won | Allowing for who learned it | Among its first three | With two or more planets of its element | Learned in year | Systems that learned it | |
|---|---|---|---|---|---|---|---|---|
| Focus | Light | 33% | - | - | - | 45 | 66 of 120 |  |
| Undertow | Water | 32% | - | - | - | 34 | 60 of 120 |  |
| First Light | Light | 31% | - | - | - | 44 | 70 of 120 |  |
| Deep Wells | Water | 30% | - | - | - | 41 | 60 of 120 |  |
| Ambush | fighting | 27% | - | - | - | 45 | 62 of 120 |  |
| Flood | Water | 27% | - | - | - | 36 | 73 of 120 |  |
| Nightfall | Shadow | 26% | - | - | - | 44 | 62 of 120 |  |
| Applied Theory | Science | 24% | - | - | - | 25 | 101 of 120 |  |
| Kindling | Fire | 23% | - | - | - | 43 | 65 of 120 |  |
| Flashover | Fire | 23% | - | - | - | 34 | 87 of 120 |  |
| Settlers | Food | 23% | - | - | - | 26 | 101 of 120 |  |
| Shining Capital | none | 23% | - | - | - | 21 | 97 of 120 |  |
| Terraforming | none | 22% | - | - | - | 29 | 88 of 120 |  |
| Metropolis | Food | 21% | - | - | - | 42 | 94 of 120 |  |
| Shared Archives | Science | 21% | - | - | - | 13 | 80 of 120 |  |
| The Long Loan | Energy | 21% | - | - | - | 38 | 90 of 120 |  |
| Irrigation | Food | 20% | - | - | - | 21 | 88 of 120 |  |
| Star Drive | none | 20% | - | - | - | 27 | 64 of 120 |  |
| Survey Corps | Science | 20% | - | - | - | 22 | 89 of 120 |  |
| Monuments | Prestige | 20% | - | - | - | 56 | 85 of 120 |  |
| Star Collectors | Energy | 20% | - | - | - | 25 | 86 of 120 |  |
| Heralds | Prestige | 20% | - | - | - | 36 | 86 of 120 |  |
| Arcologies | none | 20% | - | - | - | 29 | 107 of 120 |  |
| Famous Skies | Prestige | 19% | - | - | - | 45 | 79 of 120 |  |
| Bulk Orders | Energy | 19% | - | - | - | 26 | 101 of 120 |  |

Fewer than 60 systems stand behind each of these 10, so their numbers say little yet:

| Technology | Belongs to | A system that learned it won | Allowing for who learned it | Among its first three | With two or more planets of its element | Learned in year | Systems that learned it | |
|---|---|---|---|---|---|---|---|---|
| Siege Craft | fighting | 40% | - | - | - | 59 | 5 of 120 | too few |
| Slingshot | fighting | 33% | - | - | - | 57 | 18 of 120 | too few |
| Resonance | Shadow | 31% | - | - | - | 47 | 39 of 120 | too few |
| Great Lenses | Light | 29% | - | - | - | 49 | 55 of 120 | too few |
| Hardened Crust | fighting | 29% | - | - | - | 41 | 7 of 120 | too few |
| Brittle Cold | Ice | 24% | - | - | - | 46 | 54 of 120 | too few |
| Chorus | Shadow | 22% | - | - | - | 40 | 45 of 120 | too few |
| Wildfire | Fire | 19% | - | - | - | 39 | 58 of 120 | too few |
| Tempered Ice | Ice | 17% | - | - | - | 39 | 24 of 120 | too few |
| Glacier Plates | Ice | 11% | - | - | - | 29 | 54 of 120 | too few |

How the numbers were reached:
- **A system that learned it won:** of all systems that learned the technology, the share that won their game. A technology nearly everybody learns has to come out near a fifth, and a late one comes out high, because systems that are ahead get further.
- **Allowing for who learned it:** reached the same way as for planets. The systems that learned it are held against all systems that learned any technology at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that they won 5 games in a hundred more than such systems do. It cannot allow for the choice itself: a player takes the one of three that suits it best.
- **Among its first three, and with two or more planets of its element:** the same number for only these systems, held against others like them (those learning one of their first three; those with as many planets of that element at that moment). In brackets how many systems that is.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 35 technologies, about 2 fall outside their margin by luck.

### How often each calling of the capital wins

From 24 games, counted from run to run since rules number 25. **Too few games to read**. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Calling | Systems that chose it | Raised to, on average | Raised to the top | It won | Allowing for who chose it | |
|---|---|---|---|---|---|---|
| Exchange | 53 of 120 | level 4.9 | 91% | 15% | - | too few |
| Granary | 36 of 120 | level 4.8 | 83% | 25% | - | too few |
| Academy | 31 of 120 | level 4.8 | 84% | 23% | - | too few |
| Court | 0 of 120 | - | - | - | - | nobody chose it |
| War Council | 0 of 120 | - | - | - | - | nobody chose it |
| Citadel | 0 of 120 | - | - | - | - | nobody chose it |

How the numbers were reached:
- **Raised to:** the level at the end, from 1 to 5. **Allowing for who chose it:** the systems that chose it are held against all systems that chose any calling at a like moment (same part of the game, same place in Strength, first, second or further back in Prestige), as for planets.
- This table shows only what the players chose. The computer players of Tough and Fierce choose among the three that bring Energy, Food and Science, whichever they earn least of; so it cannot say whether one calling is better than another. The fair test can.

The fair test of the callings (the first player is dealt one by lot) is not part of an ordinary run: it is played every night on GitHub's machines, or with `--callings=200`.

### How often each set bonus wins

From 24 games, rules number 25. **Too few games to read: these numbers can be chance**. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even. Each cell: how often such a system won, then how much more often than systems holding as many planets, then how many systems that was.

| In year 30 | Without it | The bonus of two | Of four | Of six |
|---|---|---|---|---|
| Fire | 17% (-2 ±9, 70) | 20% (-1 ±12, 44) | 60% (+39 ±35, 5, too few) | 0% (-17 ±73, 1, too few) |
| Ice | 25% (+4 ±9, 73) | 9% (-10 ±12, 43) | 50% (+30 ±39, 4, too few) | - (0) |
| Water | 13% (-6 ±10, 55) | 23% (+2 ±11, 56) | 44% (+23 ±27, 9, too few) | - (0) |
| Light | 17% (-2 ±9, 70) | 22% (0 ±12, 46) | 50% (+30 ±39, 4, too few) | - (0) |
| Shadow | 21% (+1 ±9, 71) | 17% (-3 ±12, 46) | 33% (+12 ±46, 3, too few) | - (0) |
| Energy | 18% (-2 ±9, 68) | 23% (+2 ±12, 44) | 29% (+8 ±30, 7, too few) | 0% (-24 ±84, 1, too few) |
| Food | 22% (+2 ±10, 59) | 15% (-4 ±11, 52) | 33% (+13 ±26, 9, too few) | - (0) |
| Science | 15% (-5 ±10, 60) | 23% (+3 ±10, 56) | 50% (+28 ±41, 4, too few) | - (0) |
| Prestige | 22% (+3 ±8, 90) | 14% (-8 ±15, 29, too few) | 0% (-24 ±84, 1, too few) | - (0) |

| In year 60 | Without it | The bonus of two | Of four | Of six |
|---|---|---|---|---|
| Fire | 15% (-5 ±11, 48) | 25% (+6 ±11, 55) | 13% (-7 ±20, 15, too few) | 50% (+30 ±56, 2, too few) |
| Ice | 20% (0 ±11, 50) | 20% (0 ±10, 56) | 15% (-5 ±22, 13, too few) | 100% (+80 ±79, 1, too few) |
| Water | 8% (-12 ±13, 38) | 23% (+3 ±11, 52) | 32% (+12 ±15, 28, too few) | 0% (-20 ±56, 2, too few) |
| Light | 11% (-10 ±13, 38) | 17% (-3 ±10, 64) | 50% (+30 ±19, 18, too few) | - (0) |
| Shadow | 19% (-1 ±11, 53) | 19% (-1 ±11, 52) | 21% (+1 ±21, 14, too few) | 100% (+80 ±79, 1, too few) |
| Energy | 18% (-2 ±11, 55) | 22% (+2 ±11, 55) | 20% (0 ±25, 10, too few) | - (0) |
| Food | 20% (0 ±11, 49) | 18% (-2 ±11, 51) | 22% (+2 ±19, 18, too few) | 50% (+30 ±56, 2, too few) |
| Science | 19% (-1 ±11, 52) | 16% (-5 ±10, 58) | 56% (+35 ±26, 9, too few) | 0% (-20 ±79, 1, too few) |
| Prestige | 21% (+1 ±11, 52) | 20% (0 ±12, 45) | 19% (-1 ±17, 21, too few) | 0% (-20 ±56, 2, too few) |

How the numbers were reached:
- **Which bonus:** the highest one a system had at the start of that year, as the game counts it, with every planet awake. A system with the bonus of six is not counted again under four or two, so a column shows what stopping there goes with.
- **More often than systems holding as many planets:** a system that is ahead holds more planets and so reaches more bonuses, which flatters the plain number. This one holds each system against all systems with the same number of planets in that year: +5 means 5 games in a hundred more than those. It cannot allow for everything: who reaches six of a kind has often chosen its worlds well in other ways too.
- **Elements carry resources:** the worlds of an element do not earn all resources equally often, so an element's numbers are partly those of its resources. Most often: Fire with Energy (14 worlds) and least with Science (5), Ice with Science (11 worlds) and least with Food (7), Water with Food (16 worlds) and least with Energy (9), Light with Prestige (12 worlds) and least with Energy (6), Shadow with Science (11 worlds) and least with Prestige (7).
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 54 cells in a table, about 3 fall outside their margin by luck.
