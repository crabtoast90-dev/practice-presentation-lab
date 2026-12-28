# What each resource and each planet goes with, in games people played

Made by `node scripts/galaxy4-worth.mjs` from the logs in this folder. Every finished game that is added here counts from the next time it runs.

| Log | Size, rivals | Rules | Player's place | Counted |
|---|---|---|---|---|
| open-galaxy-4_BRIAN_2026-12-27_Large_Fierce_2nd.txt | Large, fierce | 3 | 2 | yes |
| open-galaxy-4_BRIAN_2026-12-27_Large_Fierce_4th.txt | Large, fierce | 2 | 4 | apart: older rules (now 3) |
| open-galaxy-4_BRIAN_2026-12-28_Standard_Fierce_1st.txt | Standard, fierce | 3 | 1 | yes |

## Games under the rules of today (number 3)

### What each resource is worth

From 2 games on 2 maps. **Too few games to read: these numbers can be chance.**. The games are played by one person and four rivals each, so this is what a resource is worth to them. A fifth is even.

| Worlds held that earn it | Year | Systems with none or one win | With two or three | With four or more | Goes together with winning | Sure |
|---|---|---|---|---|---|---|
| Energy | 30 | 17% (6, too few) | 25% (4, too few) | - (0) | +0.22 | too few |
| Energy | 60 | 33% (3, too few) | 20% (5, too few) | 0% (2, too few) | -0.37 | too few |
| Food | 30 | 0% (2, too few) | 25% (8, too few) | - (0) | +0.39 | too few |
| Food | 60 | 0% (4, too few) | 20% (5, too few) | 100% (1, too few) | +0.85 | too few |
| Science | 30 | 25% (8, too few) | 0% (1, too few) | 0% (1, too few) | -0.16 | too few |
| Science | 60 | 25% (8, too few) | 0% (2, too few) | - (0) | -0.14 | too few |
| Prestige | 30 | 29% (7, too few) | 0% (2, too few) | 0% (1, too few) | -0.35 | too few |
| Prestige | 60 | 17% (6, too few) | 33% (3, too few) | 0% (1, too few) | -0.05 | too few |

| Earned a year, all four taken together | Year | The winner earned | The others | Ten more a year goes with | The usual gap | That gap goes with | Sure |
|---|---|---|---|---|---|---|---|
| Energy | 30 | 38 | 46 | too few | - | too few | too few |
| Energy | 60 | 84 | 148 | too few | - | too few | too few |
| Food | 30 | 71 | 56 | too few | - | too few | too few |
| Food | 60 | 365 | 109 | too few | - | too few | too few |
| Science | 30 | 34 | 41 | too few | - | too few | too few |
| Science | 60 | 132 | 153 | too few | - | too few | too few |
| Prestige | 30 | 16 | 48 | too few | - | too few | too few |
| Prestige | 60 | 115 | 107 | too few | - | too few | too few |

How the numbers were reached:
- **Worlds held:** how many worlds earning the resource a system had on its rings, awake or not, counted at the start of the year; in brackets how many systems that was. "Goes together with winning" compares the five systems of the same game: 0 is no link at all, +1 would mean that whoever holds most always wins.
- **Earned a year:** what planets, capital and technologies bring in, with every planet awake. Fights, comets and wrecks are left out, and so is the bonus a rival gets from the difficulty, so its extra earnings are not read as worth.
- **Ten more a year:** how many points of chance out of a hundred go with ten more of it, while the other three stay as they are, comparing only systems of the same game. Ten is much in year 30 and little in year 60, so "the usual gap" says how far apart the systems of one game typically are, and what that much more goes with. Prestige is the score itself, so part of its number is no surprise.
- **Sure:** the margin (±) is where 95 of 100 redraws of the maps fall; "no" means that the number could be nothing but chance. Going together is not the same as causing: a system that is winning also has the Energy for more worlds.

### What each planet is worth

From 2 games. **Too few games to read.**. The games are played by one person and four rivals each. A fifth is even, and a world a system begins the game with is not counted as taken.

| Rarity | Its holder at the end won | Allowing for who took it | Worlds held at the end, all games |
|---|---|---|---|
| The Heart | 100% | 0 ±1 | 2 |
| Legendary | 38% | +1 ±7 | 16 |
| Rare | 8% | +1 ±8 | 25 |
| Common | 11% | -1 ±6 | 18 |

