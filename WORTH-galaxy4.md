# What each resource, planet, technology and calling of the capital is worth, by difficulty

Made every night on GitHub's machines (`.github/workflows/nightly.yml`), or by `npm run galaxy4-sim -- --foes=fierce --kinds=std --n=200` (and with `--size=large`): the first player thinks like the rivals but has no bonus. The same between equals: `BALANCE-galaxy4.md`.

## Fierce, Standard map

### What each resource is worth

From 900 games on 900 maps (numbers 1 to 900), rules number 11. The games are played by the computer players, the four rivals with the bonus of Fierce, so this is what a resource is worth to them. A fifth is even.

| Worlds held that earn it | Year | Systems with none or one win | With two or three | With four or more | Goes together with winning | Sure |
|---|---|---|---|---|---|---|
| Energy | 30 | 20% (2430) | 20% (1770) | 24% (300) | +0.02 ±0.04 | no |
| Energy | 60 | 21% (2142) | 19% (1970) | 19% (388) | -0.02 ±0.04 | no |
| Food | 30 | 18% (2307) | 21% (1900) | 36% (293) | +0.11 ±0.03 | yes |
| Food | 60 | 17% (2171) | 20% (1576) | 28% (753) | +0.12 ±0.04 | yes |
| Science | 30 | 18% (2321) | 22% (1893) | 21% (286) | +0.04 ±0.03 | yes |
| Science | 60 | 18% (2257) | 22% (1911) | 20% (332) | +0.04 ±0.03 | yes |
| Prestige | 30 | 22% (3532) | 14% (926) | 12% (42) | -0.11 ±0.03 | yes |
| Prestige | 60 | 25% (2526) | 15% (1584) | 10% (390) | -0.15 ±0.03 | yes |

| Earned a year, all four taken together | Year | The winner earned | The others | Ten more a year goes with | The usual gap | That gap goes with | Sure |
|---|---|---|---|---|---|---|---|
| Energy | 30 | 66 | 64 | +0.3 ±0.4 points | 31 | +1 ±1 points | no |
| Energy | 60 | 248 | 241 | 0.0 ±0.1 points | 147 | +1 ±1 points | no |
| Food | 30 | 82 | 70 | +0.9 ±0.3 points | 45 | +4 ±1 points | yes |
| Food | 60 | 278 | 241 | +0.2 ±0.1 points | 175 | +4 ±1 points | yes |
| Science | 30 | 91 | 86 | +0.5 ±0.2 points | 49 | +2 ±1 points | yes |
| Science | 60 | 256 | 240 | +0.1 ±0.1 points | 123 | +2 ±1 points | yes |
| Prestige | 30 | 43 | 47 | -1.1 ±0.5 points | 25 | -3 ±1 points | yes |
| Prestige | 60 | 192 | 219 | -0.4 ±0.1 points | 118 | -4 ±1 points | yes |

How the numbers were reached:
- **Worlds held:** how many worlds earning the resource a system had on its rings, awake or not, counted at the start of the year; in brackets how many systems that was. "Goes together with winning" compares the five systems of the same game: 0 is no link at all, +1 would mean that whoever holds most always wins.
- **Earned a year:** what planets, capital and technologies bring in, with every planet awake. Fights, comets and wrecks are left out, and so is the bonus a rival gets from the difficulty, so its extra earnings are not read as worth.
- **Ten more a year:** how many points of chance out of a hundred go with ten more of it, while the other three stay as they are, comparing only systems of the same game. Ten is much in year 30 and little in year 60, so "the usual gap" says how far apart the systems of one game typically are, and what that much more goes with. Prestige is the score itself, so part of its number is no surprise.
- **Sure:** the margin (±) is where 95 of 100 redraws of the maps fall; "no" means that the number could be nothing but chance. Going together is not the same as causing: a system that is winning also has the Energy for more worlds.

### What each planet is worth

From 900 games, counted from run to run since rules number 11. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even, and a world a system begins the game with is not counted as taken.

| Rarity | Its holder at the end won | Allowing for who took it | Worlds held at the end, all games |
|---|---|---|---|
| The Heart | 88% | +26 ±3 | 886 |
| Legendary | 31% | +3 ±1 | 4772 |
| Rare | 18% | -2 ±1 | 7223 |
| Common | 13% | -1 ±1 | 12485 |

