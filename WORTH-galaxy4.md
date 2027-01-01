# What each resource, planet, technology and calling of the capital is worth, by difficulty

Made every night on GitHub's machines (`.github/workflows/nightly.yml`), or by `npm run galaxy4-sim -- --foes=fierce --kinds=std --n=200` (and with `--size=large`): the first player thinks like the rivals but has no bonus. The same between equals: `BALANCE-galaxy4.md`.

## Fierce, Standard map

### What each resource is worth

From 5000 games on 5000 maps (numbers 1 to 5000), rules number 38. The games are played by the computer players, the four rivals with the bonus of Fierce, so this is what a resource is worth to them. A fifth is even.

| Worlds held that earn it | Year | Systems with none or one win | With two or three | With four or more | Goes together with winning | Sure |
|---|---|---|---|---|---|---|
| Energy | 30 | 19% (13858) | 21% (9351) | 21% (1791) | +0.03 ±0.01 | yes |
| Energy | 60 | 21% (11627) | 20% (11093) | 16% (2280) | -0.03 ±0.01 | yes |
| Food | 30 | 18% (12085) | 21% (10781) | 23% (2134) | +0.05 ±0.01 | yes |
| Food | 60 | 18% (10434) | 21% (9356) | 21% (5210) | +0.03 ±0.01 | yes |
| Science | 30 | 18% (13857) | 22% (9770) | 20% (1373) | +0.05 ±0.01 | yes |
| Science | 60 | 20% (12714) | 21% (10368) | 17% (1918) | -0.01 ±0.01 | no |
| Prestige | 30 | 19% (21640) | 25% (3317) | 30% (43) | +0.10 ±0.01 | yes |
| Prestige | 60 | 16% (15395) | 25% (8477) | 37% (1128) | +0.18 ±0.01 | yes |

| Earned a year, all four taken together | Year | The winner earned | The others | Ten more a year goes with | The usual gap | That gap goes with | Sure |
|---|---|---|---|---|---|---|---|
| Energy | 30 | 64 | 57 | +0.1 ±0.1 points | 36 | 0 ±1 points | no |
| Energy | 60 | 255 | 205 | 0.0 ±0.0 points | 162 | 0 ±0 points | no |
| Food | 30 | 78 | 69 | +0.9 ±0.1 points | 49 | +5 ±1 points | yes |
| Food | 60 | 314 | 230 | +0.1 ±0.0 points | 216 | +3 ±0 points | yes |
| Science | 30 | 79 | 72 | +0.7 ±0.1 points | 50 | +4 ±1 points | yes |
| Science | 60 | 228 | 190 | +0.2 ±0.0 points | 133 | +2 ±0 points | yes |
| Prestige | 30 | 42 | 35 | +2.2 ±0.2 points | 23 | +5 ±1 points | yes |
| Prestige | 60 | 279 | 165 | +0.5 ±0.0 points | 176 | +9 ±1 points | yes |

How the numbers were reached:
- **Worlds held:** how many worlds earning the resource a system had on its rings, awake or not, counted at the start of the year; in brackets how many systems that was. "Goes together with winning" compares the five systems of the same game: 0 is no link at all, +1 would mean that whoever holds most always wins.
- **Earned a year:** what planets, capital and technologies bring in, with every planet awake. Fights, comets and wrecks are left out, and so is the bonus a rival gets from the difficulty, so its extra earnings are not read as worth.
- **Ten more a year:** how many points of chance out of a hundred go with ten more of it, while the other three stay as they are, comparing only systems of the same game. Ten is much in year 30 and little in year 60, so "the usual gap" says how far apart the systems of one game typically are, and what that much more goes with. Prestige is the score itself, so part of its number is no surprise.
- **Sure:** the margin (±) is where 95 of 100 redraws of the maps fall; "no" means that the number could be nothing but chance. Going together is not the same as causing: a system that is winning also has the Energy for more worlds.

### What each planet is worth

From 5000 games, counted from run to run since rules number 38. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even, and a world a system begins the game with is not counted as taken.

| Rarity | Its holder at the end won | Allowing for who took it | Worlds held at the end, all games |
|---|---|---|---|
| The Heart | 56% | +16 ±1 | 4997 |
| Legendary | 27% | +2 ±1 | 41472 |
| Rare | 19% | 0 ±1 | 36724 |
| Common | 14% | -1 ±1 | 59615 |

