# What each resource, planet, technology and calling of the capital is worth, by difficulty

Made every night on GitHub's machines (`.github/workflows/nightly.yml`), or by `npm run galaxy4-sim -- --foes=fierce --kinds=std --n=200` (and with `--size=large`): the first player thinks like the rivals but has no bonus. The same between equals: `BALANCE-galaxy4.md`.

## Fierce, Standard map

### What each resource is worth

From 5000 games on 5000 maps (numbers 1 to 5000), rules number 15. The games are played by the computer players, the four rivals with the bonus of Fierce, so this is what a resource is worth to them. A fifth is even.

| Worlds held that earn it | Year | Systems with none or one win | With two or three | With four or more | Goes together with winning | Sure |
|---|---|---|---|---|---|---|
| Energy | 30 | 19% (13134) | 21% (10135) | 22% (1731) | +0.02 ±0.02 | yes |
| Energy | 60 | 20% (11459) | 20% (11213) | 19% (2328) | -0.02 ±0.01 | yes |
| Food | 30 | 17% (12748) | 22% (10673) | 33% (1579) | +0.11 ±0.02 | yes |
| Food | 60 | 17% (11960) | 20% (8743) | 28% (4297) | +0.12 ±0.01 | yes |
| Science | 30 | 20% (12950) | 20% (10592) | 18% (1458) | 0.00 ±0.01 | no |
| Science | 60 | 21% (12924) | 19% (10419) | 17% (1657) | -0.03 ±0.01 | yes |
| Prestige | 30 | 21% (19421) | 17% (5323) | 12% (256) | -0.05 ±0.01 | yes |
| Prestige | 60 | 21% (13866) | 20% (8875) | 14% (2259) | -0.04 ±0.01 | yes |

| Earned a year, all four taken together | Year | The winner earned | The others | Ten more a year goes with | The usual gap | That gap goes with | Sure |
|---|---|---|---|---|---|---|---|
| Energy | 30 | 68 | 64 | +0.3 ±0.2 points | 32 | +1 ±1 points | yes |
| Energy | 60 | 252 | 241 | 0.0 ±0.0 points | 149 | 0 ±1 points | no |
| Food | 30 | 83 | 70 | +1.0 ±0.1 points | 45 | +5 ±1 points | yes |
| Food | 60 | 293 | 242 | +0.2 ±0.0 points | 175 | +4 ±1 points | yes |
| Science | 30 | 88 | 87 | +0.3 ±0.1 points | 49 | +1 ±1 points | yes |
| Science | 60 | 244 | 235 | 0.0 ±0.0 points | 123 | 0 ±1 points | no |
| Prestige | 30 | 46 | 47 | 0.0 ±0.2 points | 26 | 0 ±1 points | no |
| Prestige | 60 | 226 | 218 | 0.0 ±0.0 points | 124 | 0 ±1 points | no |

How the numbers were reached:
- **Worlds held:** how many worlds earning the resource a system had on its rings, awake or not, counted at the start of the year; in brackets how many systems that was. "Goes together with winning" compares the five systems of the same game: 0 is no link at all, +1 would mean that whoever holds most always wins.
- **Earned a year:** what planets, capital and technologies bring in, with every planet awake. Fights, comets and wrecks are left out, and so is the bonus a rival gets from the difficulty, so its extra earnings are not read as worth.
- **Ten more a year:** how many points of chance out of a hundred go with ten more of it, while the other three stay as they are, comparing only systems of the same game. Ten is much in year 30 and little in year 60, so "the usual gap" says how far apart the systems of one game typically are, and what that much more goes with. Prestige is the score itself, so part of its number is no surprise.
- **Sure:** the margin (±) is where 95 of 100 redraws of the maps fall; "no" means that the number could be nothing but chance. Going together is not the same as causing: a system that is winning also has the Energy for more worlds.

### What each planet is worth

From 5000 games, counted from run to run since rules number 15. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even, and a world a system begins the game with is not counted as taken.

| Rarity | Its holder at the end won | Allowing for who took it | Worlds held at the end, all games |
|---|---|---|---|
| The Heart | 74% | +23 ±1 | 4978 |
| Legendary | 28% | +2 ±1 | 39230 |
| Rare | 18% | -1 ±1 | 39997 |
| Common | 12% | -1 ±1 | 58239 |