| World | Rarity | Earns | Its holder at the end won | Holder's place | Taken in year | Allowing for who took it | Games behind it | Taken in, of games it was in | |
|---|---|---|---|---|---|---|---|---|---|
| Cynosure | the Heart | Energy and Food and Science and Prestige | 88% | 1.2 | 66 | +26 ±3 | 886 | 899 of 900 |  |
| Nivane | legendary | Food | 45% | 2.2 | 40 | +17 ±5 | 244 | 253 of 267 |  |
| Orpheon | legendary | Science | 42% | 2.5 | 39 | +11 ±5 | 229 | 236 of 248 |  |
| Morrow | legendary | Science | 37% | 2.5 | 41 | +11 ±5 | 238 | 243 of 265 |  |
| Corvane | legendary | Science | 36% | 2.7 | 45 | +2 ±4 | 252 | 263 of 282 |  |
| Isolde | legendary | Science | 35% | 2.6 | 39 | +7 ±5 | 231 | 241 of 256 |  |
| Tenebra | rare | Science | 34% | 2.6 | 42 | +6 ±4 | 290 | 300 of 333 |  |
| Eldrane | legendary | Energy | 34% | 2.5 | 42 | +5 ±5 | 226 | 242 of 267 |  |
| Cairn | rare | Food | 33% | 2.5 | 48 | +11 ±4 | 218 | 249 of 310 |  |
| Ondine | legendary | Food | 33% | 2.6 | 41 | +8 ±5 | 228 | 238 of 263 |  |
| Perenna | legendary | Energy | 33% | 2.8 | 41 | +9 ±5 | 211 | 216 of 235 |  |
| Kharon | legendary | Energy | 31% | 2.7 | 39 | +3 ±5 | 211 | 222 of 243 |  |
| Aurelune | legendary | Prestige and Food | 30% | 2.5 | 41 | -1 ±5 | 234 | 239 of 252 |  |
| Nereid | legendary | Prestige | 29% | 2.5 | 40 | +1 ±5 | 242 | 245 of 256 |  |
| Phaedra | legendary | Food | 29% | 2.8 | 42 | +1 ±5 | 220 | 227 of 239 |  |
| Nocturne | rare | Food and Science | 29% | 2.7 | 38 | +6 ±4 | 241 | 257 of 332 |  |
| Hestia | legendary | Food | 29% | 2.7 | 45 | -1 ±4 | 241 | 247 of 270 |  |
| Gemina | legendary | Energy and Science | 29% | 2.6 | 37 | +4 ±5 | 242 | 249 of 262 |  |
| Halcyon | common | Food | 29% | 2.8 | 47 | +8 ±4 | 189 | 292 of 638 |  |
| Proserpine | legendary | Prestige | 28% | 2.5 | 43 | +1 ±4 | 234 | 248 of 273 |  |
| Mirador | legendary | Prestige | 27% | 2.8 | 41 | +1 ±5 | 213 | 225 of 253 |  |
| Frostmere | common | Food | 27% | 2.8 | 41 | +4 ±4 | 180 | 275 of 619 |  |
| Celestine | legendary | Prestige and Food | 26% | 2.6 | 40 | -2 ±5 | 249 | 252 of 263 |  |
| Hollowell | common | Food | 26% | 2.8 | 37 | +1 ±4 | 220 | 310 of 611 |  |
| Dusken | common | Food | 26% | 2.9 | 38 | 0 ±4 | 218 | 316 of 606 |  |
| Calypso | legendary | Food and Prestige | 25% | 2.6 | 43 | 0 ±5 | 221 | 234 of 249 |  |
| Skerry | rare | Energy | 25% | 2.8 | 44 | +7 ±4 | 245 | 279 of 363 |  |
| Thetis | legendary | Science | 25% | 2.7 | 42 | +2 ±5 | 225 | 240 of 266 |  |
| Verdane | common | Food | 24% | 3.0 | 37 | +2 ±4 | 198 | 283 of 594 |  |
| Tarn | common | Energy | 23% | 3.0 | 43 | +3 ±4 | 274 | 328 of 608 |  |
| Argent | legendary | Energy | 23% | 3.1 | 44 | -3 ±4 | 214 | 233 of 255 |  |
| Aurelle | rare | Prestige | 23% | 2.8 | 45 | +1 ±4 | 232 | 243 of 307 |  |
| Umbriel | rare | Energy | 21% | 3.0 | 44 | +1 ±4 | 225 | 236 of 315 |  |
| Iris | common | Food | 21% | 2.9 | 42 | +6 ±4 | 181 | 271 of 618 |  |
| Floe | common | Energy | 20% | 3.1 | 40 | +3 ±4 | 150 | 251 of 608 |  |
| Bellona | rare | Energy | 20% | 3.1 | 48 | -1 ±4 | 205 | 230 of 309 |  |
| Pallas | common | Science | 20% | 3.1 | 45 | +6 ±4 | 136 | 261 of 576 |  |
| Valdris | legendary | Energy | 20% | 2.9 | 53 | -1 ±4 | 167 | 206 of 236 |  |
| Elysia | common | Food | 19% | 3.1 | 43 | +3 ±4 | 204 | 301 of 593 |  |
| Pellucid | rare | Science | 19% | 3.1 | 46 | -2 ±4 | 229 | 256 of 324 |  |
| Vernelle | rare | Food and Energy | 19% | 2.9 | 41 | +1 ±4 | 252 | 274 of 325 |  |
| Cascada | rare | Food | 19% | 3.1 | 48 | +3 ±4 | 220 | 259 of 341 |  |
| Tarantelle | rare | Food | 19% | 3.0 | 44 | -2 ±4 | 232 | 262 of 351 |  |
| Halgrim | rare | Science | 19% | 3.1 | 51 | -1 ±4 | 189 | 233 of 320 |  |
| Chiara | rare | Prestige | 18% | 2.9 | 47 | -2 ±4 | 252 | 259 of 318 |  |
| Rime | common | Science | 18% | 3.2 | 38 | +4 ±4 | 137 | 264 of 563 |  |
| Tansy | common | Food | 18% | 3.0 | 43 | 0 ±4 | 172 | 308 of 620 |  |
| Marigold | common | Food | 18% | 3.1 | 42 | +4 ±4 | 158 | 265 of 590 |  |
| Dandelle | common | Food | 18% | 3.0 | 42 | +1 ±4 | 215 | 311 of 599 |  |
| Auric | common | Food | 18% | 3.0 | 43 | 0 ±4 | 188 | 302 of 605 |  |
| Cypress | common | Food | 17% | 3.1 | 40 | -3 ±4 | 185 | 296 of 596 |  |
| Maren | common | Energy | 17% | 3.2 | 33 | +4 ±4 | 157 | 272 of 587 |  |
| Tally | common | Prestige | 17% | 3.1 | 47 | -2 ±4 | 198 | 238 of 582 |  |
| Lodestar | common | Science | 17% | 3.1 | 37 | +1 ±4 | 130 | 244 of 593 |  |
| Morwen | rare | Science | 17% | 3.1 | 44 | 0 ±4 | 219 | 244 of 311 |  |
| Maw | common | Prestige | 17% | 3.1 | 45 | -1 ±4 | 190 | 220 of 546 |  |
| Magnolia | rare | Food and Prestige | 17% | 2.9 | 41 | -2 ±4 | 221 | 244 of 310 |  |
| Skadi | rare | Prestige and Science | 17% | 2.9 | 43 | -2 ±4 | 259 | 277 of 356 |  |
| Anvil | rare | Energy | 17% | 2.9 | 49 | -5 ±4 | 169 | 233 of 316 |  |
| Tephra | common | Food | 16% | 3.1 | 44 | -1 ±4 | 99 | 253 of 580 |  |
| Lucerne | rare | Prestige | 16% | 3.1 | 48 | -5 ±4 | 205 | 232 of 310 |  |
| Silvane | rare | Energy and Science | 16% | 3.0 | 42 | +1 ±4 | 230 | 273 of 366 |  |
| Aubade | common | Science | 16% | 3.2 | 41 | 0 ±4 | 114 | 272 of 609 |  |
| Damson | common | Science | 16% | 3.2 | 40 | -2 ±5 | 109 | 234 of 572 |  |
| Obsid | common | Energy | 15% | 3.5 | 41 | -2 ±4 | 136 | 257 of 618 |  |
| Kindle | common | Food | 15% | 3.0 | 40 | -3 ±4 | 105 | 234 of 591 |  |
| Heliodor | common | Energy | 15% | 3.2 | 45 | +2 ±4 | 159 | 276 of 610 |  |
| Cataline | rare | Energy and Food | 15% | 3.1 | 49 | -4 ±4 | 220 | 274 of 344 |  |
| Victrix | rare | Prestige | 15% | 3.0 | 53 | -1 ±4 | 221 | 253 of 341 |  |
| Hush | common | Science | 15% | 3.3 | 41 | 0 ±4 | 161 | 253 of 597 |  |
| Ravel | common | Prestige | 15% | 2.9 | 48 | -1 ±4 | 184 | 245 of 567 |  |
| Librane | common | Energy | 15% | 3.2 | 38 | -1 ±4 | 165 | 252 of 604 |  |
| Hibernia | common | Prestige | 14% | 3.0 | 47 | 0 ±4 | 194 | 247 of 583 |  |
| Kelda | common | Energy | 14% | 3.2 | 41 | +5 ±4 | 125 | 240 of 590 |  |
| Crevane | common | Science | 14% | 3.2 | 40 | +3 ±4 | 147 | 269 of 555 |  |
| Nephele | rare | Prestige and Food | 14% | 3.1 | 43 | -2 ±4 | 246 | 271 of 327 |  |
| Umber | common | Prestige | 14% | 3.2 | 43 | -4 ±4 | 204 | 243 of 575 |  |
| Thalor | rare | Food and Energy | 14% | 3.1 | 43 | -3 ±4 | 226 | 248 of 322 |  |
| Mirk | common | Energy | 14% | 3.3 | 36 | -1 ±4 | 192 | 268 of 610 |  |
| Solenne | rare | Prestige | 14% | 3.1 | 50 | -5 ±4 | 209 | 236 of 317 |  |
| Vigil | common | Prestige | 13% | 3.1 | 45 | 0 ±4 | 179 | 227 of 552 |  |
| Gloam | common | Science | 13% | 3.4 | 43 | -2 ±4 | 142 | 258 of 594 |  |
| Merrow | common | Food | 13% | 3.1 | 41 | +1 ±4 | 120 | 277 of 581 |  |
| Tourmaline | common | Food | 13% | 3.1 | 38 | -2 ±4 | 120 | 262 of 598 |  |
| Calder | common | Food | 13% | 3.2 | 47 | -3 ±4 | 106 | 246 of 564 |  |
| Mirage | rare | Prestige | 13% | 3.0 | 50 | -6 ±4 | 200 | 227 of 324 |  |
| Violane | rare | Science | 13% | 3.2 | 49 | -4 ±4 | 165 | 219 of 311 |  |
| Nautile | rare | Science | 13% | 3.4 | 51 | -3 ±4 | 205 | 249 of 330 |  |
| Hoar | common | Science | 13% | 3.3 | 48 | +6 ±4 | 159 | 298 of 600 |  |
| Snowmere | common | Prestige | 12% | 3.2 | 45 | -2 ±4 | 175 | 231 of 553 |  |
| Zephyrine | rare | Energy and Prestige | 11% | 3.2 | 44 | -5 ±4 | 227 | 250 of 319 |  |
| Isfell | common | Prestige | 11% | 3.2 | 44 | -1 ±4 | 210 | 248 of 551 |  |
| Halden | common | Food | 11% | 3.2 | 43 | 0 ±4 | 167 | 297 of 603 |  |
| Threshold | common | Science | 11% | 3.4 | 43 | -2 ±4 | 132 | 239 of 584 |  |
| Olympe | rare | Prestige and Energy | 11% | 3.1 | 52 | -7 ±4 | 203 | 259 of 334 |  |
| Dewlight | common | Energy | 11% | 3.4 | 53 | +1 ±4 | 133 | 262 of 605 |  |
| Bastion | common | Energy | 11% | 3.3 | 42 | -1 ±4 | 126 | 227 of 620 |  |
| Candela | common | Science | 10% | 3.3 | 46 | +1 ±4 | 144 | 286 of 605 |  |
| Pyrrha | rare | Energy | 10% | 3.3 | 52 | -8 ±4 | 175 | 245 of 328 |  |
| Dawnmere | common | Energy | 10% | 3.6 | 44 | -2 ±4 | 127 | 221 of 585 |  |
| Saffron | common | Prestige | 10% | 3.3 | 47 | -4 ±4 | 196 | 246 of 559 |  |
| Iridane | rare | Prestige and Science | 10% | 3.2 | 51 | -9 ±4 | 250 | 279 of 351 |  |
| Meloria | common | Prestige | 10% | 3.3 | 45 | -3 ±4 | 213 | 256 of 579 |  |
| Coralie | common | Prestige | 10% | 3.4 | 46 | -6 ±4 | 166 | 214 of 545 |  |
| Bracken | common | Food | 9% | 3.2 | 38 | -3 ±4 | 139 | 260 of 582 |  |
| Lazuline | rare | Energy | 9% | 3.5 | 55 | -5 ±4 | 150 | 223 of 315 |  |
| Helion | rare | Energy and Prestige | 9% | 3.3 | 54 | -8 ±4 | 193 | 249 of 320 |  |
| Vitrine | common | Science | 9% | 3.3 | 47 | +2 ±4 | 118 | 256 of 587 |  |
| Glasswing | common | Science | 9% | 3.5 | 45 | 0 ±4 | 130 | 263 of 591 |  |
| Quill | common | Science | 8% | 3.4 | 44 | 0 ±4 | 153 | 295 of 604 |  |
| Cindral | common | Prestige | 8% | 3.2 | 50 | -2 ±4 | 130 | 216 of 558 |  |
| Amberley | common | Food | 8% | 3.5 | 44 | -1 ±4 | 120 | 279 of 593 |  |
| Nacre | common | Prestige | 8% | 3.4 | 47 | -8 ±4 | 217 | 264 of 567 |  |
| Citrine | common | Prestige | 8% | 3.2 | 50 | -7 ±4 | 184 | 252 of 602 |  |
| Opaline | common | Energy | 8% | 3.5 | 42 | -3 ±4 | 149 | 249 of 615 |  |
| Brasier | common | Prestige | 7% | 3.4 | 48 | -5 ±4 | 123 | 194 of 579 |  |
| Fontane | common | Food | 7% | 3.4 | 37 | 0 ±4 | 147 | 266 of 580 |  |
| Solfa | common | Food | 7% | 3.4 | 43 | -4 ±4 | 122 | 244 of 570 |  |
| Fumara | common | Energy | 6% | 3.5 | 48 | -3 ±4 | 95 | 242 of 574 |  |
| Lumen | common | Prestige | 6% | 3.3 | 53 | -4 ±4 | 151 | 210 of 587 |  |
| Cenote | common | Science | 6% | 3.6 | 42 | -1 ±4 | 84 | 230 of 578 |  |
| Ferrow | common | Science | 5% | 3.7 | 42 | -4 ±4 | 74 | 228 of 618 |  |
| Sirocco | common | Prestige | 5% | 3.1 | 51 | -7 ±4 | 93 | 185 of 591 |  |
| Brimhold | common | Energy | 5% | 3.6 | 46 | -5 ±4 | 62 | 243 of 587 |  |
| Rill | common | Prestige | 5% | 3.3 | 44 | -5 ±4 | 166 | 215 of 588 |  |
| Marisol | common | Science | 4% | 3.7 | 51 | -3 ±4 | 90 | 232 of 601 |  |
| Strata | common | Prestige | 4% | 3.4 | 52 | -6 ±4 | 141 | 203 of 566 |  |
| Lorelei | common | Prestige | 4% | 3.3 | 51 | -8 ±4 | 143 | 206 of 568 |  |
| Varuna | common | Energy | 4% | 3.6 | 39 | -6 ±4 | 168 | 290 of 611 |  |
| Oriel | common | Energy | 4% | 3.7 | 39 | -6 ±4 | 76 | 226 of 596 |  |
| Scoria | common | Prestige | 3% | 3.4 | 50 | -10 ±4 | 122 | 205 of 576 |  |
| Hollin | common | Science | 3% | 3.6 | 48 | -1 ±4 | 62 | 215 of 606 |  |
| Gyre | common | Energy | 3% | 3.7 | 35 | -4 ±4 | 97 | 239 of 582 |  |
| Corrin | common | Energy | 2% | 3.7 | 42 | -3 ±4 | 125 | 250 of 582 |  |
| Pelagia | common | Science | 2% | 3.8 | 50 | -4 ±4 | 85 | 228 of 613 |  |
| Pinea | common | Science | 2% | 3.6 | 51 | -6 ±4 | 63 | 230 of 610 |  |
| Sunder | common | Energy | 1% | 3.8 | 42 | +3 ±5 | 81 | 201 of 560 |  |
| Embry | common | Prestige | 1% | 3.6 | 58 | -7 ±4 | 114 | 211 of 578 |  |
| Lagune | common | Science | 0% | 3.7 | 55 | -2 ±4 | 90 | 240 of 607 |  |
| Anthra | common | Energy | 0% | 3.8 | 42 | -5 ±4 | 76 | 241 of 593 |  |