| World | Rarity | Earns | Its holder at the end won | Holder's place | Taken in year | Allowing for who took it | Games behind it | Taken in, of games it was in | |
|---|---|---|---|---|---|---|---|---|---|
| Nereid | legendary | Prestige | 57% | 1.7 | 54 | +30 ±2 | 2113 | 2164 of 2220 |  |
| Cynosure | the Heart | Energy and Food and Science and Prestige | 56% | 1.8 | 65 | +16 ±1 | 4997 | 4997 of 5000 |  |
| Aurelune | legendary | Prestige and Food | 41% | 2.2 | 54 | +16 ±2 | 2091 | 2142 of 2204 |  |
| Celestine | legendary | Prestige and Food | 36% | 2.4 | 52 | +9 ±2 | 2125 | 2181 of 2244 |  |
| Gemina | legendary | Energy and Science | 33% | 2.5 | 52 | +6 ±2 | 2098 | 2133 of 2155 |  |
| Thetis | legendary | Science | 31% | 2.5 | 54 | +7 ±2 | 1949 | 2082 of 2239 |  |
| Calypso | legendary | Food and Prestige | 29% | 2.5 | 55 | +5 ±2 | 1796 | 1940 of 2202 |  |
| Proserpine | legendary | Prestige | 28% | 2.5 | 57 | +3 ±2 | 1785 | 1945 of 2173 |  |
| Lucerne | rare | Prestige | 27% | 2.6 | 54 | +2 ±2 | 1218 | 1294 of 1793 |  |
| Nephele | rare | Prestige and Food | 26% | 2.6 | 49 | +5 ±2 | 1308 | 1417 of 1737 |  |
| Corvane | legendary | Science | 25% | 2.8 | 52 | -2 ±2 | 2166 | 2203 of 2235 |  |
| Ondine | legendary | Food | 25% | 2.8 | 53 | -1 ±2 | 2070 | 2119 of 2225 |  |
| Magnolia | rare | Food and Prestige | 25% | 2.6 | 49 | +4 ±2 | 1280 | 1440 of 1786 |  |
| Kharon | legendary | Energy | 25% | 2.8 | 53 | -2 ±2 | 2027 | 2091 of 2172 |  |
| Chiara | rare | Prestige | 23% | 2.8 | 53 | +2 ±2 | 1319 | 1402 of 1757 |  |
| Hestia | legendary | Food | 23% | 2.9 | 56 | -4 ±2 | 2148 | 2214 of 2322 |  |
| Iridane | rare | Prestige and Science | 23% | 2.7 | 51 | +3 ±2 | 1149 | 1339 of 1767 |  |
| Tenebra | rare | Science | 23% | 2.9 | 47 | -2 ±2 | 1559 | 1626 of 1789 |  |
| Thalor | rare | Food and Energy | 23% | 2.9 | 45 | +3 ±2 | 1158 | 1353 of 1754 |  |
| Aurelle | rare | Prestige | 23% | 2.8 | 53 | +2 ±2 | 1197 | 1288 of 1712 |  |
| Nivane | legendary | Food | 22% | 2.9 | 52 | -5 ±2 | 2082 | 2129 of 2178 |  |
| Hibernia | rare | Food | 22% | 3.0 | 46 | -1 ±2 | 1381 | 1496 of 1797 |  |
| Nacre | common | Prestige | 22% | 2.8 | 56 | +2 ±2 | 1204 | 1425 of 3223 |  |
| Morwen | rare | Science | 22% | 3.0 | 46 | 0 ±2 | 1264 | 1384 of 1746 |  |
| Eldrane | legendary | Energy | 22% | 2.9 | 53 | -4 ±2 | 1934 | 2005 of 2144 |  |
| Zephyrine | rare | Energy and Prestige | 21% | 2.7 | 51 | +2 ±2 | 1174 | 1325 of 1733 |  |
| Isolde | legendary | Science | 21% | 2.9 | 53 | -3 ±2 | 1793 | 1912 of 2146 |  |
| Skadi | rare | Prestige and Science | 21% | 2.7 | 46 | +2 ±2 | 1059 | 1291 of 1802 |  |
| Mirador | legendary | Prestige | 21% | 2.8 | 59 | 0 ±2 | 1464 | 1738 of 2175 |  |
| Tarantelle | rare | Food | 21% | 3.0 | 46 | -2 ±2 | 1452 | 1526 of 1780 |  |
| Phaedra | legendary | Food | 21% | 3.0 | 55 | -2 ±2 | 1824 | 1967 of 2264 |  |
| Nocturne | rare | Food and Science | 21% | 3.0 | 44 | +3 ±2 | 1093 | 1322 of 1784 |  |
| Ravel | common | Prestige | 20% | 2.8 | 57 | +1 ±2 | 908 | 1208 of 3249 |  |
| Perenna | legendary | Energy | 20% | 2.9 | 53 | -5 ±2 | 2059 | 2116 of 2195 |  |
| Argent | legendary | Energy | 20% | 2.9 | 54 | -3 ±2 | 1650 | 1755 of 2050 |  |
| Solenne | rare | Prestige | 20% | 2.9 | 54 | -1 ±2 | 1132 | 1256 of 1758 |  |
| Mirage | rare | Prestige | 20% | 2.8 | 57 | +1 ±2 | 859 | 1010 of 1698 |  |
| Orpheon | legendary | Science | 19% | 3.0 | 52 | -4 ±2 | 1731 | 1850 of 2163 |  |
| Vernelle | rare | Food and Energy | 19% | 3.0 | 45 | 0 ±2 | 1252 | 1486 of 1816 |  |
| Halden | common | Food | 19% | 3.1 | 45 | +1 ±2 | 823 | 1546 of 3279 |  |
| Tally | common | Prestige | 19% | 2.9 | 56 | +2 ±2 | 708 | 1018 of 3198 |  |
| Dandelle | common | Food | 19% | 3.1 | 46 | +1 ±2 | 1428 | 1793 of 3320 |  |
| Umber | common | Prestige | 19% | 2.9 | 60 | 0 ±2 | 797 | 1116 of 3146 |  |
| Victrix | rare | Prestige | 19% | 2.8 | 56 | 0 ±2 | 842 | 1007 of 1718 |  |
| Morrow | legendary | Science | 19% | 3.1 | 58 | -3 ±2 | 1298 | 1618 of 2137 |  |
| Valdris | legendary | Energy | 19% | 3.0 | 55 | -3 ±2 | 1647 | 1754 of 2201 |  |
| Lumen | common | Prestige | 19% | 3.0 | 55 | 0 ±2 | 756 | 1011 of 3209 |  |
| Bellona | rare | Energy | 19% | 3.1 | 48 | 0 ±2 | 1301 | 1452 of 1815 |  |
| Saffron | common | Prestige | 19% | 2.9 | 54 | +1 ±2 | 821 | 1085 of 3214 |  |
| Tarn | common | Energy | 18% | 3.1 | 48 | -2 ±2 | 1181 | 1660 of 3380 |  |
| Cataline | rare | Energy and Food | 18% | 3.0 | 47 | +1 ±2 | 1121 | 1395 of 1771 |  |
| Olympe | rare | Prestige and Energy | 18% | 2.9 | 55 | +1 ±2 | 1000 | 1270 of 1729 |  |
| Elysia | common | Food | 18% | 3.2 | 47 | -1 ±2 | 1413 | 1814 of 3358 |  |
| Cordelia | legendary | Energy | 18% | 3.0 | 55 | -3 ±2 | 1622 | 1841 of 2188 |  |
| Meloria | common | Prestige | 18% | 2.9 | 58 | +1 ±2 | 851 | 1121 of 3190 |  |
| Auric | common | Food | 18% | 3.2 | 48 | +1 ±2 | 940 | 1574 of 3352 |  |
| Isfell | common | Prestige | 17% | 2.9 | 55 | 0 ±2 | 660 | 944 of 3192 |  |
| Citrine | common | Prestige | 17% | 3.0 | 55 | 0 ±2 | 794 | 1102 of 3203 |  |
| Coralie | common | Prestige | 17% | 2.9 | 56 | 0 ±2 | 768 | 1047 of 3258 |  |
| Iris | common | Food | 16% | 3.3 | 52 | -1 ±2 | 758 | 1536 of 3490 |  |
| Vigil | common | Prestige | 16% | 3.0 | 56 | +1 ±2 | 735 | 1007 of 3189 |  |
| Halcyon | common | Food | 16% | 3.3 | 54 | -2 ±2 | 810 | 1478 of 3475 |  |
| Candela | common | Science | 16% | 3.2 | 47 | -1 ±2 | 965 | 1535 of 3307 |  |
| Tourmaline | common | Food | 16% | 3.3 | 43 | -2 ±2 | 848 | 1562 of 3293 |  |
| Cascada | rare | Food | 16% | 3.2 | 47 | -2 ±2 | 1167 | 1330 of 1789 |  |
| Pellucid | rare | Science | 16% | 3.2 | 47 | -3 ±2 | 1193 | 1358 of 1828 |  |
| Hoar | common | Science | 16% | 3.3 | 48 | -2 ±2 | 511 | 1279 of 3245 |  |
| Silvane | rare | Energy and Science | 16% | 3.2 | 48 | -1 ±2 | 855 | 1200 of 1706 |  |
| Cypress | common | Food | 16% | 3.2 | 47 | -1 ±2 | 809 | 1508 of 3290 |  |
| Maw | common | Prestige | 16% | 3.1 | 55 | 0 ±2 | 720 | 1001 of 3210 |  |
| Cairn | rare | Food | 16% | 3.3 | 48 | -3 ±2 | 1156 | 1313 of 1725 |  |
| Quill | common | Science | 15% | 3.2 | 48 | -1 ±2 | 915 | 1472 of 3312 |  |
| Frostmere | common | Food | 15% | 3.3 | 50 | -2 ±2 | 781 | 1507 of 3512 |  |
| Damson | common | Food | 15% | 3.3 | 46 | -3 ±2 | 808 | 1480 of 3270 |  |
| Snowmere | common | Prestige | 15% | 3.0 | 55 | -1 ±2 | 619 | 912 of 3207 |  |
| Hollowell | common | Food | 15% | 3.3 | 47 | -1 ±2 | 884 | 1557 of 3233 |  |
| Verdane | common | Food | 15% | 3.4 | 46 | 0 ±2 | 772 | 1483 of 3246 |  |
| Helion | rare | Energy and Prestige | 15% | 2.9 | 55 | -2 ±2 | 1080 | 1325 of 1798 |  |
| Sirocco | common | Prestige | 15% | 3.0 | 62 | -1 ±2 | 646 | 989 of 3226 |  |
| Nautile | rare | Science | 15% | 3.2 | 51 | -1 ±2 | 803 | 1073 of 1775 |  |
| Embry | common | Prestige | 15% | 3.0 | 59 | -1 ±2 | 675 | 1004 of 3229 |  |
| Cindral | common | Prestige | 14% | 3.1 | 61 | -1 ±2 | 713 | 1056 of 3222 |  |
| Rill | common | Prestige | 14% | 3.0 | 53 | -1 ±2 | 778 | 1038 of 3205 |  |
| Dewlight | common | Food | 14% | 3.3 | 48 | +1 ±2 | 901 | 1574 of 3318 |  |
| Dusken | common | Food | 14% | 3.4 | 48 | -3 ±2 | 811 | 1450 of 3240 |  |
| Strata | common | Prestige | 14% | 3.1 | 56 | -2 ±2 | 589 | 929 of 3187 |  |
| Skerry | rare | Energy | 14% | 3.2 | 46 | -5 ±2 | 1022 | 1208 of 1781 |  |
| Lorelei | common | Prestige | 14% | 3.2 | 55 | -1 ±2 | 730 | 996 of 3239 |  |
| Bracken | common | Food | 14% | 3.4 | 47 | -1 ±2 | 722 | 1436 of 3346 |  |
| Tansy | common | Food | 14% | 3.3 | 47 | -1 ±2 | 846 | 1516 of 3308 |  |
| Violane | rare | Science | 14% | 3.2 | 51 | -4 ±2 | 737 | 1030 of 1780 |  |
| Solfa | common | Food | 13% | 3.3 | 45 | -2 ±2 | 781 | 1463 of 3245 |  |
| Brasier | common | Prestige | 13% | 3.1 | 60 | -4 ±2 | 648 | 1007 of 3223 |  |
| Merrow | common | Food | 13% | 3.4 | 45 | -1 ±2 | 801 | 1470 of 3286 |  |
| Scoria | common | Prestige | 13% | 3.1 | 59 | -3 ±2 | 621 | 971 of 3264 |  |
| Marigold | common | Food | 13% | 3.3 | 48 | -2 ±2 | 909 | 1550 of 3358 |  |
| Umbriel | rare | Energy | 13% | 3.2 | 51 | -4 ±2 | 815 | 1068 of 1745 |  |
| Fontane | common | Food | 12% | 3.4 | 47 | -2 ±2 | 732 | 1462 of 3284 |  |
| Mirk | common | Energy | 12% | 3.3 | 53 | 0 ±2 | 659 | 1382 of 3430 |  |
| Halgrim | rare | Science | 12% | 3.3 | 50 | -4 ±2 | 702 | 1018 of 1816 |  |
| Vitrine | common | Science | 12% | 3.5 | 50 | -1 ±2 | 353 | 1218 of 3257 |  |
| Lodestar | common | Science | 12% | 3.4 | 49 | -1 ±2 | 599 | 1379 of 3320 |  |
| Obsid | common | Energy | 12% | 3.4 | 56 | -3 ±2 | 651 | 1376 of 3434 |  |
| Heliodor | common | Energy | 11% | 3.3 | 55 | -2 ±2 | 758 | 1474 of 3416 |  |
| Opaline | common | Energy | 11% | 3.4 | 54 | 0 ±2 | 732 | 1420 of 3445 |  |
| Tephra | common | Food | 11% | 3.5 | 50 | -2 ±2 | 639 | 1433 of 3354 |  |
| Glasswing | common | Science | 11% | 3.4 | 48 | -2 ±2 | 713 | 1404 of 3269 |  |
| Maren | common | Energy | 11% | 3.3 | 48 | 0 ±2 | 573 | 1371 of 3353 |  |
| Varuna | common | Energy | 11% | 3.4 | 51 | -1 ±2 | 714 | 1431 of 3297 |  |
| Pallas | common | Science | 11% | 3.4 | 48 | -2 ±2 | 437 | 1283 of 3213 |  |
| Librane | common | Energy | 11% | 3.3 | 50 | 0 ±2 | 707 | 1435 of 3394 |  |
| Crevane | common | Science | 11% | 3.3 | 47 | -3 ±2 | 534 | 1316 of 3247 |  |
| Rime | common | Science | 11% | 3.4 | 48 | 0 ±2 | 388 | 1256 of 3289 |  |
| Pyrrha | rare | Energy | 10% | 3.4 | 54 | -3 ±2 | 705 | 1025 of 1736 |  |
| Bastion | common | Energy | 10% | 3.5 | 52 | -2 ±2 | 660 | 1380 of 3458 |  |
| Floe | common | Energy | 10% | 3.4 | 54 | -2 ±2 | 486 | 1267 of 3357 |  |
| Hush | common | Science | 10% | 3.5 | 51 | 0 ±2 | 535 | 1369 of 3386 |  |
| Kindle | common | Food | 10% | 3.4 | 50 | -2 ±2 | 615 | 1366 of 3313 |  |
| Gyre | common | Energy | 10% | 3.4 | 49 | -1 ±2 | 668 | 1389 of 3385 |  |
| Lagune | common | Science | 10% | 3.4 | 51 | 0 ±2 | 520 | 1315 of 3379 |  |
| Lazuline | rare | Energy | 10% | 3.4 | 53 | -5 ±2 | 648 | 976 of 1762 |  |
| Aubade | common | Science | 10% | 3.5 | 47 | -2 ±2 | 549 | 1322 of 3279 |  |
| Kelda | common | Energy | 10% | 3.4 | 52 | -2 ±2 | 489 | 1295 of 3354 |  |
| Calder | common | Food | 9% | 3.6 | 51 | -2 ±2 | 759 | 1508 of 3321 |  |
| Cenote | common | Science | 9% | 3.5 | 52 | -1 ±2 | 469 | 1239 of 3368 |  |
| Corrin | common | Energy | 9% | 3.4 | 52 | -1 ±2 | 555 | 1311 of 3363 |  |
| Hollin | common | Science | 9% | 3.5 | 53 | 0 ±2 | 474 | 1234 of 3354 |  |
| Pelagia | common | Science | 9% | 3.5 | 53 | -1 ±2 | 476 | 1225 of 3383 |  |
| Threshold | common | Science | 9% | 3.5 | 52 | -1 ±2 | 495 | 1248 of 3376 |  |
| Dawnmere | common | Energy | 8% | 3.5 | 52 | -2 ±2 | 663 | 1330 of 3489 |  |
| Anvil | rare | Energy | 8% | 3.3 | 51 | -4 ±2 | 723 | 992 of 1717 |  |
| Marisol | common | Science | 8% | 3.6 | 50 | -1 ±2 | 584 | 1336 of 3422 |  |
| Oriel | common | Energy | 8% | 3.5 | 56 | -2 ±2 | 471 | 1306 of 3379 |  |
| Amberley | common | Food | 8% | 3.6 | 50 | -4 ±2 | 654 | 1444 of 3320 |  |
| Fumara | common | Energy | 8% | 3.5 | 53 | -2 ±2 | 576 | 1406 of 3361 |  |
| Sunder | common | Energy | 7% | 3.5 | 48 | -1 ±2 | 551 | 1335 of 3376 |  |
| Brimhold | common | Energy | 7% | 3.6 | 56 | -3 ±2 | 420 | 1265 of 3345 |  |
| Gloam | common | Science | 7% | 3.6 | 50 | -3 ±2 | 505 | 1279 of 3349 |  |
| Ashlar | common | Science | 7% | 3.6 | 54 | -3 ±2 | 375 | 1214 of 3396 |  |
| Anthra | common | Energy | 7% | 3.6 | 54 | -3 ±2 | 541 | 1357 of 3315 |  |
| Pinea | common | Science | 6% | 3.6 | 53 | -4 ±2 | 385 | 1227 of 3398 |  |
| Ferrow | common | Science | 6% | 3.6 | 56 | -2 ±2 | 391 | 1256 of 3416 |  |
| Kiln | common | Science | 5% | 3.5 | 54 | -2 ±2 | 402 | 1258 of 3410 |  |

