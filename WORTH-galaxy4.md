# What each resource, planet, technology and calling of the capital is worth, by difficulty

Made every night on GitHub's machines (`.github/workflows/nightly.yml`), or by `npm run galaxy4-sim -- --foes=fierce --kinds=std --n=200` (and with `--size=large`): the first player thinks like the rivals but has no bonus. The same between equals: `BALANCE-galaxy4.md`.

## Fierce, Standard map

### What each resource is worth

From 400 games on 80 maps (numbers 1 to 80), rules number 13. The games are played by the computer players, the four rivals with the bonus of Fierce, so this is what a resource is worth to them. A fifth is even.

| Worlds held that earn it | Year | Systems with none or one win | With two or three | With four or more | Goes together with winning | Sure |
|---|---|---|---|---|---|---|
| Energy | 30 | 21% (1091) | 19% (788) | 22% (121) | -0.01 ±0.07 | no |
| Energy | 60 | 20% (978) | 21% (864) | 17% (158) | -0.03 ±0.07 | no |
| Food | 30 | 15% (1010) | 23% (858) | 37% (132) | +0.18 ±0.06 | yes |
| Food | 60 | 15% (901) | 21% (762) | 31% (337) | +0.16 ±0.05 | yes |
| Science | 30 | 20% (1066) | 21% (834) | 16% (100) | -0.01 ±0.05 | no |
| Science | 60 | 20% (1024) | 20% (842) | 15% (134) | -0.03 ±0.05 | no |
| Prestige | 30 | 21% (1515) | 18% (468) | 6% (17, too few) | -0.04 ±0.05 | no |
| Prestige | 60 | 21% (1096) | 20% (726) | 13% (178) | -0.05 ±0.05 | no |

| Earned a year, all four taken together | Year | The winner earned | The others | Ten more a year goes with | The usual gap | That gap goes with | Sure |
|---|---|---|---|---|---|---|---|
| Energy | 30 | 69 | 63 | +0.5 ±0.7 points | 33 | +2 ±2 points | no |
| Energy | 60 | 284 | 236 | +0.2 ±0.1 points | 152 | +4 ±2 points | yes |
| Food | 30 | 90 | 70 | +1.3 ±0.4 points | 46 | +6 ±2 points | yes |
| Food | 60 | 308 | 232 | +0.3 ±0.1 points | 181 | +5 ±2 points | yes |
| Science | 30 | 86 | 87 | 0.0 ±0.4 points | 48 | 0 ±2 points | no |
| Science | 60 | 241 | 234 | -0.1 ±0.1 points | 123 | -1 ±2 points | no |
| Prestige | 30 | 49 | 49 | +0.1 ±0.8 points | 27 | 0 ±2 points | no |
| Prestige | 60 | 235 | 220 | 0.0 ±0.2 points | 122 | 0 ±2 points | no |

How the numbers were reached:
- **Worlds held:** how many worlds earning the resource a system had on its rings, awake or not, counted at the start of the year; in brackets how many systems that was. "Goes together with winning" compares the five systems of the same game: 0 is no link at all, +1 would mean that whoever holds most always wins.
- **Earned a year:** what planets, capital and technologies bring in, with every planet awake. Fights, comets and wrecks are left out, and so is the bonus a rival gets from the difficulty, so its extra earnings are not read as worth.
- **Ten more a year:** how many points of chance out of a hundred go with ten more of it, while the other three stay as they are, comparing only systems of the same game. Ten is much in year 30 and little in year 60, so "the usual gap" says how far apart the systems of one game typically are, and what that much more goes with. Prestige is the score itself, so part of its number is no surprise.
- **Sure:** the margin (±) is where 95 of 100 redraws of the maps fall; "no" means that the number could be nothing but chance. Going together is not the same as causing: a system that is winning also has the Energy for more worlds.

### What each planet is worth

From 400 games, counted from run to run since rules number 13. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even, and a world a system begins the game with is not counted as taken.

| Rarity | Its holder at the end won | Allowing for who took it | Worlds held at the end, all games |
|---|---|---|---|
| The Heart | 72% | +22 ±5 | 398 |
| Legendary | 27% | +2 ±1 | 3099 |
| Rare | 19% | -1 ±1 | 3217 |
| Common | 12% | -1 ±1 | 4673 |