Fewer than 60 games stand behind each of these 2, so their numbers say little yet:

| World | Rarity | Earns | Its holder at the end won | Holder's place | Taken in year | Allowing for who took it | Games behind it | Taken in, of games it was in | |
|---|---|---|---|---|---|---|---|---|---|
| Ashlar | common | Science | 6% | 3.6 | 46 | -5 ±4 | 51 | 222 of 614 | too few |
| Kiln | common | Science | 0% | 3.8 | 54 | -1 ±4 | 55 | 229 of 595 | too few |

How the numbers were reached:
- **Its holder at the end won:** of the games in which some system took the world and still held it in year 90, the share that this system won, with its average place and the average year it took the world. "Games behind it" counts those games; the other column also counts games in which it was given up again.
- **Allowing for who took it:** a strong system takes more and better worlds, so the plain number flatters some. This one takes everybody who ever took the world, kept or not, and holds them against all systems that took any world at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that those who took it won 5 games in a hundred more than such systems do. It cannot allow for everything: who can pay for a legendary world has saved more.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases, a little wider where several games share a map. With 142 worlds, about 7 fall outside their margin by luck. A world is marked "too few" below 60 games.

### How often each technology wins

From 900 games, counted from run to run since rules number 11. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Technology | Belongs to | A system that learned it won | Allowing for who learned it | Among its first three | With two or more planets of its element | Learned in year | Systems that learned it | |
|---|---|---|---|---|---|---|---|---|
| Shatter | Ice | 31% | +8 ±1 | - | +3 ±2 (2012) | 41 | 2350 of 4500 |  |
| Tempered Ice | Ice | 31% | +8 ±2 | +11 ±6 (157) | +3 ±2 (1627) | 41 | 1821 of 4500 |  |
| Chorus | Shadow | 30% | +3 ±2 | - | +2 ±2 (1875) | 46 | 2010 of 4500 |  |
| Resonance | Shadow | 27% | 0 ±2 | too few (55) | -1 ±2 (1172) | 47 | 1235 of 4500 |  |
| Nightfall | Shadow | 27% | +1 ±2 | +3 ±7 (117) | +1 ±2 (1526) | 43 | 1679 of 4500 |  |
| Glacier Plates | Ice | 27% | +7 ±1 | +9 ±4 (460) | +4 ±2 (1763) | 34 | 2693 of 4500 |  |
| Focus | Light | 26% | 0 ±2 | +3 ±8 (99) | +1 ±2 (1631) | 45 | 1837 of 4500 |  |
| Ambush | fighting | 26% | +5 ±1 | - | - | 39 | 2402 of 4500 |  |
| First Light | Light | 25% | -1 ±2 | - | -1 ±2 (1743) | 44 | 1880 of 4500 |  |
| Great Lenses | Light | 24% | -1 ±2 | +3 ±8 (108) | -1 ±2 (1328) | 43 | 1455 of 4500 |  |
| Metropolis | Food | 22% | +1 ±1 | - | - | 45 | 3443 of 4500 |  |
| Slingshot | fighting | 21% | -1 ±3 | - | - | 56 | 560 of 4500 |  |
| Flood | Water | 21% | 0 ±1 | - | +2 ±1 (2199) | 36 | 2561 of 4500 |  |
| Applied Theory | Science | 21% | 0 ±1 | - | - | 26 | 3924 of 4500 |  |
| Flashover | Fire | 20% | -1 ±1 | - | +1 ±2 (1876) | 30 | 3886 of 4500 |  |
| Siege Craft | fighting | 20% | +1 ±4 | too few (20) | - | 54 | 193 of 4500 |  |
| Irrigation | Food | 20% | 0 ±1 | +1 ±2 (1464) | - | 19 | 3010 of 4500 |  |
| Settlers | Food | 20% | 0 ±1 | 0 ±2 (1322) | - | 24 | 3371 of 4500 |  |
| Kindling | Fire | 20% | -3 ±1 | -9 ±4 (381) | 0 ±2 (1763) | 34 | 2417 of 4500 |  |
| Wildfire | Fire | 20% | -2 ±2 | -9 ±6 (154) | +1 ±2 (1392) | 39 | 1582 of 4500 |  |
| Bulk Orders | Energy | 20% | -1 ±1 | -1 ±2 (1409) | - | 24 | 3420 of 4500 |  |
| Undertow | Water | 20% | -3 ±2 | -2 ±6 (155) | -2 ±2 (1578) | 39 | 1763 of 4500 |  |
| Survey Corps | Science | 20% | -1 ±1 | -3 ±2 (1281) | - | 22 | 3233 of 4500 |  |
| Deep Wells | Water | 19% | -3 ±2 | -10 ±8 (107) | -1 ±2 (1621) | 41 | 1700 of 4500 |  |
| Shared Archives | Science | 19% | 0 ±1 | -1 ±2 (1533) | - | 17 | 3053 of 4500 |  |
| Shining Capital | none | 19% | 0 ±1 | +2 ±2 (1846) | - | 19 | 3577 of 4500 |  |
| The Long Loan | Energy | 19% | -1 ±1 | - | - | 36 | 3437 of 4500 |  |
| Star Collectors | Energy | 19% | -1 ±1 | +1 ±2 (1434) | - | 23 | 3229 of 4500 |  |
| Arcologies | none | 18% | -1 ±1 | - | - | 29 | 3617 of 4500 |  |
| Hardened Crust | fighting | 18% | +1 ±3 | -1 ±5 (202) | - | 28 | 513 of 4500 |  |
| Star Drive | none | 16% | 0 ±1 | +1 ±3 (561) | - | 31 | 2065 of 4500 |  |
| Famous Skies | Prestige | 16% | -3 ±1 | -3 ±6 (127) | - | 48 | 2584 of 4500 |  |
| Heralds | Prestige | 16% | -4 ±1 | -4 ±3 (508) | - | 37 | 2788 of 4500 |  |
| Monuments | Prestige | 15% | -3 ±1 | - | - | 55 | 2788 of 4500 |  |
| Terraforming | none | 15% | -4 ±2 | - | - | 23 | 1868 of 4500 |  |

