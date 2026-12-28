# What each resource and each planet is worth, by difficulty

Made by `npm run galaxy4-sim -- --foes=fierce --kinds=std --n=200` (and with `--size=large`): the first player thinks like the rivals but has no bonus. The same between equals: `BALANCE-galaxy4.md`.

## Fierce, Standard map

### What each resource is worth

From 400 games on 400 maps (numbers 1 to 400), rules number 4. The games are played by the computer players, the four rivals with the bonus of Fierce, so this is what a resource is worth to them. A fifth is even.

| Worlds held that earn it | Year | Systems with none or one win | With two or three | With four or more | Goes together with winning | Sure |
|---|---|---|---|---|---|---|
| Energy | 30 | 19% (1036) | 21% (825) | 19% (139) | +0.01 ±0.06 | no |
| Energy | 60 | 20% (950) | 20% (854) | 16% (196) | -0.02 ±0.05 | no |
| Food | 30 | 17% (1023) | 22% (855) | 36% (122) | +0.14 ±0.05 | yes |
| Food | 60 | 16% (966) | 19% (646) | 30% (388) | +0.14 ±0.05 | yes |
| Science | 30 | 19% (1041) | 22% (823) | 15% (136) | +0.03 ±0.05 | no |
| Science | 60 | 18% (1044) | 22% (811) | 20% (145) | +0.03 ±0.05 | no |
| Prestige | 30 | 22% (1540) | 14% (437) | 9% (23, too few) | -0.11 ±0.04 | yes |
| Prestige | 60 | 23% (1071) | 18% (731) | 9% (198) | -0.13 ±0.04 | yes |

| Earned a year, all four taken together | Year | The winner earned | The others | Ten more a year goes with | The usual gap | That gap goes with | Sure |
|---|---|---|---|---|---|---|---|
| Energy | 30 | 52 | 49 | +0.6 ±0.7 points | 27 | +2 ±2 points | no |
| Energy | 60 | 147 | 136 | 0.0 ±0.2 points | 102 | 0 ±2 points | no |
| Food | 30 | 72 | 58 | +1.6 ±0.5 points | 38 | +7 ±2 points | yes |
| Food | 60 | 188 | 144 | +0.5 ±0.2 points | 117 | +6 ±2 points | yes |
| Science | 30 | 60 | 59 | +0.6 ±0.4 points | 44 | +3 ±2 points | yes |
| Science | 60 | 156 | 142 | +0.2 ±0.2 points | 93 | +2 ±2 points | no |
| Prestige | 30 | 26 | 29 | -0.7 ±1.0 points | 21 | -1 ±2 points | no |
| Prestige | 60 | 106 | 117 | -0.2 ±0.2 points | 87 | -2 ±2 points | no |

How the numbers were reached:
- **Worlds held:** how many worlds earning the resource a system had on its rings, awake or not, counted at the start of the year; in brackets how many systems that was. "Goes together with winning" compares the five systems of the same game: 0 is no link at all, +1 would mean that whoever holds most always wins.
- **Earned a year:** what planets, capital and technologies bring in, with every planet awake. Fights, comets and wrecks are left out, and so is the bonus a rival gets from the difficulty, so its extra earnings are not read as worth.
- **Ten more a year:** how many points of chance out of a hundred go with ten more of it, while the other three stay as they are, comparing only systems of the same game. Ten is much in year 30 and little in year 60, so "the usual gap" says how far apart the systems of one game typically are, and what that much more goes with. Prestige is the score itself, so part of its number is no surprise.
- **Sure:** the margin (±) is where 95 of 100 redraws of the maps fall; "no" means that the number could be nothing but chance. Going together is not the same as causing: a system that is winning also has the Energy for more worlds.

### What each planet is worth

From 400 games, counted from run to run since rules number 4. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even, and a world a system begins the game with is not counted as taken.

| Rarity | Its holder at the end won | Allowing for who took it | Worlds held at the end, all games |
|---|---|---|---|
| The Heart | 86% | +25 ±4 | 394 |
| Legendary | 32% | +5 ±1 | 2177 |
| Rare | 18% | -2 ±1 | 3332 |
| Common | 12% | -1 ±1 | 5556 |