Fewer than 60 games stand behind each of these 111, so their numbers say little yet:

| World | Rarity | Earns | Its holder at the end won | Holder's place | Taken in year | Allowing for who took it | Games behind it | Taken in, of games it was in | |
|---|---|---|---|---|---|---|---|---|---|
| Halcyon | common | Food | 100% | 1.0 | 1 | +50 ±98 | 1 | 1 of 2 | too few |
| Elysia | common | Food | 100% | 1.0 | 30 | +42 ±37 | 1 | 1 of 2 | too few |
| Phaedra | legendary | Food | 100% | 1.0 | 31 | +33 ±46 | 2 | 2 of 2 | too few |
| Hestia | legendary | Food | 100% | 1.0 | 52 | 0 ±1 | 2 | 2 of 2 | too few |
| Calypso | legendary | Food and Prestige | 100% | 1.0 | 89 | 0 ±1 | 1 | 1 of 1 | too few |
| Cynosure | the Heart | Energy and Food and Science and Prestige | 100% | 1.0 | 68 | 0 ±1 | 2 | 2 of 2 | too few |
| Silvane | rare | Energy and Science | 50% | 2.0 | 28 | +25 ±49 | 2 | 2 of 2 | too few |
| Umbriel | rare | Energy | 50% | 2.0 | 66 | 0 ±1 | 2 | 2 of 2 | too few |
| Mirador | legendary | Prestige | 50% | 2.0 | 38 | 0 ±1 | 2 | 2 of 2 | too few |
| Magnolia | rare | Food and Prestige | 0% | 3.0 | 89 | +25 ±49 | 1 | 1 of 1 | too few |
| Skadi | rare | Prestige and Science | 0% | 3.0 | 78 | +17 ±33 | 1 | 1 of 1 | too few |
| Scoria | common | Prestige | 0% | 4.0 | 79 | 0 ±1 | 1 | 2 of 2 | too few |
| Vigil | common | Prestige | 0% | 5.0 | 29 | 0 ±1 | 1 | 1 of 2 | too few |
| Maren | common | Energy | 0% | 2.0 | 14 | 0 ±1 | 1 | 1 of 2 | too few |
| Halden | common | Food | 0% | 4.0 | 89 | 0 ±1 | 1 | 1 of 1 | too few |
| Lodestar | common | Science | 0% | 3.0 | 49 | 0 ±1 | 1 | 1 of 1 | too few |
| Bastion | common | Energy | 0% | 4.0 | 9 | 0 ±1 | 1 | 1 of 2 | too few |
| Hibernia | common | Prestige | 0% | 4.0 | 63 | 0 ±1 | 1 | 1 of 2 | too few |
| Obsid | common | Energy | 0% | 5.0 | 43 | 0 ±1 | 1 | 1 of 2 | too few |
| Isfell | common | Prestige | 0% | 4.0 | 2 | 0 ±1 | 1 | 1 of 2 | too few |
| Umber | common | Prestige | 0% | 3.0 | 66 | 0 ±1 | 1 | 1 of 2 | too few |
| Nocturne | rare | Food and Science | 0% | 5.0 | 83 | 0 ±1 | 1 | 1 of 1 | too few |
| Argent | legendary | Energy | 0% | 3.0 | 24 | 0 ±1 | 1 | 1 of 1 | too few |
| Crevane | common | Science | 0% | 3.0 | 89 | 0 ±1 | 1 | 1 of 1 | too few |
| Morwen | rare | Science | 0% | 2.0 | 46 | 0 ±1 | 1 | 1 of 2 | too few |
| Zephyrine | rare | Energy and Prestige | 0% | 5.0 | 82 | 0 ±1 | 1 | 1 of 1 | too few |
| Anvil | rare | Energy | 0% | 3.0 | 13 | 0 ±1 | 1 | 1 of 1 | too few |
| Mirage | rare | Prestige | 0% | 3.5 | 38 | 0 ±1 | 2 | 2 of 2 | too few |
| Orpheon | legendary | Science | 0% | 5.0 | 68 | 0 ±1 | 1 | 1 of 1 | too few |
| Valdris | legendary | Energy | 0% | 2.0 | 56 | 0 ±1 | 2 | 2 of 2 | too few |
| Gemina | legendary | Energy and Science | 0% | 2.0 | 58 | 0 ±1 | 1 | 1 of 1 | too few |
| Helion | rare | Energy and Prestige | 0% | 2.0 | 34 | 0 ±1 | 1 | 2 of 2 | too few |
| Thalor | rare | Food and Energy | 0% | 4.0 | 14 | 0 ±1 | 1 | 1 of 2 | too few |
| Cairn | rare | Food | 0% | 4.0 | 14 | 0 ±1 | 1 | 1 of 2 | too few |
| Solenne | rare | Prestige | 0% | 5.0 | 34 | 0 ±1 | 2 | 2 of 2 | too few |
| Skerry | rare | Energy | 0% | 4.0 | 43 | 0 ±1 | 1 | 1 of 1 | too few |
| Tenebra | rare | Science | 0% | 2.5 | 18 | 0 ±1 | 2 | 2 of 2 | too few |
| Aurelune | legendary | Prestige and Food | 0% | 2.0 | 65 | 0 ±1 | 2 | 2 of 2 | too few |
| Kharon | legendary | Energy | 0% | 4.0 | 20 | 0 ±1 | 1 | 1 of 1 | too few |
| Cascada | rare | Food | 0% | 4.5 | 81 | -6 ±24 | 2 | 2 of 2 | too few |
| Opaline | common | Energy | 0% | 5.0 | 89 | -8 ±37 | 1 | 1 of 1 | too few |
| Glasswing | common | Science | 0% | 4.0 | 30 | -17 ±73 | 1 | 1 of 1 | too few |
| Dawnmere | common | Energy | 0% | 2.0 | 33 | -17 ±73 | 1 | 1 of 2 | too few |
| Bellona | rare | Energy | 0% | 4.0 | 41 | -17 ±73 | 1 | 1 of 2 | too few |
| Sirocco | common | Prestige | 0% | 5.0 | 77 | -25 ±49 | 1 | 2 of 2 | too few |
| Lucerne | rare | Prestige | 0% | 5.0 | 23 | -33 ±92 | 1 | 1 of 1 | too few |
| Snowmere | common | Prestige | 0% | 3.0 | 2 | -50 ±98 | 1 | 1 of 2 | too few |
| Pyrrha | rare | Energy | 0% | 2.0 | 51 | -50 ±98 | 1 | 1 of 1 | too few |
| Nereid | legendary | Prestige | 0% | 4.0 | 28 | -50 ±98 | 1 | 1 of 1 | too few |
| Calder | common | Food | - | - | - | +25 ±49 | 0 | 2 of 2 | too few |
| Kiln | common | Science | - | - | - | - | 0 | 0 of 2 | too few |
| Brimhold | common | Energy | - | - | - | - | 0 | 0 of 0 | too few |
| Cindral | common | Prestige | - | - | - | - | 0 | 0 of 2 | too few |
| Oriel | common | Energy | - | - | - | - | 0 | 0 of 1 | too few |
| Ashlar | common | Science | - | - | - | 0 ±1 | 0 | 1 of 2 | too few |
| Amberley | common | Food | - | - | - | 0 ±1 | 0 | 1 of 2 | too few |
| Iris | common | Food | - | - | - | - | 0 | 0 of 1 | too few |
| Rime | common | Science | - | - | - | - | 0 | 0 of 2 | too few |
| Vitrine | common | Science | - | - | - | - | 0 | 0 of 2 | too few |
| Lumen | common | Prestige | - | - | - | - | 0 | 0 of 2 | too few |
| Bracken | common | Food | - | - | - | 0 ±1 | 0 | 1 of 1 | too few |
| Sunder | common | Energy | - | - | - | - | 0 | 0 of 1 | too few |
| Solfa | common | Food | - | - | - | - | 0 | 0 of 0 | too few |
| Hollin | common | Science | - | - | - | 0 ±1 | 0 | 1 of 2 | too few |
| Quill | common | Science | - | - | - | 0 ±1 | 0 | 1 of 2 | too few |
| Saffron | common | Prestige | - | - | - | - | 0 | 0 of 1 | too few |
| Nacre | common | Prestige | - | - | - | - | 0 | 0 of 1 | too few |
| Dewlight | common | Energy | - | - | - | - | 0 | 0 of 1 | too few |
| Maw | common | Prestige | - | - | - | - | 0 | 0 of 1 | too few |
| Verdane | common | Food | - | - | - | 0 ±1 | 0 | 2 of 2 | too few |
| Tally | common | Prestige | - | - | - | - | 0 | 0 of 2 | too few |
| Mirk | common | Energy | - | - | - | - | 0 | 0 of 0 | too few |
| Threshold | common | Science | - | - | - | - | 0 | 0 of 2 | too few |
| Frostmere | common | Food | - | - | - | - | 0 | 0 of 2 | too few |
| Kelda | common | Energy | - | - | - | 0 ±1 | 0 | 1 of 1 | too few |
| Pallas | common | Science | - | - | - | - | 0 | 0 of 2 | too few |
| Aubade | common | Science | - | - | - | 0 ±1 | 0 | 1 of 2 | too few |
| Marisol | common | Science | - | - | - | - | 0 | 0 of 2 | too few |
| Corrin | common | Energy | - | - | - | - | 0 | 0 of 0 | too few |
| Lorelei | common | Prestige | - | - | - | - | 0 | 0 of 1 | too few |
| Tephra | common | Food | - | - | - | - | 0 | 0 of 1 | too few |
| Hollowell | common | Food | - | - | - | - | 0 | 0 of 2 | too few |
| Ferrow | common | Science | - | - | - | - | 0 | 0 of 1 | too few |
| Embry | common | Prestige | - | - | - | 0 ±1 | 0 | 1 of 2 | too few |
| Hoar | common | Science | - | - | - | - | 0 | 0 of 1 | too few |
| Tarn | common | Energy | - | - | - | 0 ±1 | 0 | 1 of 2 | too few |
| Merrow | common | Food | - | - | - | 0 ±1 | 0 | 1 of 2 | too few |
| Pelagia | common | Science | - | - | - | - | 0 | 0 of 1 | too few |
| Rill | common | Prestige | - | - | - | - | 0 | 0 of 1 | too few |
| Heliodor | common | Energy | - | - | - | - | 0 | 0 of 2 | too few |
| Candela | common | Science | - | - | - | - | 0 | 0 of 1 | too few |
| Auric | common | Food | - | - | - | - | 0 | 0 of 1 | too few |
| Gloam | common | Science | - | - | - | 0 ±1 | 0 | 1 of 2 | too few |
| Dusken | common | Food | - | - | - | - | 0 | 0 of 0 | too few |
| Fumara | common | Energy | - | - | - | - | 0 | 0 of 1 | too few |
| Kindle | common | Food | - | - | - | - | 0 | 0 of 1 | too few |
| Brasier | common | Prestige | - | - | - | - | 0 | 0 of 0 | too few |
| Cenote | common | Science | - | - | - | - | 0 | 0 of 2 | too few |
| Varuna | common | Energy | - | - | - | 0 ±1 | 0 | 1 of 1 | too few |
| Marigold | common | Food | - | - | - | - | 0 | 0 of 0 | too few |
| Ravel | common | Prestige | - | - | - | - | 0 | 0 of 0 | too few |
| Cypress | common | Food | - | - | - | - | 0 | 0 of 2 | too few |
| Hush | common | Science | - | - | - | - | 0 | 0 of 2 | too few |
| Aurelle | rare | Prestige | - | - | - | - | 0 | 0 of 1 | too few |
| Pellucid | rare | Science | - | - | - | - | 0 | 0 of 1 | too few |
| Morrow | legendary | Science | - | - | - | - | 0 | 0 of 0 | too few |
| Ondine | legendary | Food | - | - | - | - | 0 | 0 of 0 | too few |
| Isolde | legendary | Science | - | - | - | - | 0 | 0 of 0 | too few |
| Corvane | legendary | Science | - | - | - | - | 0 | 0 of 0 | too few |
| Tansy | common | Food | - | - | - | -25 ±49 | 0 | 2 of 2 | too few |
| Citrine | common | Prestige | - | - | - | -33 ±92 | 0 | 1 of 2 | too few |