How the numbers were reached:
- **A system that learned it won:** of all systems that learned the technology, the share that won their game. A technology nearly everybody learns has to come out near a fifth, and a late one comes out high, because systems that are ahead get further.
- **Allowing for who learned it:** reached the same way as for planets. The systems that learned it are held against all systems that learned any technology at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that they won 5 games in a hundred more than such systems do. It cannot allow for the choice itself: a player takes the one of three that suits it best.
- **Among its first three, and with two or more planets of its element:** the same number for only these systems, held against others like them (those learning one of their first three; those with as many planets of that element at that moment). In brackets how many systems that is.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 35 technologies, about 2 fall outside their margin by luck.

### How often each calling of the capital wins

From 900 games, counted from run to run since rules number 11. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Calling | Systems that chose it | Raised to, on average | Raised to the top | It won | Allowing for who chose it | |
|---|---|---|---|---|---|---|
| Exchange | 2094 of 4500 | level 5.0 | 98% | 19% | 0 ±2 |  |
| Granary | 1414 of 4500 | level 4.9 | 93% | 21% | 0 ±2 |  |
| Academy | 992 of 4500 | level 4.9 | 93% | 20% | 0 ±2 |  |
| Court | 0 of 4500 | - | - | - | - | nobody chose it |
| War Council | 0 of 4500 | - | - | - | - | nobody chose it |
| Citadel | 0 of 4500 | - | - | - | - | nobody chose it |

How the numbers were reached:
- **Raised to:** the level at the end, from 1 to 5. **Allowing for who chose it:** the systems that chose it are held against all systems that chose any calling at a like moment (same part of the game, same place in Strength, first, second or further back in Prestige), as for planets.
- This table shows only what the players chose. The computer players of Tough and Fierce choose among the three that bring Energy, Food and Science, whichever they earn least of; so it cannot say whether one calling is better than another. The fair test can.

The fair test of the callings (the first player is dealt one by lot) is not part of an ordinary run: it is played every night on GitHub's machines, or with `--callings=200`.

### How often each set bonus wins

From 900 games, rules number 11. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even. Each cell: how often such a system won, then how much more often than systems holding as many planets, then how many systems that was.

| In year 30 | Without it | The bonus of two | Of four | Of six |
|---|---|---|---|---|
| Fire | 22% (+3 ±2, 2456) | 18% (-3 ±2, 1767) | 16% (-6 ±5, 267) | 40% (+16 ±27, 10, too few) |
| Ice | 13% (-6 ±2, 2545) | 26% (+5 ±2, 1666) | 47% (+25 ±5, 274) | 80% (+56 ±22, 15, too few) |
| Water | 19% (0 ±2, 2344) | 21% (+1 ±2, 1830) | 18% (-4 ±4, 317) | 56% (+32 ±28, 9, too few) |
| Light | 19% (0 ±2, 2608) | 20% (-1 ±2, 1636) | 28% (+6 ±5, 252) | 0% (-24 ±42, 4, too few) |
| Shadow | 18% (-2 ±2, 2543) | 22% (+1 ±2, 1694) | 29% (+7 ±5, 256) | 57% (+33 ±32, 7, too few) |
| Energy | 20% (+1 ±2, 2411) | 19% (-2 ±2, 1745) | 25% (+3 ±5, 329) | 27% (+3 ±22, 15, too few) |
| Food | 17% (-2 ±2, 2250) | 20% (0 ±2, 1948) | 36% (+14 ±5, 292) | 70% (+46 ±27, 10, too few) |
| Science | 18% (-1 ±2, 2281) | 22% (+1 ±2, 1897) | 22% (+1 ±4, 317) | 40% (+17 ±37, 5, too few) |
| Prestige | 22% (+2 ±1, 3476) | 15% (-7 ±3, 981) | 14% (-9 ±13, 42) | 0% (-24 ±84, 1, too few) |

| In year 60 | Without it | The bonus of two | Of four | Of six |
|---|---|---|---|---|
| Fire | 22% (+2 ±2, 2012) | 19% (-1 ±2, 2004) | 16% (-5 ±4, 438) | 15% (-5 ±12, 46) |
| Ice | 12% (-8 ±2, 1803) | 18% (-2 ±2, 1826) | 40% (+19 ±3, 761) | 57% (+37 ±8, 110) |
| Water | 20% (+1 ±2, 1750) | 20% (-1 ±2, 2174) | 20% (0 ±4, 489) | 20% (-1 ±8, 87) |
| Light | 21% (+1 ±2, 1975) | 18% (-2 ±2, 1718) | 21% (+1 ±3, 785) | 36% (+16 ±17, 22, too few) |
| Shadow | 18% (-2 ±2, 1940) | 20% (0 ±2, 1785) | 26% (+6 ±3, 746) | 31% (+10 ±15, 29, too few) |
| Energy | 21% (+1 ±2, 2096) | 20% (-1 ±2, 1961) | 19% (-1 ±4, 416) | 26% (+5 ±15, 27, too few) |
| Food | 17% (-3 ±2, 2085) | 20% (0 ±2, 1598) | 26% (+6 ±3, 735) | 55% (+34 ±9, 82) |
| Science | 18% (-2 ±2, 2189) | 22% (+2 ±2, 1932) | 22% (+2 ±4, 371) | 38% (+17 ±28, 8, too few) |
| Prestige | 25% (+5 ±2, 2434) | 16% (-5 ±2, 1656) | 11% (-10 ±4, 396) | 0% (-21 ±21, 14, too few) |

How the numbers were reached:
- **Which bonus:** the highest one a system had at the start of that year, as the game counts it, with every planet awake. A system with the bonus of six is not counted again under four or two, so a column shows what stopping there goes with.
- **More often than systems holding as many planets:** a system that is ahead holds more planets and so reaches more bonuses, which flatters the plain number. This one holds each system against all systems with the same number of planets in that year: +5 means 5 games in a hundred more than those. It cannot allow for everything: who reaches six of a kind has often chosen its worlds well in other ways too.
- **Elements carry resources:** the worlds of an element do not earn all resources equally often, so an element's numbers are partly those of its resources. Most often: Fire with Energy (14 worlds) and least with Science (5), Ice with Science (11 worlds) and least with Food (6), Water with Food (15 worlds) and least with Prestige (8), Light with Prestige (13 worlds) and least with Energy (6), Shadow with Science (12 worlds) and least with Food (6).
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 54 cells in a table, about 3 fall outside their margin by luck.
## Fierce, Large map