| World | Rarity | Earns | Its holder at the end won | Holder's place | Taken in year | Allowing for who took it | Games behind it | Taken in, of games it was in | |
|---|---|---|---|---|---|---|---|---|---|
| Cynosure | the Heart | Energy and Food and Science and Prestige | 86% | 1.2 | 66 | +25 ±4 | 394 | 398 of 400 |  |
| Ondine | legendary | Food | 48% | 2.1 | 44 | +18 ±6 | 105 | 107 of 111 |  |
| Corvane | legendary | Science | 44% | 2.3 | 42 | +11 ±6 | 117 | 120 of 123 |  |
| Orpheon | legendary | Science | 44% | 2.2 | 43 | +14 ±7 | 103 | 107 of 115 |  |
| Thetis | legendary | Science | 40% | 2.2 | 40 | +12 ±6 | 106 | 115 of 122 |  |
| Nivane | legendary | Food | 39% | 2.4 | 45 | +9 ±6 | 115 | 117 of 123 |  |
| Hestia | legendary | Food | 38% | 2.4 | 46 | +8 ±6 | 117 | 118 of 123 |  |
| Verdane | common | Food | 38% | 2.7 | 44 | +5 ±5 | 112 | 144 of 271 |  |
| Gemina | legendary | Energy and Science | 37% | 2.3 | 40 | +9 ±6 | 115 | 118 of 118 |  |
| Morrow | legendary | Science | 36% | 2.5 | 42 | +12 ±7 | 96 | 96 of 101 |  |
| Tenebra | rare | Science | 36% | 2.5 | 47 | +10 ±5 | 139 | 143 of 161 |  |
| Celestine | legendary | Prestige and Food | 36% | 2.3 | 39 | +9 ±7 | 112 | 115 of 116 |  |
| Cypress | common | Food | 34% | 2.7 | 46 | +3 ±5 | 91 | 133 of 258 |  |
| Aurelune | legendary | Prestige and Food | 34% | 2.4 | 37 | +7 ±7 | 110 | 117 of 118 |  |
| Hollowell | common | Food | 33% | 2.7 | 48 | +2 ±5 | 96 | 147 of 270 |  |
| Nereid | legendary | Prestige | 33% | 2.3 | 45 | +3 ±6 | 118 | 122 of 123 |  |
| Isolde | legendary | Science | 32% | 2.7 | 40 | +6 ±7 | 111 | 115 of 117 |  |
| Calypso | legendary | Food and Prestige | 31% | 2.4 | 43 | +2 ±7 | 101 | 107 of 112 |  |
| Phaedra | legendary | Food | 30% | 2.7 | 47 | +2 ±7 | 88 | 93 of 101 |  |
| Argent | legendary | Energy | 28% | 2.9 | 45 | -1 ±7 | 93 | 99 of 105 |  |
| Bellona | rare | Energy | 28% | 2.9 | 50 | 0 ±6 | 105 | 112 of 140 |  |
| Chiara | rare | Prestige | 27% | 2.7 | 48 | +2 ±6 | 119 | 123 of 140 |  |
| Eldrane | legendary | Energy | 27% | 2.6 | 44 | +3 ±7 | 86 | 99 of 105 |  |
| Umbriel | rare | Energy | 27% | 2.7 | 42 | -5 ±6 | 105 | 110 of 130 |  |
| Kharon | legendary | Energy | 26% | 2.6 | 43 | 0 ±7 | 104 | 110 of 115 |  |
| Morwen | rare | Science | 25% | 3.0 | 43 | +2 ±6 | 108 | 112 of 136 |  |
| Cataline | rare | Energy and Food | 24% | 2.8 | 41 | +4 ±6 | 104 | 125 of 161 |  |
| Pellucid | rare | Science | 24% | 2.7 | 44 | +1 ±5 | 122 | 130 of 147 |  |
| Tarantelle | rare | Food | 23% | 2.8 | 46 | -4 ±6 | 95 | 106 of 151 |  |
| Umber | common | Prestige | 23% | 3.0 | 55 | -3 ±5 | 106 | 129 of 277 |  |
| Dusken | common | Food | 22% | 3.0 | 46 | -3 ±6 | 86 | 122 of 254 |  |
| Solenne | rare | Prestige | 22% | 2.9 | 53 | -1 ±5 | 132 | 137 of 156 |  |
| Nocturne | rare | Food and Science | 22% | 2.8 | 41 | 0 ±6 | 114 | 123 of 147 |  |
| Aurelle | rare | Prestige | 22% | 3.0 | 49 | 0 ±6 | 119 | 122 of 140 |  |
| Mirk | common | Energy | 22% | 3.2 | 44 | +1 ±6 | 74 | 118 of 273 |  |
| Mirador | legendary | Prestige | 22% | 2.8 | 50 | -1 ±6 | 111 | 117 of 128 |  |
| Cairn | rare | Food | 21% | 3.1 | 48 | +1 ±6 | 92 | 112 of 154 |  |
| Magnolia | rare | Food and Prestige | 20% | 2.7 | 46 | -1 ±6 | 104 | 109 of 125 |  |
| Cascada | rare | Food | 20% | 2.8 | 47 | -3 ±6 | 100 | 110 of 138 |  |
| Dandelle | common | Food | 19% | 3.1 | 45 | +2 ±4 | 119 | 161 of 287 |  |
| Tally | common | Prestige | 19% | 3.3 | 48 | -5 ±5 | 105 | 123 of 253 |  |
| Perenna | legendary | Energy | 19% | 2.9 | 45 | -2 ±6 | 85 | 93 of 101 |  |
| Proserpine | legendary | Prestige | 19% | 2.8 | 47 | -4 ±6 | 112 | 113 of 116 |  |
| Skadi | rare | Prestige and Science | 18% | 3.1 | 48 | -1 ±5 | 115 | 129 of 159 |  |
| Nacre | common | Prestige | 18% | 2.9 | 52 | +1 ±5 | 101 | 116 of 257 |  |
| Violane | rare | Science | 18% | 3.0 | 45 | -3 ±7 | 73 | 94 of 146 |  |
| Ravel | common | Prestige | 17% | 2.9 | 55 | -9 ±5 | 87 | 111 of 242 |  |
| Obsid | common | Energy | 17% | 3.2 | 50 | +2 ±6 | 60 | 108 of 276 |  |
| Vernelle | rare | Food and Energy | 16% | 3.1 | 48 | 0 ±6 | 85 | 105 of 129 |  |
| Tarn | common | Energy | 16% | 3.2 | 46 | -3 ±5 | 129 | 165 of 269 |  |
| Elysia | common | Food | 16% | 3.1 | 41 | 0 ±5 | 107 | 141 of 273 |  |
| Iridane | rare | Prestige and Science | 16% | 3.1 | 46 | -5 ±6 | 109 | 121 of 141 |  |
| Librane | common | Energy | 16% | 3.3 | 51 | +2 ±5 | 77 | 124 of 265 |  |
| Thalor | rare | Food and Energy | 15% | 2.9 | 42 | 0 ±6 | 104 | 114 of 142 |  |
| Fontane | common | Food | 15% | 3.1 | 47 | +5 ±5 | 92 | 141 of 277 |  |
| Victrix | rare | Prestige | 15% | 3.1 | 54 | -1 ±6 | 99 | 110 of 152 |  |
| Lucerne | rare | Prestige | 15% | 3.3 | 46 | -8 ±7 | 88 | 95 of 130 |  |
| Skerry | rare | Energy | 15% | 3.1 | 49 | -5 ±6 | 95 | 106 of 141 |  |
| Auric | common | Food | 15% | 3.2 | 52 | +2 ±5 | 102 | 140 of 284 |  |
| Lorelei | common | Prestige | 15% | 3.1 | 43 | -3 ±6 | 68 | 103 of 260 |  |
| Nephele | rare | Prestige and Food | 14% | 3.0 | 48 | -4 ±5 | 119 | 129 of 153 |  |
| Glasswing | common | Science | 14% | 3.3 | 44 | -2 ±6 | 65 | 122 of 274 |  |
| Heliodor | common | Energy | 13% | 3.3 | 50 | -4 ±5 | 83 | 127 of 272 |  |
| Marigold | common | Food | 13% | 3.4 | 51 | +1 ±5 | 92 | 140 of 265 |  |
| Halden | common | Food | 13% | 3.1 | 50 | -1 ±5 | 96 | 136 of 266 |  |
| Coralie | common | Prestige | 13% | 3.1 | 48 | -2 ±6 | 96 | 119 of 252 |  |
| Aubade | common | Science | 13% | 3.3 | 42 | -3 ±5 | 64 | 120 of 266 |  |
| Zephyrine | rare | Energy and Prestige | 13% | 3.2 | 47 | -7 ±6 | 112 | 117 of 137 |  |
| Mirage | rare | Prestige | 13% | 3.1 | 51 | -7 ±5 | 120 | 124 of 154 |  |
| Citrine | common | Prestige | 12% | 3.1 | 49 | -5 ±5 | 105 | 126 of 268 |  |
| Maw | common | Prestige | 12% | 3.2 | 49 | -2 ±6 | 90 | 107 of 253 |  |
| Saffron | common | Prestige | 12% | 3.1 | 48 | -4 ±5 | 108 | 131 of 258 |  |
| Hush | common | Science | 12% | 3.3 | 48 | -3 ±5 | 67 | 129 of 273 |  |
| Nautile | rare | Science | 12% | 3.2 | 50 | -4 ±6 | 101 | 113 of 152 |  |
| Corrin | common | Energy | 11% | 3.4 | 48 | +1 ±5 | 61 | 121 of 280 |  |
| Tansy | common | Food | 11% | 3.4 | 49 | -1 ±5 | 97 | 137 of 266 |  |
| Dewlight | common | Energy | 11% | 3.4 | 46 | 0 ±5 | 72 | 134 of 270 |  |
| Bracken | common | Food | 11% | 3.6 | 45 | -2 ±5 | 91 | 148 of 277 |  |
| Lazuline | rare | Energy | 11% | 3.5 | 53 | -4 ±5 | 73 | 113 of 156 |  |
| Halgrim | rare | Science | 10% | 3.2 | 59 | -1 ±5 | 72 | 113 of 165 |  |
| Pyrrha | rare | Energy | 10% | 3.4 | 51 | -9 ±5 | 73 | 107 of 151 |  |
| Snowmere | common | Prestige | 9% | 3.2 | 42 | -4 ±6 | 68 | 85 of 236 |  |
| Anvil | rare | Energy | 9% | 3.2 | 57 | 0 ±5 | 82 | 104 of 147 |  |
| Meloria | common | Prestige | 8% | 3.3 | 50 | -1 ±6 | 83 | 113 of 262 |  |
| Opaline | common | Energy | 8% | 3.3 | 45 | 0 ±5 | 84 | 138 of 271 |  |
| Valdris | legendary | Energy | 8% | 3.3 | 53 | -4 ±6 | 72 | 90 of 107 |  |
| Silvane | rare | Energy and Science | 8% | 3.2 | 52 | 0 ±6 | 76 | 106 of 136 |  |
| Isfell | common | Prestige | 8% | 3.3 | 53 | -4 ±6 | 64 | 84 of 246 |  |
| Olympe | rare | Prestige and Energy | 8% | 3.2 | 60 | -3 ±5 | 90 | 108 of 136 |  |
| Vigil | common | Prestige | 8% | 3.4 | 50 | -2 ±6 | 79 | 108 of 280 |  |
| Merrow | common | Food | 7% | 3.5 | 51 | +1 ±5 | 68 | 122 of 257 |  |
| Lumen | common | Prestige | 6% | 3.4 | 49 | -9 ±6 | 80 | 101 of 246 |  |
| Candela | common | Science | 6% | 3.5 | 44 | -4 ±5 | 67 | 113 of 247 |  |
| Varuna | common | Energy | 6% | 3.5 | 56 | 0 ±5 | 87 | 134 of 271 |  |
| Helion | rare | Energy and Prestige | 6% | 3.4 | 55 | -7 ±6 | 88 | 109 of 147 |  |
| Rill | common | Prestige | 5% | 3.4 | 44 | -4 ±6 | 94 | 123 of 273 |  |
| Quill | common | Science | 5% | 3.5 | 47 | -3 ±5 | 78 | 138 of 269 |  |
| Gyre | common | Energy | 4% | 3.4 | 50 | 0 ±5 | 67 | 131 of 271 |  |
| Dawnmere | common | Energy | 4% | 3.5 | 43 | -4 ±5 | 75 | 124 of 287 |  |
| Hibernia | common | Prestige | 4% | 3.3 | 54 | -3 ±5 | 80 | 106 of 259 |  |
| Embry | common | Prestige | 3% | 3.6 | 57 | -8 ±6 | 61 | 101 of 269 |  |