| World | Rarity | Earns | Its holder at the end won | Holder's place | Taken in year | Allowing for who took it | Games behind it | Taken in, of games it was in | |
|---|---|---|---|---|---|---|---|---|---|
| Cynosure | the Heart | Energy and Food and Science and Prestige | 74% | 1.4 | 65 | +23 ±1 | 4978 | 4990 of 5000 |  |
| Phaedra | legendary | Food | 37% | 2.4 | 52 | +7 ±2 | 2007 | 2059 of 2155 |  |
| Hestia | legendary | Food | 36% | 2.4 | 53 | +6 ±2 | 2073 | 2114 of 2180 |  |
| Gemina | legendary | Energy and Science | 36% | 2.4 | 49 | +7 ±2 | 2032 | 2070 of 2134 |  |
| Ondine | legendary | Food | 35% | 2.4 | 50 | +6 ±2 | 2010 | 2042 of 2088 |  |
| Kharon | legendary | Energy | 33% | 2.5 | 51 | +5 ±2 | 1940 | 1983 of 2100 |  |
| Aurelune | legendary | Prestige and Food | 33% | 2.4 | 51 | +6 ±2 | 2019 | 2049 of 2128 |  |
| Celestine | legendary | Prestige and Food | 32% | 2.4 | 51 | +4 ±2 | 1951 | 2001 of 2104 |  |
| Corvane | legendary | Science | 32% | 2.6 | 51 | +3 ±2 | 2038 | 2078 of 2150 |  |
| Nereid | legendary | Prestige | 30% | 2.3 | 51 | +4 ±2 | 1990 | 2064 of 2104 |  |
| Isolde | legendary | Science | 30% | 2.6 | 51 | +2 ±2 | 1981 | 2027 of 2132 |  |
| Nivane | legendary | Food | 29% | 2.6 | 50 | +3 ±2 | 1970 | 2025 of 2162 |  |
| Calypso | legendary | Food and Prestige | 27% | 2.5 | 52 | +1 ±2 | 1868 | 1937 of 2144 |  |
| Eldrane | legendary | Energy | 26% | 2.7 | 50 | +1 ±2 | 1872 | 1948 of 2132 |  |
| Tenebra | rare | Science | 25% | 2.9 | 42 | +2 ±2 | 1619 | 1672 of 1858 |  |
| Thetis | legendary | Science | 24% | 2.7 | 51 | +1 ±2 | 1781 | 1912 of 2130 |  |
| Bellona | rare | Energy | 24% | 2.9 | 43 | +4 ±2 | 1361 | 1470 of 1777 |  |
| Orpheon | legendary | Science | 23% | 2.8 | 51 | -1 ±2 | 1839 | 1925 of 2143 |  |
| Cairn | rare | Food | 23% | 2.9 | 42 | +3 ±2 | 1315 | 1417 of 1771 |  |
| Solenne | rare | Prestige | 23% | 2.8 | 46 | +3 ±2 | 1415 | 1485 of 1826 |  |
| Proserpine | legendary | Prestige | 23% | 2.6 | 53 | -2 ±2 | 1803 | 1956 of 2157 |  |
| Aurelle | rare | Prestige | 22% | 2.8 | 45 | +1 ±2 | 1409 | 1473 of 1832 |  |
| Tansy | common | Food | 22% | 3.0 | 39 | +3 ±2 | 1118 | 1674 of 3296 |  |
| Chiara | rare | Prestige | 22% | 2.9 | 45 | +1 ±2 | 1355 | 1416 of 1833 |  |
| Cascada | rare | Food | 21% | 2.9 | 42 | +2 ±2 | 1338 | 1466 of 1869 |  |
| Elysia | common | Food | 21% | 3.1 | 40 | +4 ±2 | 1146 | 1696 of 3327 |  |
| Auric | common | Food | 21% | 3.0 | 40 | +2 ±2 | 1084 | 1652 of 3350 |  |
| Frostmere | common | Food | 21% | 3.1 | 39 | +1 ±2 | 676 | 1316 of 3428 |  |
| Argent | legendary | Energy | 21% | 2.9 | 50 | -3 ±2 | 1675 | 1770 of 2000 |  |
| Dandelle | common | Food | 20% | 3.1 | 38 | +2 ±2 | 1138 | 1664 of 3272 |  |
| Mirage | rare | Prestige | 20% | 2.9 | 48 | 0 ±2 | 1223 | 1356 of 1833 |  |
| Iris | common | Food | 20% | 3.1 | 40 | 0 ±2 | 712 | 1373 of 3480 |  |
| Verdane | common | Food | 20% | 3.2 | 39 | 0 ±2 | 595 | 1404 of 3211 |  |
| Marigold | common | Food | 20% | 3.1 | 42 | +2 ±2 | 1082 | 1658 of 3311 |  |
| Nephele | rare | Prestige and Food | 20% | 2.9 | 43 | 0 ±2 | 1308 | 1429 of 1775 |  |
| Thalor | rare | Food and Energy | 19% | 3.0 | 41 | 0 ±2 | 1251 | 1398 of 1798 |  |
| Perenna | legendary | Energy | 19% | 3.0 | 52 | -4 ±2 | 1648 | 1762 of 2052 |  |
| Vernelle | rare | Food and Energy | 18% | 3.0 | 40 | -1 ±2 | 1285 | 1452 of 1827 |  |
| Iridane | rare | Prestige and Science | 18% | 2.9 | 44 | -2 ±2 | 1273 | 1407 of 1810 |  |
| Nocturne | rare | Food and Science | 18% | 3.0 | 41 | 0 ±2 | 1169 | 1403 of 1844 |  |
| Magnolia | rare | Food and Prestige | 18% | 2.9 | 42 | -2 ±2 | 1303 | 1417 of 1753 |  |
| Pellucid | rare | Science | 18% | 3.1 | 42 | 0 ±2 | 1283 | 1426 of 1817 |  |
| Mirador | legendary | Prestige | 18% | 2.9 | 55 | -4 ±2 | 1669 | 1853 of 2161 |  |
| Morrow | legendary | Science | 18% | 3.0 | 55 | -3 ±2 | 1455 | 1746 of 2123 |  |
| Lucerne | rare | Prestige | 17% | 2.9 | 46 | -1 ±2 | 1276 | 1360 of 1828 |  |
| Cypress | common | Food | 17% | 3.3 | 41 | -1 ±2 | 568 | 1355 of 3179 |  |
| Valdris | legendary | Energy | 17% | 3.0 | 53 | -3 ±2 | 1609 | 1755 of 2086 |  |
| Zephyrine | rare | Energy and Prestige | 17% | 3.0 | 42 | -2 ±2 | 1336 | 1432 of 1783 |  |
| Saffron | common | Prestige | 16% | 3.1 | 43 | 0 ±2 | 1214 | 1468 of 3185 |  |
| Solfa | common | Food | 16% | 3.2 | 37 | +1 ±2 | 583 | 1394 of 3224 |  |
| Tarantelle | rare | Food | 16% | 3.2 | 45 | -2 ±2 | 1080 | 1308 of 1796 |  |
| Halcyon | common | Food | 16% | 3.2 | 42 | 0 ±2 | 680 | 1375 of 3542 |  |
| Anvil | rare | Energy | 16% | 3.1 | 45 | +1 ±2 | 1064 | 1294 of 1802 |  |
| Citrine | common | Prestige | 16% | 3.0 | 44 | -2 ±2 | 1101 | 1353 of 3172 |  |
| Cataline | rare | Energy and Food | 16% | 3.1 | 43 | -2 ±2 | 1207 | 1454 of 1884 |  |
| Fontane | common | Food | 16% | 3.3 | 34 | 0 ±2 | 653 | 1406 of 3243 |  |
| Tephra | common | Food | 15% | 3.2 | 44 | +1 ±2 | 739 | 1499 of 3282 |  |
| Skadi | rare | Prestige and Science | 15% | 3.0 | 43 | -2 ±2 | 1256 | 1411 of 1846 |  |
| Tarn | common | Energy | 15% | 3.3 | 42 | -3 ±2 | 1257 | 1727 of 3271 |  |
| Coralie | common | Prestige | 15% | 3.1 | 45 | -1 ±2 | 1194 | 1470 of 3201 |  |
| Pyrrha | rare | Energy | 15% | 3.2 | 47 | +1 ±2 | 1033 | 1290 of 1773 |  |
| Nacre | common | Prestige | 15% | 3.1 | 44 | -1 ±2 | 1241 | 1525 of 3167 |  |
| Helion | rare | Energy and Prestige | 15% | 3.0 | 47 | -3 ±2 | 1191 | 1408 of 1823 |  |
| Amberley | common | Food | 15% | 3.2 | 41 | +1 ±2 | 776 | 1532 of 3329 |  |
| Dewlight | common | Energy | 15% | 3.3 | 40 | +2 ±2 | 882 | 1562 of 3375 |  |
| Bracken | common | Food | 15% | 3.4 | 37 | 0 ±2 | 614 | 1358 of 3266 |  |
| Skerry | rare | Energy | 15% | 3.2 | 43 | -3 ±2 | 1148 | 1327 of 1869 |  |
| Kindle | common | Food | 15% | 3.3 | 42 | 0 ±2 | 745 | 1441 of 3291 |  |
| Hollowell | common | Food | 14% | 3.3 | 41 | 0 ±2 | 690 | 1483 of 3262 |  |
| Halden | common | Food | 14% | 3.2 | 37 | -2 ±2 | 670 | 1370 of 3290 |  |
| Victrix | rare | Prestige | 14% | 3.0 | 49 | -3 ±2 | 1158 | 1301 of 1829 |  |
| Calder | common | Food | 14% | 3.3 | 43 | +3 ±2 | 847 | 1561 of 3263 |  |
| Morwen | rare | Science | 14% | 3.3 | 44 | -3 ±2 | 1108 | 1324 of 1828 |  |
| Olympe | rare | Prestige and Energy | 14% | 3.1 | 47 | -3 ±2 | 1199 | 1423 of 1824 |  |
| Merrow | common | Food | 14% | 3.3 | 36 | -1 ±2 | 625 | 1401 of 3225 |  |
| Quill | common | Science | 13% | 3.3 | 38 | +2 ±2 | 812 | 1556 of 3241 |  |
| Tourmaline | common | Food | 13% | 3.3 | 35 | -1 ±2 | 660 | 1437 of 3230 |  |
| Heliodor | common | Energy | 13% | 3.3 | 40 | +2 ±2 | 909 | 1498 of 3406 |  |
| Dusken | common | Food | 13% | 3.4 | 40 | -2 ±2 | 566 | 1372 of 3261 |  |
| Glasswing | common | Science | 13% | 3.3 | 40 | -1 ±2 | 846 | 1527 of 3273 |  |
| Violane | rare | Science | 13% | 3.4 | 50 | -2 ±2 | 879 | 1236 of 1809 |  |
| Halgrim | rare | Science | 13% | 3.3 | 49 | -4 ±2 | 988 | 1275 of 1812 |  |
| Lazuline | rare | Energy | 12% | 3.3 | 46 | -2 ±2 | 993 | 1245 of 1767 |  |
| Aubade | common | Science | 12% | 3.4 | 37 | -1 ±2 | 771 | 1519 of 3290 |  |
| Opaline | common | Energy | 12% | 3.4 | 40 | 0 ±2 | 902 | 1492 of 3420 |  |
| Candela | common | Science | 12% | 3.4 | 36 | 0 ±2 | 793 | 1493 of 3242 |  |
| Meloria | common | Prestige | 12% | 3.2 | 45 | -3 ±2 | 858 | 1208 of 3139 |  |
| Maw | common | Prestige | 12% | 3.2 | 46 | -3 ±2 | 669 | 1070 of 3117 |  |
| Silvane | rare | Energy and Science | 12% | 3.3 | 41 | -2 ±2 | 1129 | 1385 of 1839 |  |
| Dawnmere | common | Energy | 12% | 3.4 | 38 | -1 ±2 | 797 | 1405 of 3311 |  |
| Brasier | common | Prestige | 12% | 3.2 | 47 | -2 ±2 | 798 | 1210 of 3169 |  |
| Kelda | common | Energy | 11% | 3.5 | 36 | 0 ±2 | 487 | 1311 of 3278 |  |
| Umbriel | rare | Energy | 11% | 3.4 | 45 | -4 ±2 | 1069 | 1330 of 1856 |  |
| Vigil | common | Prestige | 11% | 3.2 | 45 | -5 ±2 | 841 | 1201 of 3161 |  |
| Isfell | common | Prestige | 11% | 3.2 | 44 | -4 ±2 | 869 | 1219 of 3126 |  |
| Scoria | common | Prestige | 11% | 3.1 | 48 | -3 ±2 | 863 | 1297 of 3210 |  |
| Hibernia | common | Prestige | 11% | 3.2 | 44 | -3 ±2 | 819 | 1134 of 3196 |  |
| Nautile | rare | Science | 11% | 3.4 | 47 | -3 ±2 | 976 | 1286 of 1809 |  |
| Damson | common | Science | 11% | 3.5 | 44 | -4 ±2 | 317 | 1173 of 3241 |  |
| Cindral | common | Prestige | 11% | 3.2 | 48 | -4 ±2 | 859 | 1234 of 3140 |  |
| Lumen | common | Prestige | 11% | 3.2 | 46 | -4 ±2 | 752 | 1135 of 3235 |  |
| Crevane | common | Science | 10% | 3.5 | 40 | +1 ±2 | 442 | 1373 of 3208 |  |
| Mirk | common | Energy | 10% | 3.6 | 39 | -2 ±2 | 425 | 1231 of 3390 |  |
| Snowmere | common | Prestige | 10% | 3.3 | 45 | -4 ±2 | 846 | 1152 of 3199 |  |
| Embry | common | Prestige | 10% | 3.2 | 47 | -4 ±2 | 870 | 1256 of 3184 |  |
| Rill | common | Prestige | 10% | 3.3 | 45 | -4 ±2 | 802 | 1174 of 3220 |  |
| Umber | common | Prestige | 10% | 3.3 | 53 | -5 ±2 | 681 | 1145 of 3199 |  |
| Tally | common | Prestige | 10% | 3.3 | 50 | -4 ±2 | 614 | 1070 of 3183 |  |
| Sirocco | common | Prestige | 10% | 3.2 | 49 | -4 ±2 | 763 | 1176 of 3210 |  |
| Ravel | common | Prestige | 9% | 3.3 | 50 | -4 ±2 | 702 | 1136 of 3143 |  |
| Floe | common | Energy | 9% | 3.5 | 37 | -2 ±2 | 508 | 1332 of 3329 |  |
| Strata | common | Prestige | 9% | 3.3 | 46 | -4 ±2 | 756 | 1185 of 3151 |  |
| Gloam | common | Science | 9% | 3.6 | 47 | -3 ±2 | 322 | 1251 of 3327 |  |
| Gyre | common | Energy | 9% | 3.6 | 36 | -1 ±2 | 501 | 1251 of 3325 |  |
| Bastion | common | Energy | 9% | 3.7 | 42 | -4 ±2 | 410 | 1211 of 3397 |  |
| Lorelei | common | Prestige | 8% | 3.3 | 43 | -5 ±2 | 774 | 1116 of 3219 |  |
| Maren | common | Energy | 8% | 3.5 | 35 | -3 ±2 | 585 | 1342 of 3341 |  |
| Librane | common | Energy | 8% | 3.7 | 37 | -1 ±2 | 487 | 1270 of 3399 |  |
| Pallas | common | Science | 8% | 3.6 | 44 | -1 ±2 | 349 | 1255 of 3258 |  |
| Rime | common | Science | 8% | 3.7 | 37 | -2 ±2 | 378 | 1274 of 3213 |  |
| Vitrine | common | Science | 8% | 3.7 | 40 | -2 ±2 | 345 | 1244 of 3194 |  |
| Obsid | common | Energy | 7% | 3.6 | 45 | -3 ±2 | 394 | 1288 of 3450 |  |
| Hoar | common | Science | 7% | 3.7 | 38 | -1 ±2 | 435 | 1320 of 3270 |  |
| Anthra | common | Energy | 7% | 3.6 | 37 | -1 ±2 | 541 | 1334 of 3215 |  |
| Hush | common | Science | 7% | 3.6 | 40 | -3 ±2 | 338 | 1243 of 3306 |  |
| Sunder | common | Energy | 7% | 3.7 | 34 | -2 ±2 | 405 | 1225 of 3242 |  |
| Fumara | common | Energy | 7% | 3.6 | 42 | 0 ±2 | 611 | 1419 of 3297 |  |
| Ashlar | common | Science | 6% | 3.7 | 44 | -1 ±2 | 440 | 1256 of 3382 |  |
| Kiln | common | Science | 6% | 3.6 | 45 | -1 ±2 | 479 | 1349 of 3397 |  |
| Lodestar | common | Science | 6% | 3.8 | 40 | -2 ±2 | 353 | 1248 of 3321 |  |
| Brimhold | common | Energy | 6% | 3.6 | 40 | -2 ±2 | 518 | 1329 of 3300 |  |
| Marisol | common | Science | 6% | 3.7 | 42 | -2 ±2 | 377 | 1193 of 3312 |  |
| Oriel | common | Energy | 6% | 3.6 | 40 | -2 ±2 | 525 | 1360 of 3286 |  |
| Lagune | common | Science | 6% | 3.8 | 42 | -2 ±2 | 307 | 1222 of 3374 |  |
| Cenote | common | Science | 6% | 3.7 | 38 | -2 ±2 | 359 | 1215 of 3320 |  |
| Varuna | common | Energy | 6% | 3.7 | 33 | -2 ±2 | 550 | 1360 of 3298 |  |
| Corrin | common | Energy | 6% | 3.8 | 34 | -4 ±2 | 411 | 1215 of 3254 |  |
| Hollin | common | Science | 6% | 3.8 | 44 | -2 ±2 | 322 | 1159 of 3353 |  |
| Pinea | common | Science | 5% | 3.6 | 43 | -2 ±2 | 459 | 1331 of 3370 |  |
| Ferrow | common | Science | 5% | 3.6 | 43 | -3 ±2 | 447 | 1326 of 3415 |  |
| Pelagia | common | Science | 5% | 3.7 | 41 | -3 ±2 | 277 | 1125 of 3318 |  |
| Threshold | common | Science | 5% | 3.8 | 45 | -1 ±2 | 313 | 1230 of 3303 |  |