How the numbers were reached:
- **Its holder at the end won:** of the games in which some system took the world and still held it in year 90, the share that this system won, with its average place and the average year it took the world. "Games behind it" counts those games; the other column also counts games in which it was given up again.
- **Allowing for who took it:** a strong system takes more and better worlds, so the plain number flatters some. This one takes everybody who ever took the world, kept or not, and holds them against all systems that took any world at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that those who took it won 5 games in a hundred more than such systems do. It cannot allow for everything: who can pay for a legendary world has saved more.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases, a little wider where several games share a map. With 143 worlds, about 7 fall outside their margin by luck. A world is marked "too few" below 60 games.

### How often each technology wins

From 5000 games, counted from run to run since rules number 38. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Technology | Belongs to | A system that learned it won | Allowing for who learned it | Among its first three | With two or more planets of its element | Learned in year | Systems that learned it | |
|---|---|---|---|---|---|---|---|---|
| First Light | Light | 26% | +1 ±1 | - | 0 ±1 (11402) | 47 | 12018 of 25000 |  |
| Great Lenses | Light | 26% | +1 ±1 | +1 ±3 (872) | 0 ±1 (9573) | 45 | 10839 of 25000 |  |
| Undertow | Water | 25% | +1 ±1 | -1 ±3 (961) | 0 ±1 (10089) | 43 | 11268 of 25000 |  |
| Deep Wells | Water | 25% | +1 ±1 | 0 ±3 (593) | -1 ±1 (9338) | 43 | 9892 of 25000 |  |
| Nightfall | Shadow | 25% | 0 ±1 | 0 ±3 (876) | -1 ±1 (8718) | 44 | 9776 of 25000 |  |
| Chorus | Shadow | 25% | 0 ±1 | - | 0 ±1 (8106) | 47 | 8410 of 25000 |  |
| Focus | Light | 25% | +1 ±1 | 0 ±3 (796) | 0 ±1 (11357) | 46 | 13352 of 25000 |  |
| Resonance | Shadow | 25% | 0 ±1 | -2 ±2 (1221) | 0 ±1 (10190) | 42 | 11902 of 25000 |  |
| Brittle Cold | Ice | 23% | -1 ±1 | - | -1 ±1 (7774) | 47 | 8532 of 25000 |  |
| Famous Skies | Prestige | 23% | +3 ±1 | 0 ±3 (501) | - | 49 | 10564 of 25000 |  |
| Flood | Water | 23% | 0 ±1 | - | -1 ±1 (11473) | 40 | 14225 of 25000 |  |
| Monuments | Prestige | 22% | +2 ±1 | - | - | 55 | 12918 of 25000 |  |
| Metropolis | Food | 21% | +2 ±1 | - | - | 42 | 19205 of 25000 |  |
| Applied Theory | Science | 21% | +1 ±1 | - | - | 25 | 20209 of 25000 |  |
| Heralds | Prestige | 21% | 0 ±1 | -4 ±1 (2888) | - | 37 | 14124 of 25000 |  |
| Survey Corps | Science | 21% | 0 ±1 | 0 ±1 (7260) | - | 20 | 16940 of 25000 |  |
| Terraforming | none | 21% | +1 ±1 | - | - | 25 | 16194 of 25000 |  |
| Shining Capital | none | 21% | +1 ±1 | +3 ±1 (10621) | - | 18 | 19740 of 25000 |  |
| Shared Archives | Science | 20% | 0 ±1 | 0 ±1 (7667) | - | 16 | 14980 of 25000 |  |
| Ambush | fighting | 20% | 0 ±1 | - | - | 41 | 12389 of 25000 |  |
| Wildfire | Fire | 20% | -3 ±1 | -4 ±3 (928) | -1 ±1 (9068) | 42 | 10517 of 25000 |  |
| Settlers | Food | 20% | -1 ±1 | -1 ±1 (7944) | - | 23 | 19312 of 25000 |  |
| Slingshot | fighting | 20% | -2 ±1 | - | - | 49 | 9310 of 25000 |  |
| Bulk Orders | Energy | 20% | -1 ±1 | 0 ±1 (7946) | - | 23 | 18573 of 25000 |  |
| Irrigation | Food | 20% | -1 ±1 | -1 ±1 (8081) | - | 19 | 15988 of 25000 |  |
| Star Collectors | Energy | 20% | 0 ±1 | 0 ±1 (7333) | - | 22 | 15510 of 25000 |  |
| The Long Loan | Energy | 20% | +1 ±1 | - | - | 35 | 17289 of 25000 |  |
| Kindling | Fire | 19% | -3 ±1 | -4 ±2 (1624) | -1 ±1 (10062) | 39 | 12825 of 25000 |  |
| Tempered Ice | Ice | 19% | -3 ±1 | -4 ±4 (339) | -3 ±1 (5992) | 46 | 6294 of 25000 |  |
| Arcologies | none | 19% | +1 ±1 | - | - | 29 | 17201 of 25000 |  |
| Flashover | Fire | 19% | -2 ±1 | - | -1 ±1 (10244) | 34 | 16580 of 25000 |  |
| Star Drive | none | 19% | +1 ±1 | +3 ±1 (3958) | - | 27 | 12217 of 25000 |  |
| Siege Craft | fighting | 18% | -3 ±1 | -2 ±5 (233) | - | 54 | 3054 of 25000 |  |
| Glacier Plates | Ice | 16% | -3 ±1 | -3 ±2 (1402) | -2 ±1 (4809) | 32 | 7271 of 25000 |  |
| Hardened Crust | fighting | 14% | -4 ±1 | -5 ±3 (956) | - | 30 | 3093 of 25000 |  |