Fewer than 60 games stand behind each of these 40, so their numbers say little yet:

| World | Rarity | Earns | Its holder at the end won | Holder's place | Taken in year | Allowing for who took it | Games behind it | Taken in, of games it was in | |
|---|---|---|---|---|---|---|---|---|---|
| Iris | common | Food | 18% | 3.3 | 54 | +8 ±5 | 51 | 116 of 277 | too few |
| Lodestar | common | Science | 15% | 3.3 | 48 | -1 ±6 | 54 | 114 of 263 | too few |
| Frostmere | common | Food | 14% | 3.1 | 53 | +1 ±5 | 56 | 115 of 294 | too few |
| Bastion | common | Energy | 13% | 3.4 | 52 | +3 ±6 | 52 | 106 of 271 | too few |
| Pallas | common | Science | 13% | 3.5 | 56 | +2 ±6 | 32 | 120 of 271 | too few |
| Halcyon | common | Food | 13% | 3.3 | 61 | +2 ±5 | 56 | 139 of 280 | too few |
| Gloam | common | Science | 13% | 3.2 | 50 | -5 ±6 | 48 | 122 of 262 | too few |
| Damson | common | Science | 12% | 3.1 | 41 | -7 ±6 | 49 | 105 of 271 | too few |
| Threshold | common | Science | 11% | 3.3 | 49 | +3 ±6 | 46 | 103 of 265 | too few |
| Strata | common | Prestige | 11% | 3.3 | 65 | -1 ±6 | 46 | 88 of 256 | too few |
| Crevane | common | Science | 10% | 3.3 | 44 | 0 ±6 | 39 | 109 of 262 | too few |
| Floe | common | Energy | 10% | 3.3 | 49 | +2 ±6 | 49 | 114 of 267 | too few |
| Vitrine | common | Science | 10% | 3.4 | 63 | -3 ±6 | 30 | 107 of 272 | too few |
| Oriel | common | Energy | 10% | 3.5 | 56 | -4 ±6 | 21 | 97 of 255 | too few |
| Kindle | common | Food | 8% | 3.8 | 52 | -1 ±6 | 36 | 101 of 259 | too few |
| Hoar | common | Science | 8% | 3.5 | 50 | +2 ±6 | 38 | 117 of 260 | too few |
| Ferrow | common | Science | 8% | 3.4 | 51 | -3 ±7 | 13 | 81 of 254 | too few |
| Brasier | common | Prestige | 8% | 3.2 | 54 | -5 ±6 | 39 | 83 of 252 | too few |
| Solfa | common | Food | 8% | 3.4 | 49 | 0 ±6 | 53 | 102 of 236 | too few |
| Scoria | common | Prestige | 7% | 3.3 | 65 | -4 ±6 | 54 | 88 of 259 | too few |
| Calder | common | Food | 7% | 3.4 | 42 | -1 ±6 | 43 | 120 of 258 | too few |
| Pelagia | common | Science | 7% | 3.7 | 61 | -2 ±5 | 58 | 141 of 279 | too few |
| Maren | common | Energy | 7% | 3.6 | 34 | +5 ±6 | 46 | 106 of 264 | too few |
| Sirocco | common | Prestige | 7% | 3.2 | 61 | -4 ±6 | 46 | 90 of 254 | too few |
| Cenote | common | Science | 6% | 3.6 | 50 | -3 ±6 | 52 | 117 of 257 | too few |
| Marisol | common | Science | 5% | 3.4 | 52 | +1 ±6 | 55 | 103 of 250 | too few |
| Kelda | common | Energy | 5% | 4.0 | 50 | -1 ±5 | 38 | 122 of 285 | too few |
| Cindral | common | Prestige | 5% | 3.4 | 61 | -3 ±6 | 57 | 90 of 248 | too few |
| Sunder | common | Energy | 4% | 3.7 | 52 | -3 ±6 | 49 | 105 of 244 | too few |
| Lagune | common | Science | 4% | 3.5 | 52 | -2 ±6 | 51 | 109 of 276 | too few |
| Anthra | common | Energy | 4% | 3.7 | 59 | -4 ±6 | 27 | 106 of 269 | too few |
| Brimhold | common | Energy | 3% | 4.1 | 60 | -2 ±6 | 29 | 106 of 282 | too few |
| Amberley | common | Food | 3% | 3.8 | 54 | -4 ±6 | 29 | 97 of 268 | too few |
| Tephra | common | Food | 3% | 3.3 | 52 | -1 ±6 | 36 | 102 of 268 | too few |
| Hollin | common | Science | 0% | 3.7 | 58 | -1 ±5 | 52 | 110 of 258 | too few |
| Fumara | common | Energy | 0% | 4.0 | 42 | -1 ±7 | 24 | 97 of 249 | too few |
| Ashlar | common | Science | 0% | 4.1 | 66 | -2 ±7 | 13 | 92 of 287 | too few |
| Rime | common | Science | 0% | 3.4 | 51 | -3 ±7 | 20 | 90 of 246 | too few |
| Kiln | common | Science | 0% | 4.2 | 53 | -4 ±6 | 16 | 117 of 282 | too few |
| Pinea | common | Science | 0% | 4.0 | 71 | -6 ±6 | 19 | 92 of 260 | too few |