How the numbers were reached:
- **Its holder at the end won:** of the games in which some system took the world and still held it in year 90, the share that this system won, with its average place and the average year it took the world. "Games behind it" counts those games; the other column also counts games in which it was given up again.
- **Allowing for who took it:** a strong system takes more and better worlds, so the plain number flatters some. This one takes everybody who ever took the world, kept or not, and holds them against all systems that took any world at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that those who took it won 5 games in a hundred more than such systems do. It cannot allow for everything: who can pay for a legendary world has saved more.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases, a little wider where several games share a map. With 142 worlds, about 7 fall outside their margin by luck. A world is marked "too few" below 60 games.

### How often each technology wins

From 5000 games, counted from run to run since rules number 15. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Technology | Belongs to | A system that learned it won | Allowing for who learned it | Among its first three | With two or more planets of its element | Learned in year | Systems that learned it | |
|---|---|---|---|---|---|---|---|---|
| Great Lenses | Light | 29% | +2 ±1 | +4 ±3 (650) | +1 ±1 (9020) | 45 | 9615 of 25000 |  |
| First Light | Light | 28% | +3 ±1 | - | +1 ±1 (10770) | 44 | 11303 of 25000 |  |
| Focus | Light | 26% | +3 ±1 | +4 ±2 (1484) | +2 ±1 (11285) | 41 | 14645 of 25000 |  |
| Kindling | Fire | 24% | +1 ±1 | +1 ±2 (1297) | 0 ±1 (11007) | 39 | 12736 of 25000 |  |
| Wildfire | Fire | 24% | +1 ±1 | -1 ±2 (1044) | 0 ±1 (10283) | 41 | 11566 of 25000 |  |
| Ambush | fighting | 23% | +3 ±1 | - | - | 39 | 13600 of 25000 |  |
| Brittle Cold | Ice | 23% | 0 ±1 | - | 0 ±1 (8631) | 43 | 9273 of 25000 |  |
| Slingshot | fighting | 23% | -1 ±1 | - | - | 51 | 5982 of 25000 |  |
| Siege Craft | fighting | 23% | -1 ±1 | -1 ±4 (308) | - | 50 | 3124 of 25000 |  |
| Undertow | Water | 22% | -1 ±1 | -4 ±2 (1026) | 0 ±1 (8902) | 40 | 9919 of 25000 |  |
| Metropolis | Food | 22% | +2 ±1 | - | - | 45 | 19050 of 25000 |  |
| Tempered Ice | Ice | 22% | -1 ±1 | 0 ±3 (564) | -1 ±1 (7946) | 43 | 8303 of 25000 |  |
| Chorus | Shadow | 22% | -1 ±1 | - | 0 ±1 (10056) | 41 | 11363 of 25000 |  |
| Resonance | Shadow | 22% | -1 ±1 | -4 ±3 (834) | 0 ±1 (8800) | 40 | 9945 of 25000 |  |
| Nightfall | Shadow | 21% | -1 ±1 | -4 ±3 (882) | 0 ±1 (8333) | 41 | 9410 of 25000 |  |
| Flashover | Fire | 21% | 0 ±1 | - | 0 ±1 (11889) | 33 | 19090 of 25000 |  |
| Irrigation | Food | 21% | +1 ±1 | +2 ±1 (8075) | - | 19 | 16869 of 25000 |  |
| Applied Theory | Science | 21% | 0 ±1 | - | - | 25 | 21706 of 25000 |  |
| Deep Wells | Water | 21% | -1 ±1 | -2 ±3 (559) | -1 ±1 (8213) | 41 | 8671 of 25000 |  |
| Settlers | Food | 20% | 0 ±1 | +1 ±1 (7334) | - | 24 | 19132 of 25000 |  |
| Shining Capital | none | 20% | +1 ±1 | +3 ±1 (10152) | - | 19 | 19757 of 25000 |  |
| Survey Corps | Science | 19% | -1 ±1 | -1 ±1 (7269) | - | 21 | 18233 of 25000 |  |
| Bulk Orders | Energy | 19% | -1 ±1 | -1 ±1 (8069) | - | 24 | 19687 of 25000 |  |
| The Long Loan | Energy | 19% | -1 ±1 | - | - | 35 | 19050 of 25000 |  |
| Shared Archives | Science | 19% | -1 ±1 | -1 ±1 (8334) | - | 17 | 16785 of 25000 |  |
| Star Collectors | Energy | 19% | -1 ±1 | 0 ±1 (7982) | - | 23 | 17981 of 25000 |  |
| Flood | Water | 19% | -2 ±1 | - | -1 ±1 (8233) | 39 | 9138 of 25000 |  |
| Arcologies | none | 19% | 0 ±1 | - | - | 29 | 19884 of 25000 |  |
| Glacier Plates | Ice | 19% | -1 ±1 | -2 ±2 (1684) | 0 ±1 (7299) | 33 | 10140 of 25000 |  |
| Famous Skies | Prestige | 18% | -1 ±1 | -6 ±3 (698) | - | 47 | 14813 of 25000 |  |
| Heralds | Prestige | 18% | -2 ±1 | -4 ±1 (2983) | - | 37 | 16281 of 25000 |  |
| Star Drive | none | 17% | +1 ±1 | +3 ±1 (3472) | - | 29 | 11999 of 25000 |  |
| Monuments | Prestige | 17% | -1 ±1 | - | - | 54 | 15852 of 25000 |  |
| Terraforming | none | 17% | -2 ±1 | - | - | 22 | 10786 of 25000 |  |
| Hardened Crust | fighting | 13% | -2 ±2 | -4 ±4 (300) | - | 38 | 1277 of 25000 |  |