How the numbers were reached:
- **A system that learned it won:** of all systems that learned the technology, the share that won their game. A technology nearly everybody learns has to come out near a fifth, and a late one comes out high, because systems that are ahead get further.
- **Allowing for who learned it:** reached the same way as for planets. The systems that learned it are held against all systems that learned any technology at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that they won 5 games in a hundred more than such systems do. It cannot allow for the choice itself: a player takes the one of three that suits it best.
- **Among its first three, and with two or more planets of its element:** the same number for only these systems, held against others like them (those learning one of their first three; those with as many planets of that element at that moment). In brackets how many systems that is.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 35 technologies, about 2 fall outside their margin by luck.

### How often each calling of the capital wins

From 5000 games, counted from run to run since rules number 38. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Calling | Systems that chose it | Raised to, on average | Raised to the top | It won | Allowing for who chose it | |
|---|---|---|---|---|---|---|
| Exchange | 11714 of 25000 | level 4.9 | 92% | 19% | 0 ±1 |  |
| Granary | 7156 of 25000 | level 4.8 | 89% | 22% | 0 ±1 |  |
| Academy | 6130 of 25000 | level 4.7 | 83% | 20% | -1 ±1 |  |
| Court | 0 of 25000 | - | - | - | - | nobody chose it |
| War Council | 0 of 25000 | - | - | - | - | nobody chose it |
| Citadel | 0 of 25000 | - | - | - | - | nobody chose it |

How the numbers were reached:
- **Raised to:** the level at the end, from 1 to 5. **Allowing for who chose it:** the systems that chose it are held against all systems that chose any calling at a like moment (same part of the game, same place in Strength, first, second or further back in Prestige), as for planets.
- This table shows only what the players chose. The computer players of Tough and Fierce choose among the three that bring Energy, Food and Science, whichever they earn least of; so it cannot say whether one calling is better than another. The fair test can.

**The fair test of the callings.** 200 maps, each played six times, counted from run to run since rules number 38: the same game up to year 22, where the first player is dealt another calling each time and plays on as it otherwise would. These games are in no other table.

| Calling dealt to the first player | It won | Against the average of the six | Raised to, on average | Raised to the top | Games |
|---|---|---|---|---|---|
| War Council, dealt | 17.5% ±5.3 | +2.3 ±4.4 | level 4.4 | 58% | 200 |
| Exchange, dealt | 17.0% ±5.2 | +1.8 ±3.7 | level 4.9 | 92% | 200 |
| Court, dealt | 17.0% ±5.2 | +1.8 ±3.9 | level 4.3 | 55% | 200 |
| Granary, dealt | 16.5% ±5.2 | +1.3 ±4.2 | level 4.4 | 63% | 200 |
| Citadel, dealt | 12.0% ±4.5 | -3.2 ±4.2 | level 4.3 | 55% | 200 |
| Academy, dealt | 11.5% ±4.4 | -3.8 ±3.8 | level 4.3 | 59% | 200 |

| The Granary against | Points of winning | More than chance |
|---|---|---|
| Exchange, on the same maps | -0.5 ±6.3 | no |
| Academy, on the same maps | +5.0 ±6.2 | no |
| Court, on the same maps | -0.5 ±6.1 | no |
| War Council, on the same maps | -1.0 ±6.7 | no |
| Citadel, on the same maps | +4.5 ±6.7 | no |

It says what a calling is worth to this computer player, which raises it and builds around it by its own rules; the margins (±) are where chance alone falls in 95 of 100 cases.

### How often each set bonus wins

From 5000 games, rules number 38. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even. Each cell: how often such a system won, then how much more often than systems holding as many planets, then how many systems that was.

| In year 30 | Without it | The bonus of two | Of four | Of six |
|---|---|---|---|---|
| Fire | 20% (+1 ±1, 15326) | 19% (-2 ±1, 8423) | 23% (-1 ±2, 1214) | 27% (0 ±14, 37) |
| Ice | 20% (0 ±1, 16148) | 21% (0 ±1, 7916) | 21% (-2 ±3, 911) | 32% (+5 ±17, 25, too few) |
| Water | 16% (-3 ±1, 13907) | 23% (+3 ±1, 9442) | 32% (+9 ±2, 1587) | 44% (+17 ±11, 64) |
| Light | 17% (-2 ±1, 15441) | 23% (+2 ±1, 8591) | 31% (+8 ±3, 946) | 59% (+32 ±19, 22, too few) |
| Shadow | 18% (-1 ±1, 15642) | 22% (+1 ±1, 8250) | 34% (+11 ±3, 1075) | 21% (-6 ±15, 33) |
| Energy | 19% (+1 ±1, 13719) | 21% (-1 ±1, 9246) | 23% (-2 ±2, 1956) | 30% (+3 ±10, 79) |
| Food | 18% (-2 ±1, 11805) | 22% (+1 ±1, 10978) | 23% (+1 ±2, 2183) | 38% (+11 ±15, 34) |
| Science | 18% (-1 ±1, 13624) | 23% (+2 ±1, 9828) | 21% (-1 ±2, 1522) | 27% (0 ±17, 26, too few) |
| Prestige | 19% (-1 ±1, 21403) | 26% (+4 ±1, 3549) | 29% (+3 ±12, 48) | - (0) |

| In year 60 | Without it | The bonus of two | Of four | Of six |
|---|---|---|---|---|
| Fire | 21% (+1 ±1, 11492) | 20% (-1 ±1, 10387) | 19% (-2 ±1, 2990) | 22% (+1 ±7, 131) |
| Ice | 21% (+1 ±1, 12093) | 19% (-1 ±1, 10184) | 20% (-1 ±2, 2380) | 20% (-2 ±4, 343) |
| Water | 14% (-5 ±1, 9464) | 21% (+1 ±1, 11402) | 28% (+7 ±1, 3626) | 43% (+22 ±4, 508) |
| Light | 16% (-4 ±1, 9987) | 21% (+1 ±1, 11713) | 29% (+8 ±1, 3046) | 37% (+15 ±5, 254) |
| Shadow | 17% (-3 ±1, 11354) | 20% (0 ±1, 10323) | 29% (+8 ±1, 3053) | 33% (+11 ±5, 270) |
| Energy | 20% (+1 ±1, 11376) | 20% (0 ±1, 11018) | 18% (-3 ±2, 2494) | 21% (0 ±8, 112) |
| Food | 18% (-2 ±1, 10069) | 21% (+1 ±1, 9391) | 23% (+2 ±1, 4933) | 23% (+1 ±3, 607) |
| Science | 19% (0 ±1, 12344) | 21% (+1 ±1, 10478) | 19% (-2 ±2, 2103) | 20% (-2 ±9, 75) |
| Prestige | 15% (-5 ±1, 14908) | 26% (+5 ±1, 8881) | 37% (+16 ±2, 1186) | 32% (+10 ±16, 25, too few) |

How the numbers were reached:
- **Which bonus:** the highest one a system had at the start of that year, as the game counts it, with every planet awake. A system with the bonus of six is not counted again under four or two, so a column shows what stopping there goes with.
- **More often than systems holding as many planets:** a system that is ahead holds more planets and so reaches more bonuses, which flatters the plain number. This one holds each system against all systems with the same number of planets in that year: +5 means 5 games in a hundred more than those. It cannot allow for everything: who reaches six of a kind has often chosen its worlds well in other ways too.
- **Elements carry resources:** the worlds of an element do not earn all resources equally often, so an element's numbers are partly those of its resources. Most often: Fire with Energy (14 worlds) and least with Science (5), Ice with Science (11 worlds) and least with Food (7), Water with Food (16 worlds) and least with Energy (9), Light with Prestige (12 worlds) and least with Energy (6), Shadow with Science (11 worlds) and least with Prestige (7).
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 54 cells in a table, about 3 fall outside their margin by luck.
## Fierce, Large map