| World | Rarity | Earns | Its holder at the end won | Holder's place | Taken in year | Allowing for who took it | Games behind it | Taken in, of games it was in | |
|---|---|---|---|---|---|---|---|---|---|
| Cynosure | the Heart | Energy and Food and Science and Prestige | 72% | 1.5 | 66 | +22 ±5 | 398 | 399 of 400 |  |
| Kharon | legendary | Energy | 37% | 2.4 | 51 | +8 ±7 | 123 | 127 of 134 |  |
| Gemina | legendary | Energy and Science | 37% | 2.3 | 49 | +9 ±7 | 147 | 149 of 158 |  |
| Nereid | legendary | Prestige | 36% | 2.4 | 48 | +7 ±7 | 154 | 155 of 160 |  |
| Hestia | legendary | Food | 35% | 2.4 | 48 | +5 ±6 | 210 | 217 of 229 |  |
| Phaedra | legendary | Food | 34% | 2.5 | 52 | +3 ±8 | 121 | 123 of 141 |  |
| Celestine | legendary | Prestige and Food | 34% | 2.5 | 56 | +7 ±6 | 181 | 181 of 204 |  |
| Ondine | legendary | Food | 33% | 2.4 | 48 | +4 ±7 | 142 | 142 of 145 |  |
| Tenebra | rare | Science | 33% | 2.5 | 41 | +5 ±7 | 134 | 143 of 154 |  |
| Aurelune | legendary | Prestige and Food | 30% | 2.5 | 53 | +4 ±6 | 164 | 164 of 179 |  |
| Corvane | legendary | Science | 29% | 2.7 | 45 | +1 ±6 | 206 | 210 of 218 |  |
| Dandelle | common | Food | 28% | 2.7 | 44 | +8 ±7 | 82 | 121 of 249 |  |
| Cascada | rare | Food | 28% | 2.8 | 42 | +5 ±6 | 178 | 196 of 230 |  |
| Isolde | legendary | Science | 27% | 2.8 | 46 | +2 ±6 | 186 | 193 of 208 |  |
| Calypso | legendary | Food and Prestige | 27% | 2.6 | 50 | +5 ±5 | 196 | 215 of 248 |  |
| Marigold | common | Food | 27% | 3.0 | 46 | +11 ±7 | 63 | 111 of 220 |  |
| Tarn | common | Energy | 27% | 2.9 | 44 | +3 ±6 | 124 | 153 of 272 |  |
| Vernelle | rare | Food and Energy | 26% | 2.8 | 37 | +8 ±7 | 117 | 126 of 149 |  |
| Thalor | rare | Food and Energy | 26% | 2.6 | 36 | +8 ±7 | 110 | 122 of 146 |  |
| Mirage | rare | Prestige | 26% | 2.8 | 50 | +4 ±9 | 69 | 75 of 110 |  |
| Cairn | rare | Food | 26% | 2.8 | 52 | +3 ±8 | 97 | 105 of 144 |  |
| Nivane | legendary | Food | 25% | 2.8 | 49 | +2 ±6 | 188 | 194 of 197 |  |
| Chiara | rare | Prestige | 23% | 2.9 | 42 | +3 ±9 | 81 | 84 of 120 |  |
| Proserpine | legendary | Prestige | 23% | 2.8 | 56 | -2 ±6 | 146 | 158 of 174 |  |
| Mirador | legendary | Prestige | 23% | 2.7 | 53 | -2 ±7 | 117 | 120 of 133 |  |
| Anvil | rare | Energy | 22% | 3.0 | 45 | +3 ±6 | 119 | 138 of 174 |  |
| Skadi | rare | Prestige and Science | 21% | 3.1 | 46 | +3 ±8 | 75 | 88 of 140 |  |
| Umbriel | rare | Energy | 21% | 2.9 | 41 | 0 ±8 | 71 | 89 of 128 |  |
| Magnolia | rare | Food and Prestige | 21% | 2.8 | 38 | -2 ±8 | 100 | 108 of 132 |  |
| Thetis | legendary | Science | 21% | 2.6 | 47 | -2 ±8 | 107 | 119 of 140 |  |
| Bellona | rare | Energy | 20% | 2.7 | 48 | +1 ±8 | 83 | 87 of 114 |  |
| Lucerne | rare | Prestige | 20% | 2.9 | 46 | -2 ±8 | 93 | 101 of 130 |  |
| Nephele | rare | Prestige and Food | 20% | 2.9 | 37 | 0 ±8 | 98 | 105 of 132 |  |
| Elysia | common | Food | 20% | 3.2 | 41 | +2 ±7 | 85 | 135 of 297 |  |
| Orpheon | legendary | Science | 20% | 2.9 | 47 | -1 ±7 | 137 | 151 of 177 |  |
| Valdris | legendary | Energy | 19% | 3.0 | 60 | +1 ±7 | 119 | 127 of 143 |  |
| Eldrane | legendary | Energy | 19% | 2.7 | 53 | -4 ±7 | 119 | 123 of 140 |  |
| Amberley | common | Food | 19% | 3.1 | 53 | -1 ±7 | 64 | 121 of 268 |  |
| Helion | rare | Energy and Prestige | 19% | 3.1 | 45 | +1 ±6 | 102 | 130 of 174 |  |
| Nocturne | rare | Food and Science | 18% | 2.9 | 41 | -1 ±7 | 92 | 121 of 141 |  |
| Victrix | rare | Prestige | 18% | 3.1 | 47 | +2 ±7 | 104 | 123 of 158 |  |
| Aurelle | rare | Prestige | 18% | 3.0 | 47 | -4 ±7 | 144 | 151 of 179 |  |
| Iridane | rare | Prestige and Science | 18% | 2.9 | 47 | -3 ±6 | 123 | 135 of 180 |  |
| Iris | common | Food | 18% | 3.2 | 39 | +2 ±6 | 73 | 146 of 280 |  |
| Auric | common | Food | 18% | 3.1 | 36 | 0 ±7 | 73 | 124 of 263 |  |
| Morrow | legendary | Science | 17% | 2.9 | 55 | 0 ±7 | 103 | 117 of 149 |  |
| Argent | legendary | Energy | 17% | 2.9 | 50 | -9 ±8 | 110 | 116 of 129 |  |
| Aubade | common | Science | 17% | 3.4 | 26 | +4 ±7 | 70 | 119 of 309 |  |
| Meloria | common | Prestige | 17% | 3.2 | 42 | -3 ±7 | 65 | 100 of 282 |  |
| Tephra | common | Food | 16% | 3.2 | 54 | 0 ±7 | 61 | 101 of 260 |  |
| Perenna | legendary | Energy | 16% | 2.9 | 60 | -1 ±7 | 123 | 139 of 168 |  |
| Tansy | common | Food | 16% | 3.4 | 46 | 0 ±7 | 74 | 121 of 255 |  |
| Olympe | rare | Prestige and Energy | 16% | 3.0 | 45 | -3 ±9 | 63 | 70 of 95 |  |
| Solenne | rare | Prestige | 16% | 3.1 | 41 | -4 ±9 | 64 | 68 of 80 |  |
| Kindle | common | Food | 15% | 3.1 | 44 | +6 ±6 | 65 | 160 of 279 |  |
| Cataline | rare | Energy and Food | 15% | 3.1 | 39 | -1 ±7 | 115 | 136 of 171 |  |
| Zephyrine | rare | Energy and Prestige | 15% | 3.0 | 48 | -4 ±7 | 109 | 116 of 158 |  |
| Skerry | rare | Energy | 15% | 3.3 | 42 | -5 ±7 | 110 | 134 of 174 |  |
| Nautile | rare | Science | 14% | 3.2 | 47 | -2 ±7 | 83 | 116 of 159 |  |
| Cindral | common | Prestige | 14% | 3.1 | 44 | -4 ±7 | 84 | 123 of 310 |  |
| Glasswing | common | Science | 14% | 3.4 | 41 | +1 ±7 | 72 | 136 of 269 |  |
| Silvane | rare | Energy and Science | 14% | 3.3 | 51 | -2 ±7 | 94 | 119 of 149 |  |
| Saffron | common | Prestige | 14% | 3.3 | 39 | -2 ±8 | 81 | 103 of 217 |  |
| Ravel | common | Prestige | 13% | 3.4 | 43 | 0 ±8 | 60 | 89 of 237 |  |
| Scoria | common | Prestige | 13% | 3.4 | 49 | -3 ±7 | 68 | 106 of 239 |  |
| Coralie | common | Prestige | 13% | 3.2 | 59 | -1 ±7 | 78 | 89 of 263 |  |
| Citrine | common | Prestige | 13% | 3.4 | 46 | -3 ±6 | 125 | 152 of 305 |  |
| Nacre | common | Prestige | 13% | 3.2 | 46 | -1 ±7 | 86 | 109 of 261 |  |
| Morwen | rare | Science | 13% | 3.4 | 45 | -6 ±8 | 71 | 83 of 120 |  |
| Hollowell | common | Food | 13% | 3.1 | 45 | 0 ±6 | 79 | 138 of 292 |  |
| Calder | common | Food | 13% | 3.1 | 50 | 0 ±6 | 88 | 148 of 292 |  |
| Tarantelle | rare | Food | 12% | 3.3 | 48 | -6 ±7 | 89 | 114 of 150 |  |
| Halgrim | rare | Science | 11% | 3.3 | 52 | -6 ±7 | 96 | 122 of 183 |  |
| Hibernia | common | Prestige | 11% | 3.3 | 43 | -1 ±7 | 71 | 97 of 264 |  |
| Snowmere | common | Prestige | 11% | 3.6 | 43 | -3 ±7 | 83 | 117 of 276 |  |
| Sirocco | common | Prestige | 11% | 3.5 | 47 | +4 ±8 | 66 | 96 of 248 |  |
| Pyrrha | rare | Energy | 10% | 3.1 | 46 | -3 ±7 | 86 | 101 of 126 |  |
| Rill | common | Prestige | 10% | 3.2 | 45 | -9 ±7 | 68 | 110 of 285 |  |
| Pellucid | rare | Science | 10% | 3.4 | 43 | -5 ±6 | 131 | 144 of 172 |  |
| Dewlight | common | Energy | 10% | 3.3 | 42 | +1 ±6 | 71 | 139 of 255 |  |
| Strata | common | Prestige | 10% | 3.4 | 38 | -5 ±7 | 71 | 107 of 266 |  |
| Embry | common | Prestige | 8% | 3.4 | 46 | -3 ±6 | 84 | 121 of 270 |  |
| Tally | common | Prestige | 6% | 3.5 | 44 | -4 ±7 | 70 | 108 of 257 |  |
| Lumen | common | Prestige | 5% | 3.6 | 42 | -5 ±8 | 65 | 91 of 244 |  |
| Lorelei | common | Prestige | 3% | 3.8 | 61 | -7 ±7 | 60 | 84 of 274 |  |
| Quill | common | Science | 3% | 3.7 | 43 | -1 ±7 | 66 | 129 of 253 |  |

Fewer than 60 games stand behind each of these 56, so their numbers say little yet:

| World | Rarity | Earns | Its holder at the end won | Holder's place | Taken in year | Allowing for who took it | Games behind it | Taken in, of games it was in | |
|---|---|---|---|---|---|---|---|---|---|
| Sunder | common | Energy | 25% | 3.3 | 38 | -2 ±9 | 28 | 84 of 240 | too few |
| Halcyon | common | Food | 23% | 2.9 | 36 | +10 ±8 | 53 | 97 of 278 | too few |
| Halden | common | Food | 21% | 3.3 | 44 | +1 ±7 | 53 | 129 of 297 | too few |
| Frostmere | common | Food | 20% | 3.1 | 42 | +5 ±7 | 56 | 108 of 266 | too few |
| Isfell | common | Prestige | 18% | 3.1 | 38 | -5 ±9 | 51 | 80 of 199 | too few |
| Verdane | common | Food | 17% | 3.0 | 46 | +3 ±7 | 53 | 114 of 287 | too few |
| Fontane | common | Food | 16% | 3.0 | 42 | -3 ±7 | 51 | 110 of 245 | too few |
| Heliodor | common | Energy | 16% | 3.2 | 47 | +3 ±7 | 58 | 106 of 269 | too few |
| Dusken | common | Food | 15% | 3.2 | 45 | -3 ±7 | 39 | 120 of 279 | too few |
| Damson | common | Science | 15% | 3.3 | 52 | -2 ±8 | 27 | 98 of 252 | too few |
| Maren | common | Energy | 14% | 3.3 | 46 | +1 ±8 | 28 | 86 of 213 | too few |
| Cypress | common | Food | 14% | 3.2 | 42 | -3 ±10 | 21 | 53 of 197 | too few |
| Lagune | common | Science | 14% | 3.6 | 26 | -6 ±7 | 42 | 138 of 284 | too few |
| Tourmaline | common | Food | 14% | 3.2 | 31 | 0 ±7 | 50 | 123 of 260 | too few |
| Solfa | common | Food | 14% | 3.3 | 32 | +3 ±8 | 43 | 103 of 230 | too few |
| Candela | common | Science | 14% | 3.3 | 35 | +3 ±7 | 59 | 110 of 230 | too few |
| Merrow | common | Food | 13% | 3.0 | 53 | +4 ±9 | 30 | 77 of 222 | too few |
| Pallas | common | Science | 13% | 3.3 | 18 | -6 ±9 | 39 | 88 of 248 | too few |
| Violane | rare | Science | 12% | 3.1 | 44 | -9 ±9 | 57 | 74 of 103 | too few |
| Lazuline | rare | Energy | 12% | 3.3 | 54 | -3 ±8 | 59 | 78 of 125 | too few |
| Bastion | common | Energy | 12% | 3.5 | 51 | -4 ±8 | 26 | 94 of 282 | too few |
| Maw | common | Prestige | 11% | 3.5 | 38 | -7 ±7 | 54 | 108 of 268 | too few |
| Vigil | common | Prestige | 11% | 3.5 | 45 | -5 ±8 | 56 | 83 of 232 | too few |
| Fumara | common | Energy | 11% | 3.2 | 38 | +5 ±8 | 38 | 99 of 258 | too few |
| Bracken | common | Food | 10% | 3.2 | 27 | +4 ±7 | 58 | 124 of 246 | too few |
| Brasier | common | Prestige | 10% | 3.2 | 46 | -7 ±9 | 58 | 80 of 201 | too few |
| Vitrine | common | Science | 8% | 3.3 | 29 | +3 ±8 | 26 | 108 of 282 | too few |
| Rime | common | Science | 8% | 3.5 | 45 | -4 ±7 | 39 | 112 of 258 | too few |
| Corrin | common | Energy | 7% | 3.6 | 40 | 0 ±9 | 27 | 84 of 275 | too few |
| Hollin | common | Science | 7% | 3.6 | 36 | -3 ±9 | 27 | 74 of 244 | too few |
| Hush | common | Science | 7% | 3.9 | 36 | -1 ±7 | 28 | 121 of 269 | too few |
| Brimhold | common | Energy | 7% | 3.3 | 29 | -2 ±7 | 42 | 118 of 249 | too few |
| Marisol | common | Science | 6% | 3.5 | 33 | -1 ±8 | 31 | 90 of 205 | too few |
| Gyre | common | Energy | 6% | 3.7 | 33 | -5 ±7 | 51 | 112 of 269 | too few |
| Anthra | common | Energy | 6% | 3.8 | 43 | -3 ±7 | 52 | 119 of 306 | too few |
| Pinea | common | Science | 6% | 3.4 | 35 | -1 ±8 | 35 | 111 of 252 | too few |
| Mirk | common | Energy | 6% | 4.0 | 36 | -1 ±7 | 36 | 126 of 253 | too few |
| Threshold | common | Science | 5% | 3.6 | 55 | -4 ±7 | 37 | 111 of 251 | too few |
| Dawnmere | common | Energy | 5% | 3.5 | 34 | -6 ±8 | 59 | 96 of 257 | too few |
| Varuna | common | Energy | 5% | 3.8 | 34 | -11 ±8 | 41 | 101 of 272 | too few |
| Umber | common | Prestige | 5% | 3.2 | 55 | -8 ±9 | 43 | 71 of 239 | too few |
| Lodestar | common | Science | 4% | 3.1 | 35 | -8 ±9 | 23 | 80 of 272 | too few |
| Oriel | common | Energy | 4% | 3.6 | 44 | -9 ±7 | 46 | 96 of 251 | too few |
| Obsid | common | Energy | 3% | 3.8 | 40 | -4 ±7 | 34 | 122 of 269 | too few |
| Floe | common | Energy | 3% | 3.9 | 23 | -6 ±8 | 34 | 84 of 221 | too few |
| Kelda | common | Energy | 3% | 3.4 | 31 | -2 ±8 | 37 | 88 of 273 | too few |
| Pelagia | common | Science | 3% | 3.9 | 50 | 0 ±7 | 40 | 122 of 322 | too few |
| Cenote | common | Science | 3% | 4.1 | 53 | -6 ±7 | 40 | 107 of 255 | too few |
| Kiln | common | Science | 2% | 3.7 | 44 | -5 ±8 | 43 | 107 of 291 | too few |
| Ashlar | common | Science | 2% | 3.7 | 46 | -3 ±7 | 44 | 95 of 300 | too few |
| Opaline | common | Energy | 0% | 3.9 | 45 | -1 ±8 | 47 | 84 of 299 | too few |
| Hoar | common | Science | 0% | 3.6 | 47 | -2 ±7 | 38 | 112 of 293 | too few |
| Crevane | common | Science | 0% | 3.4 | 55 | -6 ±10 | 25 | 46 of 216 | too few |
| Ferrow | common | Science | 0% | 3.4 | 55 | -6 ±8 | 27 | 81 of 315 | too few |
| Librane | common | Energy | 0% | 3.8 | 47 | -7 ±8 | 34 | 81 of 285 | too few |
| Gloam | common | Science | 0% | 3.5 | 47 | -11 ±9 | 21 | 77 of 263 | too few |

How the numbers were reached:
- **Its holder at the end won:** of the games in which some system took the world and still held it in year 90, the share that this system won, with its average place and the average year it took the world. "Games behind it" counts those games; the other column also counts games in which it was given up again.
- **Allowing for who took it:** a strong system takes more and better worlds, so the plain number flatters some. This one takes everybody who ever took the world, kept or not, and holds them against all systems that took any world at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that those who took it won 5 games in a hundred more than such systems do. It cannot allow for everything: who can pay for a legendary world has saved more.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases, a little wider where several games share a map. With 142 worlds, about 7 fall outside their margin by luck. A world is marked "too few" below 60 games.

### How often each technology wins

From 400 games, counted from run to run since rules number 13. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Technology | Belongs to | A system that learned it won | Allowing for who learned it | Among its first three | With two or more planets of its element | Learned in year | Systems that learned it | |
|---|---|---|---|---|---|---|---|---|
| First Light | Light | 26% | +2 ±3 | - | +2 ±3 (906) | 42 | 1032 of 2000 |  |
| Brittle Cold | Ice | 26% | +2 ±3 | - | +1 ±3 (686) | 45 | 747 of 2000 |  |
| Focus | Light | 25% | +2 ±3 | +2 ±9 (88) | +2 ±3 (879) | 43 | 1084 of 2000 |  |
| Kindling | Fire | 25% | +2 ±3 | -7 ±9 (90) | +1 ±3 (792) | 41 | 926 of 2000 |  |
| Great Lenses | Light | 25% | -1 ±3 | 0 ±10 (84) | 0 ±3 (718) | 44 | 787 of 2000 |  |
| Slingshot | fighting | 24% | +2 ±5 | - | - | 50 | 291 of 2000 |  |
| Ambush | fighting | 24% | +3 ±3 | - | - | 40 | 929 of 2000 |  |
| Wildfire | Fire | 23% | 0 ±3 | 0 ±10 (72) | -1 ±3 (760) | 42 | 877 of 2000 |  |
| Tempered Ice | Ice | 22% | +1 ±3 | too few (51) | -1 ±3 (632) | 43 | 656 of 2000 |  |
| Irrigation | Food | 22% | +2 ±2 | 0 ±4 (612) | - | 20 | 1371 of 2000 |  |
| Metropolis | Food | 22% | +2 ±2 | - | - | 44 | 1569 of 2000 |  |
| Settlers | Food | 22% | +1 ±2 | +4 ±4 (604) | - | 24 | 1578 of 2000 |  |
| Chorus | Shadow | 21% | -1 ±3 | - | 0 ±3 (767) | 39 | 832 of 2000 |  |
| Shining Capital | none | 21% | +2 ±2 | +3 ±3 (854) | - | 18 | 1591 of 2000 |  |
| Applied Theory | Science | 21% | 0 ±2 | - | - | 24 | 1739 of 2000 |  |
| Flashover | Fire | 21% | 0 ±2 | - | 0 ±3 (874) | 34 | 1480 of 2000 |  |
| Nightfall | Shadow | 21% | -1 ±3 | -11 ±10 (80) | +1 ±3 (670) | 39 | 757 of 2000 |  |
| Undertow | Water | 20% | -2 ±3 | +1 ±10 (73) | -1 ±3 (812) | 40 | 901 of 2000 |  |
| Glacier Plates | Ice | 20% | +1 ±3 | +1 ±7 (150) | 0 ±3 (602) | 34 | 872 of 2000 |  |
| Survey Corps | Science | 20% | -1 ±2 | 0 ±4 (621) | - | 21 | 1474 of 2000 |  |
| Deep Wells | Water | 20% | -3 ±3 | too few (44) | -1 ±3 (726) | 42 | 762 of 2000 |  |
| The Long Loan | Energy | 19% | -1 ±2 | - | - | 36 | 1487 of 2000 |  |
| Resonance | Shadow | 19% | -3 ±3 | too few (40) | -2 ±3 (661) | 42 | 701 of 2000 |  |
| Shared Archives | Science | 19% | -1 ±2 | +1 ±3 (665) | - | 18 | 1356 of 2000 |  |
| Arcologies | none | 19% | 0 ±2 | - | - | 29 | 1578 of 2000 |  |
| Bulk Orders | Energy | 19% | -1 ±2 | +1 ±4 (623) | - | 24 | 1521 of 2000 |  |
| Star Collectors | Energy | 19% | -1 ±2 | -2 ±4 (573) | - | 24 | 1407 of 2000 |  |
| Heralds | Prestige | 18% | -2 ±2 | -8 ±5 (249) | - | 37 | 1341 of 2000 |  |
| Flood | Water | 18% | -3 ±3 | - | -1 ±3 (939) | 37 | 1070 of 2000 |  |
| Star Drive | none | 18% | +1 ±3 | +1 ±5 (312) | - | 28 | 977 of 2000 |  |
| Monuments | Prestige | 18% | -1 ±2 | - | - | 54 | 1324 of 2000 |  |
| Famous Skies | Prestige | 18% | -2 ±2 | -8 ±9 (82) | - | 46 | 1246 of 2000 |  |
| Terraforming | none | 17% | -2 ±3 | - | - | 23 | 913 of 2000 |  |
| Siege Craft | fighting | 13% | 0 ±9 | too few (8) | - | 49 | 61 of 2000 |  |
| Hardened Crust | fighting | 12% | -3 ±7 | too few (25) | - | 33 | 106 of 2000 |  |