How the numbers were reached:
- **A system that learned it won:** of all systems that learned the technology, the share that won their game. A technology nearly everybody learns has to come out near a fifth, and a late one comes out high, because systems that are ahead get further.
- **Allowing for who learned it:** reached the same way as for planets. The systems that learned it are held against all systems that learned any technology at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that they won 5 games in a hundred more than such systems do. It cannot allow for the choice itself: a player takes the one of three that suits it best.
- **Among its first three, and with two or more planets of its element:** the same number for only these systems, held against others like them (those learning one of their first three; those with as many planets of that element at that moment). In brackets how many systems that is.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 35 technologies, about 2 fall outside their margin by luck.

### How often each calling of the capital wins

From 5000 games, counted from run to run since rules number 15. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Calling | Systems that chose it | Raised to, on average | Raised to the top | It won | Allowing for who chose it | |
|---|---|---|---|---|---|---|
| Exchange | 11331 of 25000 | level 5.0 | 98% | 19% | 0 ±1 |  |
| Granary | 8145 of 25000 | level 4.9 | 94% | 20% | -1 ±1 |  |
| Academy | 5524 of 25000 | level 4.9 | 92% | 22% | 0 ±1 |  |
| Court | 0 of 25000 | - | - | - | - | nobody chose it |
| War Council | 0 of 25000 | - | - | - | - | nobody chose it |
| Citadel | 0 of 25000 | - | - | - | - | nobody chose it |

How the numbers were reached:
- **Raised to:** the level at the end, from 1 to 5. **Allowing for who chose it:** the systems that chose it are held against all systems that chose any calling at a like moment (same part of the game, same place in Strength, first, second or further back in Prestige), as for planets.
- This table shows only what the players chose. The computer players of Tough and Fierce choose among the three that bring Energy, Food and Science, whichever they earn least of; so it cannot say whether one calling is better than another. The fair test can.

**The fair test of the callings.** 200 maps, each played six times, counted from run to run since rules number 15: the same game up to year 22, where the first player is dealt another calling each time and plays on as it otherwise would. These games are in no other table.

| Calling dealt to the first player | It won | Against the average of the six | Raised to, on average | Raised to the top | Games |
|---|---|---|---|---|---|
| Granary, dealt | 21.5% ±5.7 | +3.3 ±4.1 | level 4.8 | 86% | 200 |
| Court, dealt | 20.5% ±5.6 | +2.3 ±4.0 | level 4.8 | 84% | 200 |
| Citadel, dealt | 19.5% ±5.5 | +1.3 ±4.6 | level 4.8 | 88% | 200 |
| War Council, dealt | 18.0% ±5.3 | -0.2 ±4.4 | level 4.8 | 82% | 200 |
| Exchange, dealt | 17.5% ±5.3 | -0.7 ±4.1 | level 5.0 | 99% | 200 |
| Academy, dealt | 12.5% ±4.6 | -5.8 ±3.7 | level 4.8 | 82% | 200 |

| The Granary against | Points of winning | More than chance |
|---|---|---|
| Exchange, on the same maps | +4.0 ±6.2 | no |
| Academy, on the same maps | +9.0 ±6.1 | yes |
| Court, on the same maps | +1.0 ±6.5 | no |
| War Council, on the same maps | +3.5 ±6.7 | no |
| Citadel, on the same maps | +2.0 ±6.7 | no |

It says what a calling is worth to this computer player, which raises it and builds around it by its own rules; the margins (±) are where chance alone falls in 95 of 100 cases.

### How often each set bonus wins

From 5000 games, rules number 15. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even. Each cell: how often such a system won, then how much more often than systems holding as many planets, then how many systems that was.

| In year 30 | Without it | The bonus of two | Of four | Of six |
|---|---|---|---|---|
| Fire | 18% (-2 ±1, 13584) | 21% (0 ±1, 9624) | 32% (+10 ±2, 1722) | 53% (+30 ±10, 70) |
| Ice | 19% (0 ±1, 14109) | 20% (0 ±1, 9526) | 27% (+5 ±2, 1326) | 31% (+7 ±13, 39) |
| Water | 19% (0 ±1, 13072) | 20% (-1 ±1, 10224) | 25% (+3 ±2, 1641) | 32% (+9 ±10, 63) |
| Light | 16% (-3 ±1, 14093) | 23% (+3 ±1, 9491) | 35% (+13 ±2, 1373) | 49% (+25 ±13, 43) |
| Shadow | 20% (+1 ±1, 14279) | 19% (-1 ±1, 9350) | 23% (+1 ±2, 1331) | 30% (+6 ±13, 40) |
| Energy | 19% (0 ±1, 13013) | 21% (-1 ±1, 10062) | 23% (+1 ±2, 1844) | 31% (+7 ±9, 81) |
| Food | 17% (-3 ±1, 12487) | 22% (+2 ±1, 10859) | 34% (+13 ±2, 1625) | 48% (+24 ±16, 29, too few) |
| Science | 20% (0 ±1, 12747) | 21% (0 ±1, 10626) | 20% (-1 ±2, 1588) | 31% (+8 ±13, 39) |
| Prestige | 21% (+1 ±1, 19189) | 17% (-4 ±1, 5544) | 13% (-10 ±5, 267) | - (0) |

| In year 60 | Without it | The bonus of two | Of four | Of six |
|---|---|---|---|---|
| Fire | 16% (-3 ±1, 9805) | 19% (-1 ±1, 10353) | 28% (+8 ±1, 4546) | 39% (+18 ±5, 296) |
| Ice | 19% (0 ±1, 10600) | 19% (-1 ±1, 10898) | 23% (+2 ±1, 3195) | 35% (+14 ±5, 307) |
| Water | 19% (-1 ±1, 9594) | 20% (0 ±1, 12264) | 23% (+3 ±1, 2837) | 30% (+9 ±5, 305) |
| Light | 15% (-5 ±1, 9675) | 20% (0 ±1, 10583) | 30% (+10 ±1, 4387) | 46% (+25 ±4, 355) |
| Shadow | 20% (0 ±1, 11825) | 19% (-1 ±1, 10100) | 21% (+1 ±1, 2845) | 24% (+4 ±5, 230) |
| Energy | 20% (0 ±1, 11221) | 20% (0 ±1, 11126) | 21% (0 ±2, 2557) | 31% (+11 ±8, 96) |
| Food | 16% (-4 ±1, 11578) | 20% (0 ±1, 8824) | 28% (+8 ±1, 4162) | 40% (+20 ±4, 436) |
| Science | 20% (0 ±1, 12568) | 19% (-1 ±1, 10494) | 20% (0 ±2, 1861) | 23% (+3 ±9, 77) |
| Prestige | 21% (+1 ±1, 13400) | 20% (0 ±1, 9219) | 16% (-5 ±2, 2250) | 8% (-13 ±7, 131) |

How the numbers were reached:
- **Which bonus:** the highest one a system had at the start of that year, as the game counts it, with every planet awake. A system with the bonus of six is not counted again under four or two, so a column shows what stopping there goes with.
- **More often than systems holding as many planets:** a system that is ahead holds more planets and so reaches more bonuses, which flatters the plain number. This one holds each system against all systems with the same number of planets in that year: +5 means 5 games in a hundred more than those. It cannot allow for everything: who reaches six of a kind has often chosen its worlds well in other ways too.
- **Elements carry resources:** the worlds of an element do not earn all resources equally often, so an element's numbers are partly those of its resources. Most often: Fire with Energy (14 worlds) and least with Science (5), Ice with Science (11 worlds) and least with Food (6), Water with Food (15 worlds) and least with Prestige (8), Light with Prestige (13 worlds) and least with Energy (6), Shadow with Science (12 worlds) and least with Food (6).
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 54 cells in a table, about 3 fall outside their margin by luck.
## Fierce, Large map