### What each resource is worth

From 900 games on 900 maps (numbers 1 to 900), rules number 11. The games are played by the computer players, the four rivals with the bonus of Fierce, so this is what a resource is worth to them. A fifth is even.

| Worlds held that earn it | Year | Systems with none or one win | With two or three | With four or more | Goes together with winning | Sure |
|---|---|---|---|---|---|---|
| Energy | 30 | 21% (2252) | 19% (1920) | 21% (328) | -0.02 ±0.03 | no |
| Energy | 60 | 22% (1961) | 20% (2080) | 15% (459) | -0.05 ±0.03 | yes |
| Food | 30 | 17% (2303) | 22% (1951) | 37% (246) | +0.13 ±0.03 | yes |
| Food | 60 | 17% (2145) | 20% (1673) | 30% (682) | +0.13 ±0.03 | yes |
| Science | 30 | 17% (2322) | 22% (1931) | 26% (247) | +0.07 ±0.03 | yes |
| Science | 60 | 17% (2238) | 22% (1913) | 23% (349) | +0.06 ±0.03 | yes |
| Prestige | 30 | 22% (3322) | 13% (1123) | 9% (55) | -0.12 ±0.03 | yes |
| Prestige | 60 | 25% (2211) | 17% (1834) | 9% (455) | -0.15 ±0.03 | yes |

| Earned a year, all four taken together | Year | The winner earned | The others | Ten more a year goes with | The usual gap | That gap goes with | Sure |
|---|---|---|---|---|---|---|---|
| Energy | 30 | 68 | 65 | +0.1 ±0.4 points | 33 | 0 ±1 points | no |
| Energy | 60 | 263 | 247 | +0.1 ±0.1 points | 157 | +1 ±1 points | no |
| Food | 30 | 87 | 71 | +1.2 ±0.2 points | 46 | +6 ±1 points | yes |
| Food | 60 | 300 | 251 | +0.2 ±0.1 points | 185 | +4 ±1 points | yes |
| Science | 30 | 94 | 86 | +0.7 ±0.2 points | 50 | +3 ±1 points | yes |
| Science | 60 | 267 | 243 | +0.2 ±0.1 points | 130 | +2 ±1 points | yes |
| Prestige | 30 | 45 | 50 | -1.2 ±0.5 points | 27 | -3 ±1 points | yes |
| Prestige | 60 | 217 | 238 | -0.3 ±0.1 points | 135 | -4 ±1 points | yes |

How the numbers were reached:
- **Worlds held:** how many worlds earning the resource a system had on its rings, awake or not, counted at the start of the year; in brackets how many systems that was. "Goes together with winning" compares the five systems of the same game: 0 is no link at all, +1 would mean that whoever holds most always wins.
- **Earned a year:** what planets, capital and technologies bring in, with every planet awake. Fights, comets and wrecks are left out, and so is the bonus a rival gets from the difficulty, so its extra earnings are not read as worth.
- **Ten more a year:** how many points of chance out of a hundred go with ten more of it, while the other three stay as they are, comparing only systems of the same game. Ten is much in year 30 and little in year 60, so "the usual gap" says how far apart the systems of one game typically are, and what that much more goes with. Prestige is the score itself, so part of its number is no surprise.
- **Sure:** the margin (±) is where 95 of 100 redraws of the maps fall; "no" means that the number could be nothing but chance. Going together is not the same as causing: a system that is winning also has the Energy for more worlds.

### What each planet is worth

From 900 games, counted from run to run since rules number 11. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even, and a world a system begins the game with is not counted as taken.

| Rarity | Its holder at the end won | Allowing for who took it | Worlds held at the end, all games |
|---|---|---|---|
| The Heart | 83% | +28 ±3 | 888 |
| Legendary | 26% | +1 ±1 | 6567 |
| Rare | 17% | -1 ±1 | 9986 |
| Common | 13% | -1 ±1 | 8343 |