How the numbers were reached:
- **Its holder at the end won:** of the games in which some system took the world and still held it in year 90, the share that this system won, with its average place and the average year it took the world. "Games behind it" counts those games; the other column also counts games in which it was given up again.
- **Allowing for who took it:** a strong system takes more and better worlds, so the plain number flatters some. This one takes everybody who ever took the world, kept or not, and holds them against all systems that took any world at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that those who took it won 5 games in a hundred more than such systems do. It cannot allow for everything: who can pay for a legendary world has saved more.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases, a little wider where several games share a map. With 141 worlds, about 7 fall outside their margin by luck. A world is marked "too few" below 60 games.
## Fierce, Large map

### What each resource is worth

From 400 games on 400 maps (numbers 1 to 400), rules number 4. The games are played by the computer players, the four rivals with the bonus of Fierce, so this is what a resource is worth to them. A fifth is even.

| Worlds held that earn it | Year | Systems with none or one win | With two or three | With four or more | Goes together with winning | Sure |
|---|---|---|---|---|---|---|
| Energy | 30 | 22% (989) | 19% (851) | 18% (160) | -0.05 ±0.05 | no |
| Energy | 60 | 23% (871) | 18% (927) | 15% (202) | -0.08 ±0.05 | yes |
| Food | 30 | 15% (1032) | 25% (865) | 35% (103) | +0.17 ±0.05 | yes |
| Food | 60 | 15% (935) | 21% (700) | 31% (365) | +0.17 ±0.05 | yes |
| Science | 30 | 17% (990) | 22% (886) | 24% (124) | +0.07 ±0.04 | yes |
| Science | 60 | 17% (1011) | 24% (859) | 18% (130) | +0.06 ±0.04 | yes |
| Prestige | 30 | 23% (1428) | 14% (542) | 3% (30) | -0.13 ±0.05 | yes |
| Prestige | 60 | 25% (974) | 17% (778) | 11% (248) | -0.13 ±0.05 | yes |