### What each resource is worth

From 5000 games on 5000 maps (numbers 1 to 5000), rules number 15. The games are played by the computer players, the four rivals with the bonus of Fierce, so this is what a resource is worth to them. A fifth is even.

| Worlds held that earn it | Year | Systems with none or one win | With two or three | With four or more | Goes together with winning | Sure |
|---|---|---|---|---|---|---|
| Energy | 30 | 20% (12379) | 20% (10689) | 20% (1932) | -0.01 ±0.01 | no |
| Energy | 60 | 21% (10543) | 20% (11898) | 15% (2559) | -0.05 ±0.01 | yes |
| Food | 30 | 17% (12860) | 23% (10716) | 30% (1424) | +0.11 ±0.02 | yes |
| Food | 60 | 17% (11752) | 21% (9198) | 28% (4050) | +0.11 ±0.02 | yes |
| Science | 30 | 19% (13001) | 21% (10621) | 20% (1378) | +0.01 ±0.02 | no |
| Science | 60 | 21% (12794) | 20% (10520) | 16% (1686) | -0.02 ±0.01 | yes |
| Prestige | 30 | 20% (18207) | 20% (6470) | 14% (323) | -0.02 ±0.01 | yes |
| Prestige | 60 | 20% (12369) | 21% (9843) | 19% (2788) | +0.01 ±0.01 | no |

| Earned a year, all four taken together | Year | The winner earned | The others | Ten more a year goes with | The usual gap | That gap goes with | Sure |
|---|---|---|---|---|---|---|---|
| Energy | 30 | 70 | 67 | -0.1 ±0.2 points | 34 | 0 ±1 points | no |
| Energy | 60 | 261 | 246 | 0.0 ±0.0 points | 155 | 0 ±0 points | no |
| Food | 30 | 86 | 72 | +1.0 ±0.1 points | 46 | +5 ±0 points | yes |
| Food | 60 | 301 | 250 | +0.2 ±0.0 points | 180 | +4 ±0 points | yes |
| Science | 30 | 92 | 87 | +0.4 ±0.1 points | 50 | +2 ±1 points | yes |
| Science | 60 | 254 | 241 | 0.0 ±0.0 points | 131 | 0 ±1 points | no |
| Prestige | 30 | 51 | 50 | +0.3 ±0.2 points | 28 | +1 ±0 points | yes |
| Prestige | 60 | 260 | 235 | +0.1 ±0.0 points | 138 | +2 ±1 points | yes |

How the numbers were reached:
- **Worlds held:** how many worlds earning the resource a system had on its rings, awake or not, counted at the start of the year; in brackets how many systems that was. "Goes together with winning" compares the five systems of the same game: 0 is no link at all, +1 would mean that whoever holds most always wins.
- **Earned a year:** what planets, capital and technologies bring in, with every planet awake. Fights, comets and wrecks are left out, and so is the bonus a rival gets from the difficulty, so its extra earnings are not read as worth.
- **Ten more a year:** how many points of chance out of a hundred go with ten more of it, while the other three stay as they are, comparing only systems of the same game. Ten is much in year 30 and little in year 60, so "the usual gap" says how far apart the systems of one game typically are, and what that much more goes with. Prestige is the score itself, so part of its number is no surprise.
- **Sure:** the margin (±) is where 95 of 100 redraws of the maps fall; "no" means that the number could be nothing but chance. Going together is not the same as causing: a system that is winning also has the Energy for more worlds.

### What each planet is worth

From 5000 games, counted from run to run since rules number 15. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even, and a world a system begins the game with is not counted as taken.

| Rarity | Its holder at the end won | Allowing for who took it | Worlds held at the end, all games |
|---|---|---|---|
| The Heart | 68% | +23 ±1 | 4980 |
| Legendary | 25% | +1 ±1 | 47256 |
| Rare | 17% | -1 ±1 | 54618 |
| Common | 12% | -1 ±1 | 37572 |