How the numbers were reached:
- **A system that learned it won:** of all systems that learned the technology, the share that won their game. A technology nearly everybody learns has to come out near a fifth, and a late one comes out high, because systems that are ahead get further.
- **Allowing for who learned it:** reached the same way as for planets. The systems that learned it are held against all systems that learned any technology at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that they won 5 games in a hundred more than such systems do. It cannot allow for the choice itself: a player takes the one of three that suits it best.
- **Among its first three, and with two or more planets of its element:** the same number for only these systems, held against others like them (those learning one of their first three; those with as many planets of that element at that moment). In brackets how many systems that is.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 35 technologies, about 2 fall outside their margin by luck.

### How often each calling of the capital wins

From 400 games, counted from run to run since rules number 13. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Calling | Systems that chose it | Raised to, on average | Raised to the top | It won | Allowing for who chose it | |
|---|---|---|---|---|---|---|
| Exchange | 990 of 2000 | level 5.0 | 98% | 22% | +3 ±3 |  |
| Granary | 563 of 2000 | level 4.9 | 94% | 19% | -2 ±4 |  |
| Academy | 422 of 2000 | level 4.9 | 92% | 16% | -4 ±4 |  |
| War Council | 18 of 2000 | level 4.5 | 78% | 11% | -8 ±20 | too few |
| Court | 7 of 2000 | level 3.9 | 43% | 0% | -19 ±32 | too few |
| Citadel | 0 of 2000 | - | - | - | - | nobody chose it |

How the numbers were reached:
- **Raised to:** the level at the end, from 1 to 5. **Allowing for who chose it:** the systems that chose it are held against all systems that chose any calling at a like moment (same part of the game, same place in Strength, first, second or further back in Prestige), as for planets.
- This table shows only what the players chose. The computer players of Tough and Fierce choose among the three that bring Energy, Food and Science, whichever they earn least of; so it cannot say whether one calling is better than another. The fair test can.

The fair test of the callings (the first player is dealt one by lot) is not part of an ordinary run: it is played every night on GitHub's machines, or with `--callings=200`.

### How often each set bonus wins

From 400 games, rules number 13. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even. Each cell: how often such a system won, then how much more often than systems holding as many planets, then how many systems that was.

| In year 30 | Without it | The bonus of two | Of four | Of six |
|---|---|---|---|---|
| Fire | 18% (-2 ±2, 1135) | 21% (+1 ±3, 769) | 32% (+10 ±9, 93) | 67% (+43 ±48, 3, too few) |
| Ice | 18% (-2 ±2, 1127) | 20% (0 ±3, 764) | 39% (+17 ±8, 103) | 83% (+59 ±34, 6, too few) |
| Water | 21% (+2 ±2, 968) | 18% (-2 ±3, 852) | 22% (+1 ±6, 172) | 13% (-11 ±30, 8, too few) |
| Light | 18% (-2 ±2, 1187) | 22% (+1 ±3, 720) | 33% (+11 ±8, 93) | - (0) |
| Shadow | 21% (+2 ±2, 1131) | 19% (-2 ±3, 725) | 17% (-5 ±7, 144) | - (0) |
| Energy | 20% (+2 ±2, 1083) | 19% (-2 ±3, 771) | 23% (0 ±7, 140) | 17% (-7 ±34, 6, too few) |
| Food | 15% (-4 ±2, 986) | 23% (+3 ±3, 876) | 36% (+14 ±7, 133) | 80% (+56 ±37, 5, too few) |
| Science | 20% (0 ±2, 1044) | 21% (+1 ±3, 848) | 18% (-4 ±8, 106) | 0% (-24 ±59, 2, too few) |
| Prestige | 21% (+1 ±2, 1507) | 18% (-3 ±4, 466) | 12% (-10 ±16, 26, too few) | 0% (-24 ±84, 1, too few) |

| In year 60 | Without it | The bonus of two | Of four | Of six |
|---|---|---|---|---|
| Fire | 17% (-3 ±3, 848) | 21% (+1 ±3, 821) | 25% (+5 ±4, 324) | 43% (+22 ±30, 7, too few) |
| Ice | 18% (-2 ±3, 822) | 19% (-1 ±3, 906) | 26% (+6 ±5, 242) | 50% (+29 ±14, 30) |
| Water | 19% (0 ±3, 716) | 20% (0 ±3, 971) | 19% (-1 ±5, 270) | 30% (+10 ±12, 43) |
| Light | 16% (-3 ±3, 808) | 20% (0 ±3, 835) | 28% (+8 ±4, 342) | 33% (+13 ±21, 15, too few) |
| Shadow | 20% (0 ±2, 970) | 20% (-1 ±3, 727) | 21% (+1 ±5, 291) | 17% (-4 ±23, 12, too few) |
| Energy | 20% (0 ±3, 959) | 21% (+1 ±3, 852) | 17% (-4 ±6, 186) | 100% (+79 ±46, 3, too few) |
| Food | 15% (-5 ±3, 878) | 20% (0 ±3, 754) | 30% (+10 ±4, 335) | 58% (+37 ±14, 33) |
| Science | 20% (0 ±2, 989) | 21% (+1 ±3, 859) | 17% (-3 ±6, 148) | 25% (+4 ±40, 4, too few) |
| Prestige | 21% (+1 ±2, 1057) | 21% (0 ±3, 754) | 14% (-7 ±6, 176) | 8% (-13 ±22, 13, too few) |

How the numbers were reached:
- **Which bonus:** the highest one a system had at the start of that year, as the game counts it, with every planet awake. A system with the bonus of six is not counted again under four or two, so a column shows what stopping there goes with.
- **More often than systems holding as many planets:** a system that is ahead holds more planets and so reaches more bonuses, which flatters the plain number. This one holds each system against all systems with the same number of planets in that year: +5 means 5 games in a hundred more than those. It cannot allow for everything: who reaches six of a kind has often chosen its worlds well in other ways too.
- **Elements carry resources:** the worlds of an element do not earn all resources equally often, so an element's numbers are partly those of its resources. Most often: Fire with Energy (14 worlds) and least with Science (5), Ice with Science (11 worlds) and least with Food (6), Water with Food (15 worlds) and least with Prestige (8), Light with Prestige (13 worlds) and least with Energy (6), Shadow with Science (12 worlds) and least with Food (6).
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 54 cells in a table, about 3 fall outside their margin by luck.
## Fierce, Large map