### What each resource is worth

From 5000 games on 5000 maps (numbers 1 to 5000), rules number 38. The games are played by the computer players, the four rivals with the bonus of Fierce, so this is what a resource is worth to them. A fifth is even.

| Worlds held that earn it | Year | Systems with none or one win | With two or three | With four or more | Goes together with winning | Sure |
|---|---|---|---|---|---|---|
| Energy | 30 | 19% (13154) | 21% (9908) | 21% (1938) | +0.03 ±0.01 | yes |
| Energy | 60 | 21% (10811) | 20% (11625) | 15% (2564) | -0.04 ±0.01 | yes |
| Food | 30 | 18% (12185) | 21% (10911) | 26% (1904) | +0.07 ±0.01 | yes |
| Food | 60 | 18% (10311) | 20% (9747) | 23% (4942) | +0.05 ±0.01 | yes |
| Science | 30 | 19% (13862) | 22% (9864) | 18% (1274) | +0.03 ±0.01 | yes |
| Science | 60 | 20% (12449) | 21% (10620) | 14% (1931) | -0.02 ±0.01 | yes |
| Prestige | 30 | 19% (20692) | 27% (4233) | 24% (75) | +0.12 ±0.01 | yes |
| Prestige | 60 | 15% (14038) | 25% (9447) | 36% (1515) | +0.20 ±0.01 | yes |

| Earned a year, all four taken together | Year | The winner earned | The others | Ten more a year goes with | The usual gap | That gap goes with | Sure |
|---|---|---|---|---|---|---|---|
| Energy | 30 | 68 | 59 | -0.1 ±0.1 points | 39 | 0 ±1 points | no |
| Energy | 60 | 295 | 221 | 0.0 ±0.0 points | 190 | -1 ±1 points | yes |
| Food | 30 | 82 | 70 | +0.9 ±0.1 points | 51 | +5 ±1 points | yes |
| Food | 60 | 373 | 242 | +0.1 ±0.0 points | 260 | +3 ±1 points | yes |
| Science | 30 | 79 | 73 | +0.6 ±0.1 points | 50 | +3 ±1 points | yes |
| Science | 60 | 260 | 199 | +0.2 ±0.0 points | 156 | +3 ±1 points | yes |
| Prestige | 30 | 48 | 38 | +2.3 ±0.2 points | 26 | +6 ±1 points | yes |
| Prestige | 60 | 350 | 186 | +0.4 ±0.0 points | 224 | +11 ±1 points | yes |

How the numbers were reached:
- **Worlds held:** how many worlds earning the resource a system had on its rings, awake or not, counted at the start of the year; in brackets how many systems that was. "Goes together with winning" compares the five systems of the same game: 0 is no link at all, +1 would mean that whoever holds most always wins.
- **Earned a year:** what planets, capital and technologies bring in, with every planet awake. Fights, comets and wrecks are left out, and so is the bonus a rival gets from the difficulty, so its extra earnings are not read as worth.
- **Ten more a year:** how many points of chance out of a hundred go with ten more of it, while the other three stay as they are, comparing only systems of the same game. Ten is much in year 30 and little in year 60, so "the usual gap" says how far apart the systems of one game typically are, and what that much more goes with. Prestige is the score itself, so part of its number is no surprise.
- **Sure:** the margin (±) is where 95 of 100 redraws of the maps fall; "no" means that the number could be nothing but chance. Going together is not the same as causing: a system that is winning also has the Energy for more worlds.

### What each planet is worth

From 5000 games, counted from run to run since rules number 38. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even, and a world a system begins the game with is not counted as taken.

| Rarity | Its holder at the end won | Allowing for who took it | Worlds held at the end, all games |
|---|---|---|---|
| The Heart | 47% | +13 ±1 | 4990 |
| Legendary | 25% | +1 ±1 | 49966 |
| Rare | 18% | 0 ±1 | 50590 |
| Common | 13% | -1 ±1 | 38839 |