| World | Rarity | Earns | Its holder at the end won | Holder's place | Taken in year | Allowing for who took it | Games behind it | Taken in, of games it was in | |
|---|---|---|---|---|---|---|---|---|---|
| Cynosure | the Heart | Energy and Food and Science and Prestige | 68% | 1.6 | 65 | +23 ±1 | 4980 | 4984 of 5000 |  |
| Hestia | legendary | Food | 34% | 2.5 | 57 | +4 ±1 | 2599 | 2652 of 2988 |  |
| Ondine | legendary | Food | 33% | 2.5 | 56 | +2 ±1 | 2756 | 2792 of 2994 |  |
| Aurelune | legendary | Prestige and Food | 33% | 2.4 | 56 | +6 ±1 | 2589 | 2630 of 2963 |  |
| Phaedra | legendary | Food | 31% | 2.6 | 55 | +3 ±1 | 2637 | 2690 of 3127 |  |
| Gemina | legendary | Energy and Science | 31% | 2.5 | 55 | +4 ±1 | 2649 | 2682 of 3048 |  |
| Celestine | legendary | Prestige and Food | 30% | 2.5 | 55 | +4 ±1 | 2459 | 2519 of 2985 |  |
| Corvane | legendary | Science | 30% | 2.7 | 56 | +1 ±1 | 2665 | 2706 of 3036 |  |
| Nereid | legendary | Prestige | 30% | 2.4 | 55 | +4 ±1 | 2638 | 2747 of 2971 |  |
| Kharon | legendary | Energy | 27% | 2.7 | 56 | +1 ±1 | 2498 | 2563 of 2990 |  |
| Nivane | legendary | Food | 26% | 2.7 | 54 | +2 ±1 | 2353 | 2439 of 3034 |  |
| Isolde | legendary | Science | 26% | 2.7 | 54 | +1 ±1 | 2378 | 2440 of 2979 |  |
| Solenne | rare | Prestige | 25% | 2.8 | 44 | +4 ±2 | 2126 | 2244 of 3088 |  |
| Calypso | legendary | Food and Prestige | 24% | 2.7 | 55 | 0 ±1 | 2250 | 2350 of 3072 |  |
| Proserpine | legendary | Prestige | 23% | 2.7 | 57 | +1 ±1 | 1998 | 2237 of 2932 |  |
| Tenebra | rare | Science | 22% | 2.9 | 41 | 0 ±1 | 2301 | 2423 of 3044 |  |
| Cairn | rare | Food | 22% | 2.9 | 39 | +3 ±2 | 1935 | 2152 of 3010 |  |
| Aurelle | rare | Prestige | 22% | 2.8 | 42 | +2 ±2 | 2028 | 2122 of 2979 |  |
| Bellona | rare | Energy | 21% | 3.0 | 40 | +3 ±2 | 1996 | 2218 of 3028 |  |
| Dandelle | common | Food | 21% | 3.1 | 39 | +5 ±2 | 800 | 1352 of 2933 |  |
| Magnolia | rare | Food and Prestige | 21% | 2.8 | 40 | +1 ±2 | 1892 | 2150 of 3021 |  |
| Iris | common | Food | 20% | 3.1 | 44 | +2 ±2 | 456 | 1124 of 3178 |  |
| Eldrane | legendary | Energy | 20% | 3.0 | 55 | -2 ±1 | 2266 | 2361 of 3029 |  |
| Orpheon | legendary | Science | 20% | 3.0 | 54 | -2 ±2 | 2043 | 2184 of 3048 |  |
| Cascada | rare | Food | 20% | 3.0 | 39 | +1 ±2 | 1776 | 2078 of 3018 |  |
| Chiara | rare | Prestige | 19% | 2.9 | 44 | 0 ±2 | 1868 | 2006 of 2918 |  |
| Auric | common | Food | 19% | 3.1 | 42 | +2 ±2 | 691 | 1284 of 2895 |  |
| Mirage | rare | Prestige | 19% | 2.9 | 46 | +1 ±2 | 1753 | 1960 of 3032 |  |
| Frostmere | common | Food | 19% | 3.1 | 42 | 0 ±2 | 468 | 1131 of 3155 |  |
| Nephele | rare | Prestige and Food | 19% | 2.9 | 40 | +1 ±2 | 1920 | 2162 of 3003 |  |
| Marigold | common | Food | 19% | 3.1 | 47 | +1 ±2 | 731 | 1303 of 2884 |  |
| Tansy | common | Food | 19% | 3.1 | 42 | +2 ±2 | 743 | 1313 of 2924 |  |
| Iridane | rare | Prestige and Science | 19% | 2.9 | 41 | 0 ±2 | 1896 | 2126 of 3072 |  |
| Lucerne | rare | Prestige | 19% | 2.9 | 45 | 0 ±2 | 1853 | 1986 of 3050 |  |
| Thetis | legendary | Science | 18% | 3.0 | 55 | -1 ±2 | 1921 | 2116 of 2956 |  |
| Vernelle | rare | Food and Energy | 18% | 3.1 | 36 | +1 ±2 | 1727 | 2091 of 3004 |  |
| Hollowell | common | Food | 18% | 3.2 | 39 | 0 ±2 | 427 | 1133 of 2812 |  |
| Zephyrine | rare | Energy and Prestige | 18% | 2.9 | 41 | 0 ±2 | 1954 | 2143 of 3050 |  |
| Halcyon | common | Food | 18% | 3.2 | 45 | 0 ±2 | 451 | 1047 of 3133 |  |
| Nocturne | rare | Food and Science | 18% | 3.1 | 38 | 0 ±2 | 1542 | 2048 of 3039 |  |
| Elysia | common | Food | 18% | 3.1 | 42 | +1 ±2 | 761 | 1332 of 2922 |  |
| Thalor | rare | Food and Energy | 18% | 3.1 | 36 | 0 ±2 | 1663 | 2008 of 3053 |  |
| Tarantelle | rare | Food | 17% | 3.2 | 41 | -1 ±2 | 1348 | 1879 of 3081 |  |
| Nacre | common | Prestige | 17% | 3.0 | 42 | +1 ±2 | 885 | 1176 of 2750 |  |
| Argent | legendary | Energy | 17% | 3.1 | 53 | -4 ±2 | 1904 | 2022 of 2915 |  |
| Mirador | legendary | Prestige | 17% | 2.9 | 58 | -3 ±2 | 1814 | 2031 of 2948 |  |
| Skadi | rare | Prestige and Science | 16% | 2.9 | 40 | -1 ±2 | 1661 | 1989 of 3003 |  |
| Saffron | common | Prestige | 16% | 3.1 | 42 | 0 ±2 | 909 | 1166 of 2708 |  |
| Victrix | rare | Prestige | 16% | 3.0 | 46 | -1 ±2 | 1535 | 1806 of 3015 |  |
| Tarn | common | Energy | 16% | 3.2 | 40 | -2 ±2 | 813 | 1397 of 2925 |  |
| Amberley | common | Food | 16% | 3.2 | 47 | +1 ±2 | 490 | 1209 of 2921 |  |
| Pellucid | rare | Science | 15% | 3.2 | 38 | -1 ±2 | 1809 | 2113 of 3078 |  |
| Verdane | common | Food | 15% | 3.4 | 42 | -2 ±2 | 390 | 1148 of 2868 |  |
| Kindle | common | Food | 15% | 3.2 | 43 | +1 ±2 | 501 | 1180 of 2917 |  |
| Merrow | common | Food | 15% | 3.4 | 40 | 0 ±2 | 373 | 1087 of 2805 |  |
| Morwen | rare | Science | 15% | 3.4 | 40 | -2 ±2 | 1483 | 1892 of 3044 |  |
| Valdris | legendary | Energy | 15% | 3.1 | 55 | -3 ±2 | 1628 | 1871 of 3045 |  |
| Calder | common | Food | 15% | 3.3 | 42 | 0 ±2 | 555 | 1219 of 2923 |  |
| Citrine | common | Prestige | 15% | 3.1 | 44 | -1 ±2 | 798 | 1130 of 2755 |  |
| Perenna | legendary | Energy | 15% | 3.2 | 53 | -4 ±2 | 1736 | 1972 of 2952 |  |
| Tourmaline | common | Food | 15% | 3.4 | 40 | 0 ±2 | 385 | 1148 of 2916 |  |
| Helion | rare | Energy and Prestige | 14% | 3.1 | 42 | -4 ±2 | 1727 | 2104 of 3056 |  |
| Olympe | rare | Prestige and Energy | 14% | 3.1 | 44 | -3 ±2 | 1658 | 2053 of 2978 |  |
| Morrow | legendary | Science | 14% | 3.3 | 56 | -4 ±2 | 1475 | 1846 of 2955 |  |
| Dusken | common | Food | 14% | 3.4 | 44 | -1 ±2 | 332 | 1090 of 2831 |  |
| Cataline | rare | Energy and Food | 14% | 3.2 | 38 | -3 ±2 | 1567 | 2089 of 3039 |  |
| Bracken | common | Food | 14% | 3.4 | 39 | 0 ±2 | 392 | 1096 of 2807 |  |
| Coralie | common | Prestige | 13% | 3.1 | 43 | -3 ±2 | 851 | 1174 of 2765 |  |
| Cypress | common | Food | 13% | 3.4 | 45 | -2 ±2 | 345 | 1106 of 2871 |  |
| Solfa | common | Food | 13% | 3.4 | 38 | -1 ±2 | 369 | 1102 of 2830 |  |
| Fontane | common | Food | 13% | 3.4 | 38 | 0 ±2 | 385 | 1117 of 2820 |  |
| Snowmere | common | Prestige | 13% | 3.2 | 45 | -3 ±2 | 582 | 908 of 2747 |  |
| Scoria | common | Prestige | 13% | 3.2 | 48 | -2 ±2 | 590 | 994 of 2728 |  |
| Candela | common | Science | 13% | 3.4 | 40 | +1 ±2 | 572 | 1244 of 2829 |  |
| Halden | common | Food | 13% | 3.4 | 41 | -1 ±2 | 401 | 1112 of 2827 |  |
| Skerry | rare | Energy | 13% | 3.3 | 39 | -3 ±2 | 1496 | 1868 of 2998 |  |
| Meloria | common | Prestige | 13% | 3.3 | 43 | -1 ±2 | 534 | 884 of 2732 |  |
| Tephra | common | Food | 12% | 3.4 | 44 | +1 ±2 | 488 | 1159 of 2840 |  |
| Halgrim | rare | Science | 12% | 3.4 | 42 | -2 ±2 | 1230 | 1827 of 3050 |  |
| Isfell | common | Prestige | 12% | 3.2 | 40 | -3 ±2 | 590 | 934 of 2744 |  |
| Anvil | rare | Energy | 12% | 3.3 | 42 | -2 ±2 | 1377 | 1845 of 3049 |  |
| Silvane | rare | Energy and Science | 12% | 3.4 | 36 | -2 ±2 | 1447 | 1996 of 3038 |  |
| Glasswing | common | Science | 12% | 3.3 | 42 | -1 ±2 | 556 | 1220 of 2863 |  |
| Vigil | common | Prestige | 12% | 3.2 | 42 | -4 ±2 | 501 | 855 of 2712 |  |
| Dewlight | common | Energy | 12% | 3.4 | 43 | -1 ±2 | 617 | 1202 of 2957 |  |
| Hibernia | common | Prestige | 11% | 3.2 | 40 | -4 ±2 | 557 | 888 of 2725 |  |
| Strata | common | Prestige | 11% | 3.2 | 45 | -3 ±2 | 544 | 938 of 2738 |  |
| Maren | common | Energy | 11% | 3.5 | 36 | +2 ±2 | 333 | 1066 of 2925 |  |
| Tally | common | Prestige | 11% | 3.2 | 48 | -4 ±2 | 421 | 855 of 2781 |  |
| Brasier | common | Prestige | 11% | 3.3 | 44 | -4 ±2 | 507 | 903 of 2701 |  |
| Embry | common | Prestige | 11% | 3.2 | 44 | -4 ±2 | 538 | 929 of 2761 |  |
| Lumen | common | Prestige | 11% | 3.3 | 49 | -4 ±2 | 522 | 914 of 2754 |  |
| Lazuline | rare | Energy | 11% | 3.4 | 42 | -3 ±2 | 1265 | 1818 of 3074 |  |
| Floe | common | Energy | 11% | 3.5 | 38 | +2 ±2 | 295 | 1017 of 2975 |  |
| Maw | common | Prestige | 10% | 3.3 | 47 | -5 ±2 | 460 | 858 of 2709 |  |
| Umbriel | rare | Energy | 10% | 3.5 | 41 | -4 ±2 | 1210 | 1741 of 3009 |  |
| Heliodor | common | Energy | 10% | 3.5 | 41 | -2 ±2 | 600 | 1205 of 2962 |  |
| Violane | rare | Science | 10% | 3.5 | 46 | -4 ±2 | 1001 | 1702 of 3022 |  |
| Dawnmere | common | Energy | 10% | 3.5 | 41 | -1 ±2 | 592 | 1227 of 3039 |  |
| Rill | common | Prestige | 10% | 3.3 | 42 | -5 ±2 | 476 | 857 of 2730 |  |
| Cindral | common | Prestige | 10% | 3.2 | 46 | -4 ±2 | 567 | 966 of 2758 |  |
| Hush | common | Science | 10% | 3.6 | 46 | -1 ±2 | 209 | 970 of 2847 |  |
| Umber | common | Prestige | 10% | 3.3 | 52 | -6 ±2 | 450 | 862 of 2756 |  |
| Sirocco | common | Prestige | 10% | 3.3 | 47 | -5 ±2 | 510 | 885 of 2712 |  |
| Aubade | common | Science | 10% | 3.4 | 42 | -1 ±2 | 527 | 1218 of 2892 |  |
| Quill | common | Science | 9% | 3.5 | 43 | -1 ±2 | 549 | 1229 of 2839 |  |
| Nautile | rare | Science | 9% | 3.5 | 42 | -4 ±2 | 1222 | 1864 of 3065 |  |
| Pyrrha | rare | Energy | 9% | 3.4 | 43 | -3 ±2 | 1352 | 1868 of 2992 |  |
| Opaline | common | Energy | 9% | 3.4 | 43 | -2 ±2 | 575 | 1186 of 2969 |  |
| Ravel | common | Prestige | 9% | 3.2 | 49 | -4 ±2 | 447 | 818 of 2664 |  |
| Bastion | common | Energy | 9% | 3.7 | 47 | -2 ±2 | 255 | 954 of 3024 |  |
| Lodestar | common | Science | 8% | 3.6 | 46 | -4 ±2 | 177 | 912 of 2838 |  |
| Fumara | common | Energy | 8% | 3.6 | 40 | -2 ±2 | 395 | 1103 of 2896 |  |
| Threshold | common | Science | 8% | 3.7 | 51 | -2 ±2 | 157 | 947 of 2951 |  |
| Kelda | common | Energy | 8% | 3.6 | 38 | -1 ±2 | 282 | 1042 of 2935 |  |
| Oriel | common | Energy | 8% | 3.6 | 44 | 0 ±2 | 361 | 1153 of 2900 |  |
| Lorelei | common | Prestige | 8% | 3.3 | 45 | -5 ±2 | 498 | 840 of 2768 |  |
| Mirk | common | Energy | 8% | 3.7 | 41 | -1 ±2 | 234 | 932 of 3060 |  |
| Damson | common | Science | 8% | 3.7 | 50 | -2 ±2 | 171 | 957 of 2878 |  |
| Brimhold | common | Energy | 8% | 3.6 | 49 | +1 ±2 | 303 | 1038 of 2913 |  |
| Varuna | common | Energy | 8% | 3.7 | 36 | -2 ±2 | 292 | 1021 of 2904 |  |
| Crevane | common | Science | 7% | 3.6 | 40 | 0 ±2 | 267 | 1009 of 2743 |  |
| Obsid | common | Energy | 7% | 3.6 | 47 | -3 ±2 | 258 | 968 of 3075 |  |
| Marisol | common | Science | 7% | 3.7 | 42 | 0 ±2 | 196 | 925 of 2891 |  |
| Gloam | common | Science | 7% | 3.6 | 47 | -3 ±2 | 198 | 994 of 2904 |  |
| Anthra | common | Energy | 7% | 3.7 | 40 | -1 ±2 | 343 | 1089 of 2875 |  |
| Kiln | common | Science | 7% | 3.5 | 48 | 0 ±2 | 276 | 1079 of 3028 |  |
| Vitrine | common | Science | 7% | 3.7 | 44 | -1 ±2 | 194 | 977 of 2831 |  |
| Librane | common | Energy | 6% | 3.7 | 41 | -2 ±2 | 305 | 1019 of 3157 |  |
| Pinea | common | Science | 6% | 3.7 | 47 | -1 ±2 | 292 | 1067 of 2961 |  |
| Lagune | common | Science | 6% | 3.8 | 45 | +1 ±2 | 179 | 997 of 2965 |  |
| Sunder | common | Energy | 6% | 3.7 | 36 | -3 ±2 | 250 | 1006 of 2888 |  |
| Rime | common | Science | 6% | 3.8 | 34 | 0 ±2 | 230 | 1036 of 2756 |  |
| Gyre | common | Energy | 6% | 3.6 | 37 | -3 ±2 | 288 | 983 of 2856 |  |
| Pelagia | common | Science | 6% | 3.9 | 45 | -3 ±2 | 200 | 967 of 2944 |  |
| Ferrow | common | Science | 5% | 3.6 | 48 | -2 ±2 | 275 | 972 of 2966 |  |
| Hoar | common | Science | 5% | 3.7 | 42 | 0 ±2 | 276 | 1062 of 2872 |  |
| Corrin | common | Energy | 5% | 3.7 | 37 | -2 ±2 | 221 | 949 of 2827 |  |
| Pallas | common | Science | 5% | 3.7 | 44 | -1 ±2 | 199 | 980 of 2797 |  |
| Hollin | common | Science | 4% | 3.8 | 43 | -1 ±2 | 172 | 944 of 3049 |  |
| Cenote | common | Science | 3% | 3.9 | 46 | -2 ±2 | 184 | 955 of 3008 |  |
| Ashlar | common | Science | 3% | 3.9 | 52 | +1 ±2 | 233 | 992 of 3076 |  |