How the numbers were reached:
- **Its holder at the end won:** of the games in which some system took the world and still held it in year 90, the share that this system won, with its average place and the average year it took the world. "Games behind it" counts those games; the other column also counts games in which it was given up again.
- **Allowing for who took it:** a strong system takes more and better worlds, so the plain number flatters some. This one takes everybody who ever took the world, kept or not, and holds them against all systems that took any world at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that those who took it won 5 games in a hundred more than such systems do. It cannot allow for everything: who can pay for a legendary world has saved more.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 111 worlds, five or six fall outside their margin by luck. A world is marked "too few" below 60 games.

## Games under older rules, kept apart

### What each resource is worth

From 1 game on 1 map. **Too few games to read: these numbers can be chance.**. The games are played by one person and four rivals each, so this is what a resource is worth to them. A fifth is even.

| Worlds held that earn it | Year | Systems with none or one win | With two or three | With four or more | Goes together with winning | Sure |
|---|---|---|---|---|---|---|
| Energy | 30 | 0% (1, too few) | 25% (4, too few) | - (0) | -0.13 | too few |
| Energy | 60 | 0% (1, too few) | 25% (4, too few) | - (0) | +0.37 | too few |
| Food | 30 | 0% (3, too few) | 50% (2, too few) | - (0) | +0.25 | too few |
| Food | 60 | 33% (3, too few) | 0% (1, too few) | 0% (1, too few) | -0.18 | too few |
| Science | 30 | 0% (2, too few) | 33% (3, too few) | - (0) | +0.41 | too few |
| Science | 60 | 0% (3, too few) | 50% (2, too few) | - (0) | +0.61 | too few |
| Prestige | 30 | 0% (3, too few) | 50% (2, too few) | - (0) | +0.61 | too few |
| Prestige | 60 | 0% (1, too few) | 33% (3, too few) | 0% (1, too few) | -0.20 | too few |