| World | Rarity | Earns | Its holder at the end won | Holder's place | Taken in year | Allowing for who took it | Games behind it | Taken in, of games it was in | |
|---|---|---|---|---|---|---|---|---|---|
| Nereid | legendary | Prestige | 56% | 1.8 | 57 | +30 ±1 | 2769 | 2845 of 3030 |  |
| Cynosure | the Heart | Energy and Food and Science and Prestige | 47% | 2.1 | 65 | +13 ±1 | 4990 | 4990 of 5000 |  |
| Aurelune | legendary | Prestige and Food | 37% | 2.4 | 57 | +12 ±1 | 2754 | 2818 of 3022 |  |
| Celestine | legendary | Prestige and Food | 32% | 2.5 | 57 | +6 ±1 | 2697 | 2750 of 2970 |  |
| Calypso | legendary | Food and Prestige | 31% | 2.5 | 58 | +7 ±1 | 2137 | 2322 of 3132 |  |
| Gemina | legendary | Energy and Science | 29% | 2.6 | 56 | +3 ±1 | 2849 | 2882 of 2992 |  |
| Nephele | rare | Prestige and Food | 29% | 2.6 | 46 | +8 ±2 | 1905 | 2145 of 2993 |  |
| Proserpine | legendary | Prestige | 29% | 2.6 | 58 | +5 ±1 | 2099 | 2291 of 3024 |  |
| Thetis | legendary | Science | 28% | 2.6 | 57 | +6 ±1 | 2289 | 2485 of 3032 |  |
| Magnolia | rare | Food and Prestige | 26% | 2.6 | 45 | +6 ±2 | 1834 | 2053 of 2914 |  |
| Lucerne | rare | Prestige | 26% | 2.7 | 52 | +3 ±2 | 1697 | 1803 of 2873 |  |
| Chiara | rare | Prestige | 24% | 2.7 | 51 | +1 ±2 | 1910 | 2054 of 2959 |  |
| Hestia | legendary | Food | 24% | 2.9 | 60 | -2 ±1 | 2618 | 2675 of 3004 |  |
| Iridane | rare | Prestige and Science | 23% | 2.7 | 49 | +4 ±2 | 1513 | 1875 of 2909 |  |
| Tarantelle | rare | Food | 22% | 3.0 | 43 | 0 ±2 | 2193 | 2320 of 2926 |  |
| Nivane | legendary | Food | 22% | 3.0 | 56 | -3 ±1 | 2737 | 2788 of 2995 |  |
| Nacre | common | Prestige | 22% | 2.8 | 51 | +2 ±2 | 846 | 1040 of 2775 |  |
| Ondine | legendary | Food | 22% | 3.0 | 57 | -3 ±1 | 2588 | 2660 of 3001 |  |
| Dandelle | common | Food | 22% | 3.1 | 46 | +1 ±2 | 1049 | 1446 of 2881 |  |
| Corvane | legendary | Science | 21% | 3.0 | 57 | -5 ±1 | 2778 | 2821 of 2968 |  |
| Zephyrine | rare | Energy and Prestige | 21% | 2.8 | 46 | +2 ±2 | 1636 | 1956 of 2981 |  |
| Nocturne | rare | Food and Science | 21% | 2.9 | 40 | +3 ±2 | 1470 | 1930 of 2906 |  |
| Thalor | rare | Food and Energy | 21% | 2.9 | 42 | +4 ±2 | 1637 | 2033 of 2908 |  |
| Cataline | rare | Energy and Food | 21% | 3.0 | 42 | +3 ±2 | 1550 | 2008 of 2948 |  |
| Mirador | legendary | Prestige | 20% | 2.9 | 62 | +1 ±2 | 1558 | 1927 of 3075 |  |
| Rill | common | Prestige | 20% | 2.9 | 49 | +1 ±3 | 509 | 793 of 2746 |  |
| Perenna | legendary | Energy | 20% | 3.0 | 58 | -4 ±1 | 2666 | 2723 of 3010 |  |
| Vernelle | rare | Food and Energy | 20% | 2.9 | 42 | +2 ±2 | 1648 | 2118 of 2944 |  |
| Kharon | legendary | Energy | 20% | 3.0 | 56 | -4 ±1 | 2568 | 2639 of 2930 |  |
| Skadi | rare | Prestige and Science | 20% | 2.8 | 45 | +2 ±2 | 1461 | 1886 of 2951 |  |
| Umber | common | Prestige | 19% | 2.8 | 57 | +1 ±2 | 524 | 833 of 2715 |  |
| Mirage | rare | Prestige | 19% | 2.8 | 54 | 0 ±2 | 1120 | 1354 of 2978 |  |
| Argent | legendary | Energy | 19% | 3.0 | 55 | -3 ±2 | 1826 | 1942 of 2834 |  |
| Tally | common | Prestige | 19% | 2.8 | 52 | +1 ±3 | 480 | 734 of 2748 |  |
| Solenne | rare | Prestige | 19% | 2.9 | 52 | +1 ±2 | 1516 | 1735 of 2878 |  |
| Isolde | legendary | Science | 19% | 3.0 | 55 | -2 ±2 | 2068 | 2224 of 3000 |  |
| Eldrane | legendary | Energy | 19% | 3.1 | 57 | -5 ±1 | 2420 | 2501 of 2915 |  |
| Tenebra | rare | Science | 19% | 3.1 | 45 | -4 ±1 | 2345 | 2482 of 2966 |  |
| Meloria | common | Prestige | 19% | 2.9 | 53 | -1 ±3 | 504 | 796 of 2782 |  |
| Hibernia | rare | Food | 19% | 3.1 | 44 | -2 ±2 | 2028 | 2210 of 2966 |  |
| Aurelle | rare | Prestige | 19% | 2.9 | 51 | -1 ±2 | 1736 | 1918 of 2975 |  |
| Vigil | common | Prestige | 19% | 2.9 | 55 | -1 ±3 | 481 | 762 of 2816 |  |
| Victrix | rare | Prestige | 19% | 2.9 | 55 | 0 ±2 | 1067 | 1356 of 2938 |  |
| Phaedra | legendary | Food | 18% | 3.1 | 57 | -2 ±1 | 1973 | 2194 of 3128 |  |
| Lumen | common | Prestige | 18% | 3.0 | 53 | +1 ±2 | 529 | 765 of 2721 |  |
| Snowmere | common | Prestige | 18% | 3.0 | 52 | 0 ±3 | 462 | 730 of 2791 |  |
| Helion | rare | Energy and Prestige | 18% | 2.9 | 51 | 0 ±2 | 1412 | 1885 of 2993 |  |
| Ravel | common | Prestige | 18% | 3.0 | 55 | 0 ±2 | 581 | 884 of 2787 |  |
| Tarn | common | Energy | 17% | 3.2 | 49 | -1 ±2 | 801 | 1277 of 2997 |  |
| Isfell | common | Prestige | 17% | 3.0 | 53 | -1 ±3 | 434 | 695 of 2854 |  |
| Orpheon | legendary | Science | 17% | 3.1 | 55 | -3 ±2 | 1919 | 2072 of 3038 |  |
| Citrine | common | Prestige | 17% | 2.9 | 54 | -1 ±2 | 531 | 816 of 2778 |  |
| Saffron | common | Prestige | 17% | 2.9 | 50 | -2 ±3 | 555 | 802 of 2778 |  |
| Maw | common | Prestige | 17% | 3.0 | 53 | -2 ±3 | 503 | 734 of 2744 |  |
| Olympe | rare | Prestige and Energy | 17% | 2.9 | 50 | -1 ±2 | 1390 | 1848 of 2937 |  |
| Elysia | common | Food | 17% | 3.2 | 46 | -1 ±2 | 912 | 1319 of 2882 |  |
| Morwen | rare | Science | 17% | 3.2 | 43 | -1 ±2 | 1872 | 2113 of 2977 |  |
| Strata | common | Prestige | 17% | 3.0 | 53 | -4 ±3 | 419 | 714 of 2746 |  |
| Valdris | legendary | Energy | 17% | 3.1 | 56 | -3 ±2 | 1643 | 1785 of 3033 |  |
| Lorelei | common | Prestige | 16% | 3.1 | 51 | 0 ±3 | 479 | 757 of 2705 |  |
| Morrow | legendary | Science | 16% | 3.2 | 60 | -2 ±2 | 1393 | 1791 of 3025 |  |
| Coralie | common | Prestige | 16% | 3.0 | 53 | -1 ±2 | 558 | 798 of 2756 |  |
| Brasier | common | Prestige | 16% | 3.1 | 54 | -1 ±3 | 405 | 758 of 2793 |  |
| Skerry | rare | Energy | 16% | 3.2 | 44 | -2 ±2 | 1274 | 1661 of 2860 |  |
| Halden | common | Food | 16% | 3.3 | 47 | -1 ±2 | 563 | 1201 of 2827 |  |
| Verdane | common | Food | 16% | 3.3 | 48 | -1 ±2 | 501 | 1159 of 2859 |  |
| Cairn | rare | Food | 16% | 3.3 | 44 | -3 ±2 | 1618 | 1930 of 2938 |  |
| Pellucid | rare | Science | 15% | 3.2 | 44 | -3 ±2 | 1618 | 1889 of 2934 |  |
| Dewlight | common | Food | 15% | 3.3 | 48 | -1 ±2 | 627 | 1260 of 2986 |  |
| Candela | common | Science | 15% | 3.2 | 44 | -1 ±2 | 668 | 1193 of 2841 |  |
| Frostmere | common | Food | 15% | 3.4 | 52 | 0 ±2 | 477 | 1196 of 3169 |  |
| Quill | common | Science | 15% | 3.2 | 46 | 0 ±2 | 685 | 1178 of 2817 |  |
| Cypress | common | Food | 15% | 3.3 | 45 | -3 ±2 | 506 | 1135 of 2820 |  |
| Damson | common | Food | 15% | 3.3 | 46 | -2 ±2 | 575 | 1188 of 2814 |  |
| Bellona | rare | Energy | 15% | 3.2 | 46 | -4 ±2 | 1766 | 2021 of 2948 |  |
| Dusken | common | Food | 14% | 3.3 | 49 | -2 ±2 | 522 | 1064 of 2798 |  |
| Scoria | common | Prestige | 14% | 3.1 | 53 | -3 ±3 | 418 | 730 of 2849 |  |
| Cindral | common | Prestige | 14% | 3.1 | 56 | -2 ±2 | 492 | 804 of 2832 |  |
| Tansy | common | Food | 14% | 3.4 | 50 | 0 ±2 | 563 | 1193 of 2939 |  |
| Cordelia | legendary | Energy | 14% | 3.2 | 56 | -4 ±2 | 1617 | 1872 of 2963 |  |
| Silvane | rare | Energy and Science | 14% | 3.2 | 41 | -1 ±2 | 1129 | 1781 of 2948 |  |
| Umbriel | rare | Energy | 14% | 3.3 | 48 | -3 ±2 | 1069 | 1501 of 2945 |  |
| Cascada | rare | Food | 13% | 3.3 | 44 | -4 ±2 | 1551 | 1849 of 2903 |  |
| Merrow | common | Food | 13% | 3.4 | 46 | -3 ±2 | 533 | 1198 of 2915 |  |
| Crevane | common | Science | 13% | 3.4 | 52 | -1 ±2 | 308 | 1046 of 2855 |  |
| Tourmaline | common | Food | 13% | 3.3 | 47 | -2 ±2 | 513 | 1193 of 2876 |  |
| Halcyon | common | Food | 13% | 3.3 | 55 | -3 ±2 | 542 | 1218 of 3163 |  |
| Violane | rare | Science | 13% | 3.2 | 46 | -4 ±2 | 921 | 1410 of 2957 |  |
| Auric | common | Food | 13% | 3.3 | 49 | -1 ±2 | 652 | 1276 of 2938 |  |
| Hush | common | Science | 13% | 3.5 | 53 | -1 ±2 | 317 | 1022 of 2942 |  |
| Iris | common | Food | 13% | 3.3 | 53 | -2 ±2 | 493 | 1183 of 3168 |  |
| Calder | common | Food | 12% | 3.4 | 49 | -1 ±2 | 456 | 1126 of 2917 |  |
| Marigold | common | Food | 12% | 3.4 | 51 | -1 ±2 | 587 | 1162 of 2953 |  |
| Kelda | common | Energy | 12% | 3.3 | 56 | -2 ±2 | 304 | 1056 of 3011 |  |
| Amberley | common | Food | 12% | 3.4 | 52 | +2 ±2 | 399 | 1125 of 2874 |  |
| Hollowell | common | Food | 12% | 3.5 | 50 | -1 ±2 | 557 | 1197 of 2883 |  |
| Solfa | common | Food | 12% | 3.4 | 46 | -3 ±2 | 501 | 1147 of 2894 |  |
| Sirocco | common | Prestige | 12% | 3.1 | 55 | -3 ±3 | 403 | 674 of 2729 |  |
| Embry | common | Prestige | 12% | 3.2 | 54 | -2 ±3 | 407 | 714 of 2816 |  |
| Glasswing | common | Science | 12% | 3.4 | 46 | 0 ±2 | 483 | 1119 of 2915 |  |
| Fontane | common | Food | 12% | 3.3 | 49 | -1 ±2 | 441 | 1156 of 2838 |  |
| Nautile | rare | Science | 12% | 3.4 | 46 | -4 ±2 | 1069 | 1476 of 2881 |  |
| Librane | common | Energy | 11% | 3.3 | 52 | -3 ±2 | 495 | 1178 of 3089 |  |
| Hoar | common | Science | 11% | 3.4 | 50 | -2 ±2 | 285 | 1027 of 2807 |  |
| Tephra | common | Food | 11% | 3.5 | 49 | 0 ±2 | 411 | 1174 of 2909 |  |
| Maren | common | Energy | 11% | 3.3 | 49 | -1 ±2 | 403 | 1150 of 3042 |  |
| Bracken | common | Food | 11% | 3.3 | 46 | -2 ±2 | 480 | 1178 of 2909 |  |
| Lagune | common | Science | 11% | 3.5 | 56 | 0 ±2 | 346 | 1030 of 2932 |  |
| Mirk | common | Energy | 11% | 3.5 | 53 | -2 ±2 | 405 | 1074 of 3093 |  |
| Lodestar | common | Science | 10% | 3.5 | 50 | -2 ±2 | 364 | 1106 of 2938 |  |
| Cenote | common | Science | 10% | 3.6 | 51 | 0 ±2 | 307 | 1042 of 3018 |  |
| Gyre | common | Energy | 10% | 3.5 | 49 | +1 ±2 | 371 | 1052 of 2885 |  |
| Gloam | common | Science | 10% | 3.5 | 52 | -2 ±2 | 283 | 1020 of 2988 |  |
| Threshold | common | Science | 10% | 3.5 | 54 | -3 ±2 | 308 | 955 of 2922 |  |
| Varuna | common | Energy | 10% | 3.4 | 52 | -1 ±2 | 448 | 1123 of 2935 |  |
| Opaline | common | Energy | 10% | 3.5 | 54 | 0 ±2 | 471 | 1127 of 3061 |  |
| Corrin | common | Energy | 10% | 3.5 | 54 | 0 ±2 | 325 | 1014 of 2876 |  |
| Heliodor | common | Energy | 9% | 3.5 | 57 | 0 ±2 | 521 | 1205 of 3104 |  |
| Kindle | common | Food | 9% | 3.5 | 50 | -3 ±2 | 396 | 1123 of 2970 |  |
| Vitrine | common | Science | 9% | 3.5 | 50 | -2 ±2 | 228 | 981 of 2937 |  |
| Bastion | common | Energy | 9% | 3.6 | 55 | 0 ±2 | 431 | 1094 of 3038 |  |
| Pallas | common | Science | 9% | 3.5 | 44 | -1 ±2 | 261 | 940 of 2874 |  |
| Anvil | rare | Energy | 9% | 3.4 | 48 | -4 ±2 | 980 | 1524 of 3008 |  |
| Sunder | common | Energy | 9% | 3.5 | 47 | -1 ±2 | 356 | 1061 of 2890 |  |
| Fumara | common | Energy | 9% | 3.6 | 52 | -1 ±2 | 317 | 1075 of 2942 |  |
| Pyrrha | rare | Energy | 8% | 3.5 | 46 | -5 ±2 | 949 | 1503 of 2974 |  |
| Hollin | common | Science | 8% | 3.6 | 51 | -3 ±2 | 315 | 1062 of 3014 |  |
| Halgrim | rare | Science | 8% | 3.5 | 45 | -5 ±2 | 842 | 1334 of 2915 |  |
| Pelagia | common | Science | 8% | 3.6 | 52 | -2 ±2 | 337 | 986 of 3025 |  |
| Marisol | common | Science | 8% | 3.7 | 48 | -1 ±2 | 342 | 1018 of 2952 |  |
| Obsid | common | Energy | 8% | 3.5 | 58 | -1 ±2 | 382 | 1065 of 3123 |  |
| Ferrow | common | Science | 8% | 3.5 | 53 | -2 ±2 | 230 | 958 of 3051 |  |
| Floe | common | Energy | 8% | 3.5 | 54 | -1 ±2 | 297 | 1032 of 2997 |  |
| Rime | common | Science | 8% | 3.6 | 41 | -3 ±2 | 237 | 913 of 2776 |  |
| Lazuline | rare | Energy | 8% | 3.5 | 48 | -7 ±2 | 864 | 1390 of 2969 |  |
| Anthra | common | Energy | 7% | 3.5 | 52 | -3 ±2 | 349 | 1060 of 2920 |  |
| Dawnmere | common | Energy | 7% | 3.5 | 53 | -2 ±2 | 436 | 1085 of 3088 |  |
| Pinea | common | Science | 6% | 3.7 | 55 | -3 ±2 | 263 | 964 of 3032 |  |
| Brimhold | common | Energy | 6% | 3.5 | 55 | -2 ±2 | 268 | 1015 of 2966 |  |
| Kiln | common | Science | 6% | 3.7 | 56 | -2 ±2 | 238 | 981 of 3041 |  |
| Oriel | common | Energy | 6% | 3.6 | 55 | -1 ±2 | 295 | 1049 of 2910 |  |
| Ashlar | common | Science | 6% | 3.6 | 58 | -6 ±2 | 248 | 963 of 3017 |  |
| Aubade | common | Science | 5% | 3.6 | 48 | -3 ±2 | 335 | 1043 of 2896 |  |