How the numbers were reached:
- **Its holder at the end won:** of the games in which some system took the world and still held it in year 90, the share that this system won, with its average place and the average year it took the world. "Games behind it" counts those games; the other column also counts games in which it was given up again.
- **Allowing for who took it:** a strong system takes more and better worlds, so the plain number flatters some. This one takes everybody who ever took the world, kept or not, and holds them against all systems that took any world at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that those who took it won 5 games in a hundred more than such systems do. It cannot allow for everything: who can pay for a legendary world has saved more.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases, a little wider where several games share a map. With 142 worlds, about 7 fall outside their margin by luck. A world is marked "too few" below 60 games.

### How often each technology wins

From 5000 games, counted from run to run since rules number 15. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Technology | Belongs to | A system that learned it won | Allowing for who learned it | Among its first three | With two or more planets of its element | Learned in year | Systems that learned it | |
|---|---|---|---|---|---|---|---|---|
| First Light | Light | 27% | +2 ±1 | - | +1 ±1 (11470) | 44 | 11901 of 25000 |  |
| Great Lenses | Light | 27% | +1 ±1 | 0 ±3 (650) | 0 ±1 (9606) | 45 | 10160 of 25000 |  |
| Focus | Light | 25% | +2 ±1 | +2 ±2 (1438) | +2 ±1 (12030) | 42 | 15347 of 25000 |  |
| Wildfire | Fire | 24% | +1 ±1 | -3 ±2 (1056) | 0 ±1 (10951) | 41 | 12225 of 25000 |  |
| Kindling | Fire | 23% | +1 ±1 | +1 ±2 (1238) | 0 ±1 (11744) | 40 | 13400 of 25000 |  |
| Brittle Cold | Ice | 23% | 0 ±1 | - | 0 ±1 (9186) | 43 | 9783 of 25000 |  |
| Ambush | fighting | 23% | +3 ±1 | - | - | 38 | 13617 of 25000 |  |
| Metropolis | Food | 22% | +3 ±1 | - | - | 45 | 19193 of 25000 |  |
| Tempered Ice | Ice | 22% | 0 ±1 | 0 ±3 (551) | -1 ±1 (8434) | 43 | 8731 of 25000 |  |
| Slingshot | fighting | 22% | -1 ±1 | - | - | 50 | 5866 of 25000 |  |
| Chorus | Shadow | 22% | -1 ±1 | - | 0 ±1 (10464) | 41 | 11732 of 25000 |  |
| Nightfall | Shadow | 21% | -1 ±1 | -4 ±3 (889) | -1 ±1 (8831) | 41 | 9933 of 25000 |  |
| Irrigation | Food | 21% | +1 ±1 | +2 ±1 (8015) | - | 19 | 16765 of 25000 |  |
| Undertow | Water | 21% | -1 ±1 | -6 ±2 (1069) | 0 ±1 (9407) | 40 | 10408 of 25000 |  |
| Resonance | Shadow | 21% | -1 ±1 | -5 ±3 (800) | -1 ±1 (9246) | 42 | 10328 of 25000 |  |
| Flashover | Fire | 21% | 0 ±1 | - | 0 ±1 (12801) | 33 | 19587 of 25000 |  |
| Siege Craft | fighting | 21% | -1 ±1 | -1 ±4 (363) | - | 50 | 3159 of 25000 |  |
| Applied Theory | Science | 21% | 0 ±1 | - | - | 25 | 21715 of 25000 |  |
| Settlers | Food | 20% | 0 ±1 | +1 ±1 (7250) | - | 24 | 18942 of 25000 |  |
| Shining Capital | none | 20% | +1 ±1 | +3 ±1 (10402) | - | 19 | 19773 of 25000 |  |
| Deep Wells | Water | 20% | -1 ±1 | -3 ±3 (607) | -1 ±1 (8665) | 41 | 9160 of 25000 |  |
| Shared Archives | Science | 20% | -1 ±1 | 0 ±1 (8278) | - | 17 | 16654 of 25000 |  |
| Arcologies | none | 20% | +1 ±1 | - | - | 28 | 19589 of 25000 |  |
| Famous Skies | Prestige | 19% | 0 ±1 | -7 ±3 (682) | - | 46 | 15388 of 25000 |  |
| Survey Corps | Science | 19% | -1 ±1 | -2 ±1 (7213) | - | 21 | 18123 of 25000 |  |
| Glacier Plates | Ice | 19% | -1 ±1 | -2 ±2 (1721) | -1 ±1 (7427) | 33 | 10261 of 25000 |  |
| Bulk Orders | Energy | 19% | -1 ±1 | -1 ±1 (7939) | - | 24 | 20011 of 25000 |  |
| Flood | Water | 19% | -2 ±1 | - | -1 ±1 (8776) | 39 | 9564 of 25000 |  |
| The Long Loan | Energy | 19% | -1 ±1 | - | - | 35 | 19105 of 25000 |  |
| Star Collectors | Energy | 19% | -1 ±1 | 0 ±1 (7977) | - | 22 | 18180 of 25000 |  |
| Heralds | Prestige | 19% | -2 ±1 | -5 ±1 (2943) | - | 36 | 16988 of 25000 |  |
| Star Drive | none | 18% | +1 ±1 | +3 ±1 (3601) | - | 28 | 11581 of 25000 |  |
| Monuments | Prestige | 18% | 0 ±1 | - | - | 53 | 16474 of 25000 |  |
| Terraforming | none | 17% | -2 ±1 | - | - | 22 | 10644 of 25000 |  |
| Hardened Crust | fighting | 13% | -3 ±2 | -4 ±4 (318) | - | 35 | 1241 of 25000 |  |