| World | Rarity | Earns | Its holder at the end won | Holder's place | Taken in year | Allowing for who took it | Games behind it | Taken in, of games it was in | |
|---|---|---|---|---|---|---|---|---|---|
| Cynosure | the Heart | Energy and Food and Science and Prestige | 83% | 1.3 | 66 | +28 ±3 | 888 | 898 of 900 |  |
| Hestia | legendary | Food | 39% | 2.4 | 54 | +6 ±4 | 307 | 318 of 397 |  |
| Nivane | legendary | Food | 39% | 2.5 | 45 | +13 ±4 | 316 | 327 of 422 |  |
| Corvane | legendary | Science | 37% | 2.6 | 54 | +1 ±4 | 352 | 367 of 445 |  |
| Tenebra | rare | Science | 31% | 2.7 | 42 | +6 ±3 | 428 | 442 of 538 |  |
| Orpheon | legendary | Science | 31% | 2.8 | 50 | +3 ±4 | 350 | 362 of 435 |  |
| Hollowell | common | Food | 30% | 2.8 | 33 | +6 ±5 | 125 | 217 of 490 |  |
| Nereid | legendary | Prestige | 30% | 2.4 | 49 | +4 ±4 | 368 | 379 of 405 |  |
| Morrow | legendary | Science | 29% | 2.7 | 52 | +2 ±4 | 335 | 342 of 424 |  |
| Nocturne | rare | Food and Science | 28% | 2.8 | 36 | +5 ±4 | 325 | 373 of 540 |  |
| Cypress | common | Food | 28% | 2.7 | 41 | +2 ±5 | 146 | 240 of 510 |  |
| Isolde | legendary | Science | 28% | 2.7 | 47 | +2 ±4 | 316 | 323 of 405 |  |
| Phaedra | legendary | Food | 28% | 2.8 | 50 | +1 ±4 | 331 | 345 of 435 |  |
| Aurelune | legendary | Prestige and Food | 26% | 2.6 | 49 | +1 ±4 | 359 | 377 of 453 |  |
| Tarantelle | rare | Food | 26% | 2.9 | 40 | +2 ±4 | 287 | 346 of 555 |  |
| Cairn | rare | Food | 25% | 2.8 | 39 | +7 ±4 | 336 | 382 of 547 |  |
| Gemina | legendary | Energy and Science | 25% | 2.7 | 50 | +2 ±4 | 348 | 357 of 449 |  |
| Perenna | legendary | Energy | 25% | 2.9 | 50 | +3 ±4 | 310 | 324 of 432 |  |
| Frostmere | common | Food | 25% | 2.8 | 42 | +7 ±5 | 128 | 216 of 590 |  |
| Iris | common | Food | 24% | 3.0 | 45 | +7 ±4 | 120 | 235 of 584 |  |
| Vernelle | rare | Food and Energy | 24% | 2.8 | 40 | +4 ±4 | 340 | 391 of 536 |  |
| Halcyon | common | Food | 24% | 2.8 | 51 | +7 ±4 | 123 | 228 of 558 |  |
| Ondine | legendary | Food | 24% | 2.8 | 49 | 0 ±4 | 289 | 307 of 433 |  |
| Calypso | legendary | Food and Prestige | 24% | 2.7 | 49 | +2 ±4 | 285 | 310 of 426 |  |
| Kharon | legendary | Energy | 23% | 2.9 | 47 | -2 ±4 | 311 | 326 of 419 |  |
| Eldrane | legendary | Energy | 23% | 2.9 | 49 | +1 ±4 | 301 | 310 of 461 |  |
| Celestine | legendary | Prestige and Food | 23% | 2.8 | 50 | -3 ±4 | 362 | 375 of 441 |  |
| Auric | common | Food | 22% | 2.9 | 44 | +3 ±5 | 125 | 219 of 499 |  |
| Thetis | legendary | Science | 22% | 2.9 | 48 | +2 ±4 | 273 | 303 of 421 |  |
| Dusken | common | Food | 22% | 2.9 | 39 | -2 ±4 | 148 | 234 of 527 |  |
| Verdane | common | Food | 22% | 2.9 | 41 | +4 ±4 | 120 | 237 of 522 |  |
| Dandelle | common | Food | 21% | 3.0 | 45 | +2 ±4 | 163 | 252 of 519 |  |
| Tarn | common | Energy | 21% | 3.0 | 44 | +2 ±4 | 202 | 271 of 525 |  |
| Hush | common | Science | 21% | 3.0 | 44 | +2 ±5 | 87 | 206 of 529 |  |
| Morwen | rare | Science | 21% | 3.0 | 37 | +2 ±4 | 335 | 371 of 574 |  |
| Elysia | common | Food | 20% | 3.1 | 44 | +2 ±4 | 128 | 223 of 537 |  |
| Proserpine | legendary | Prestige | 20% | 2.7 | 50 | -4 ±4 | 311 | 325 of 423 |  |
| Cataline | rare | Energy and Food | 20% | 2.9 | 36 | +1 ±4 | 276 | 363 of 547 |  |
| Calder | common | Food | 20% | 3.0 | 49 | -2 ±5 | 87 | 220 of 532 |  |
| Vigil | common | Prestige | 19% | 3.1 | 43 | +3 ±5 | 126 | 171 of 488 |  |
| Halgrim | rare | Science | 18% | 3.2 | 44 | +1 ±4 | 247 | 317 of 534 |  |
| Rime | common | Science | 18% | 3.2 | 38 | +4 ±5 | 88 | 201 of 491 |  |
| Skadi | rare | Prestige and Science | 18% | 2.9 | 42 | +1 ±3 | 338 | 389 of 550 |  |
| Aurelle | rare | Prestige | 18% | 2.9 | 46 | -2 ±3 | 366 | 383 of 545 |  |
| Argent | legendary | Energy | 18% | 2.9 | 49 | -4 ±4 | 261 | 287 of 428 |  |
| Thalor | rare | Food and Energy | 18% | 3.1 | 39 | 0 ±4 | 302 | 368 of 544 |  |
| Mirador | legendary | Prestige | 17% | 2.9 | 53 | -3 ±4 | 281 | 294 of 417 |  |
| Tansy | common | Food | 17% | 3.2 | 46 | 0 ±4 | 116 | 222 of 534 |  |
| Marigold | common | Food | 17% | 3.1 | 49 | +1 ±5 | 108 | 220 of 504 |  |
| Skerry | rare | Energy | 16% | 3.1 | 39 | 0 ±4 | 297 | 358 of 550 |  |
| Isfell | common | Prestige | 16% | 3.1 | 43 | -3 ±5 | 168 | 194 of 475 |  |
| Hibernia | common | Prestige | 16% | 3.1 | 40 | 0 ±4 | 167 | 218 of 499 |  |
| Pellucid | rare | Science | 16% | 3.2 | 41 | 0 ±3 | 334 | 385 of 571 |  |
| Valdris | legendary | Energy | 15% | 3.1 | 56 | -2 ±4 | 201 | 259 of 429 |  |
| Mirk | common | Energy | 15% | 3.3 | 38 | +1 ±5 | 118 | 196 of 558 |  |
| Umbriel | rare | Energy | 15% | 3.3 | 40 | -6 ±4 | 291 | 325 of 528 |  |
| Nephele | rare | Prestige and Food | 15% | 3.1 | 41 | -2 ±3 | 359 | 403 of 543 |  |
| Cascada | rare | Food | 15% | 3.2 | 38 | -4 ±4 | 280 | 349 of 536 |  |
| Umber | common | Prestige | 15% | 3.2 | 43 | -4 ±5 | 141 | 194 of 498 |  |
| Chiara | rare | Prestige | 15% | 3.0 | 44 | -4 ±3 | 357 | 372 of 545 |  |
| Bellona | rare | Energy | 15% | 3.2 | 44 | -1 ±4 | 306 | 352 of 538 |  |
| Zephyrine | rare | Energy and Prestige | 15% | 3.0 | 43 | -4 ±3 | 340 | 393 of 549 |  |
| Victrix | rare | Prestige | 15% | 3.1 | 49 | -1 ±4 | 281 | 324 of 552 |  |
| Glasswing | common | Science | 15% | 3.4 | 49 | +3 ±4 | 96 | 230 of 523 |  |
| Silvane | rare | Energy and Science | 15% | 3.1 | 38 | +1 ±4 | 295 | 373 of 554 |  |
| Lodestar | common | Science | 14% | 3.2 | 42 | +5 ±5 | 69 | 189 of 509 |  |
| Floe | common | Energy | 14% | 3.3 | 38 | +2 ±5 | 117 | 226 of 547 |  |
| Dewlight | common | Energy | 14% | 3.2 | 44 | +1 ±4 | 96 | 219 of 546 |  |
| Solenne | rare | Prestige | 13% | 3.2 | 45 | -4 ±3 | 319 | 351 of 566 |  |
| Snowmere | common | Prestige | 13% | 3.2 | 44 | 0 ±5 | 149 | 206 of 495 |  |
| Ravel | common | Prestige | 13% | 3.2 | 46 | -2 ±5 | 127 | 172 of 459 |  |
| Violane | rare | Science | 13% | 3.2 | 42 | 0 ±4 | 232 | 297 of 541 |  |
| Olympe | rare | Prestige and Energy | 13% | 3.2 | 47 | -4 ±3 | 298 | 390 of 544 |  |
| Anvil | rare | Energy | 13% | 3.2 | 44 | -4 ±4 | 239 | 326 of 538 |  |
| Bracken | common | Food | 13% | 3.2 | 44 | -1 ±5 | 104 | 207 of 499 |  |
| Librane | common | Energy | 13% | 3.4 | 35 | -1 ±5 | 112 | 190 of 550 |  |
| Bastion | common | Energy | 13% | 3.4 | 40 | -2 ±5 | 96 | 197 of 564 |  |
| Citrine | common | Prestige | 12% | 3.2 | 49 | -4 ±5 | 130 | 196 of 513 |  |
| Nautile | rare | Science | 12% | 3.2 | 40 | -2 ±4 | 246 | 337 of 550 |  |
| Obsid | common | Energy | 12% | 3.4 | 44 | -3 ±5 | 83 | 168 of 545 |  |
| Magnolia | rare | Food and Prestige | 12% | 3.1 | 41 | -5 ±3 | 345 | 378 of 532 |  |
| Lucerne | rare | Prestige | 12% | 3.1 | 45 | -5 ±4 | 306 | 330 of 531 |  |
| Pallas | common | Science | 12% | 3.2 | 49 | +6 ±5 | 94 | 208 of 503 |  |
| Mirage | rare | Prestige | 12% | 3.1 | 46 | -7 ±4 | 267 | 315 of 527 |  |
| Tally | common | Prestige | 12% | 3.2 | 47 | -6 ±5 | 147 | 188 of 511 |  |
| Fontane | common | Food | 12% | 3.3 | 41 | +1 ±4 | 113 | 237 of 502 |  |
| Saffron | common | Prestige | 11% | 3.2 | 43 | -6 ±5 | 148 | 179 of 499 |  |
| Maw | common | Prestige | 11% | 3.3 | 43 | -6 ±5 | 142 | 185 of 484 |  |
| Merrow | common | Food | 11% | 3.1 | 43 | -2 ±5 | 72 | 188 of 497 |  |
| Iridane | rare | Prestige and Science | 11% | 3.2 | 42 | -6 ±3 | 334 | 387 of 558 |  |
| Hoar | common | Science | 11% | 3.3 | 41 | +4 ±5 | 91 | 212 of 515 |  |
| Tephra | common | Food | 11% | 3.3 | 47 | -3 ±5 | 65 | 189 of 511 |  |
| Lazuline | rare | Energy | 10% | 3.5 | 46 | -3 ±4 | 183 | 305 of 530 |  |
| Halden | common | Food | 10% | 3.1 | 37 | +3 ±5 | 88 | 234 of 515 |  |
| Meloria | common | Prestige | 10% | 3.2 | 49 | 0 ±4 | 142 | 190 of 492 |  |
| Quill | common | Science | 10% | 3.3 | 45 | -4 ±5 | 93 | 213 of 508 |  |
| Candela | common | Science | 10% | 3.6 | 47 | -3 ±4 | 105 | 240 of 500 |  |
| Helion | rare | Energy and Prestige | 10% | 3.3 | 49 | -6 ±3 | 284 | 383 of 560 |  |
| Damson | common | Science | 9% | 3.3 | 48 | 0 ±5 | 74 | 192 of 535 |  |
| Rill | common | Prestige | 9% | 3.3 | 44 | -6 ±5 | 96 | 170 of 497 |  |
| Crevane | common | Science | 9% | 3.1 | 45 | -1 ±5 | 86 | 205 of 475 |  |
| Threshold | common | Science | 9% | 3.3 | 45 | -2 ±5 | 76 | 190 of 532 |  |
| Nacre | common | Prestige | 9% | 3.1 | 48 | -4 ±4 | 153 | 204 of 474 |  |
| Kelda | common | Energy | 9% | 3.3 | 44 | 0 ±5 | 99 | 200 of 539 |  |
| Cindral | common | Prestige | 8% | 3.4 | 46 | -4 ±5 | 83 | 150 of 491 |  |
| Gloam | common | Science | 8% | 3.4 | 40 | -4 ±5 | 85 | 211 of 548 |  |
| Coralie | common | Prestige | 8% | 3.4 | 51 | -3 ±5 | 134 | 182 of 490 |  |
| Heliodor | common | Energy | 8% | 3.5 | 47 | +3 ±5 | 98 | 193 of 522 |  |
| Vitrine | common | Science | 8% | 3.6 | 43 | -2 ±5 | 76 | 212 of 533 |  |
| Dawnmere | common | Energy | 8% | 3.4 | 48 | -3 ±5 | 91 | 214 of 558 |  |
| Fumara | common | Energy | 8% | 3.7 | 45 | -4 ±5 | 66 | 193 of 508 |  |
| Pyrrha | rare | Energy | 8% | 3.5 | 46 | -5 ±4 | 213 | 333 of 547 |  |
| Maren | common | Energy | 7% | 3.6 | 40 | +2 ±5 | 98 | 223 of 482 |  |
| Tourmaline | common | Food | 7% | 3.5 | 49 | -2 ±5 | 72 | 199 of 509 |  |
| Solfa | common | Food | 7% | 3.4 | 41 | -4 ±5 | 73 | 207 of 503 |  |
| Lorelei | common | Prestige | 7% | 3.5 | 45 | -6 ±5 | 103 | 175 of 509 |  |
| Opaline | common | Energy | 6% | 3.4 | 46 | -2 ±5 | 111 | 219 of 525 |  |
| Lumen | common | Prestige | 6% | 3.4 | 48 | -9 ±5 | 86 | 162 of 478 |  |
| Embry | common | Prestige | 5% | 3.5 | 46 | -9 ±5 | 76 | 162 of 503 |  |
| Gyre | common | Energy | 5% | 3.8 | 40 | -2 ±5 | 62 | 189 of 531 |  |
| Strata | common | Prestige | 5% | 3.3 | 46 | -9 ±5 | 65 | 149 of 477 |  |
| Brasier | common | Prestige | 4% | 3.4 | 47 | -9 ±5 | 73 | 144 of 493 |  |
| Aubade | common | Science | 4% | 3.4 | 41 | -1 ±5 | 78 | 221 of 530 |  |
| Scoria | common | Prestige | 3% | 3.6 | 49 | -7 ±5 | 72 | 152 of 512 |  |
| Varuna | common | Energy | 2% | 3.7 | 41 | -3 ±5 | 82 | 192 of 509 |  |
| Sirocco | common | Prestige | 2% | 3.5 | 51 | -10 ±5 | 83 | 148 of 495 |  |
| Sunder | common | Energy | 2% | 3.7 | 48 | -2 ±5 | 62 | 185 of 525 |  |
| Corrin | common | Energy | 1% | 3.8 | 49 | -3 ±5 | 70 | 193 of 477 |  |