### What each resource is worth

From 400 games on 80 maps (numbers 1 to 80), rules number 13. The games are played by the computer players, the four rivals with the bonus of Fierce, so this is what a resource is worth to them. A fifth is even.

| Worlds held that earn it | Year | Systems with none or one win | With two or three | With four or more | Goes together with winning | Sure |
|---|---|---|---|---|---|---|
| Energy | 30 | 19% (1002) | 20% (877) | 23% (121) | 0.00 ±0.07 | no |
| Energy | 60 | 21% (857) | 19% (955) | 19% (188) | -0.02 ±0.06 | no |
| Food | 30 | 17% (981) | 22% (881) | 33% (138) | +0.13 ±0.07 | yes |
| Food | 60 | 18% (914) | 19% (737) | 27% (349) | +0.09 ±0.07 | yes |
| Science | 30 | 21% (1040) | 18% (879) | 28% (81) | +0.01 ±0.07 | no |
| Science | 60 | 21% (1008) | 19% (855) | 21% (137) | -0.01 ±0.06 | no |
| Prestige | 30 | 20% (1479) | 20% (491) | 27% (30) | 0.00 ±0.06 | no |
| Prestige | 60 | 21% (998) | 20% (800) | 19% (202) | -0.02 ±0.05 | no |

| Earned a year, all four taken together | Year | The winner earned | The others | Ten more a year goes with | The usual gap | That gap goes with | Sure |
|---|---|---|---|---|---|---|---|
| Energy | 30 | 71 | 65 | +0.8 ±0.8 points | 32 | +3 ±3 points | yes |
| Energy | 60 | 282 | 237 | +0.2 ±0.1 points | 160 | +4 ±2 points | yes |
| Food | 30 | 90 | 73 | +1.3 ±0.4 points | 46 | +6 ±2 points | yes |
| Food | 60 | 300 | 253 | +0.1 ±0.1 points | 186 | +3 ±2 points | yes |
| Science | 30 | 88 | 87 | +0.1 ±0.4 points | 50 | +1 ±2 points | no |
| Science | 60 | 265 | 244 | 0.0 ±0.1 points | 133 | +1 ±2 points | no |
| Prestige | 30 | 53 | 49 | +0.6 ±0.7 points | 29 | +2 ±2 points | no |
| Prestige | 60 | 261 | 234 | +0.1 ±0.1 points | 136 | +1 ±2 points | no |

How the numbers were reached:
- **Worlds held:** how many worlds earning the resource a system had on its rings, awake or not, counted at the start of the year; in brackets how many systems that was. "Goes together with winning" compares the five systems of the same game: 0 is no link at all, +1 would mean that whoever holds most always wins.
- **Earned a year:** what planets, capital and technologies bring in, with every planet awake. Fights, comets and wrecks are left out, and so is the bonus a rival gets from the difficulty, so its extra earnings are not read as worth.
- **Ten more a year:** how many points of chance out of a hundred go with ten more of it, while the other three stay as they are, comparing only systems of the same game. Ten is much in year 30 and little in year 60, so "the usual gap" says how far apart the systems of one game typically are, and what that much more goes with. Prestige is the score itself, so part of its number is no surprise.
- **Sure:** the margin (±) is where 95 of 100 redraws of the maps fall; "no" means that the number could be nothing but chance. Going together is not the same as causing: a system that is winning also has the Energy for more worlds.

### What each planet is worth

From 400 games, counted from run to run since rules number 13. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even, and a world a system begins the game with is not counted as taken.

| Rarity | Its holder at the end won | Allowing for who took it | Worlds held at the end, all games |
|---|---|---|---|
| The Heart | 69% | +22 ±5 | 399 |
| Legendary | 26% | +1 ±1 | 3618 |
| Rare | 18% | -1 ±1 | 4311 |
| Common | 12% | -1 ±1 | 3199 |

| World | Rarity | Earns | Its holder at the end won | Holder's place | Taken in year | Allowing for who took it | Games behind it | Taken in, of games it was in | |
|---|---|---|---|---|---|---|---|---|---|
| Cynosure | the Heart | Energy and Food and Science and Prestige | 69% | 1.5 | 66 | +22 ±5 | 399 | 400 of 400 |  |
| Gemina | legendary | Energy and Science | 36% | 2.4 | 54 | +5 ±5 | 228 | 233 of 266 |  |
| Hestia | legendary | Food | 33% | 2.6 | 58 | +2 ±6 | 174 | 177 of 191 |  |
| Corvane | legendary | Science | 33% | 2.6 | 55 | +3 ±6 | 199 | 203 of 239 |  |
| Phaedra | legendary | Food | 32% | 2.5 | 52 | +3 ±6 | 191 | 192 of 233 |  |
| Kharon | legendary | Energy | 32% | 2.6 | 53 | +5 ±6 | 208 | 216 of 229 |  |
| Celestine | legendary | Prestige and Food | 30% | 2.5 | 56 | +3 ±6 | 212 | 215 of 258 |  |
| Ondine | legendary | Food | 30% | 2.6 | 56 | +1 ±5 | 244 | 246 of 278 |  |
| Aurelune | legendary | Prestige and Food | 30% | 2.5 | 57 | +4 ±6 | 186 | 192 of 219 |  |
| Tenebra | rare | Science | 28% | 2.7 | 45 | +3 ±6 | 179 | 185 of 246 |  |
| Aurelle | rare | Prestige | 28% | 2.7 | 41 | +5 ±6 | 162 | 170 of 247 |  |
| Nivane | legendary | Food | 28% | 2.8 | 53 | +1 ±6 | 152 | 159 of 194 |  |
| Nereid | legendary | Prestige | 27% | 2.5 | 57 | +4 ±5 | 210 | 220 of 250 |  |
| Chiara | rare | Prestige | 26% | 2.7 | 48 | +3 ±6 | 153 | 170 of 256 |  |
| Calypso | legendary | Food and Prestige | 26% | 2.7 | 56 | +2 ±6 | 138 | 165 of 229 |  |
| Solenne | rare | Prestige | 26% | 2.6 | 44 | +6 ±6 | 183 | 196 of 272 |  |
| Magnolia | rare | Food and Prestige | 24% | 2.6 | 47 | +4 ±6 | 159 | 183 of 266 |  |
| Thetis | legendary | Science | 24% | 2.8 | 56 | +3 ±6 | 168 | 186 of 271 |  |
| Nacre | common | Prestige | 24% | 3.0 | 37 | +4 ±8 | 68 | 100 of 197 |  |
| Cataline | rare | Energy and Food | 23% | 3.0 | 35 | +4 ±6 | 136 | 189 of 277 |  |
| Tarantelle | rare | Food | 23% | 3.1 | 39 | +7 ±7 | 88 | 121 of 210 |  |
| Eldrane | legendary | Energy | 23% | 2.8 | 55 | -1 ±6 | 155 | 164 of 228 |  |
| Iridane | rare | Prestige and Science | 22% | 2.9 | 42 | -3 ±7 | 137 | 154 of 217 |  |
| Bellona | rare | Energy | 22% | 2.8 | 36 | 0 ±7 | 142 | 156 of 228 |  |
| Zephyrine | rare | Energy and Prestige | 21% | 2.7 | 47 | +3 ±6 | 136 | 149 of 206 |  |
| Cascada | rare | Food | 20% | 2.9 | 38 | +2 ±6 | 166 | 188 of 273 |  |
| Proserpine | legendary | Prestige | 20% | 2.9 | 57 | -3 ±5 | 183 | 202 of 247 |  |
| Mirador | legendary | Prestige | 20% | 2.9 | 60 | -3 ±6 | 144 | 152 of 228 |  |
| Vernelle | rare | Food and Energy | 20% | 3.0 | 32 | +2 ±6 | 141 | 172 of 230 |  |
| Elysia | common | Food | 19% | 3.1 | 39 | +6 ±7 | 62 | 125 of 269 |  |
| Mirage | rare | Prestige | 19% | 3.1 | 45 | -1 ±6 | 140 | 165 of 229 |  |
| Argent | legendary | Energy | 19% | 3.0 | 50 | 0 ±7 | 135 | 144 of 215 |  |
| Orpheon | legendary | Science | 19% | 3.0 | 53 | -1 ±6 | 152 | 167 of 251 |  |
| Dandelle | common | Food | 18% | 3.2 | 30 | +2 ±7 | 76 | 129 of 216 |  |
| Marigold | common | Food | 18% | 3.2 | 46 | +1 ±7 | 78 | 141 of 250 |  |
| Tansy | common | Food | 18% | 3.2 | 33 | +5 ±7 | 79 | 120 of 230 |  |
| Cairn | rare | Food | 17% | 3.1 | 36 | -1 ±6 | 133 | 154 of 210 |  |
| Isolde | legendary | Science | 17% | 3.0 | 55 | -7 ±6 | 163 | 174 of 220 |  |
| Tarn | common | Energy | 17% | 3.1 | 43 | -1 ±7 | 82 | 117 of 217 |  |
| Skadi | rare | Prestige and Science | 17% | 3.2 | 47 | 0 ±6 | 119 | 142 of 240 |  |
| Victrix | rare | Prestige | 17% | 3.0 | 45 | -4 ±6 | 155 | 174 of 243 |  |
| Nocturne | rare | Food and Science | 17% | 3.0 | 37 | +1 ±6 | 138 | 197 of 273 |  |
| Nephele | rare | Prestige and Food | 17% | 2.8 | 42 | 0 ±6 | 144 | 163 of 227 |  |
| Pellucid | rare | Science | 17% | 3.0 | 35 | -1 ±6 | 156 | 184 of 242 |  |
| Thalor | rare | Food and Energy | 15% | 3.2 | 39 | -1 ±6 | 137 | 164 of 272 |  |
| Anvil | rare | Energy | 15% | 3.3 | 40 | +5 ±7 | 99 | 131 of 230 |  |
| Calder | common | Food | 15% | 3.3 | 48 | +1 ±6 | 62 | 135 of 263 |  |
| Skerry | rare | Energy | 14% | 3.1 | 43 | -6 ±7 | 119 | 144 of 255 |  |
| Olympe | rare | Prestige and Energy | 14% | 3.1 | 41 | -3 ±6 | 142 | 172 of 240 |  |
| Perenna | legendary | Energy | 13% | 3.4 | 64 | -3 ±6 | 113 | 135 of 242 |  |
| Morrow | legendary | Science | 12% | 3.3 | 57 | -3 ±6 | 139 | 167 of 291 |  |
| Silvane | rare | Energy and Science | 12% | 3.3 | 41 | -3 ±6 | 121 | 150 of 239 |  |
| Lucerne | rare | Prestige | 11% | 3.3 | 43 | -7 ±6 | 150 | 157 of 254 |  |
| Valdris | legendary | Energy | 11% | 3.3 | 48 | -7 ±7 | 124 | 146 of 231 |  |
| Pyrrha | rare | Energy | 11% | 3.4 | 44 | -3 ±6 | 109 | 148 of 251 |  |
| Lazuline | rare | Energy | 11% | 3.4 | 41 | -2 ±7 | 76 | 103 of 184 |  |
| Helion | rare | Energy and Prestige | 10% | 3.3 | 43 | -7 ±6 | 125 | 156 of 227 |  |
| Nautile | rare | Science | 9% | 3.4 | 41 | -5 ±6 | 118 | 167 of 283 |  |
| Halgrim | rare | Science | 7% | 3.7 | 35 | -7 ±7 | 98 | 148 of 256 |  |
| Umbriel | rare | Energy | 6% | 3.7 | 42 | -7 ±8 | 64 | 85 of 203 |  |
| Morwen | rare | Science | 6% | 3.5 | 42 | -9 ±6 | 118 | 157 of 280 |  |
| Violane | rare | Science | 4% | 3.8 | 44 | -11 ±7 | 68 | 114 of 234 |  |