| Earned a year, all four taken together | Year | The winner earned | The others | Ten more a year goes with | The usual gap | That gap goes with | Sure |
|---|---|---|---|---|---|---|---|
| Energy | 30 | 53 | 56 | too few | - | too few | too few |
| Energy | 60 | 135 | 147 | too few | - | too few | too few |
| Food | 30 | 77 | 58 | too few | - | too few | too few |
| Food | 60 | 148 | 127 | too few | - | too few | too few |
| Science | 30 | 50 | 52 | too few | - | too few | too few |
| Science | 60 | 158 | 98 | too few | - | too few | too few |
| Prestige | 30 | 62 | 31 | too few | - | too few | too few |
| Prestige | 60 | 133 | 142 | too few | - | too few | too few |

How the numbers were reached:
- **Worlds held:** how many worlds earning the resource a system had on its rings, awake or not, counted at the start of the year; in brackets how many systems that was. "Goes together with winning" compares the five systems of the same game: 0 is no link at all, +1 would mean that whoever holds most always wins.
- **Earned a year:** what planets, capital and technologies bring in, with every planet awake. Fights, comets and wrecks are left out, and so is the bonus a rival gets from the difficulty, so its extra earnings are not read as worth.
- **Ten more a year:** how many points of chance out of a hundred go with ten more of it, while the other three stay as they are, comparing only systems of the same game. Ten is much in year 30 and little in year 60, so "the usual gap" says how far apart the systems of one game typically are, and what that much more goes with. Prestige is the score itself, so part of its number is no surprise.
- **Sure:** the margin (±) is where 95 of 100 redraws of the maps fall; "no" means that the number could be nothing but chance. Going together is not the same as causing: a system that is winning also has the Energy for more worlds.