Fewer than 60 games stand behind each of these 14, so their numbers say little yet:

| World | Rarity | Earns | Its holder at the end won | Holder's place | Taken in year | Allowing for who took it | Games behind it | Taken in, of games it was in | |
|---|---|---|---|---|---|---|---|---|---|
| Kindle | common | Food | 21% | 3.1 | 33 | +3 ±5 | 52 | 190 of 516 | too few |
| Ferrow | common | Science | 14% | 3.9 | 49 | +1 ±5 | 42 | 184 of 543 | too few |
| Amberley | common | Food | 13% | 3.0 | 43 | 0 ±5 | 56 | 212 of 533 | too few |
| Oriel | common | Energy | 10% | 3.4 | 45 | -2 ±5 | 49 | 202 of 543 | too few |
| Pinea | common | Science | 10% | 3.5 | 62 | 0 ±5 | 30 | 185 of 546 | too few |
| Lagune | common | Science | 5% | 3.3 | 44 | +1 ±5 | 56 | 184 of 540 | too few |
| Kiln | common | Science | 5% | 4.0 | 53 | -8 ±5 | 20 | 173 of 528 | too few |
| Marisol | common | Science | 4% | 3.7 | 47 | +1 ±5 | 48 | 171 of 525 | too few |
| Cenote | common | Science | 4% | 3.7 | 47 | -2 ±5 | 55 | 188 of 537 | too few |
| Pelagia | common | Science | 3% | 3.6 | 51 | -5 ±5 | 58 | 185 of 533 | too few |
| Anthra | common | Energy | 2% | 3.8 | 48 | -6 ±5 | 45 | 190 of 512 | too few |
| Brimhold | common | Energy | 2% | 4.1 | 51 | -4 ±5 | 46 | 166 of 545 | too few |
| Hollin | common | Science | 2% | 3.8 | 53 | 0 ±5 | 57 | 176 of 530 | too few |
| Ashlar | common | Science | 0% | 3.8 | 58 | 0 ±5 | 33 | 176 of 553 | too few |

How the numbers were reached:
- **Its holder at the end won:** of the games in which some system took the world and still held it in year 90, the share that this system won, with its average place and the average year it took the world. "Games behind it" counts those games; the other column also counts games in which it was given up again.
- **Allowing for who took it:** a strong system takes more and better worlds, so the plain number flatters some. This one takes everybody who ever took the world, kept or not, and holds them against all systems that took any world at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that those who took it won 5 games in a hundred more than such systems do. It cannot allow for everything: who can pay for a legendary world has saved more.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases, a little wider where several games share a map. With 142 worlds, about 7 fall outside their margin by luck. A world is marked "too few" below 60 games.

### How often each technology wins

From 900 games, counted from run to run since rules number 11. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Technology | Belongs to | A system that learned it won | Allowing for who learned it | Among its first three | With two or more planets of its element | Learned in year | Systems that learned it | |
|---|---|---|---|---|---|---|---|---|
| Chorus | Shadow | 30% | +4 ±2 | - | +3 ±2 (1968) | 46 | 2074 of 4500 |  |
| Shatter | Ice | 29% | +6 ±1 | - | +3 ±2 (2132) | 40 | 2443 of 4500 |  |
| Tempered Ice | Ice | 29% | +6 ±2 | +8 ±7 (144) | +2 ±2 (1756) | 41 | 1923 of 4500 |  |
| Nightfall | Shadow | 28% | +1 ±2 | 0 ±7 (120) | 0 ±2 (1616) | 44 | 1775 of 4500 |  |
| Resonance | Shadow | 28% | 0 ±2 | too few (48) | -1 ±2 (1267) | 48 | 1313 of 4500 |  |
| Ambush | fighting | 26% | +5 ±1 | - | - | 40 | 2394 of 4500 |  |
| Focus | Light | 25% | -1 ±2 | -6 ±9 (80) | 0 ±2 (1718) | 47 | 1931 of 4500 |  |
| Glacier Plates | Ice | 25% | +5 ±1 | +2 ±3 (494) | +4 ±2 (1839) | 33 | 2759 of 4500 |  |
| First Light | Light | 24% | -1 ±2 | - | 0 ±2 (1863) | 44 | 2021 of 4500 |  |
| Slingshot | fighting | 24% | 0 ±3 | - | - | 56 | 589 of 4500 |  |
| Great Lenses | Light | 23% | -1 ±2 | +10 ±8 (90) | 0 ±2 (1404) | 44 | 1520 of 4500 |  |
| Metropolis | Food | 22% | +2 ±1 | - | - | 45 | 3472 of 4500 |  |
| Irrigation | Food | 22% | +1 ±1 | +2 ±2 (1456) | - | 19 | 2971 of 4500 |  |
| Settlers | Food | 21% | +1 ±1 | +2 ±2 (1357) | - | 24 | 3366 of 4500 |  |
| Undertow | Water | 21% | -2 ±2 | -5 ±6 (179) | 0 ±2 (1654) | 39 | 1868 of 4500 |  |
| Applied Theory | Science | 21% | 0 ±1 | - | - | 26 | 3948 of 4500 |  |
| Flood | Water | 21% | 0 ±1 | - | +1 ±1 (2265) | 36 | 2657 of 4500 |  |
| Kindling | Fire | 20% | -2 ±1 | -6 ±4 (358) | 0 ±2 (1957) | 35 | 2576 of 4500 |  |
| Flashover | Fire | 20% | -1 ±1 | - | +1 ±2 (1989) | 30 | 4007 of 4500 |  |
| Siege Craft | fighting | 20% | -1 ±4 | too few (13) | - | 58 | 202 of 4500 |  |
| Survey Corps | Science | 20% | -1 ±1 | -1 ±2 (1277) | - | 21 | 3167 of 4500 |  |
| Shared Archives | Science | 20% | 0 ±1 | 0 ±2 (1491) | - | 17 | 2991 of 4500 |  |
| Deep Wells | Water | 20% | -3 ±2 | -6 ±7 (119) | -2 ±2 (1762) | 41 | 1851 of 4500 |  |
| Shining Capital | none | 19% | 0 ±1 | +1 ±2 (1815) | - | 19 | 3523 of 4500 |  |
| Bulk Orders | Energy | 19% | -1 ±1 | -1 ±2 (1460) | - | 24 | 3521 of 4500 |  |
| Star Collectors | Energy | 19% | -1 ±1 | -1 ±2 (1428) | - | 22 | 3204 of 4500 |  |
| Arcologies | none | 19% | 0 ±1 | - | - | 29 | 3552 of 4500 |  |
| The Long Loan | Energy | 19% | -2 ±1 | - | - | 36 | 3370 of 4500 |  |
| Wildfire | Fire | 18% | -4 ±2 | -10 ±6 (146) | -1 ±2 (1470) | 40 | 1657 of 4500 |  |
| Star Drive | none | 18% | +1 ±2 | +3 ±3 (580) | - | 31 | 2046 of 4500 |  |
| Hardened Crust | fighting | 17% | -2 ±3 | 0 ±5 (216) | - | 28 | 528 of 4500 |  |
| Heralds | Prestige | 16% | -3 ±1 | -4 ±3 (515) | - | 37 | 2886 of 4500 |  |
| Famous Skies | Prestige | 16% | -3 ±1 | -8 ±7 (114) | - | 47 | 2693 of 4500 |  |
| Terraforming | none | 16% | -3 ±2 | - | - | 23 | 1875 of 4500 |  |
| Monuments | Prestige | 15% | -2 ±1 | - | - | 54 | 2883 of 4500 |  |