Fewer than 60 games stand behind each of these 80, so their numbers say little yet:

| World | Rarity | Earns | Its holder at the end won | Holder's place | Taken in year | Allowing for who took it | Games behind it | Taken in, of games it was in | |
|---|---|---|---|---|---|---|---|---|---|
| Tephra | common | Food | 37% | 2.3 | 44 | +14 ±9 | 35 | 88 of 224 | too few |
| Bracken | common | Food | 22% | 3.0 | 29 | +4 ±7 | 32 | 105 of 225 | too few |
| Amberley | common | Food | 21% | 2.9 | 45 | -2 ±8 | 42 | 94 of 253 | too few |
| Kindle | common | Food | 21% | 3.3 | 41 | +6 ±7 | 57 | 135 of 243 | too few |
| Frostmere | common | Food | 20% | 3.2 | 44 | +3 ±9 | 30 | 77 of 292 | too few |
| Citrine | common | Prestige | 20% | 2.9 | 43 | +4 ±8 | 56 | 95 of 250 | too few |
| Halcyon | common | Food | 20% | 3.3 | 52 | +1 ±8 | 41 | 88 of 248 | too few |
| Tourmaline | common | Food | 19% | 3.5 | 41 | -6 ±9 | 31 | 79 of 210 | too few |
| Varuna | common | Energy | 19% | 3.0 | 36 | +1 ±9 | 26 | 80 of 235 | too few |
| Auric | common | Food | 19% | 3.1 | 42 | +1 ±8 | 59 | 97 of 225 | too few |
| Lodestar | common | Science | 18% | 3.5 | 39 | -1 ±9 | 17 | 78 of 230 | too few |
| Saffron | common | Prestige | 17% | 3.1 | 47 | +1 ±9 | 52 | 68 of 192 | too few |
| Snowmere | common | Prestige | 17% | 3.1 | 33 | -5 ±9 | 58 | 78 of 231 | too few |
| Cindral | common | Prestige | 16% | 3.1 | 57 | 0 ±8 | 55 | 84 of 228 | too few |
| Merrow | common | Food | 16% | 3.0 | 34 | -2 ±8 | 37 | 119 of 264 | too few |
| Iris | common | Food | 16% | 3.5 | 30 | -2 ±8 | 44 | 113 of 244 | too few |
| Hoar | common | Science | 16% | 3.4 | 55 | -3 ±7 | 32 | 109 of 238 | too few |
| Aubade | common | Science | 15% | 3.2 | 44 | +3 ±9 | 41 | 93 of 268 | too few |
| Marisol | common | Science | 14% | 3.3 | 45 | +2 ±8 | 14 | 93 of 239 | too few |
| Fontane | common | Food | 14% | 2.9 | 34 | +1 ±10 | 28 | 59 of 220 | too few |
| Hush | common | Science | 14% | 3.3 | 50 | -8 ±12 | 7 | 52 of 195 | too few |
| Pallas | common | Science | 13% | 3.1 | 60 | +3 ±8 | 15 | 94 of 197 | too few |
| Halden | common | Food | 13% | 3.3 | 33 | -1 ±8 | 30 | 109 of 240 | too few |
| Hollowell | common | Food | 13% | 3.2 | 33 | -6 ±8 | 45 | 92 of 244 | too few |
| Brasier | common | Prestige | 13% | 3.2 | 38 | +3 ±9 | 47 | 79 of 234 | too few |
| Pelagia | common | Science | 13% | 3.4 | 44 | +2 ±9 | 16 | 70 of 221 | too few |
| Maw | common | Prestige | 13% | 3.5 | 64 | -1 ±10 | 32 | 59 of 231 | too few |
| Hibernia | common | Prestige | 12% | 3.5 | 36 | -4 ±11 | 43 | 59 of 191 | too few |
| Sirocco | common | Prestige | 12% | 3.5 | 44 | -2 ±11 | 26 | 44 of 184 | too few |
| Embry | common | Prestige | 11% | 3.1 | 47 | +2 ±8 | 53 | 91 of 247 | too few |
| Opaline | common | Energy | 11% | 3.7 | 39 | -4 ±8 | 54 | 96 of 213 | too few |
| Umber | common | Prestige | 11% | 3.4 | 49 | -5 ±9 | 36 | 57 of 195 | too few |
| Librane | common | Energy | 11% | 3.5 | 23 | -6 ±8 | 28 | 96 of 306 | too few |
| Corrin | common | Energy | 11% | 3.6 | 42 | -3 ±9 | 19 | 73 of 222 | too few |
| Floe | common | Energy | 10% | 3.9 | 45 | -1 ±9 | 20 | 81 of 224 | too few |
| Sunder | common | Energy | 10% | 3.1 | 35 | +7 ±9 | 21 | 81 of 246 | too few |
| Heliodor | common | Energy | 10% | 3.5 | 44 | -3 ±9 | 42 | 78 of 189 | too few |
| Scoria | common | Prestige | 9% | 3.3 | 47 | -5 ±9 | 43 | 71 of 221 | too few |
| Ravel | common | Prestige | 9% | 3.4 | 40 | -8 ±8 | 44 | 91 of 225 | too few |
| Glasswing | common | Science | 9% | 3.2 | 49 | +7 ±7 | 56 | 132 of 276 | too few |
| Isfell | common | Prestige | 9% | 3.6 | 31 | -7 ±9 | 56 | 86 of 214 | too few |
| Tally | common | Prestige | 9% | 3.1 | 56 | -5 ±8 | 46 | 71 of 216 | too few |
| Rill | common | Prestige | 8% | 3.5 | 40 | +2 ±10 | 36 | 58 of 196 | too few |
| Strata | common | Prestige | 8% | 3.5 | 43 | -5 ±8 | 48 | 95 of 187 | too few |
| Verdane | common | Food | 8% | 3.4 | 40 | -7 ±8 | 36 | 94 of 233 | too few |
| Dawnmere | common | Energy | 8% | 3.6 | 50 | -4 ±8 | 37 | 87 of 243 | too few |
| Mirk | common | Energy | 8% | 3.6 | 47 | -8 ±7 | 25 | 117 of 284 | too few |
| Dewlight | common | Energy | 8% | 3.6 | 46 | -2 ±8 | 52 | 104 of 295 | too few |
| Meloria | common | Prestige | 8% | 3.5 | 39 | -7 ±10 | 39 | 64 of 216 | too few |
| Crevane | common | Science | 8% | 3.3 | 34 | -12 ±9 | 26 | 67 of 197 | too few |
| Coralie | common | Prestige | 7% | 3.4 | 41 | -6 ±9 | 54 | 77 of 186 | too few |
| Dusken | common | Food | 7% | 3.2 | 44 | -9 ±9 | 30 | 76 of 234 | too few |
| Candela | common | Science | 6% | 3.6 | 41 | +4 ±7 | 47 | 117 of 229 | too few |
| Fumara | common | Energy | 6% | 3.5 | 47 | -5 ±9 | 33 | 74 of 193 | too few |
| Ashlar | common | Science | 6% | 3.4 | 42 | -1 ±8 | 17 | 86 of 206 | too few |
| Kiln | common | Science | 6% | 3.4 | 46 | -3 ±7 | 35 | 143 of 258 | too few |
| Cypress | common | Food | 5% | 3.5 | 37 | -2 ±8 | 37 | 101 of 216 | too few |
| Lorelei | common | Prestige | 5% | 3.6 | 38 | -3 ±8 | 56 | 92 of 218 | too few |
| Oriel | common | Energy | 5% | 3.2 | 41 | +3 ±6 | 38 | 145 of 285 | too few |
| Vitrine | common | Science | 5% | 3.3 | 42 | -3 ±8 | 19 | 84 of 206 | too few |
| Anthra | common | Energy | 5% | 3.3 | 51 | -5 ±9 | 20 | 66 of 221 | too few |
| Lumen | common | Prestige | 5% | 3.5 | 40 | -4 ±9 | 41 | 74 of 235 | too few |
| Bastion | common | Energy | 5% | 3.8 | 51 | 0 ±8 | 21 | 91 of 258 | too few |
| Brimhold | common | Energy | 5% | 3.7 | 52 | 0 ±7 | 43 | 116 of 263 | too few |
| Obsid | common | Energy | 5% | 3.5 | 51 | -5 ±8 | 22 | 90 of 251 | too few |
| Quill | common | Science | 4% | 3.5 | 37 | +4 ±8 | 45 | 93 of 221 | too few |
| Maren | common | Energy | 4% | 3.7 | 45 | 0 ±8 | 26 | 89 of 249 | too few |
| Gyre | common | Energy | 4% | 3.8 | 35 | +2 ±9 | 27 | 75 of 220 | too few |
| Vigil | common | Prestige | 2% | 3.7 | 43 | -6 ±8 | 43 | 77 of 197 | too few |
| Lagune | common | Science | 0% | 3.8 | 51 | +5 ±8 | 23 | 86 of 261 | too few |
| Threshold | common | Science | 0% | 4.0 | 53 | +4 ±10 | 11 | 59 of 246 | too few |
| Pinea | common | Science | 0% | 3.7 | 49 | +3 ±10 | 12 | 55 of 165 | too few |
| Rime | common | Science | 0% | 3.8 | 37 | +2 ±10 | 16 | 69 of 211 | too few |
| Ferrow | common | Science | 0% | 3.5 | 61 | -1 ±10 | 19 | 55 of 242 | too few |
| Damson | common | Science | 0% | 3.5 | 49 | -1 ±9 | 17 | 79 of 252 | too few |
| Hollin | common | Science | 0% | 4.2 | 61 | -3 ±10 | 11 | 52 of 259 | too few |
| Solfa | common | Food | 0% | 3.4 | 62 | -4 ±9 | 14 | 56 of 184 | too few |
| Cenote | common | Science | 0% | 3.9 | 57 | -6 ±10 | 16 | 64 of 222 | too few |
| Kelda | common | Energy | 0% | 3.9 | 53 | -7 ±8 | 24 | 78 of 237 | too few |
| Gloam | common | Science | 0% | 4.5 | 32 | -10 ±11 | 10 | 57 of 192 | too few |