| Earned a year, all four taken together | Year | The winner earned | The others | Ten more a year goes with | The usual gap | That gap goes with | Sure |
|---|---|---|---|---|---|---|---|
| Energy | 30 | 56 | 53 | +0.1 ±0.6 points | 30 | 0 ±2 points | no |
| Energy | 60 | 167 | 147 | +0.1 ±0.2 points | 113 | +1 ±2 points | no |
| Food | 30 | 77 | 61 | +1.6 ±0.5 points | 40 | +7 ±2 points | yes |
| Food | 60 | 210 | 157 | +0.4 ±0.1 points | 128 | +6 ±2 points | yes |
| Science | 30 | 67 | 60 | +0.9 ±0.4 points | 45 | +4 ±2 points | yes |
| Science | 60 | 172 | 153 | +0.2 ±0.1 points | 101 | +2 ±2 points | yes |
| Prestige | 30 | 29 | 34 | -0.9 ±0.8 points | 25 | -2 ±2 points | yes |
| Prestige | 60 | 123 | 136 | -0.3 ±0.2 points | 98 | -3 ±2 points | yes |

How the numbers were reached:
- **Worlds held:** how many worlds earning the resource a system had on its rings, awake or not, counted at the start of the year; in brackets how many systems that was. "Goes together with winning" compares the five systems of the same game: 0 is no link at all, +1 would mean that whoever holds most always wins.
- **Earned a year:** what planets, capital and technologies bring in, with every planet awake. Fights, comets and wrecks are left out, and so is the bonus a rival gets from the difficulty, so its extra earnings are not read as worth.
- **Ten more a year:** how many points of chance out of a hundred go with ten more of it, while the other three stay as they are, comparing only systems of the same game. Ten is much in year 30 and little in year 60, so "the usual gap" says how far apart the systems of one game typically are, and what that much more goes with. Prestige is the score itself, so part of its number is no surprise.
- **Sure:** the margin (±) is where 95 of 100 redraws of the maps fall; "no" means that the number could be nothing but chance. Going together is not the same as causing: a system that is winning also has the Energy for more worlds.

### What each planet is worth

From 400 games, counted from run to run since rules number 4. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even, and a world a system begins the game with is not counted as taken.

| Rarity | Its holder at the end won | Allowing for who took it | Worlds held at the end, all games |
|---|---|---|---|
| The Heart | 75% | +25 ±4 | 395 |
| Legendary | 28% | +2 ±1 | 3061 |
| Rare | 17% | -1 ±1 | 4478 |
| Common | 12% | -1 ±1 | 3673 |