### What each planet is worth

From 1 game. **Too few games to read.**. The games are played by one person and four rivals each. A fifth is even, and a world a system begins the game with is not counted as taken.

| Rarity | Its holder at the end won | Allowing for who took it | Worlds held at the end, all games |
|---|---|---|---|
| The Heart | 100% | +50 ±98 | 1 |
| Legendary | 29% | 0 ±1 | 7 |
| Rare | 8% | -3 ±6 | 12 |
| Common | 25% | 0 ±6 | 8 |

Fewer than 60 games stand behind each of these 111, so their numbers say little yet:

| World | Rarity | Earns | Its holder at the end won | Holder's place | Taken in year | Allowing for who took it | Games behind it | Taken in, of games it was in | |
|---|---|---|---|---|---|---|---|---|---|
| Cynosure | the Heart | Energy and Food and Science and Prestige | 100% | 1.0 | 64 | +50 ±98 | 1 | 1 of 1 | too few |
| Verdane | common | Food | 100% | 1.0 | 78 | 0 ±1 | 1 | 1 of 1 | too few |
| Dusken | common | Food | 100% | 1.0 | 80 | 0 ±1 | 1 | 1 of 1 | too few |
| Magnolia | rare | Food and Prestige | 100% | 1.0 | 15 | 0 ±1 | 1 | 1 of 1 | too few |
| Isolde | legendary | Science | 100% | 1.0 | 28 | 0 ±1 | 1 | 1 of 1 | too few |
| Corvane | legendary | Science | 100% | 1.0 | 75 | 0 ±1 | 1 | 1 of 1 | too few |
| Quill | common | Science | 0% | 3.0 | 7 | 0 ±1 | 1 | 1 of 1 | too few |
| Mirk | common | Energy | 0% | 4.0 | 67 | 0 ±1 | 1 | 1 of 1 | too few |
| Hibernia | common | Prestige | 0% | 2.0 | 81 | 0 ±1 | 1 | 1 of 1 | too few |
| Citrine | common | Prestige | 0% | 5.0 | 78 | 0 ±1 | 1 | 1 of 1 | too few |
| Obsid | common | Energy | 0% | 4.0 | 6 | 0 ±1 | 1 | 1 of 1 | too few |
| Heliodor | common | Energy | 0% | 4.0 | 4 | 0 ±1 | 1 | 1 of 1 | too few |
| Lucerne | rare | Prestige | 0% | 2.0 | 14 | 0 ±1 | 1 | 1 of 1 | too few |
| Argent | legendary | Energy | 0% | 3.0 | 59 | 0 ±1 | 1 | 1 of 1 | too few |
| Cascada | rare | Food | 0% | 5.0 | 16 | 0 ±1 | 1 | 1 of 1 | too few |
| Aurelle | rare | Prestige | 0% | 5.0 | 89 | 0 ±1 | 1 | 1 of 1 | too few |
| Zephyrine | rare | Energy and Prestige | 0% | 5.0 | 41 | 0 ±1 | 1 | 1 of 1 | too few |
| Mirage | rare | Prestige | 0% | 3.0 | 36 | 0 ±1 | 1 | 1 of 1 | too few |
| Valdris | legendary | Energy | 0% | 2.0 | 25 | 0 ±1 | 1 | 1 of 1 | too few |
| Mirador | legendary | Prestige | 0% | 3.0 | 28 | 0 ±1 | 1 | 1 of 1 | too few |
| Pyrrha | rare | Energy | 0% | 2.0 | 49 | 0 ±1 | 1 | 1 of 1 | too few |
| Helion | rare | Energy and Prestige | 0% | 2.0 | 21 | 0 ±1 | 1 | 1 of 1 | too few |
| Skadi | rare | Prestige and Science | 0% | 2.0 | 75 | 0 ±1 | 1 | 1 of 1 | too few |
| Cairn | rare | Food | 0% | 4.0 | 49 | 0 ±1 | 1 | 1 of 1 | too few |
| Solenne | rare | Prestige | 0% | 3.0 | 33 | 0 ±1 | 1 | 1 of 1 | too few |
| Aurelune | legendary | Prestige and Food | 0% | 4.0 | 14 | 0 ±1 | 1 | 1 of 1 | too few |
| Nereid | legendary | Prestige | 0% | 5.0 | 34 | 0 ±1 | 1 | 1 of 1 | too few |
| Tenebra | rare | Science | 0% | 5.0 | 69 | -50 ±98 | 1 | 1 of 1 | too few |
| Corrin | common | Energy | - | - | - | +50 ±98 | 0 | 1 of 1 | too few |
| Kiln | common | Science | - | - | - | - | 0 | 0 of 1 | too few |
| Brimhold | common | Energy | - | - | - | - | 0 | 0 of 1 | too few |
| Cindral | common | Prestige | - | - | - | - | 0 | 0 of 0 | too few |
| Scoria | common | Prestige | - | - | - | 0 ±1 | 0 | 1 of 1 | too few |
| Oriel | common | Energy | - | - | - | - | 0 | 0 of 1 | too few |
| Ashlar | common | Science | - | - | - | 0 ±1 | 0 | 1 of 1 | too few |
| Amberley | common | Food | - | - | - | - | 0 | 0 of 1 | too few |
| Iris | common | Food | - | - | - | - | 0 | 0 of 1 | too few |
| Rime | common | Science | - | - | - | - | 0 | 0 of 0 | too few |
| Vigil | common | Prestige | - | - | - | - | 0 | 0 of 0 | too few |
| Maren | common | Energy | - | - | - | - | 0 | 0 of 0 | too few |
| Vitrine | common | Science | - | - | - | - | 0 | 0 of 0 | too few |
| Halden | common | Food | - | - | - | - | 0 | 0 of 1 | too few |
| Lumen | common | Prestige | - | - | - | - | 0 | 0 of 0 | too few |
| Bracken | common | Food | - | - | - | - | 0 | 0 of 0 | too few |
| Sunder | common | Energy | - | - | - | - | 0 | 0 of 1 | too few |
| Solfa | common | Food | - | - | - | - | 0 | 0 of 1 | too few |
| Hollin | common | Science | - | - | - | - | 0 | 0 of 0 | too few |
| Saffron | common | Prestige | - | - | - | - | 0 | 0 of 1 | too few |
| Nacre | common | Prestige | - | - | - | - | 0 | 0 of 1 | too few |
| Tansy | common | Food | - | - | - | 0 ±1 | 0 | 1 of 1 | too few |
| Dewlight | common | Energy | - | - | - | - | 0 | 0 of 1 | too few |
| Maw | common | Prestige | - | - | - | - | 0 | 0 of 0 | too few |
| Lodestar | common | Science | - | - | - | - | 0 | 0 of 1 | too few |
| Bastion | common | Energy | - | - | - | - | 0 | 0 of 0 | too few |
| Tally | common | Prestige | - | - | - | - | 0 | 0 of 0 | too few |
| Threshold | common | Science | - | - | - | - | 0 | 0 of 1 | too few |
| Frostmere | common | Food | - | - | - | - | 0 | 0 of 0 | too few |
| Kelda | common | Energy | - | - | - | - | 0 | 0 of 1 | too few |
| Pallas | common | Science | - | - | - | - | 0 | 0 of 0 | too few |
| Elysia | common | Food | - | - | - | 0 ±1 | 0 | 1 of 1 | too few |
| Opaline | common | Energy | - | - | - | - | 0 | 0 of 0 | too few |
| Aubade | common | Science | - | - | - | - | 0 | 0 of 0 | too few |
| Marisol | common | Science | - | - | - | - | 0 | 0 of 0 | too few |
| Lorelei | common | Prestige | - | - | - | - | 0 | 0 of 0 | too few |
| Tephra | common | Food | - | - | - | - | 0 | 0 of 1 | too few |
| Sirocco | common | Prestige | - | - | - | - | 0 | 0 of 0 | too few |
| Hollowell | common | Food | - | - | - | 0 ±1 | 0 | 1 of 1 | too few |
| Ferrow | common | Science | - | - | - | - | 0 | 0 of 1 | too few |
| Embry | common | Prestige | - | - | - | - | 0 | 0 of 0 | too few |
| Hoar | common | Science | - | - | - | - | 0 | 0 of 1 | too few |
| Tarn | common | Energy | - | - | - | 0 ±1 | 0 | 1 of 1 | too few |
| Isfell | common | Prestige | - | - | - | 0 ±1 | 0 | 1 of 1 | too few |
| Merrow | common | Food | - | - | - | - | 0 | 0 of 0 | too few |
| Pelagia | common | Science | - | - | - | - | 0 | 0 of 1 | too few |
| Rill | common | Prestige | - | - | - | - | 0 | 0 of 0 | too few |
| Candela | common | Science | - | - | - | - | 0 | 0 of 1 | too few |
| Auric | common | Food | - | - | - | 0 ±1 | 0 | 1 of 1 | too few |
| Umber | common | Prestige | - | - | - | - | 0 | 0 of 0 | too few |
| Gloam | common | Science | - | - | - | - | 0 | 0 of 0 | too few |
| Nocturne | rare | Food and Science | - | - | - | - | 0 | 0 of 1 | too few |
| Hestia | legendary | Food | - | - | - | 0 ±1 | 0 | 1 of 1 | too few |
| Fumara | common | Energy | - | - | - | - | 0 | 0 of 1 | too few |
| Kindle | common | Food | - | - | - | - | 0 | 0 of 1 | too few |
| Brasier | common | Prestige | - | - | - | 0 ±1 | 0 | 1 of 1 | too few |
| Crevane | common | Science | - | - | - | - | 0 | 0 of 1 | too few |
| Halcyon | common | Food | - | - | - | - | 0 | 0 of 1 | too few |
| Snowmere | common | Prestige | - | - | - | - | 0 | 0 of 1 | too few |
| Cenote | common | Science | - | - | - | - | 0 | 0 of 1 | too few |
| Varuna | common | Energy | - | - | - | 0 ±1 | 0 | 1 of 1 | too few |
| Marigold | common | Food | - | - | - | - | 0 | 0 of 1 | too few |
| Glasswing | common | Science | - | - | - | - | 0 | 0 of 1 | too few |
| Dawnmere | common | Energy | - | - | - | 0 ±1 | 0 | 1 of 1 | too few |
| Ravel | common | Prestige | - | - | - | - | 0 | 0 of 1 | too few |
| Cypress | common | Food | - | - | - | - | 0 | 0 of 0 | too few |
| Hush | common | Science | - | - | - | - | 0 | 0 of 1 | too few |
| Bellona | rare | Energy | - | - | - | 0 ±1 | 0 | 1 of 1 | too few |
| Morwen | rare | Science | - | - | - | - | 0 | 0 of 1 | too few |
| Anvil | rare | Energy | - | - | - | - | 0 | 0 of 1 | too few |
| Silvane | rare | Energy and Science | - | - | - | 0 ±1 | 0 | 1 of 1 | too few |
| Umbriel | rare | Energy | - | - | - | - | 0 | 0 of 0 | too few |
| Phaedra | legendary | Food | - | - | - | - | 0 | 0 of 0 | too few |
| Orpheon | legendary | Science | - | - | - | - | 0 | 0 of 0 | too few |
| Calypso | legendary | Food and Prestige | - | - | - | - | 0 | 0 of 0 | too few |
| Gemina | legendary | Energy and Science | - | - | - | - | 0 | 0 of 0 | too few |
| Thalor | rare | Food and Energy | - | - | - | 0 ±1 | 0 | 1 of 1 | too few |
| Skerry | rare | Energy | - | - | - | 0 ±1 | 0 | 1 of 1 | too few |
| Pellucid | rare | Science | - | - | - | - | 0 | 0 of 1 | too few |
| Morrow | legendary | Science | - | - | - | - | 0 | 0 of 1 | too few |
| Ondine | legendary | Food | - | - | - | - | 0 | 0 of 1 | too few |
| Kharon | legendary | Energy | - | - | - | - | 0 | 0 of 0 | too few |
| Calder | common | Food | - | - | - | -50 ±98 | 0 | 1 of 1 | too few |

How the numbers were reached:
- **Its holder at the end won:** of the games in which some system took the world and still held it in year 90, the share that this system won, with its average place and the average year it took the world. "Games behind it" counts those games; the other column also counts games in which it was given up again.
- **Allowing for who took it:** a strong system takes more and better worlds, so the plain number flatters some. This one takes everybody who ever took the world, kept or not, and holds them against all systems that took any world at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that those who took it won 5 games in a hundred more than such systems do. It cannot allow for everything: who can pay for a legendary world has saved more.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 111 worlds, five or six fall outside their margin by luck. A world is marked "too few" below 60 games.

In a log the numbers of years 30 and 60 are read at the decision nearest to them, and what was held at the end at the last decision and every world taken after it.