How the numbers were reached:
- **Its holder at the end won:** of the games in which some system took the world and still held it in year 90, the share that this system won, with its average place and the average year it took the world. "Games behind it" counts those games; the other column also counts games in which it was given up again.
- **Allowing for who took it:** a strong system takes more and better worlds, so the plain number flatters some. This one takes everybody who ever took the world, kept or not, and holds them against all systems that took any world at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that those who took it won 5 games in a hundred more than such systems do. It cannot allow for everything: who can pay for a legendary world has saved more.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases, a little wider where several games share a map. With 142 worlds, about 7 fall outside their margin by luck. A world is marked "too few" below 60 games.

### How often each technology wins

From 400 games, counted from run to run since rules number 13. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Technology | Belongs to | A system that learned it won | Allowing for who learned it | Among its first three | With two or more planets of its element | Learned in year | Systems that learned it | |
|---|---|---|---|---|---|---|---|---|
| Great Lenses | Light | 28% | +3 ±3 | +9 ±11 (63) | 0 ±3 (778) | 44 | 836 of 2000 |  |
| Focus | Light | 27% | +3 ±2 | +2 ±9 (86) | 0 ±3 (934) | 42 | 1137 of 2000 |  |
| First Light | Light | 26% | +2 ±3 | - | -1 ±3 (976) | 41 | 1068 of 2000 |  |
| Wildfire | Fire | 24% | 0 ±3 | -4 ±9 (98) | +1 ±3 (919) | 42 | 1036 of 2000 |  |
| Kindling | Fire | 24% | +1 ±3 | +4 ±8 (119) | 0 ±3 (941) | 39 | 1083 of 2000 |  |
| Brittle Cold | Ice | 23% | -3 ±3 | - | -1 ±3 (771) | 46 | 814 of 2000 |  |
| Metropolis | Food | 22% | +3 ±2 | - | - | 44 | 1581 of 2000 |  |
| Resonance | Shadow | 22% | -2 ±3 | -3 ±11 (65) | 0 ±3 (669) | 42 | 712 of 2000 |  |
| Chorus | Shadow | 22% | -2 ±3 | - | 0 ±3 (810) | 42 | 871 of 2000 |  |
| Undertow | Water | 22% | -1 ±3 | too few (59) | -1 ±3 (805) | 42 | 877 of 2000 |  |
| Ambush | fighting | 22% | +1 ±3 | - | - | 39 | 893 of 2000 |  |
| Irrigation | Food | 21% | +1 ±2 | +3 ±3 (687) | - | 19 | 1403 of 2000 |  |
| Shining Capital | none | 21% | +2 ±2 | +2 ±3 (860) | - | 18 | 1583 of 2000 |  |
| Applied Theory | Science | 21% | +1 ±2 | - | - | 26 | 1748 of 2000 |  |
| Flashover | Fire | 21% | +1 ±2 | - | 0 ±3 (1050) | 33 | 1577 of 2000 |  |
| Nightfall | Shadow | 21% | -2 ±3 | too few (59) | 0 ±3 (716) | 42 | 779 of 2000 |  |
| Settlers | Food | 21% | 0 ±2 | +2 ±3 (647) | - | 24 | 1580 of 2000 |  |
| Flood | Water | 21% | -1 ±3 | - | -1 ±3 (903) | 39 | 1053 of 2000 |  |
| Star Drive | none | 20% | +2 ±3 | +5 ±5 (275) | - | 30 | 935 of 2000 |  |
| Arcologies | none | 20% | +1 ±2 | - | - | 29 | 1529 of 2000 |  |
| Famous Skies | Prestige | 20% | 0 ±2 | -5 ±8 (92) | - | 45 | 1254 of 2000 |  |
| The Long Loan | Energy | 20% | 0 ±2 | - | - | 35 | 1564 of 2000 |  |
| Survey Corps | Science | 19% | -1 ±2 | -2 ±4 (518) | - | 23 | 1447 of 2000 |  |
| Deep Wells | Water | 19% | -2 ±3 | too few (41) | -2 ±3 (732) | 41 | 766 of 2000 |  |
| Star Collectors | Energy | 19% | -1 ±2 | -1 ±3 (639) | - | 22 | 1525 of 2000 |  |
| Shared Archives | Science | 19% | -1 ±2 | -1 ±3 (670) | - | 17 | 1349 of 2000 |  |
| Monuments | Prestige | 19% | 0 ±2 | - | - | 53 | 1298 of 2000 |  |
| Heralds | Prestige | 19% | -3 ±2 | -7 ±5 (258) | - | 37 | 1396 of 2000 |  |
| Tempered Ice | Ice | 19% | -3 ±3 | too few (57) | -2 ±3 (673) | 44 | 706 of 2000 |  |
| Bulk Orders | Energy | 18% | -2 ±2 | -2 ±4 (553) | - | 25 | 1633 of 2000 |  |
| Glacier Plates | Ice | 18% | -1 ±3 | -1 ±8 (129) | 0 ±3 (607) | 33 | 845 of 2000 |  |
| Slingshot | fighting | 18% | -3 ±4 | - | - | 56 | 283 of 2000 |  |
| Terraforming | none | 17% | -2 ±3 | - | - | 23 | 833 of 2000 |  |
| Hardened Crust | fighting | 13% | -3 ±8 | too few (24) | - | 34 | 91 of 2000 |  |