How the numbers were reached:
- **Its holder at the end won:** of the games in which some system took the world and still held it in year 90, the share that this system won, with its average place and the average year it took the world. "Games behind it" counts those games; the other column also counts games in which it was given up again.
- **Allowing for who took it:** a strong system takes more and better worlds, so the plain number flatters some. This one takes everybody who ever took the world, kept or not, and holds them against all systems that took any world at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that those who took it won 5 games in a hundred more than such systems do. It cannot allow for everything: who can pay for a legendary world has saved more.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases, a little wider where several games share a map. With 143 worlds, about 7 fall outside their margin by luck. A world is marked "too few" below 60 games.

### How often each technology wins

From 5000 games, counted from run to run since rules number 38. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Technology | Belongs to | A system that learned it won | Allowing for who learned it | Among its first three | With two or more planets of its element | Learned in year | Systems that learned it | |
|---|---|---|---|---|---|---|---|---|
| Famous Skies | Prestige | 26% | +4 ±1 | -3 ±4 (485) | - | 48 | 11198 of 25000 |  |
| Undertow | Water | 25% | +1 ±1 | -1 ±2 (1002) | 0 ±1 (10765) | 43 | 11914 of 25000 |  |
| Deep Wells | Water | 25% | +1 ±1 | -3 ±3 (610) | 0 ±1 (10069) | 44 | 10664 of 25000 |  |
| First Light | Light | 24% | 0 ±1 | - | 0 ±1 (12043) | 47 | 12668 of 25000 |  |
| Monuments | Prestige | 23% | +2 ±1 | - | - | 53 | 13468 of 25000 |  |
| Great Lenses | Light | 23% | -1 ±1 | -2 ±3 (914) | -1 ±1 (10067) | 46 | 11345 of 25000 |  |
| Resonance | Shadow | 23% | -1 ±1 | -3 ±2 (1170) | -1 ±1 (10821) | 43 | 12529 of 25000 |  |
| Focus | Light | 23% | 0 ±1 | 0 ±3 (779) | 0 ±1 (12324) | 47 | 14320 of 25000 |  |
| Chorus | Shadow | 23% | -1 ±1 | - | -1 ±1 (8749) | 47 | 9034 of 25000 |  |
| Nightfall | Shadow | 23% | -1 ±1 | -3 ±3 (865) | -1 ±1 (9396) | 44 | 10418 of 25000 |  |
| Flood | Water | 23% | 0 ±1 | - | -1 ±1 (12190) | 41 | 14704 of 25000 |  |
| Heralds | Prestige | 22% | 0 ±1 | -4 ±1 (2997) | - | 36 | 14924 of 25000 |  |
| Brittle Cold | Ice | 22% | -2 ±1 | - | -2 ±1 (8380) | 47 | 9044 of 25000 |  |
| Metropolis | Food | 22% | +2 ±1 | - | - | 42 | 19419 of 25000 |  |
| Applied Theory | Science | 21% | +1 ±1 | - | - | 25 | 20422 of 25000 |  |
| Terraforming | none | 21% | +1 ±1 | - | - | 25 | 16225 of 25000 |  |
| Irrigation | Food | 21% | 0 ±1 | 0 ±1 (7880) | - | 19 | 15839 of 25000 |  |
| Shining Capital | none | 21% | +2 ±1 | +3 ±1 (10785) | - | 17 | 19434 of 25000 |  |
| Survey Corps | Science | 21% | 0 ±1 | 0 ±1 (7148) | - | 21 | 17122 of 25000 |  |
| Settlers | Food | 20% | -1 ±1 | 0 ±1 (7628) | - | 23 | 19193 of 25000 |  |
| Shared Archives | Science | 20% | 0 ±1 | 0 ±1 (7584) | - | 16 | 14980 of 25000 |  |
| The Long Loan | Energy | 20% | +1 ±1 | - | - | 34 | 17606 of 25000 |  |
| Bulk Orders | Energy | 20% | -1 ±1 | 0 ±1 (8074) | - | 23 | 18895 of 25000 |  |
| Star Collectors | Energy | 20% | 0 ±1 | +1 ±1 (7377) | - | 22 | 15769 of 25000 |  |
| Arcologies | none | 20% | +1 ±1 | - | - | 29 | 16649 of 25000 |  |
| Star Drive | none | 20% | +1 ±1 | +3 ±1 (4115) | - | 27 | 12155 of 25000 |  |
| Wildfire | Fire | 20% | -3 ±1 | -4 ±2 (1043) | -2 ±1 (9729) | 43 | 11174 of 25000 |  |
| Ambush | fighting | 19% | -1 ±1 | - | - | 42 | 12515 of 25000 |  |
| Kindling | Fire | 19% | -3 ±1 | -4 ±2 (1622) | -1 ±1 (10583) | 39 | 13337 of 25000 |  |
| Slingshot | fighting | 19% | -2 ±1 | - | - | 49 | 9382 of 25000 |  |
| Siege Craft | fighting | 19% | -2 ±1 | -7 ±5 (234) | - | 55 | 3207 of 25000 |  |
| Tempered Ice | Ice | 19% | -3 ±1 | +2 ±4 (401) | -3 ±1 (6572) | 45 | 6840 of 25000 |  |
| Flashover | Fire | 19% | -2 ±1 | - | -1 ±1 (10715) | 35 | 16927 of 25000 |  |
| Glacier Plates | Ice | 18% | -2 ±1 | -2 ±2 (1316) | -2 ±1 (5088) | 32 | 7313 of 25000 |  |
| Hardened Crust | fighting | 14% | -4 ±1 | -3 ±3 (971) | - | 29 | 2936 of 25000 |  |