How the numbers were reached:
- **A system that learned it won:** of all systems that learned the technology, the share that won their game. A technology nearly everybody learns has to come out near a fifth, and a late one comes out high, because systems that are ahead get further.
- **Allowing for who learned it:** reached the same way as for planets. The systems that learned it are held against all systems that learned any technology at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that they won 5 games in a hundred more than such systems do. It cannot allow for the choice itself: a player takes the one of three that suits it best.
- **Among its first three, and with two or more planets of its element:** the same number for only these systems, held against others like them (those learning one of their first three; those with as many planets of that element at that moment). In brackets how many systems that is.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 35 technologies, about 2 fall outside their margin by luck.

### How often each calling of the capital wins

From 5000 games, counted from run to run since rules number 15. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Calling | Systems that chose it | Raised to, on average | Raised to the top | It won | Allowing for who chose it | |
|---|---|---|---|---|---|---|
| Exchange | 10621 of 25000 | level 5.0 | 98% | 20% | +1 ±1 |  |
| Granary | 8124 of 25000 | level 4.9 | 95% | 20% | -1 ±1 |  |
| Academy | 6255 of 25000 | level 4.9 | 94% | 20% | -1 ±1 |  |
| Court | 0 of 25000 | - | - | - | - | nobody chose it |
| War Council | 0 of 25000 | - | - | - | - | nobody chose it |
| Citadel | 0 of 25000 | - | - | - | - | nobody chose it |

How the numbers were reached:
- **Raised to:** the level at the end, from 1 to 5. **Allowing for who chose it:** the systems that chose it are held against all systems that chose any calling at a like moment (same part of the game, same place in Strength, first, second or further back in Prestige), as for planets.
- This table shows only what the players chose. The computer players of Tough and Fierce choose among the three that bring Energy, Food and Science, whichever they earn least of; so it cannot say whether one calling is better than another. The fair test can.

**The fair test of the callings.** 200 maps, each played six times, counted from run to run since rules number 15: the same game up to year 22, where the first player is dealt another calling each time and plays on as it otherwise would. These games are in no other table.

| Calling dealt to the first player | It won | Against the average of the six | Raised to, on average | Raised to the top | Games |
|---|---|---|---|---|---|
| War Council, dealt | 21.0% ±5.7 | +4.2 ±4.5 | level 4.7 | 80% | 200 |
| Court, dealt | 19.5% ±5.5 | +2.7 ±4.2 | level 4.8 | 83% | 200 |
| Exchange, dealt | 16.0% ±5.1 | -0.8 ±4.4 | level 5.0 | 99% | 200 |
| Granary, dealt | 15.5% ±5.0 | -1.3 ±4.3 | level 4.8 | 89% | 200 |
| Academy, dealt | 14.5% ±4.9 | -2.3 ±3.8 | level 4.8 | 85% | 200 |
| Citadel, dealt | 14.5% ±4.9 | -2.3 ±4.0 | level 4.7 | 80% | 200 |

| The Granary against | Points of winning | More than chance |
|---|---|---|
| Exchange, on the same maps | -0.5 ±6.9 | no |
| Academy, on the same maps | +1.0 ±5.6 | no |
| Court, on the same maps | -4.0 ±6.8 | no |
| War Council, on the same maps | -5.5 ±7.2 | no |
| Citadel, on the same maps | +1.0 ±6.2 | no |

It says what a calling is worth to this computer player, which raises it and builds around it by its own rules; the margins (±) are where chance alone falls in 95 of 100 cases.

### How often each set bonus wins

From 5000 games, rules number 15. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even. Each cell: how often such a system won, then how much more often than systems holding as many planets, then how many systems that was.

| In year 30 | Without it | The bonus of two | Of four | Of six |
|---|---|---|---|---|
| Fire | 18% (-1 ±1, 12910) | 21% (0 ±1, 10130) | 28% (+6 ±2, 1888) | 39% (+16 ±10, 72) |
| Ice | 19% (-1 ±1, 13209) | 21% (0 ±1, 10251) | 27% (+5 ±2, 1505) | 43% (+19 ±14, 35) |
| Water | 19% (0 ±1, 12287) | 20% (0 ±1, 10834) | 22% (+1 ±2, 1822) | 39% (+15 ±11, 57) |
| Light | 17% (-3 ±1, 13616) | 23% (+2 ±1, 9919) | 32% (+10 ±2, 1438) | 52% (+28 ±16, 27, too few) |
| Shadow | 20% (+1 ±1, 13761) | 19% (-1 ±1, 9816) | 22% (+1 ±2, 1379) | 20% (-3 ±13, 44) |
| Energy | 20% (+1 ±1, 12278) | 20% (-1 ±1, 10605) | 21% (-1 ±2, 2024) | 20% (-3 ±9, 93) |
| Food | 17% (-3 ±1, 12633) | 22% (+2 ±1, 10882) | 30% (+9 ±2, 1465) | 50% (+26 ±19, 20, too few) |
| Science | 19% (0 ±1, 12836) | 21% (0 ±1, 10642) | 21% (-1 ±2, 1500) | 41% (+18 ±18, 22, too few) |
| Prestige | 20% (+1 ±1, 17968) | 20% (-1 ±1, 6695) | 14% (-10 ±5, 337) | - (0) |

| In year 60 | Without it | The bonus of two | Of four | Of six |
|---|---|---|---|---|
| Fire | 17% (-3 ±1, 8763) | 20% (-1 ±1, 10869) | 26% (+6 ±1, 5022) | 32% (+11 ±4, 346) |
| Ice | 18% (-1 ±1, 9241) | 20% (0 ±1, 11760) | 23% (+2 ±1, 3660) | 36% (+15 ±4, 339) |
| Water | 19% (-1 ±1, 8514) | 20% (0 ±1, 12657) | 21% (+1 ±1, 3452) | 28% (+7 ±4, 377) |
| Light | 15% (-4 ±1, 8652) | 19% (-1 ±1, 11119) | 28% (+8 ±1, 4807) | 37% (+17 ±4, 422) |
| Shadow | 20% (+1 ±1, 10826) | 19% (-1 ±1, 10827) | 22% (+2 ±1, 3092) | 27% (+6 ±5, 255) |
| Energy | 21% (+2 ±1, 10302) | 20% (0 ±1, 11784) | 17% (-4 ±1, 2803) | 19% (-2 ±8, 111) |
| Food | 16% (-4 ±1, 11342) | 21% (+1 ±1, 9303) | 28% (+7 ±1, 4003) | 41% (+20 ±4, 352) |
| Science | 20% (0 ±1, 12424) | 20% (0 ±1, 10588) | 18% (-2 ±2, 1910) | 21% (0 ±9, 78) |
| Prestige | 19% (-1 ±1, 11879) | 21% (+1 ±1, 10160) | 20% (0 ±1, 2830) | 15% (-6 ±7, 131) |

How the numbers were reached:
- **Which bonus:** the highest one a system had at the start of that year, as the game counts it, with every planet awake. A system with the bonus of six is not counted again under four or two, so a column shows what stopping there goes with.
- **More often than systems holding as many planets:** a system that is ahead holds more planets and so reaches more bonuses, which flatters the plain number. This one holds each system against all systems with the same number of planets in that year: +5 means 5 games in a hundred more than those. It cannot allow for everything: who reaches six of a kind has often chosen its worlds well in other ways too.
- **Elements carry resources:** the worlds of an element do not earn all resources equally often, so an element's numbers are partly those of its resources. Most often: Fire with Energy (14 worlds) and least with Science (5), Ice with Science (11 worlds) and least with Food (6), Water with Food (15 worlds) and least with Prestige (8), Light with Prestige (13 worlds) and least with Energy (6), Shadow with Science (12 worlds) and least with Food (6).
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 54 cells in a table, about 3 fall outside their margin by luck.