Fewer than 60 systems stand behind each of these 1, so their numbers say little yet:

| Technology | Belongs to | A system that learned it won | Allowing for who learned it | Among its first three | With two or more planets of its element | Learned in year | Systems that learned it | |
|---|---|---|---|---|---|---|---|---|
| Siege Craft | fighting | 17% | -1 ±10 | too few (1) | - | 60 | 46 of 2000 | too few |

How the numbers were reached:
- **A system that learned it won:** of all systems that learned the technology, the share that won their game. A technology nearly everybody learns has to come out near a fifth, and a late one comes out high, because systems that are ahead get further.
- **Allowing for who learned it:** reached the same way as for planets. The systems that learned it are held against all systems that learned any technology at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that they won 5 games in a hundred more than such systems do. It cannot allow for the choice itself: a player takes the one of three that suits it best.
- **Among its first three, and with two or more planets of its element:** the same number for only these systems, held against others like them (those learning one of their first three; those with as many planets of that element at that moment). In brackets how many systems that is.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 35 technologies, about 2 fall outside their margin by luck.

### How often each calling of the capital wins

From 400 games, counted from run to run since rules number 13. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Calling | Systems that chose it | Raised to, on average | Raised to the top | It won | Allowing for who chose it | |
|---|---|---|---|---|---|---|
| Exchange | 804 of 2000 | level 5.0 | 98% | 21% | +1 ±3 |  |
| Granary | 610 of 2000 | level 4.9 | 95% | 18% | -2 ±3 |  |
| Academy | 558 of 2000 | level 4.9 | 92% | 22% | +1 ±4 |  |
| War Council | 18 of 2000 | level 4.7 | 78% | 0% | -18 ±19 | too few |
| Court | 10 of 2000 | level 4.6 | 70% | 0% | -8 ±19 | too few |
| Citadel | 0 of 2000 | - | - | - | - | nobody chose it |

How the numbers were reached:
- **Raised to:** the level at the end, from 1 to 5. **Allowing for who chose it:** the systems that chose it are held against all systems that chose any calling at a like moment (same part of the game, same place in Strength, first, second or further back in Prestige), as for planets.
- This table shows only what the players chose. The computer players of Tough and Fierce choose among the three that bring Energy, Food and Science, whichever they earn least of; so it cannot say whether one calling is better than another. The fair test can.

The fair test of the callings (the first player is dealt one by lot) is not part of an ordinary run: it is played every night on GitHub's machines, or with `--callings=200`.

### How often each set bonus wins

From 400 games, rules number 13. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even. Each cell: how often such a system won, then how much more often than systems holding as many planets, then how many systems that was.

| In year 30 | Without it | The bonus of two | Of four | Of six |
|---|---|---|---|---|
| Fire | 17% (-2 ±2, 972) | 22% (+1 ±3, 850) | 30% (+7 ±6, 173) | 20% (-5 ±38, 5, too few) |
| Ice | 20% (+1 ±2, 991) | 20% (-1 ±3, 923) | 15% (-7 ±9, 84) | 0% (-25 ±60, 2, too few) |
| Water | 18% (-1 ±2, 994) | 21% (+1 ±3, 839) | 25% (+2 ±6, 165) | 100% (+75 ±60, 2, too few) |
| Light | 15% (-4 ±2, 1138) | 24% (+3 ±3, 728) | 38% (+16 ±7, 131) | 67% (+42 ±49, 3, too few) |
| Shadow | 21% (+2 ±2, 1146) | 19% (-2 ±3, 708) | 18% (-4 ±7, 146) | - (0) |
| Energy | 19% (+1 ±2, 990) | 20% (-1 ±3, 872) | 24% (+1 ±7, 124) | 21% (-3 ±23, 14, too few) |
| Food | 16% (-4 ±3, 947) | 22% (+1 ±3, 910) | 35% (+15 ±7, 142) | 0% (-25 ±85, 1, too few) |
| Science | 21% (+2 ±2, 1027) | 18% (-3 ±3, 875) | 32% (+10 ±8, 97) | 0% (-25 ±85, 1, too few) |
| Prestige | 20% (0 ±2, 1469) | 21% (-1 ±4, 494) | 28% (+4 ±14, 36) | 0% (-25 ±85, 1, too few) |

| In year 60 | Without it | The bonus of two | Of four | Of six |
|---|---|---|---|---|
| Fire | 15% (-5 ±3, 677) | 20% (0 ±3, 871) | 25% (+5 ±4, 433) | 63% (+42 ±18, 19, too few) |
| Ice | 21% (+1 ±3, 755) | 20% (0 ±2, 993) | 16% (-5 ±5, 223) | 31% (+10 ±15, 29, too few) |
| Water | 17% (-2 ±3, 678) | 20% (0 ±2, 995) | 23% (+3 ±5, 292) | 37% (+16 ±13, 35) |
| Light | 15% (-5 ±3, 707) | 18% (-2 ±3, 830) | 30% (+9 ±4, 442) | 52% (+32 ±17, 21, too few) |
| Shadow | 21% (+1 ±3, 858) | 19% (-1 ±3, 822) | 22% (+1 ±5, 305) | 13% (-7 ±20, 15, too few) |
| Energy | 21% (+1 ±3, 834) | 19% (-1 ±3, 948) | 22% (+1 ±5, 210) | 13% (-8 ±28, 8, too few) |
| Food | 17% (-3 ±3, 876) | 19% (-1 ±3, 747) | 28% (+8 ±4, 341) | 36% (+15 ±13, 36) |
| Science | 20% (0 ±2, 979) | 19% (-1 ±3, 861) | 24% (+3 ±6, 156) | 25% (+4 ±40, 4, too few) |
| Prestige | 20% (0 ±2, 967) | 20% (0 ±3, 815) | 21% (+1 ±6, 197) | 5% (-16 ±17, 21, too few) |

How the numbers were reached:
- **Which bonus:** the highest one a system had at the start of that year, as the game counts it, with every planet awake. A system with the bonus of six is not counted again under four or two, so a column shows what stopping there goes with.
- **More often than systems holding as many planets:** a system that is ahead holds more planets and so reaches more bonuses, which flatters the plain number. This one holds each system against all systems with the same number of planets in that year: +5 means 5 games in a hundred more than those. It cannot allow for everything: who reaches six of a kind has often chosen its worlds well in other ways too.
- **Elements carry resources:** the worlds of an element do not earn all resources equally often, so an element's numbers are partly those of its resources. Most often: Fire with Energy (14 worlds) and least with Science (5), Ice with Science (11 worlds) and least with Food (6), Water with Food (15 worlds) and least with Prestige (8), Light with Prestige (13 worlds) and least with Energy (6), Shadow with Science (12 worlds) and least with Food (6).
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 54 cells in a table, about 3 fall outside their margin by luck.