How the numbers were reached:
- **A system that learned it won:** of all systems that learned the technology, the share that won their game. A technology nearly everybody learns has to come out near a fifth, and a late one comes out high, because systems that are ahead get further.
- **Allowing for who learned it:** reached the same way as for planets. The systems that learned it are held against all systems that learned any technology at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that they won 5 games in a hundred more than such systems do. It cannot allow for the choice itself: a player takes the one of three that suits it best.
- **Among its first three, and with two or more planets of its element:** the same number for only these systems, held against others like them (those learning one of their first three; those with as many planets of that element at that moment). In brackets how many systems that is.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 35 technologies, about 2 fall outside their margin by luck.

### How often each calling of the capital wins

From 5000 games, counted from run to run since rules number 38. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Calling | Systems that chose it | Raised to, on average | Raised to the top | It won | Allowing for who chose it | |
|---|---|---|---|---|---|---|
| Exchange | 11166 of 25000 | level 4.9 | 94% | 19% | 0 ±1 |  |
| Granary | 7148 of 25000 | level 4.9 | 91% | 21% | 0 ±1 |  |
| Academy | 6686 of 25000 | level 4.8 | 87% | 20% | 0 ±1 |  |
| Court | 0 of 25000 | - | - | - | - | nobody chose it |
| War Council | 0 of 25000 | - | - | - | - | nobody chose it |
| Citadel | 0 of 25000 | - | - | - | - | nobody chose it |

How the numbers were reached:
- **Raised to:** the level at the end, from 1 to 5. **Allowing for who chose it:** the systems that chose it are held against all systems that chose any calling at a like moment (same part of the game, same place in Strength, first, second or further back in Prestige), as for planets.
- This table shows only what the players chose. The computer players of Tough and Fierce choose among the three that bring Energy, Food and Science, whichever they earn least of; so it cannot say whether one calling is better than another. The fair test can.

**The fair test of the callings.** 200 maps, each played six times, counted from run to run since rules number 38: the same game up to year 22, where the first player is dealt another calling each time and plays on as it otherwise would. These games are in no other table.

| Calling dealt to the first player | It won | Against the average of the six | Raised to, on average | Raised to the top | Games |
|---|---|---|---|---|---|
| Court, dealt | 14.0% ±4.8 | +2.0 ±3.5 | level 4.4 | 57% | 200 |
| War Council, dealt | 14.0% ±4.8 | +2.0 ±3.6 | level 4.4 | 60% | 200 |
| Academy, dealt | 12.0% ±4.5 | 0.0 ±3.8 | level 4.4 | 62% | 200 |
| Citadel, dealt | 11.5% ±4.4 | -0.5 ±3.2 | level 4.3 | 57% | 200 |
| Granary, dealt | 11.0% ±4.3 | -1.0 ±3.4 | level 4.4 | 66% | 200 |
| Exchange, dealt | 9.5% ±4.1 | -2.5 ±3.4 | level 4.8 | 91% | 200 |

| The Granary against | Points of winning | More than chance |
|---|---|---|
| Exchange, on the same maps | +1.5 ±5.1 | no |
| Academy, on the same maps | -1.0 ±5.6 | no |
| Court, on the same maps | -3.0 ±5.4 | no |
| War Council, on the same maps | -3.0 ±5.5 | no |
| Citadel, on the same maps | -0.5 ±5.3 | no |

It says what a calling is worth to this computer player, which raises it and builds around it by its own rules; the margins (±) are where chance alone falls in 95 of 100 cases.

### How often each set bonus wins

From 5000 games, rules number 38. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even. Each cell: how often such a system won, then how much more often than systems holding as many planets, then how many systems that was.

| In year 30 | Without it | The bonus of two | Of four | Of six |
|---|---|---|---|---|
| Fire | 20% (+1 ±1, 14988) | 19% (-2 ±1, 8670) | 22% (-1 ±2, 1308) | 24% (-3 ±15, 34) |
| Ice | 19% (0 ±1, 15377) | 21% (0 ±1, 8572) | 22% (-1 ±3, 1021) | 33% (+6 ±16, 30) |
| Water | 17% (-2 ±1, 13465) | 22% (+2 ±1, 9880) | 32% (+9 ±2, 1610) | 36% (+9 ±13, 45) |
| Light | 18% (-1 ±1, 15151) | 22% (+1 ±1, 8825) | 30% (+7 ±3, 1007) | 41% (+14 ±21, 17, too few) |
| Shadow | 18% (-1 ±1, 15350) | 22% (+1 ±1, 8393) | 28% (+5 ±2, 1228) | 14% (-14 ±16, 29, too few) |
| Energy | 19% (+1 ±1, 13037) | 21% (-1 ±1, 9796) | 22% (-2 ±2, 2091) | 30% (+3 ±10, 76) |
| Food | 17% (-2 ±1, 11922) | 22% (+1 ±1, 11103) | 26% (+4 ±2, 1947) | 36% (+8 ±17, 28, too few) |
| Science | 18% (-1 ±1, 13656) | 22% (+2 ±1, 9898) | 20% (-2 ±2, 1427) | 21% (-4 ±19, 19, too few) |
| Prestige | 18% (-1 ±1, 20452) | 27% (+5 ±1, 4464) | 27% (+1 ±9, 84) | - (0) |

| In year 60 | Without it | The bonus of two | Of four | Of six |
|---|---|---|---|---|
| Fire | 22% (+2 ±1, 10666) | 19% (-2 ±1, 10723) | 19% (-2 ±1, 3391) | 22% (+1 ±5, 220) |
| Ice | 20% (0 ±1, 11073) | 20% (0 ±1, 10682) | 19% (-2 ±1, 2877) | 23% (+2 ±4, 368) |
| Water | 14% (-6 ±1, 8603) | 21% (+1 ±1, 11737) | 28% (+8 ±1, 4045) | 35% (+13 ±3, 615) |
| Light | 16% (-3 ±1, 9114) | 21% (+1 ±1, 12092) | 25% (+4 ±1, 3496) | 33% (+11 ±5, 298) |
| Shadow | 17% (-2 ±1, 10750) | 21% (0 ±1, 10541) | 26% (+5 ±1, 3389) | 31% (+9 ±5, 320) |
| Energy | 20% (+1 ±1, 10532) | 20% (0 ±1, 11508) | 18% (-3 ±1, 2845) | 22% (0 ±8, 115) |
| Food | 17% (-2 ±1, 9852) | 20% (0 ±1, 9847) | 24% (+3 ±1, 4786) | 27% (+5 ±4, 515) |
| Science | 20% (0 ±1, 12068) | 21% (+1 ±1, 10674) | 16% (-4 ±2, 2180) | 14% (-7 ±9, 78) |
| Prestige | 14% (-5 ±1, 13461) | 25% (+5 ±1, 9926) | 36% (+15 ±2, 1557) | 55% (+34 ±11, 56) |

How the numbers were reached:
- **Which bonus:** the highest one a system had at the start of that year, as the game counts it, with every planet awake. A system with the bonus of six is not counted again under four or two, so a column shows what stopping there goes with.
- **More often than systems holding as many planets:** a system that is ahead holds more planets and so reaches more bonuses, which flatters the plain number. This one holds each system against all systems with the same number of planets in that year: +5 means 5 games in a hundred more than those. It cannot allow for everything: who reaches six of a kind has often chosen its worlds well in other ways too.
- **Elements carry resources:** the worlds of an element do not earn all resources equally often, so an element's numbers are partly those of its resources. Most often: Fire with Energy (14 worlds) and least with Science (5), Ice with Science (11 worlds) and least with Food (7), Water with Food (16 worlds) and least with Energy (9), Light with Prestige (12 worlds) and least with Energy (6), Shadow with Science (11 worlds) and least with Prestige (7).
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 54 cells in a table, about 3 fall outside their margin by luck.