| World | Rarity | Earns | Its holder at the end won | Holder's place | Taken in year | Allowing for who took it | Games behind it | Taken in, of games it was in | |
|---|---|---|---|---|---|---|---|---|---|
| Cynosure | the Heart | Energy and Food and Science and Prestige | 75% | 1.4 | 66 | +25 ±4 | 395 | 399 of 400 |  |
| Hestia | legendary | Food | 39% | 2.3 | 54 | +8 ±6 | 151 | 156 of 175 |  |
| Ondine | legendary | Food | 37% | 2.4 | 51 | +6 ±6 | 155 | 159 of 194 |  |
| Nocturne | rare | Food and Science | 37% | 2.4 | 40 | +11 ±5 | 156 | 181 of 252 |  |
| Hollowell | common | Food | 35% | 2.6 | 45 | +12 ±6 | 79 | 122 of 235 |  |
| Orpheon | legendary | Science | 34% | 2.6 | 49 | +9 ±6 | 122 | 129 of 173 |  |
| Nivane | legendary | Food | 34% | 2.5 | 49 | +8 ±5 | 149 | 156 of 195 |  |
| Isolde | legendary | Science | 33% | 2.6 | 51 | +8 ±5 | 156 | 164 of 189 |  |
| Aurelune | legendary | Prestige and Food | 32% | 2.5 | 53 | +7 ±5 | 171 | 172 of 195 |  |
| Morrow | legendary | Science | 30% | 2.5 | 52 | -1 ±5 | 171 | 174 of 203 |  |
| Celestine | legendary | Prestige and Food | 30% | 2.6 | 50 | +6 ±5 | 163 | 167 of 181 |  |
| Verdane | common | Food | 30% | 2.8 | 43 | +4 ±7 | 60 | 106 of 220 |  |
| Tenebra | rare | Science | 30% | 2.8 | 42 | +6 ±5 | 214 | 219 of 250 |  |
| Calypso | legendary | Food and Prestige | 30% | 2.6 | 52 | +1 ±6 | 151 | 157 of 188 |  |
| Phaedra | legendary | Food | 30% | 2.6 | 51 | +1 ±6 | 148 | 154 of 195 |  |
| Corvane | legendary | Science | 29% | 2.7 | 55 | -4 ±5 | 192 | 195 of 203 |  |
| Gemina | legendary | Energy and Science | 28% | 2.4 | 52 | +2 ±5 | 162 | 165 of 181 |  |
| Thetis | legendary | Science | 28% | 2.7 | 52 | +5 ±6 | 122 | 136 of 184 |  |
| Nereid | legendary | Prestige | 26% | 2.6 | 51 | +2 ±5 | 189 | 190 of 205 |  |
| Chiara | rare | Prestige | 25% | 2.8 | 45 | +2 ±5 | 195 | 200 of 245 |  |
| Morwen | rare | Science | 24% | 2.8 | 38 | +2 ±6 | 151 | 162 of 242 |  |
| Tarantelle | rare | Food | 22% | 3.0 | 45 | -2 ±5 | 129 | 153 of 244 |  |
| Bellona | rare | Energy | 22% | 3.0 | 41 | +1 ±5 | 147 | 163 of 234 |  |
| Kharon | legendary | Energy | 22% | 2.8 | 56 | -6 ±5 | 139 | 151 of 189 |  |
| Tally | common | Prestige | 21% | 3.0 | 54 | -3 ±6 | 81 | 103 of 236 |  |
| Proserpine | legendary | Prestige | 21% | 2.8 | 54 | -2 ±5 | 150 | 158 of 199 |  |
| Argent | legendary | Energy | 21% | 3.1 | 51 | -1 ±6 | 126 | 137 of 196 |  |
| Eldrane | legendary | Energy | 20% | 2.7 | 56 | +2 ±6 | 98 | 116 of 178 |  |
| Mirage | rare | Prestige | 20% | 2.9 | 50 | 0 ±5 | 147 | 164 of 237 |  |
| Umbriel | rare | Energy | 20% | 3.1 | 42 | -3 ±6 | 140 | 156 of 232 |  |
| Pellucid | rare | Science | 20% | 3.1 | 42 | -1 ±5 | 161 | 174 of 232 |  |
| Aurelle | rare | Prestige | 20% | 3.1 | 42 | -1 ±5 | 182 | 193 of 252 |  |
| Perenna | legendary | Energy | 19% | 2.9 | 52 | 0 ±6 | 113 | 135 of 203 |  |
| Mirador | legendary | Prestige | 19% | 3.1 | 54 | -3 ±5 | 149 | 156 of 198 |  |
| Cascada | rare | Food | 19% | 3.0 | 43 | +1 ±5 | 145 | 176 of 247 |  |
| Cairn | rare | Food | 19% | 3.0 | 40 | +1 ±5 | 110 | 143 of 236 |  |
| Vernelle | rare | Food and Energy | 19% | 3.0 | 42 | +7 ±5 | 127 | 169 of 237 |  |
| Cypress | common | Food | 19% | 3.1 | 49 | +3 ±7 | 64 | 99 of 221 |  |
| Skerry | rare | Energy | 18% | 3.1 | 45 | +2 ±5 | 125 | 156 of 248 |  |
| Tansy | common | Food | 18% | 3.0 | 51 | +2 ±6 | 71 | 121 of 239 |  |
| Auric | common | Food | 18% | 3.1 | 49 | +2 ±6 | 67 | 110 of 239 |  |
| Coralie | common | Prestige | 18% | 3.4 | 49 | -4 ±6 | 73 | 95 of 212 |  |
| Dandelle | common | Food | 17% | 3.3 | 53 | +2 ±5 | 92 | 129 of 235 |  |
| Thalor | rare | Food and Energy | 17% | 2.9 | 38 | -1 ±5 | 140 | 166 of 236 |  |
| Elysia | common | Food | 16% | 3.3 | 50 | 0 ±6 | 67 | 109 of 234 |  |
| Violane | rare | Science | 16% | 3.0 | 45 | -4 ±5 | 98 | 135 of 240 |  |
| Magnolia | rare | Food and Prestige | 16% | 3.2 | 41 | -5 ±5 | 160 | 174 of 236 |  |
| Nephele | rare | Prestige and Food | 16% | 3.0 | 44 | -2 ±5 | 176 | 192 of 247 |  |
| Solenne | rare | Prestige | 15% | 3.1 | 48 | -3 ±5 | 144 | 159 of 230 |  |
| Cataline | rare | Energy and Food | 14% | 3.0 | 45 | +1 ±5 | 121 | 156 of 235 |  |
| Zephyrine | rare | Energy and Prestige | 13% | 3.1 | 44 | -2 ±5 | 164 | 177 of 239 |  |
| Olympe | rare | Prestige and Energy | 13% | 3.2 | 52 | -1 ±4 | 130 | 186 of 259 |  |
| Citrine | common | Prestige | 12% | 3.1 | 53 | -4 ±6 | 74 | 98 of 225 |  |
| Lucerne | rare | Prestige | 12% | 3.3 | 48 | -8 ±6 | 133 | 146 of 234 |  |
| Nautile | rare | Science | 12% | 3.3 | 42 | 0 ±5 | 137 | 173 of 249 |  |
| Librane | common | Energy | 12% | 3.6 | 52 | +2 ±6 | 60 | 97 of 257 |  |
| Tarn | common | Energy | 11% | 3.3 | 56 | -1 ±5 | 90 | 132 of 233 |  |
| Skadi | rare | Prestige and Science | 11% | 3.2 | 46 | -1 ±5 | 138 | 179 of 248 |  |
| Saffron | common | Prestige | 11% | 3.2 | 47 | -3 ±7 | 74 | 97 of 212 |  |
| Lazuline | rare | Energy | 11% | 3.4 | 46 | -2 ±6 | 75 | 134 of 245 |  |
| Nacre | common | Prestige | 10% | 3.2 | 49 | +1 ±6 | 87 | 117 of 221 |  |
| Anvil | rare | Energy | 10% | 3.5 | 51 | -2 ±5 | 80 | 141 of 249 |  |
| Halgrim | rare | Science | 9% | 3.6 | 46 | 0 ±5 | 85 | 142 of 238 |  |
| Silvane | rare | Energy and Science | 9% | 3.3 | 49 | +1 ±5 | 88 | 141 of 245 |  |
| Victrix | rare | Prestige | 8% | 3.4 | 48 | -4 ±5 | 145 | 171 of 264 |  |
| Pyrrha | rare | Energy | 8% | 3.4 | 51 | -7 ±5 | 85 | 131 of 248 |  |
| Iridane | rare | Prestige and Science | 8% | 3.2 | 47 | -7 ±5 | 133 | 163 of 228 |  |
| Valdris | legendary | Energy | 7% | 3.3 | 54 | -6 ±6 | 84 | 105 of 176 |  |
| Rill | common | Prestige | 6% | 3.4 | 46 | -5 ±7 | 64 | 93 of 228 |  |
| Maw | common | Prestige | 6% | 3.3 | 49 | -8 ±7 | 64 | 92 of 242 |  |
| Helion | rare | Energy and Prestige | 3% | 3.4 | 53 | -10 ±5 | 117 | 168 of 242 |  |
| Opaline | common | Energy | 3% | 3.8 | 54 | -3 ±5 | 61 | 120 of 248 |  |