How the numbers were reached:
- **A system that learned it won:** of all systems that learned the technology, the share that won their game. A technology nearly everybody learns has to come out near a fifth, and a late one comes out high, because systems that are ahead get further.
- **Allowing for who learned it:** reached the same way as for planets. The systems that learned it are held against all systems that learned any technology at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that they won 5 games in a hundred more than such systems do. It cannot allow for the choice itself: a player takes the one of three that suits it best.
- **Among its first three, and with two or more planets of its element:** the same number for only these systems, held against others like them (those learning one of their first three; those with as many planets of that element at that moment). In brackets how many systems that is.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 35 technologies, about 2 fall outside their margin by luck.

### How often each calling of the capital wins

From 900 games, counted from run to run since rules number 11. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Calling | Systems that chose it | Raised to, on average | Raised to the top | It won | Allowing for who chose it | |
|---|---|---|---|---|---|---|
| Exchange | 1941 of 4500 | level 5.0 | 98% | 20% | +1 ±2 |  |
| Granary | 1444 of 4500 | level 4.9 | 95% | 19% | -1 ±2 |  |
| Academy | 1115 of 4500 | level 4.9 | 93% | 20% | 0 ±2 |  |
| Court | 0 of 4500 | - | - | - | - | nobody chose it |
| War Council | 0 of 4500 | - | - | - | - | nobody chose it |
| Citadel | 0 of 4500 | - | - | - | - | nobody chose it |

How the numbers were reached:
- **Raised to:** the level at the end, from 1 to 5. **Allowing for who chose it:** the systems that chose it are held against all systems that chose any calling at a like moment (same part of the game, same place in Strength, first, second or further back in Prestige), as for planets.
- This table shows only what the players chose. The computer players of Tough and Fierce choose among the three that bring Energy, Food and Science, whichever they earn least of; so it cannot say whether one calling is better than another. The fair test can.

The fair test of the callings (the first player is dealt one by lot) is not part of an ordinary run: it is played every night on GitHub's machines, or with `--callings=200`.

### How often each set bonus wins

From 900 games, rules number 11. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even. Each cell: how often such a system won, then how much more often than systems holding as many planets, then how many systems that was.

| In year 30 | Without it | The bonus of two | Of four | Of six |
|---|---|---|---|---|
| Fire | 23% (+3 ±2, 2347) | 17% (-3 ±2, 1858) | 13% (-8 ±5, 286) | 11% (-12 ±28, 9, too few) |
| Ice | 14% (-5 ±2, 2329) | 23% (+2 ±2, 1885) | 48% (+27 ±5, 282) | 50% (+26 ±42, 4, too few) |
| Water | 20% (0 ±2, 2193) | 20% (-1 ±2, 1964) | 23% (+2 ±4, 334) | 33% (+10 ±28, 9, too few) |
| Light | 20% (0 ±2, 2512) | 20% (-1 ±2, 1744) | 24% (+2 ±5, 240) | 75% (+51 ±42, 4, too few) |
| Shadow | 18% (-1 ±2, 2510) | 21% (+1 ±2, 1711) | 29% (+8 ±5, 275) | 25% (+3 ±41, 4, too few) |
| Energy | 21% (+2 ±2, 2233) | 19% (-2 ±2, 1904) | 21% (-1 ±4, 348) | 13% (-10 ±21, 15, too few) |
| Food | 16% (-3 ±2, 2259) | 22% (+2 ±2, 1982) | 35% (+14 ±5, 255) | 75% (+51 ±42, 4, too few) |
| Science | 17% (-2 ±2, 2296) | 22% (+2 ±2, 1928) | 27% (+6 ±5, 271) | 40% (+17 ±37, 5, too few) |
| Prestige | 22% (+3 ±1, 3276) | 14% (-7 ±2, 1165) | 10% (-13 ±11, 59) | - (0) |

| In year 60 | Without it | The bonus of two | Of four | Of six |
|---|---|---|---|---|
| Fire | 22% (+3 ±2, 1771) | 19% (-1 ±2, 2166) | 16% (-4 ±3, 513) | 12% (-9 ±11, 50) |
| Ice | 13% (-7 ±2, 1611) | 17% (-3 ±2, 1885) | 37% (+16 ±3, 899) | 46% (+25 ±8, 105) |
| Water | 20% (+1 ±2, 1544) | 19% (-1 ±2, 2279) | 21% (+1 ±3, 598) | 25% (+5 ±9, 79) |
| Light | 22% (+2 ±2, 1786) | 18% (-2 ±2, 1849) | 21% (0 ±3, 829) | 28% (+7 ±13, 36) |
| Shadow | 17% (-3 ±2, 1808) | 20% (0 ±2, 1851) | 27% (+6 ±3, 798) | 40% (+19 ±12, 43) |
| Energy | 21% (+2 ±2, 1913) | 20% (-1 ±2, 2061) | 17% (-3 ±4, 503) | 4% (-16 ±17, 23, too few) |
| Food | 17% (-3 ±2, 2065) | 20% (0 ±2, 1696) | 28% (+8 ±3, 666) | 45% (+25 ±9, 73) |
| Science | 17% (-3 ±2, 2184) | 22% (+2 ±2, 1906) | 22% (+2 ±4, 388) | 45% (+25 ±17, 22, too few) |
| Prestige | 25% (+5 ±2, 2126) | 18% (-3 ±2, 1892) | 9% (-11 ±4, 456) | 12% (-9 ±16, 26, too few) |

How the numbers were reached:
- **Which bonus:** the highest one a system had at the start of that year, as the game counts it, with every planet awake. A system with the bonus of six is not counted again under four or two, so a column shows what stopping there goes with.
- **More often than systems holding as many planets:** a system that is ahead holds more planets and so reaches more bonuses, which flatters the plain number. This one holds each system against all systems with the same number of planets in that year: +5 means 5 games in a hundred more than those. It cannot allow for everything: who reaches six of a kind has often chosen its worlds well in other ways too.
- **Elements carry resources:** the worlds of an element do not earn all resources equally often, so an element's numbers are partly those of its resources. Most often: Fire with Energy (14 worlds) and least with Science (5), Ice with Science (11 worlds) and least with Food (6), Water with Food (15 worlds) and least with Prestige (8), Light with Prestige (13 worlds) and least with Energy (6), Shadow with Science (12 worlds) and least with Food (6).
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 54 cells in a table, about 3 fall outside their margin by luck.