Fewer than 60 games stand behind each of these 69, so their numbers say little yet:

| World | Rarity | Earns | Its holder at the end won | Holder's place | Taken in year | Allowing for who took it | Games behind it | Taken in, of games it was in | |
|---|---|---|---|---|---|---|---|---|---|
| Tephra | common | Food | 27% | 2.9 | 59 | +2 ±7 | 30 | 96 of 221 | too few |
| Dusken | common | Food | 26% | 2.9 | 34 | +2 ±7 | 47 | 86 of 218 | too few |
| Umber | common | Prestige | 22% | 2.8 | 47 | -4 ±7 | 58 | 78 of 226 | too few |
| Halcyon | common | Food | 22% | 3.1 | 53 | +4 ±6 | 54 | 105 of 255 | too few |
| Candela | common | Science | 22% | 2.9 | 58 | +2 ±7 | 37 | 89 of 222 | too few |
| Marigold | common | Food | 21% | 2.8 | 46 | +4 ±6 | 57 | 101 of 227 | too few |
| Hush | common | Science | 21% | 2.9 | 50 | +3 ±7 | 34 | 84 of 242 | too few |
| Mirk | common | Energy | 19% | 3.3 | 46 | -3 ±8 | 37 | 77 of 247 | too few |
| Glasswing | common | Science | 18% | 3.2 | 49 | +1 ±6 | 45 | 102 of 238 | too few |
| Gloam | common | Science | 18% | 3.1 | 52 | +6 ±7 | 34 | 89 of 229 | too few |
| Ravel | common | Prestige | 17% | 3.0 | 58 | -7 ±7 | 47 | 68 of 208 | too few |
| Lodestar | common | Science | 17% | 3.6 | 49 | +8 ±8 | 24 | 78 of 218 | too few |
| Kindle | common | Food | 17% | 3.4 | 46 | +5 ±8 | 18 | 72 of 217 | too few |
| Pinea | common | Science | 17% | 3.3 | 75 | +3 ±7 | 6 | 82 of 246 | too few |
| Damson | common | Science | 16% | 3.4 | 41 | -7 ±7 | 31 | 87 of 223 | too few |
| Merrow | common | Food | 14% | 3.2 | 57 | +1 ±6 | 43 | 89 of 216 | too few |
| Halden | common | Food | 14% | 3.2 | 48 | +5 ±6 | 58 | 111 of 233 | too few |
| Obsid | common | Energy | 14% | 3.3 | 52 | -4 ±6 | 51 | 102 of 249 | too few |
| Bracken | common | Food | 14% | 3.5 | 52 | +1 ±7 | 44 | 79 of 239 | too few |
| Iris | common | Food | 14% | 3.1 | 58 | 0 ±6 | 37 | 107 of 256 | too few |
| Oriel | common | Energy | 13% | 3.6 | 35 | +4 ±7 | 15 | 81 of 231 | too few |
| Floe | common | Energy | 13% | 3.6 | 44 | 0 ±7 | 23 | 87 of 241 | too few |
| Frostmere | common | Food | 13% | 3.3 | 49 | -3 ±6 | 40 | 95 of 250 | too few |
| Bastion | common | Energy | 12% | 3.2 | 48 | -8 ±6 | 59 | 116 of 261 | too few |
| Dewlight | common | Energy | 11% | 3.4 | 58 | -2 ±6 | 56 | 102 of 239 | too few |
| Brasier | common | Prestige | 11% | 3.2 | 60 | -4 ±8 | 28 | 63 of 215 | too few |
| Threshold | common | Science | 11% | 3.8 | 45 | -2 ±6 | 38 | 105 of 246 | too few |
| Hollin | common | Science | 10% | 3.6 | 65 | -4 ±6 | 31 | 93 of 247 | too few |
| Heliodor | common | Energy | 9% | 3.4 | 58 | +2 ±6 | 53 | 104 of 241 | too few |
| Hoar | common | Science | 8% | 3.5 | 49 | +2 ±7 | 24 | 92 of 236 | too few |
| Dawnmere | common | Energy | 8% | 3.5 | 53 | -4 ±6 | 48 | 104 of 235 | too few |
| Kiln | common | Science | 8% | 4.3 | 61 | -5 ±7 | 12 | 81 of 230 | too few |
| Scoria | common | Prestige | 8% | 3.5 | 55 | -5 ±7 | 37 | 65 of 237 | too few |
| Sirocco | common | Prestige | 8% | 3.4 | 57 | -1 ±7 | 26 | 59 of 219 | too few |
| Snowmere | common | Prestige | 7% | 3.5 | 45 | -5 ±7 | 42 | 65 of 214 | too few |
| Sunder | common | Energy | 7% | 3.8 | 51 | +3 ±6 | 43 | 93 of 232 | too few |
| Gyre | common | Energy | 7% | 3.8 | 54 | -4 ±6 | 46 | 97 of 215 | too few |
| Calder | common | Food | 6% | 3.3 | 47 | -2 ±6 | 31 | 101 of 229 | too few |
| Lumen | common | Prestige | 6% | 3.4 | 46 | -8 ±7 | 47 | 72 of 211 | too few |
| Corrin | common | Energy | 6% | 3.6 | 50 | -4 ±7 | 32 | 83 of 214 | too few |
| Isfell | common | Prestige | 6% | 3.3 | 51 | -7 ±7 | 49 | 79 of 222 | too few |
| Vigil | common | Prestige | 6% | 3.1 | 58 | -6 ±7 | 35 | 68 of 214 | too few |
| Strata | common | Prestige | 6% | 3.5 | 60 | -6 ±6 | 35 | 72 of 222 | too few |
| Varuna | common | Energy | 6% | 3.6 | 50 | +1 ±6 | 54 | 100 of 237 | too few |
| Vitrine | common | Science | 6% | 3.3 | 54 | -7 ±8 | 18 | 73 of 233 | too few |
| Lorelei | common | Prestige | 5% | 3.4 | 46 | -4 ±6 | 55 | 85 of 223 | too few |
| Fontane | common | Food | 5% | 3.5 | 55 | +2 ±6 | 56 | 109 of 236 | too few |
| Solfa | common | Food | 5% | 3.8 | 53 | -3 ±6 | 56 | 104 of 219 | too few |
| Marisol | common | Science | 5% | 3.6 | 42 | -4 ±7 | 40 | 93 of 236 | too few |
| Aubade | common | Science | 5% | 3.5 | 55 | 0 ±6 | 42 | 91 of 223 | too few |
| Quill | common | Science | 5% | 3.8 | 45 | -3 ±7 | 44 | 82 of 234 | too few |
| Amberley | common | Food | 4% | 3.5 | 61 | -1 ±7 | 24 | 94 of 241 | too few |
| Lagune | common | Science | 4% | 3.8 | 65 | +4 ±6 | 25 | 88 of 234 | too few |
| Cenote | common | Science | 3% | 4.0 | 52 | +3 ±6 | 31 | 94 of 239 | too few |
| Pelagia | common | Science | 3% | 4.1 | 47 | -4 ±6 | 33 | 104 of 260 | too few |
| Hibernia | common | Prestige | 3% | 3.5 | 44 | -7 ±8 | 38 | 65 of 214 | too few |
| Pallas | common | Science | 0% | 3.7 | 51 | +3 ±8 | 13 | 69 of 241 | too few |
| Crevane | common | Science | 0% | 3.4 | 57 | +1 ±7 | 19 | 100 of 251 | too few |
| Anthra | common | Energy | 0% | 3.0 | 55 | -1 ±8 | 12 | 81 of 230 | too few |
| Ashlar | common | Science | 0% | 3.5 | 71 | -1 ±7 | 8 | 86 of 264 | too few |
| Maren | common | Energy | 0% | 3.9 | 53 | -2 ±6 | 33 | 104 of 240 | too few |
| Rime | common | Science | 0% | 3.8 | 49 | -2 ±8 | 12 | 77 of 220 | too few |
| Fumara | common | Energy | 0% | 3.9 | 66 | -3 ±7 | 16 | 87 of 230 | too few |
| Brimhold | common | Energy | 0% | 3.5 | 65 | -3 ±7 | 17 | 81 of 262 | too few |
| Ferrow | common | Science | 0% | 3.9 | 70 | -5 ±7 | 16 | 82 of 248 | too few |
| Kelda | common | Energy | 0% | 3.5 | 60 | -7 ±7 | 24 | 87 of 239 | too few |
| Meloria | common | Prestige | 0% | 3.3 | 43 | -8 ±7 | 50 | 77 of 226 | too few |
| Embry | common | Prestige | 0% | 3.4 | 55 | -10 ±7 | 34 | 74 of 224 | too few |
| Cindral | common | Prestige | 0% | 3.8 | 51 | -15 ±7 | 33 | 72 of 228 | too few |

How the numbers were reached:
- **Its holder at the end won:** of the games in which some system took the world and still held it in year 90, the share that this system won, with its average place and the average year it took the world. "Games behind it" counts those games; the other column also counts games in which it was given up again.
- **Allowing for who took it:** a strong system takes more and better worlds, so the plain number flatters some. This one takes everybody who ever took the world, kept or not, and holds them against all systems that took any world at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that those who took it won 5 games in a hundred more than such systems do. It cannot allow for everything: who can pay for a legendary world has saved more.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases, a little wider where several games share a map. With 141 worlds, about 7 fall outside their margin by luck. A world is marked "too few" below 60 games.
