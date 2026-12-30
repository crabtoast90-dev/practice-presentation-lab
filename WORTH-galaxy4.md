# What each resource, planet, technology and calling of the capital is worth, by difficulty

Made every night on GitHub's machines (`.github/workflows/nightly.yml`), or by `npm run galaxy4-sim -- --foes=fierce --kinds=std --n=200` (and with `--size=large`): the first player thinks like the rivals but has no bonus. The same between equals: `BALANCE-galaxy4.md`.

## Fierce, Standard map

### What each resource is worth

From 5000 games on 5000 maps (numbers 1 to 5000), rules number 10. The games are played by the computer players, the four rivals with the bonus of Fierce, so this is what a resource is worth to them. A fifth is even.

| Worlds held that earn it | Year | Systems with none or one win | With two or three | With four or more | Goes together with winning | Sure |
|---|---|---|---|---|---|---|
| Energy | 30 | 22% (12957) | 18% (10313) | 18% (1730) | -0.05 ±0.01 | yes |
| Energy | 60 | 22% (11514) | 19% (11050) | 15% (2436) | -0.07 ±0.01 | yes |
| Food | 30 | 17% (12749) | 21% (10604) | 36% (1647) | +0.13 ±0.01 | yes |
| Food | 60 | 17% (12283) | 19% (7852) | 30% (4865) | +0.13 ±0.01 | yes |
| Science | 30 | 17% (12920) | 23% (10634) | 26% (1446) | +0.09 ±0.01 | yes |
| Science | 60 | 17% (13306) | 23% (10028) | 26% (1666) | +0.09 ±0.01 | yes |
| Prestige | 30 | 22% (19310) | 13% (5427) | 8% (263) | -0.13 ±0.01 | yes |
| Prestige | 60 | 24% (13337) | 17% (9198) | 9% (2465) | -0.14 ±0.01 | yes |

| Earned a year, all four taken together | Year | The winner earned | The others | Ten more a year goes with | The usual gap | That gap goes with | Sure |
|---|---|---|---|---|---|---|---|
| Energy | 30 | 53 | 53 | -0.1 ±0.2 points | 29 | 0 ±1 points | no |
| Energy | 60 | 168 | 150 | +0.1 ±0.0 points | 111 | +1 ±1 points | yes |
| Food | 30 | 76 | 64 | +1.1 ±0.1 points | 42 | +5 ±1 points | yes |
| Food | 60 | 201 | 161 | +0.3 ±0.0 points | 128 | +4 ±0 points | yes |
| Science | 30 | 67 | 61 | +0.8 ±0.1 points | 46 | +4 ±1 points | yes |
| Science | 60 | 172 | 154 | +0.2 ±0.0 points | 98 | +2 ±0 points | yes |
| Prestige | 30 | 25 | 30 | -1.3 ±0.3 points | 23 | -3 ±1 points | yes |
| Prestige | 60 | 108 | 127 | -0.4 ±0.1 points | 91 | -3 ±0 points | yes |

How the numbers were reached:
- **Worlds held:** how many worlds earning the resource a system had on its rings, awake or not, counted at the start of the year; in brackets how many systems that was. "Goes together with winning" compares the five systems of the same game: 0 is no link at all, +1 would mean that whoever holds most always wins.
- **Earned a year:** what planets, capital and technologies bring in, with every planet awake. Fights, comets and wrecks are left out, and so is the bonus a rival gets from the difficulty, so its extra earnings are not read as worth.
- **Ten more a year:** how many points of chance out of a hundred go with ten more of it, while the other three stay as they are, comparing only systems of the same game. Ten is much in year 30 and little in year 60, so "the usual gap" says how far apart the systems of one game typically are, and what that much more goes with. Prestige is the score itself, so part of its number is no surprise.
- **Sure:** the margin (±) is where 95 of 100 redraws of the maps fall; "no" means that the number could be nothing but chance. Going together is not the same as causing: a system that is winning also has the Energy for more worlds.

### What each planet is worth

From 5000 games, counted from run to run since rules number 10. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even, and a world a system begins the game with is not counted as taken.

| Rarity | Its holder at the end won | Allowing for who took it | Worlds held at the end, all games |
|---|---|---|---|
| The Heart | 88% | +23 ±1 | 4928 |
| Legendary | 32% | +4 ±1 | 26139 |
| Rare | 19% | -1 ±1 | 41172 |
| Common | 12% | -1 ±1 | 69826 |

| World | Rarity | Earns | Its holder at the end won | Holder's place | Taken in year | Allowing for who took it | Games behind it | Taken in, of games it was in | |
|---|---|---|---|---|---|---|---|---|---|
| Cynosure | the Heart | Energy and Food and Science and Prestige | 88% | 1.2 | 66 | +23 ±1 | 4928 | 4972 of 5000 |  |
| Nivane | legendary | Food | 47% | 2.3 | 40 | +17 ±2 | 1370 | 1406 of 1469 |  |
| Hestia | legendary | Food | 41% | 2.4 | 44 | +5 ±2 | 1333 | 1378 of 1430 |  |
| Corvane | legendary | Science | 40% | 2.5 | 49 | +3 ±2 | 1304 | 1349 of 1429 |  |
| Orpheon | legendary | Science | 38% | 2.5 | 41 | +12 ±2 | 1266 | 1322 of 1435 |  |
| Isolde | legendary | Science | 36% | 2.5 | 41 | +8 ±2 | 1258 | 1326 of 1407 |  |
| Morrow | legendary | Science | 36% | 2.6 | 44 | +8 ±2 | 1260 | 1300 of 1417 |  |
| Tenebra | rare | Science | 35% | 2.6 | 41 | +9 ±2 | 1686 | 1724 of 1858 |  |
| Ondine | legendary | Food | 34% | 2.6 | 42 | +6 ±2 | 1261 | 1341 of 1450 |  |
| Gemina | legendary | Energy and Science | 33% | 2.5 | 40 | +7 ±2 | 1332 | 1398 of 1477 |  |
| Phaedra | legendary | Food | 33% | 2.7 | 43 | +4 ±2 | 1150 | 1243 of 1366 |  |
| Aurelune | legendary | Prestige and Food | 33% | 2.4 | 44 | +1 ±2 | 1295 | 1373 of 1425 |  |
| Eldrane | legendary | Energy | 32% | 2.6 | 41 | +5 ±2 | 1196 | 1293 of 1446 |  |
| Nereid | legendary | Prestige | 32% | 2.4 | 41 | +3 ±2 | 1327 | 1373 of 1413 |  |
| Thetis | legendary | Science | 32% | 2.6 | 42 | +7 ±2 | 1228 | 1337 of 1469 |  |
| Celestine | legendary | Prestige and Food | 31% | 2.5 | 42 | +3 ±2 | 1319 | 1361 of 1418 |  |
| Cairn | rare | Food | 29% | 2.8 | 44 | +6 ±2 | 1284 | 1422 of 1771 |  |
| Kharon | legendary | Energy | 29% | 2.7 | 43 | +1 ±2 | 1251 | 1319 of 1413 |  |
| Mirador | legendary | Prestige | 27% | 2.6 | 45 | -1 ±2 | 1303 | 1339 of 1439 |  |
| Nocturne | rare | Food and Science | 26% | 2.7 | 41 | +4 ±2 | 1265 | 1466 of 1844 |  |
| Proserpine | legendary | Prestige | 26% | 2.5 | 45 | -3 ±2 | 1293 | 1377 of 1465 |  |
| Iris | common | Food | 25% | 2.8 | 45 | +4 ±2 | 979 | 1558 of 3480 |  |
| Vernelle | rare | Food and Energy | 25% | 2.7 | 42 | +3 ±2 | 1304 | 1516 of 1827 |  |
| Perenna | legendary | Energy | 25% | 2.8 | 45 | +1 ±2 | 1071 | 1213 of 1377 |  |
| Aurelle | rare | Prestige | 24% | 2.7 | 47 | 0 ±2 | 1465 | 1532 of 1832 |  |
| Cypress | common | Food | 23% | 3.0 | 37 | +2 ±2 | 983 | 1531 of 3179 |  |
| Calypso | legendary | Food and Prestige | 23% | 2.7 | 44 | -2 ±2 | 1249 | 1328 of 1434 |  |
| Tarn | common | Energy | 23% | 3.0 | 43 | +1 ±1 | 1452 | 1867 of 3271 |  |
| Frostmere | common | Food | 23% | 2.9 | 46 | +5 ±2 | 812 | 1472 of 3428 |  |
| Halcyon | common | Food | 22% | 3.0 | 44 | +4 ±2 | 878 | 1511 of 3542 |  |
| Halgrim | rare | Science | 22% | 3.0 | 49 | +1 ±2 | 942 | 1286 of 1812 |  |
| Verdane | common | Food | 21% | 3.1 | 39 | +1 ±2 | 1028 | 1592 of 3211 |  |
| Tarantelle | rare | Food | 21% | 2.9 | 44 | -1 ±2 | 1177 | 1352 of 1796 |  |
| Hollowell | common | Food | 21% | 3.0 | 40 | +2 ±2 | 1115 | 1698 of 3262 |  |
| Umbriel | rare | Energy | 21% | 3.0 | 44 | -2 ±2 | 1291 | 1422 of 1856 |  |
| Pellucid | rare | Science | 21% | 3.1 | 43 | +1 ±2 | 1317 | 1473 of 1817 |  |
| Argent | legendary | Energy | 20% | 2.9 | 46 | -3 ±2 | 1070 | 1221 of 1414 |  |
| Chiara | rare | Prestige | 20% | 2.9 | 48 | -3 ±2 | 1469 | 1531 of 1833 |  |
| Dusken | common | Food | 20% | 3.1 | 37 | -1 ±2 | 973 | 1564 of 3261 |  |
| Skadi | rare | Prestige and Science | 19% | 2.9 | 46 | 0 ±2 | 1311 | 1464 of 1846 |  |
| Valdris | legendary | Energy | 19% | 2.8 | 49 | -4 ±2 | 1003 | 1209 of 1407 |  |
| Dandelle | common | Food | 19% | 3.1 | 42 | +1 ±2 | 1096 | 1613 of 3272 |  |
| Cascada | rare | Food | 19% | 3.1 | 43 | +1 ±2 | 1277 | 1480 of 1869 |  |
| Bellona | rare | Energy | 18% | 3.1 | 46 | -1 ±2 | 1263 | 1429 of 1777 |  |
| Victrix | rare | Prestige | 18% | 2.9 | 49 | -2 ±2 | 1288 | 1408 of 1829 |  |
| Mirage | rare | Prestige | 18% | 3.0 | 52 | -5 ±2 | 1246 | 1389 of 1833 |  |
| Skerry | rare | Energy | 18% | 3.1 | 45 | +2 ±2 | 1270 | 1451 of 1869 |  |
| Solenne | rare | Prestige | 17% | 3.0 | 48 | -6 ±2 | 1327 | 1465 of 1826 |  |
| Morwen | rare | Science | 17% | 3.2 | 43 | +2 ±2 | 1299 | 1434 of 1828 |  |
| Lucerne | rare | Prestige | 17% | 3.0 | 48 | -3 ±2 | 1332 | 1432 of 1828 |  |
| Silvane | rare | Energy and Science | 17% | 3.0 | 45 | 0 ±2 | 1091 | 1413 of 1839 |  |
| Tansy | common | Food | 17% | 3.1 | 43 | +1 ±2 | 1037 | 1668 of 3296 |  |
| Thalor | rare | Food and Energy | 17% | 3.0 | 43 | -1 ±2 | 1226 | 1442 of 1798 |  |
| Zephyrine | rare | Energy and Prestige | 16% | 2.9 | 45 | -4 ±2 | 1409 | 1527 of 1783 |  |
| Crevane | common | Science | 16% | 3.2 | 44 | +3 ±2 | 689 | 1505 of 3208 |  |
| Marigold | common | Food | 16% | 3.1 | 44 | 0 ±2 | 987 | 1644 of 3311 |  |
| Hoar | common | Science | 16% | 3.1 | 45 | +3 ±2 | 709 | 1496 of 3270 |  |
| Elysia | common | Food | 16% | 3.2 | 44 | -1 ±2 | 1055 | 1664 of 3327 |  |
| Magnolia | rare | Food and Prestige | 15% | 2.9 | 44 | -2 ±2 | 1368 | 1496 of 1753 |  |
| Anvil | rare | Energy | 15% | 3.1 | 49 | -3 ±2 | 1060 | 1322 of 1802 |  |
| Pallas | common | Science | 15% | 3.2 | 46 | +3 ±2 | 508 | 1349 of 3258 |  |
| Amberley | common | Food | 15% | 3.2 | 44 | -1 ±2 | 728 | 1531 of 3329 |  |
| Cataline | rare | Energy and Food | 15% | 3.1 | 45 | -1 ±2 | 1195 | 1491 of 1884 |  |
| Auric | common | Food | 15% | 3.2 | 43 | +1 ±2 | 998 | 1645 of 3350 |  |
| Violane | rare | Science | 15% | 3.2 | 47 | -4 ±2 | 1027 | 1267 of 1809 |  |
| Umber | common | Prestige | 15% | 3.1 | 49 | -3 ±2 | 1159 | 1442 of 3199 |  |
| Tephra | common | Food | 14% | 3.2 | 44 | -1 ±2 | 643 | 1528 of 3282 |  |
| Iridane | rare | Prestige and Science | 14% | 3.0 | 49 | -6 ±2 | 1282 | 1459 of 1810 |  |
| Hibernia | common | Prestige | 14% | 3.1 | 46 | -1 ±2 | 1153 | 1406 of 3196 |  |
| Calder | common | Food | 14% | 3.2 | 45 | -1 ±2 | 832 | 1538 of 3263 |  |
| Tally | common | Prestige | 14% | 3.1 | 48 | -4 ±2 | 1140 | 1414 of 3183 |  |
| Nephele | rare | Prestige and Food | 14% | 2.9 | 45 | -4 ±2 | 1357 | 1488 of 1775 |  |
| Ravel | common | Prestige | 14% | 3.1 | 50 | -4 ±2 | 1218 | 1491 of 3143 |  |
| Obsid | common | Energy | 14% | 3.4 | 46 | -1 ±2 | 753 | 1494 of 3450 |  |
| Hush | common | Science | 13% | 3.3 | 38 | +1 ±2 | 674 | 1394 of 3306 |  |
| Lodestar | common | Science | 13% | 3.4 | 41 | +1 ±2 | 689 | 1438 of 3321 |  |
| Damson | common | Science | 13% | 3.4 | 40 | 0 ±2 | 568 | 1293 of 3241 |  |
| Heliodor | common | Energy | 13% | 3.4 | 47 | -1 ±2 | 937 | 1607 of 3406 |  |
| Kindle | common | Food | 13% | 3.3 | 42 | -1 ±2 | 671 | 1394 of 3291 |  |
| Helion | rare | Energy and Prestige | 13% | 3.1 | 52 | -6 ±2 | 1239 | 1493 of 1823 |  |
| Kelda | common | Energy | 13% | 3.3 | 42 | +2 ±2 | 696 | 1461 of 3278 |  |
| Maren | common | Energy | 13% | 3.3 | 41 | 0 ±2 | 749 | 1505 of 3341 |  |
| Vigil | common | Prestige | 13% | 3.1 | 48 | -2 ±2 | 1000 | 1297 of 3161 |  |
| Pyrrha | rare | Energy | 13% | 3.2 | 50 | -4 ±2 | 901 | 1269 of 1773 |  |
| Threshold | common | Science | 13% | 3.4 | 42 | 0 ±2 | 575 | 1377 of 3303 |  |
| Meloria | common | Prestige | 13% | 3.1 | 49 | -1 ±2 | 1055 | 1328 of 3139 |  |
| Isfell | common | Prestige | 12% | 3.1 | 46 | -2 ±2 | 1097 | 1372 of 3126 |  |
| Gloam | common | Science | 12% | 3.5 | 41 | -1 ±2 | 680 | 1472 of 3327 |  |
| Snowmere | common | Prestige | 12% | 3.1 | 46 | -1 ±2 | 1095 | 1365 of 3199 |  |
| Floe | common | Energy | 12% | 3.3 | 44 | +1 ±2 | 681 | 1479 of 3329 |  |
| Nacre | common | Prestige | 12% | 3.1 | 47 | -5 ±2 | 1249 | 1558 of 3167 |  |
| Olympe | rare | Prestige and Energy | 12% | 3.0 | 52 | -8 ±2 | 1213 | 1496 of 1824 |  |
| Lazuline | rare | Energy | 12% | 3.3 | 51 | -5 ±2 | 858 | 1231 of 1767 |  |
| Rime | common | Science | 12% | 3.4 | 43 | +2 ±2 | 492 | 1388 of 3213 |  |
| Citrine | common | Prestige | 12% | 3.2 | 49 | -5 ±2 | 1069 | 1431 of 3172 |  |
| Maw | common | Prestige | 12% | 3.2 | 46 | -4 ±2 | 1099 | 1341 of 3117 |  |
| Mirk | common | Energy | 11% | 3.3 | 40 | -1 ±2 | 888 | 1500 of 3390 |  |
| Librane | common | Energy | 11% | 3.4 | 41 | -1 ±2 | 869 | 1463 of 3399 |  |
| Aubade | common | Science | 11% | 3.4 | 44 | 0 ±2 | 641 | 1498 of 3290 |  |
| Quill | common | Science | 11% | 3.4 | 39 | 0 ±2 | 736 | 1506 of 3241 |  |
| Coralie | common | Prestige | 11% | 3.2 | 48 | -5 ±2 | 1161 | 1476 of 3201 |  |
| Glasswing | common | Science | 10% | 3.5 | 46 | -1 ±2 | 763 | 1515 of 3273 |  |
| Saffron | common | Prestige | 10% | 3.2 | 47 | -4 ±2 | 1243 | 1489 of 3185 |  |
| Candela | common | Science | 10% | 3.5 | 42 | -1 ±2 | 754 | 1536 of 3242 |  |
| Halden | common | Food | 10% | 3.3 | 38 | 0 ±2 | 792 | 1441 of 3290 |  |
| Nautile | rare | Science | 10% | 3.4 | 48 | -3 ±2 | 1133 | 1408 of 1809 |  |
| Opaline | common | Energy | 10% | 3.4 | 44 | -2 ±2 | 920 | 1549 of 3420 |  |
| Vitrine | common | Science | 10% | 3.4 | 49 | +4 ±2 | 420 | 1339 of 3194 |  |
| Cindral | common | Prestige | 10% | 3.2 | 52 | -4 ±2 | 905 | 1327 of 3140 |  |
| Tourmaline | common | Food | 9% | 3.3 | 41 | +1 ±2 | 696 | 1529 of 3230 |  |
| Pinea | common | Science | 9% | 3.5 | 54 | -3 ±2 | 347 | 1340 of 3370 |  |
| Strata | common | Prestige | 9% | 3.2 | 48 | -6 ±2 | 838 | 1241 of 3151 |  |
| Bracken | common | Food | 9% | 3.4 | 39 | 0 ±2 | 784 | 1491 of 3266 |  |
| Scoria | common | Prestige | 9% | 3.3 | 54 | -5 ±2 | 911 | 1343 of 3210 |  |
| Merrow | common | Food | 9% | 3.4 | 40 | +3 ±2 | 669 | 1485 of 3225 |  |
| Oriel | common | Energy | 8% | 3.6 | 44 | -4 ±2 | 506 | 1416 of 3286 |  |
| Solfa | common | Food | 8% | 3.3 | 42 | -1 ±2 | 689 | 1495 of 3224 |  |
| Dawnmere | common | Energy | 8% | 3.5 | 44 | -3 ±2 | 705 | 1420 of 3311 |  |
| Brasier | common | Prestige | 8% | 3.2 | 53 | -6 ±2 | 882 | 1306 of 3169 |  |
| Sirocco | common | Prestige | 8% | 3.2 | 56 | -5 ±2 | 807 | 1293 of 3210 |  |
| Fontane | common | Food | 8% | 3.5 | 41 | 0 ±2 | 825 | 1579 of 3243 |  |
| Dewlight | common | Energy | 8% | 3.4 | 44 | -2 ±2 | 825 | 1600 of 3375 |  |
| Bastion | common | Energy | 7% | 3.5 | 41 | -2 ±2 | 747 | 1401 of 3397 |  |
| Lorelei | common | Prestige | 7% | 3.3 | 49 | -5 ±2 | 1041 | 1422 of 3219 |  |
| Embry | common | Prestige | 6% | 3.3 | 54 | -6 ±2 | 808 | 1259 of 3184 |  |
| Ferrow | common | Science | 6% | 3.5 | 52 | -3 ±2 | 364 | 1305 of 3415 |  |
| Fumara | common | Energy | 6% | 3.6 | 45 | -4 ±2 | 624 | 1466 of 3297 |  |
| Lumen | common | Prestige | 6% | 3.4 | 49 | -5 ±2 | 1054 | 1405 of 3235 |  |
| Kiln | common | Science | 6% | 3.6 | 55 | -2 ±2 | 347 | 1325 of 3397 |  |
| Rill | common | Prestige | 6% | 3.3 | 46 | -4 ±2 | 1025 | 1402 of 3220 |  |
| Anthra | common | Energy | 5% | 3.6 | 47 | -3 ±2 | 435 | 1354 of 3215 |  |
| Varuna | common | Energy | 5% | 3.6 | 43 | -2 ±2 | 955 | 1668 of 3298 |  |
| Ashlar | common | Science | 5% | 3.6 | 57 | -4 ±2 | 281 | 1204 of 3382 |  |
| Gyre | common | Energy | 5% | 3.6 | 45 | -2 ±2 | 682 | 1447 of 3325 |  |
| Lagune | common | Science | 4% | 3.7 | 50 | +1 ±2 | 443 | 1346 of 3374 |  |
| Marisol | common | Science | 4% | 3.6 | 47 | -1 ±2 | 547 | 1369 of 3312 |  |
| Brimhold | common | Energy | 4% | 3.7 | 48 | -4 ±2 | 454 | 1360 of 3300 |  |
| Corrin | common | Energy | 3% | 3.7 | 43 | -4 ±2 | 546 | 1367 of 3254 |  |
| Hollin | common | Science | 3% | 3.7 | 49 | -1 ±2 | 435 | 1299 of 3353 |  |
| Sunder | common | Energy | 3% | 3.6 | 42 | -3 ±2 | 558 | 1399 of 3242 |  |
| Pelagia | common | Science | 3% | 3.7 | 47 | -1 ±2 | 420 | 1281 of 3318 |  |
| Cenote | common | Science | 2% | 3.6 | 48 | -2 ±2 | 483 | 1317 of 3320 |  |

How the numbers were reached:
- **Its holder at the end won:** of the games in which some system took the world and still held it in year 90, the share that this system won, with its average place and the average year it took the world. "Games behind it" counts those games; the other column also counts games in which it was given up again.
- **Allowing for who took it:** a strong system takes more and better worlds, so the plain number flatters some. This one takes everybody who ever took the world, kept or not, and holds them against all systems that took any world at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that those who took it won 5 games in a hundred more than such systems do. It cannot allow for everything: who can pay for a legendary world has saved more.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases, a little wider where several games share a map. With 142 worlds, about 7 fall outside their margin by luck. A world is marked "too few" below 60 games.

### How often each technology wins

From 5000 games, counted from run to run since rules number 10. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Technology | Belongs to | A system that learned it won | Allowing for who learned it | Among its first three | With two or more planets of its element | Learned in year | Systems that learned it | |
|---|---|---|---|---|---|---|---|---|
| Shatter | Ice | 32% | +7 ±1 | - | +3 ±1 (9825) | 43 | 11114 of 25000 |  |
| Chorus | Shadow | 30% | +3 ±1 | - | +3 ±1 (10286) | 46 | 10979 of 25000 |  |
| Tempered Ice | Ice | 29% | +6 ±1 | +7 ±2 (1106) | +2 ±1 (8535) | 41 | 9611 of 25000 |  |
| Resonance | Shadow | 28% | 0 ±1 | -1 ±5 (246) | -1 ±1 (5135) | 48 | 5284 of 25000 |  |
| Nightfall | Shadow | 28% | +2 ±1 | 0 ±3 (858) | +1 ±1 (8212) | 43 | 9123 of 25000 |  |
| Focus | Light | 27% | 0 ±1 | +1 ±3 (708) | +1 ±1 (9072) | 47 | 10338 of 25000 |  |
| First Light | Light | 27% | 0 ±1 | - | +1 ±1 (9346) | 46 | 9827 of 25000 |  |
| Glacier Plates | Ice | 25% | +5 ±1 | +4 ±1 (2795) | +4 ±1 (9225) | 35 | 14215 of 25000 |  |
| Ambush | fighting | 25% | +5 ±1 | - | - | 41 | 13276 of 25000 |  |
| Siege Craft | fighting | 24% | 0 ±1 | +2 ±4 (419) | - | 49 | 3478 of 25000 |  |
| Great Lenses | Light | 24% | -1 ±1 | -1 ±3 (658) | -1 ±1 (7345) | 44 | 8071 of 25000 |  |
| Metropolis | Food | 24% | +2 ±1 | - | - | 46 | 17506 of 25000 |  |
| Undertow | Water | 23% | -1 ±1 | +1 ±2 (1166) | 0 ±1 (8743) | 39 | 9774 of 25000 |  |
| Deep Wells | Water | 23% | 0 ±1 | 0 ±3 (766) | 0 ±1 (9337) | 41 | 9890 of 25000 |  |
| Flood | Water | 21% | 0 ±1 | - | +1 ±1 (11818) | 38 | 13241 of 25000 |  |
| Irrigation | Food | 21% | +1 ±1 | +3 ±1 (8393) | - | 19 | 15997 of 25000 |  |
| Applied Theory | Science | 21% | 0 ±1 | - | - | 26 | 20953 of 25000 |  |
| Settlers | Food | 21% | 0 ±1 | +2 ±1 (7339) | - | 25 | 17746 of 25000 |  |
| Survey Corps | Science | 21% | 0 ±1 | 0 ±1 (7243) | - | 21 | 16782 of 25000 |  |
| Shared Archives | Science | 20% | 0 ±1 | 0 ±1 (8255) | - | 17 | 15352 of 25000 |  |
| Flashover | Fire | 20% | -1 ±1 | - | +1 ±1 (10834) | 32 | 20970 of 25000 |  |
| Slingshot | fighting | 20% | -1 ±1 | - | - | 58 | 1925 of 25000 |  |
| Wildfire | Fire | 19% | -3 ±1 | -6 ±2 (1053) | -1 ±1 (7508) | 39 | 8627 of 25000 |  |
| Shining Capital | none | 19% | 0 ±1 | +1 ±1 (9453) | - | 19 | 17146 of 25000 |  |
| Bulk Orders | Energy | 19% | -3 ±1 | -3 ±1 (8030) | - | 24 | 18413 of 25000 |  |
| The Long Loan | Energy | 18% | -2 ±1 | - | - | 37 | 17096 of 25000 |  |
| Kindling | Fire | 18% | -3 ±1 | -6 ±2 (1278) | -1 ±1 (8003) | 37 | 9558 of 25000 |  |
| Star Collectors | Energy | 18% | -2 ±1 | -2 ±1 (8262) | - | 21 | 16464 of 25000 |  |
| Arcologies | none | 18% | 0 ±1 | - | - | 31 | 18069 of 25000 |  |
| Star Drive | none | 17% | 0 ±1 | +2 ±1 (3123) | - | 30 | 9943 of 25000 |  |
| Terraforming | none | 17% | -2 ±1 | - | - | 25 | 9457 of 25000 |  |
| Heralds | Prestige | 16% | -4 ±1 | -5 ±1 (2809) | - | 39 | 14408 of 25000 |  |
| Famous Skies | Prestige | 16% | -3 ±1 | -8 ±3 (777) | - | 49 | 11961 of 25000 |  |
| Monuments | Prestige | 14% | -2 ±1 | - | - | 57 | 13746 of 25000 |  |
| Hardened Crust | fighting | 13% | -4 ±2 | -9 ±5 (263) | - | 40 | 1095 of 25000 |  |

How the numbers were reached:
- **A system that learned it won:** of all systems that learned the technology, the share that won their game. A technology nearly everybody learns has to come out near a fifth, and a late one comes out high, because systems that are ahead get further.
- **Allowing for who learned it:** reached the same way as for planets. The systems that learned it are held against all systems that learned any technology at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that they won 5 games in a hundred more than such systems do. It cannot allow for the choice itself: a player takes the one of three that suits it best.
- **Among its first three, and with two or more planets of its element:** the same number for only these systems, held against others like them (those learning one of their first three; those with as many planets of that element at that moment). In brackets how many systems that is.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 35 technologies, about 2 fall outside their margin by luck.

### How often each calling of the capital wins

From 5000 games, counted from run to run since rules number 10. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Calling | Systems that chose it | Raised to, on average | Raised to the top | It won | Allowing for who chose it | |
|---|---|---|---|---|---|---|
| Exchange | 11176 of 25000 | level 4.8 | 85% | 22% | +2 ±1 |  |
| Academy | 9643 of 25000 | level 4.4 | 60% | 18% | -2 ±1 |  |
| Granary | 4181 of 25000 | level 4.3 | 58% | 19% | -2 ±1 |  |
| Court | 0 of 25000 | - | - | - | - | nobody chose it |
| War Council | 0 of 25000 | - | - | - | - | nobody chose it |
| Citadel | 0 of 25000 | - | - | - | - | nobody chose it |

How the numbers were reached:
- **Raised to:** the level at the end, from 1 to 5. **Allowing for who chose it:** the systems that chose it are held against all systems that chose any calling at a like moment (same part of the game, same place in Strength, first, second or further back in Prestige), as for planets.
- This table shows only what the players chose. The computer players of Tough and Fierce choose among the three that bring Energy, Food and Science, whichever they earn least of; so it cannot say whether one calling is better than another. The fair test can.

**The fair test of the callings.** 200 maps, each played six times, counted from run to run since rules number 10: the same game up to year 22, where the first player is dealt another calling each time and plays on as it otherwise would. These games are in no other table.

| Calling dealt to the first player | It won | Against the average of the six | Raised to, on average | Raised to the top | Games |
|---|---|---|---|---|---|
| Exchange, dealt | 27.0% ±6.2 | +4.9 ±4.3 | level 4.8 | 88% | 200 |
| Granary, dealt | 23.5% ±5.9 | +1.4 ±4.2 | level 4.1 | 45% | 200 |
| Citadel, dealt | 22.5% ±5.8 | +0.4 ±4.1 | level 3.9 | 39% | 200 |
| War Council, dealt | 22.0% ±5.8 | -0.1 ±4.3 | level 4.1 | 39% | 200 |
| Academy, dealt | 20.0% ±5.6 | -2.1 ±4.6 | level 4.0 | 39% | 200 |
| Court, dealt | 17.5% ±5.3 | -4.6 ±4.1 | level 4.2 | 39% | 200 |

| The Granary against | Points of winning | More than chance |
|---|---|---|
| Exchange, on the same maps | -3.5 ±6.3 | no |
| Academy, on the same maps | +3.5 ±7.1 | no |
| Court, on the same maps | +6.0 ±6.5 | no |
| War Council, on the same maps | +1.5 ±6.7 | no |
| Citadel, on the same maps | +1.0 ±6.4 | no |

It says what a calling is worth to this computer player, which raises it and builds around it by its own rules; the margins (±) are where chance alone falls in 95 of 100 cases.

### How often each set bonus wins

From 5000 games, rules number 10. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even. Each cell: how often such a system won, then how much more often than systems holding as many planets, then how many systems that was.

| In year 30 | Without it | The bonus of two | Of four | Of six |
|---|---|---|---|---|
| Fire | 22% (+3 ±1, 13796) | 17% (-3 ±1, 9656) | 15% (-6 ±2, 1490) | 21% (-1 ±11, 58) |
| Ice | 15% (-5 ±1, 14160) | 24% (+3 ±1, 9453) | 45% (+24 ±2, 1344) | 67% (+45 ±12, 43) |
| Water | 18% (-2 ±1, 12796) | 22% (+1 ±1, 10512) | 24% (+3 ±2, 1631) | 30% (+7 ±10, 61) |
| Light | 20% (0 ±1, 14207) | 20% (-1 ±1, 9479) | 25% (+4 ±2, 1295) | 21% (-1 ±19, 19, too few) |
| Shadow | 18% (-1 ±1, 14037) | 21% (+1 ±1, 9547) | 29% (+8 ±2, 1390) | 35% (+12 ±16, 26, too few) |
| Energy | 22% (+3 ±1, 12833) | 18% (-3 ±1, 10235) | 19% (-3 ±2, 1853) | 20% (-2 ±9, 79) |
| Food | 17% (-3 ±1, 12493) | 21% (+1 ±1, 10797) | 36% (+15 ±2, 1681) | 52% (+29 ±15, 29, too few) |
| Science | 17% (-3 ±1, 12748) | 23% (+2 ±1, 10632) | 26% (+5 ±2, 1583) | 41% (+19 ±13, 37) |
| Prestige | 22% (+2 ±1, 19080) | 13% (-8 ±1, 5646) | 8% (-14 ±5, 272) | 0% (-22 ±58, 2, too few) |

| In year 60 | Without it | The bonus of two | Of four | Of six |
|---|---|---|---|---|
| Fire | 22% (+2 ±1, 11103) | 19% (-1 ±1, 10512) | 16% (-4 ±1, 3117) | 19% (-2 ±5, 268) |
| Ice | 15% (-5 ±1, 11137) | 18% (-2 ±1, 9651) | 38% (+18 ±1, 3794) | 58% (+37 ±4, 418) |
| Water | 18% (-1 ±1, 9157) | 20% (0 ±1, 13116) | 24% (+4 ±2, 2495) | 36% (+15 ±5, 232) |
| Light | 20% (0 ±1, 10197) | 19% (-1 ±1, 10820) | 23% (+3 ±1, 3817) | 32% (+11 ±6, 166) |
| Shadow | 18% (-2 ±1, 10708) | 19% (-1 ±1, 10246) | 28% (+8 ±1, 3914) | 39% (+18 ±7, 132) |
| Energy | 22% (+2 ±1, 11275) | 19% (-1 ±1, 10996) | 17% (-4 ±2, 2597) | 19% (-2 ±7, 132) |
| Food | 16% (-4 ±1, 11922) | 18% (-2 ±1, 7863) | 31% (+10 ±1, 4987) | 38% (+18 ±5, 228) |
| Science | 17% (-3 ±1, 12973) | 23% (+2 ±1, 10107) | 27% (+7 ±2, 1849) | 37% (+16 ±9, 71) |
| Prestige | 24% (+4 ±1, 12905) | 17% (-3 ±1, 9470) | 11% (-10 ±2, 2446) | 7% (-14 ±6, 179) |

How the numbers were reached:
- **Which bonus:** the highest one a system had at the start of that year, as the game counts it, with every planet awake. A system with the bonus of six is not counted again under four or two, so a column shows what stopping there goes with.
- **More often than systems holding as many planets:** a system that is ahead holds more planets and so reaches more bonuses, which flatters the plain number. This one holds each system against all systems with the same number of planets in that year: +5 means 5 games in a hundred more than those. It cannot allow for everything: who reaches six of a kind has often chosen its worlds well in other ways too.
- **Elements carry resources:** the worlds of an element do not earn all resources equally often, so an element's numbers are partly those of its resources. Most often: Fire with Energy (14 worlds) and least with Science (5), Ice with Science (11 worlds) and least with Food (6), Water with Food (15 worlds) and least with Prestige (8), Light with Prestige (13 worlds) and least with Energy (6), Shadow with Science (12 worlds) and least with Food (6).
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 54 cells in a table, about 3 fall outside their margin by luck.
## Fierce, Large map

### What each resource is worth

From 5000 games on 5000 maps (numbers 1 to 5000), rules number 10. The games are played by the computer players, the four rivals with the bonus of Fierce, so this is what a resource is worth to them. A fifth is even.

| Worlds held that earn it | Year | Systems with none or one win | With two or three | With four or more | Goes together with winning | Sure |
|---|---|---|---|---|---|---|
| Energy | 30 | 22% (12197) | 18% (10862) | 18% (1941) | -0.05 ±0.01 | yes |
| Energy | 60 | 23% (10749) | 19% (11593) | 16% (2658) | -0.07 ±0.01 | yes |
| Food | 30 | 16% (12742) | 22% (10762) | 37% (1496) | +0.14 ±0.01 | yes |
| Food | 60 | 16% (11931) | 19% (8504) | 31% (4565) | +0.14 ±0.01 | yes |
| Science | 30 | 17% (12927) | 23% (10705) | 25% (1368) | +0.09 ±0.01 | yes |
| Science | 60 | 18% (12858) | 22% (10495) | 23% (1647) | +0.06 ±0.01 | yes |
| Prestige | 30 | 22% (18048) | 15% (6585) | 6% (367) | -0.11 ±0.01 | yes |
| Prestige | 60 | 24% (12065) | 18% (10003) | 12% (2932) | -0.11 ±0.01 | yes |

| Earned a year, all four taken together | Year | The winner earned | The others | Ten more a year goes with | The usual gap | That gap goes with | Sure |
|---|---|---|---|---|---|---|---|
| Energy | 30 | 57 | 55 | +0.1 ±0.2 points | 30 | 0 ±1 points | no |
| Energy | 60 | 179 | 153 | +0.1 ±0.0 points | 117 | +2 ±1 points | yes |
| Food | 30 | 80 | 66 | +1.2 ±0.1 points | 44 | +6 ±1 points | yes |
| Food | 60 | 214 | 168 | +0.3 ±0.0 points | 134 | +5 ±1 points | yes |
| Science | 30 | 69 | 62 | +0.8 ±0.1 points | 46 | +4 ±1 points | yes |
| Science | 60 | 181 | 162 | +0.2 ±0.0 points | 102 | +2 ±0 points | yes |
| Prestige | 30 | 29 | 34 | -1.0 ±0.2 points | 25 | -2 ±1 points | yes |
| Prestige | 60 | 130 | 140 | -0.3 ±0.1 points | 100 | -2 ±1 points | yes |

How the numbers were reached:
- **Worlds held:** how many worlds earning the resource a system had on its rings, awake or not, counted at the start of the year; in brackets how many systems that was. "Goes together with winning" compares the five systems of the same game: 0 is no link at all, +1 would mean that whoever holds most always wins.
- **Earned a year:** what planets, capital and technologies bring in, with every planet awake. Fights, comets and wrecks are left out, and so is the bonus a rival gets from the difficulty, so its extra earnings are not read as worth.
- **Ten more a year:** how many points of chance out of a hundred go with ten more of it, while the other three stay as they are, comparing only systems of the same game. Ten is much in year 30 and little in year 60, so "the usual gap" says how far apart the systems of one game typically are, and what that much more goes with. Prestige is the score itself, so part of its number is no surprise.
- **Sure:** the margin (±) is where 95 of 100 redraws of the maps fall; "no" means that the number could be nothing but chance. Going together is not the same as causing: a system that is winning also has the Energy for more worlds.

### What each planet is worth

From 5000 games, counted from run to run since rules number 10. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even, and a world a system begins the game with is not counted as taken.

| Rarity | Its holder at the end won | Allowing for who took it | Worlds held at the end, all games |
|---|---|---|---|
| The Heart | 81% | +26 ±1 | 4948 |
| Legendary | 28% | +2 ±1 | 35996 |
| Rare | 17% | -1 ±1 | 57998 |
| Common | 12% | -1 ±1 | 45243 |

| World | Rarity | Earns | Its holder at the end won | Holder's place | Taken in year | Allowing for who took it | Games behind it | Taken in, of games it was in | |
|---|---|---|---|---|---|---|---|---|---|
| Cynosure | the Heart | Energy and Food and Science and Prestige | 81% | 1.3 | 66 | +26 ±1 | 4948 | 4989 of 5000 |  |
| Corvane | legendary | Science | 40% | 2.5 | 56 | 0 ±2 | 1990 | 2081 of 2454 |  |
| Nivane | legendary | Food | 38% | 2.5 | 49 | +11 ±2 | 2033 | 2085 of 2433 |  |
| Hestia | legendary | Food | 38% | 2.5 | 53 | +3 ±2 | 2026 | 2104 of 2364 |  |
| Tenebra | rare | Science | 32% | 2.7 | 41 | +7 ±1 | 2508 | 2571 of 3044 |  |
| Morrow | legendary | Science | 31% | 2.7 | 51 | +4 ±2 | 1739 | 1798 of 2345 |  |
| Orpheon | legendary | Science | 30% | 2.7 | 50 | +6 ±2 | 1637 | 1741 of 2371 |  |
| Aurelune | legendary | Prestige and Food | 29% | 2.5 | 51 | +2 ±2 | 1829 | 1947 of 2326 |  |
| Isolde | legendary | Science | 28% | 2.7 | 50 | +3 ±2 | 1722 | 1842 of 2360 |  |
| Ondine | legendary | Food | 27% | 2.8 | 50 | +3 ±2 | 1622 | 1745 of 2356 |  |
| Cairn | rare | Food | 27% | 2.8 | 41 | +5 ±2 | 1859 | 2140 of 3010 |  |
| Phaedra | legendary | Food | 27% | 2.8 | 50 | +2 ±2 | 1659 | 1822 of 2488 |  |
| Gemina | legendary | Energy and Science | 27% | 2.7 | 49 | +3 ±2 | 1907 | 1981 of 2401 |  |
| Vernelle | rare | Food and Energy | 27% | 2.8 | 40 | +6 ±1 | 1804 | 2210 of 3004 |  |
| Mirador | legendary | Prestige | 26% | 2.6 | 53 | -1 ±2 | 1825 | 1884 of 2327 |  |
| Celestine | legendary | Prestige and Food | 26% | 2.6 | 51 | 0 ±2 | 1981 | 2051 of 2396 |  |
| Eldrane | legendary | Energy | 26% | 2.8 | 50 | +3 ±2 | 1521 | 1703 of 2445 |  |
| Tarn | common | Energy | 26% | 2.9 | 44 | +3 ±2 | 1020 | 1505 of 2925 |  |
| Nereid | legendary | Prestige | 26% | 2.6 | 50 | 0 ±2 | 2101 | 2180 of 2381 |  |
| Kharon | legendary | Energy | 25% | 2.8 | 52 | -1 ±2 | 1753 | 1856 of 2386 |  |
| Nocturne | rare | Food and Science | 25% | 2.8 | 38 | +5 ±2 | 1773 | 2128 of 3039 |  |
| Proserpine | legendary | Prestige | 24% | 2.6 | 52 | -3 ±2 | 1741 | 1877 of 2315 |  |
| Iris | common | Food | 24% | 2.9 | 49 | +5 ±2 | 693 | 1303 of 3178 |  |
| Thetis | legendary | Science | 23% | 2.9 | 49 | +3 ±2 | 1482 | 1663 of 2294 |  |
| Frostmere | common | Food | 22% | 2.9 | 47 | +3 ±2 | 603 | 1244 of 3155 |  |
| Aurelle | rare | Prestige | 22% | 2.9 | 44 | +1 ±1 | 2103 | 2203 of 2979 |  |
| Verdane | common | Food | 20% | 3.1 | 39 | +3 ±2 | 719 | 1324 of 2868 |  |
| Tarantelle | rare | Food | 20% | 3.1 | 39 | -1 ±2 | 1692 | 2029 of 3081 |  |
| Halcyon | common | Food | 19% | 3.0 | 50 | +4 ±2 | 560 | 1190 of 3133 |  |
| Calypso | legendary | Food and Prestige | 19% | 2.8 | 51 | -1 ±2 | 1697 | 1847 of 2402 |  |
| Hollowell | common | Food | 19% | 3.1 | 41 | +2 ±2 | 712 | 1313 of 2812 |  |
| Dusken | common | Food | 19% | 3.1 | 40 | +2 ±2 | 618 | 1202 of 2831 |  |
| Umbriel | rare | Energy | 19% | 3.2 | 40 | -2 ±2 | 1783 | 1994 of 3009 |  |
| Chiara | rare | Prestige | 19% | 3.0 | 45 | -3 ±1 | 2069 | 2163 of 2918 |  |
| Marigold | common | Food | 19% | 3.2 | 46 | +2 ±2 | 673 | 1280 of 2884 |  |
| Halgrim | rare | Science | 19% | 3.1 | 43 | +1 ±2 | 1260 | 1813 of 3050 |  |
| Perenna | legendary | Energy | 18% | 3.0 | 50 | -1 ±2 | 1337 | 1576 of 2365 |  |
| Elysia | common | Food | 18% | 3.2 | 45 | 0 ±2 | 722 | 1309 of 2922 |  |
| Cypress | common | Food | 18% | 3.1 | 39 | +1 ±2 | 658 | 1276 of 2871 |  |
| Cascada | rare | Food | 18% | 3.1 | 40 | +1 ±2 | 1724 | 2066 of 3018 |  |
| Skadi | rare | Prestige and Science | 18% | 2.9 | 42 | 0 ±1 | 1880 | 2145 of 3003 |  |
| Argent | legendary | Energy | 18% | 3.1 | 51 | -3 ±2 | 1257 | 1509 of 2401 |  |
| Dandelle | common | Food | 18% | 3.1 | 45 | +1 ±2 | 798 | 1405 of 2933 |  |
| Silvane | rare | Energy and Science | 17% | 3.1 | 41 | +2 ±1 | 1475 | 2062 of 3038 |  |
| Thalor | rare | Food and Energy | 17% | 3.0 | 39 | +3 ±1 | 1684 | 2137 of 3053 |  |
| Victrix | rare | Prestige | 17% | 3.0 | 48 | -2 ±1 | 1854 | 2063 of 3015 |  |
| Bellona | rare | Energy | 17% | 3.2 | 41 | -1 ±1 | 1913 | 2177 of 3028 |  |
| Hibernia | common | Prestige | 17% | 3.0 | 42 | 0 ±2 | 753 | 1032 of 2725 |  |
| Valdris | legendary | Energy | 17% | 3.0 | 53 | -3 ±2 | 1137 | 1436 of 2390 |  |
| Skerry | rare | Energy | 16% | 3.2 | 41 | +1 ±2 | 1665 | 1990 of 2998 |  |
| Tansy | common | Food | 16% | 3.2 | 47 | 0 ±2 | 669 | 1318 of 2924 |  |
| Solenne | rare | Prestige | 16% | 3.1 | 46 | -4 ±1 | 2033 | 2223 of 3088 |  |
| Mirage | rare | Prestige | 16% | 3.0 | 48 | -4 ±1 | 1864 | 2087 of 3032 |  |
| Tally | common | Prestige | 16% | 3.1 | 46 | -3 ±2 | 837 | 1110 of 2781 |  |
| Nephele | rare | Prestige and Food | 16% | 2.9 | 42 | -2 ±1 | 2033 | 2279 of 3003 |  |
| Magnolia | rare | Food and Prestige | 15% | 2.9 | 42 | -2 ±1 | 2006 | 2270 of 3021 |  |
| Morwen | rare | Science | 15% | 3.2 | 39 | -1 ±2 | 1828 | 2105 of 3044 |  |
| Auric | common | Food | 15% | 3.2 | 44 | 0 ±2 | 719 | 1302 of 2895 |  |
| Calder | common | Food | 15% | 3.1 | 47 | -1 ±2 | 528 | 1244 of 2923 |  |
| Iridane | rare | Prestige and Science | 15% | 3.0 | 45 | -3 ±1 | 1894 | 2217 of 3072 |  |
| Kindle | common | Food | 15% | 3.2 | 44 | 0 ±2 | 451 | 1152 of 2917 |  |
| Snowmere | common | Prestige | 15% | 3.0 | 47 | 0 ±2 | 761 | 1059 of 2747 |  |
| Pellucid | rare | Science | 15% | 3.3 | 41 | -2 ±1 | 1843 | 2137 of 3078 |  |
| Lucerne | rare | Prestige | 15% | 3.1 | 46 | -4 ±1 | 1879 | 2062 of 3050 |  |
| Pallas | common | Science | 15% | 3.3 | 44 | +3 ±2 | 321 | 1055 of 2797 |  |
| Tephra | common | Food | 14% | 3.2 | 44 | -1 ±2 | 375 | 1110 of 2840 |  |
| Hoar | common | Science | 14% | 3.2 | 47 | +6 ±2 | 426 | 1193 of 2872 |  |
| Zephyrine | rare | Energy and Prestige | 14% | 3.0 | 43 | -5 ±1 | 2090 | 2328 of 3050 |  |
| Vigil | common | Prestige | 14% | 3.1 | 48 | +1 ±2 | 631 | 961 of 2712 |  |
| Crevane | common | Science | 14% | 3.3 | 45 | +5 ±2 | 414 | 1134 of 2743 |  |
| Umber | common | Prestige | 13% | 3.1 | 47 | -2 ±2 | 854 | 1138 of 2756 |  |
| Maren | common | Energy | 13% | 3.3 | 43 | +2 ±2 | 485 | 1216 of 2925 |  |
| Isfell | common | Prestige | 13% | 3.1 | 44 | -1 ±2 | 755 | 1036 of 2744 |  |
| Kelda | common | Energy | 13% | 3.4 | 45 | +1 ±2 | 383 | 1133 of 2935 |  |
| Violane | rare | Science | 13% | 3.3 | 43 | -3 ±2 | 1337 | 1788 of 3022 |  |
| Anvil | rare | Energy | 13% | 3.3 | 44 | -4 ±2 | 1377 | 1894 of 3049 |  |
| Hush | common | Science | 13% | 3.5 | 41 | +2 ±2 | 414 | 1113 of 2847 |  |
| Amberley | common | Food | 12% | 3.3 | 49 | 0 ±2 | 474 | 1215 of 2921 |  |
| Cataline | rare | Energy and Food | 12% | 3.2 | 42 | -1 ±1 | 1488 | 2123 of 3039 |  |
| Rime | common | Science | 12% | 3.3 | 44 | +3 ±2 | 300 | 1122 of 2756 |  |
| Lodestar | common | Science | 12% | 3.4 | 46 | +2 ±2 | 382 | 1054 of 2838 |  |
| Gloam | common | Science | 12% | 3.4 | 43 | +1 ±2 | 401 | 1145 of 2904 |  |
| Nacre | common | Prestige | 12% | 3.2 | 46 | -5 ±2 | 890 | 1209 of 2750 |  |
| Ravel | common | Prestige | 11% | 3.2 | 47 | -3 ±2 | 792 | 1084 of 2664 |  |
| Helion | rare | Energy and Prestige | 11% | 3.1 | 47 | -6 ±1 | 1771 | 2255 of 3056 |  |
| Meloria | common | Prestige | 11% | 3.2 | 45 | -2 ±2 | 666 | 971 of 2732 |  |
| Citrine | common | Prestige | 11% | 3.2 | 47 | -4 ±2 | 793 | 1144 of 2755 |  |
| Threshold | common | Science | 11% | 3.5 | 48 | +1 ±2 | 371 | 1089 of 2951 |  |
| Floe | common | Energy | 11% | 3.3 | 47 | +2 ±2 | 445 | 1186 of 2975 |  |
| Vitrine | common | Science | 11% | 3.3 | 48 | +4 ±2 | 301 | 1079 of 2831 |  |
| Coralie | common | Prestige | 11% | 3.2 | 47 | -4 ±2 | 794 | 1133 of 2765 |  |
| Olympe | rare | Prestige and Energy | 11% | 3.2 | 48 | -6 ±1 | 1752 | 2157 of 2978 |  |
| Obsid | common | Energy | 11% | 3.4 | 47 | -1 ±2 | 508 | 1202 of 3075 |  |
| Saffron | common | Prestige | 11% | 3.2 | 44 | -4 ±2 | 830 | 1104 of 2708 |  |
| Maw | common | Prestige | 10% | 3.2 | 44 | -4 ±2 | 783 | 1059 of 2709 |  |
| Brasier | common | Prestige | 10% | 3.2 | 49 | -5 ±2 | 575 | 974 of 2701 |  |
| Damson | common | Science | 10% | 3.5 | 46 | 0 ±2 | 402 | 1088 of 2878 |  |
| Glasswing | common | Science | 10% | 3.5 | 50 | 0 ±2 | 485 | 1201 of 2863 |  |
| Dewlight | common | Energy | 10% | 3.4 | 47 | -2 ±2 | 536 | 1217 of 2957 |  |
| Bastion | common | Energy | 10% | 3.5 | 44 | -2 ±2 | 489 | 1131 of 3024 |  |
| Quill | common | Science | 10% | 3.5 | 45 | -1 ±2 | 451 | 1206 of 2839 |  |
| Scoria | common | Prestige | 10% | 3.2 | 50 | -5 ±2 | 549 | 976 of 2728 |  |
| Heliodor | common | Energy | 10% | 3.4 | 48 | -3 ±2 | 627 | 1289 of 2962 |  |
| Halden | common | Food | 9% | 3.4 | 40 | +1 ±2 | 486 | 1165 of 2827 |  |
| Fontane | common | Food | 9% | 3.4 | 42 | +1 ±2 | 488 | 1215 of 2820 |  |
| Bracken | common | Food | 9% | 3.3 | 43 | +2 ±2 | 431 | 1169 of 2807 |  |
| Pyrrha | rare | Energy | 9% | 3.4 | 45 | -5 ±2 | 1140 | 1749 of 2992 |  |
| Solfa | common | Food | 9% | 3.5 | 44 | -1 ±2 | 369 | 1151 of 2830 |  |
| Mirk | common | Energy | 9% | 3.5 | 42 | -4 ±2 | 593 | 1205 of 3060 |  |
| Librane | common | Energy | 9% | 3.5 | 45 | -1 ±2 | 596 | 1269 of 3157 |  |
| Lazuline | rare | Energy | 8% | 3.5 | 43 | -6 ±2 | 1158 | 1832 of 3074 |  |
| Strata | common | Prestige | 8% | 3.3 | 51 | -6 ±2 | 562 | 961 of 2738 |  |
| Merrow | common | Food | 8% | 3.4 | 45 | 0 ±2 | 398 | 1169 of 2805 |  |
| Nautile | rare | Science | 8% | 3.5 | 44 | -4 ±1 | 1459 | 1992 of 3065 |  |
| Rill | common | Prestige | 8% | 3.4 | 45 | -4 ±2 | 653 | 1074 of 2730 |  |
| Opaline | common | Energy | 8% | 3.5 | 47 | -3 ±2 | 568 | 1235 of 2969 |  |
| Embry | common | Prestige | 7% | 3.4 | 52 | -6 ±2 | 540 | 975 of 2761 |  |
| Cindral | common | Prestige | 7% | 3.4 | 50 | -7 ±2 | 587 | 981 of 2758 |  |
| Lumen | common | Prestige | 7% | 3.3 | 48 | -6 ±2 | 679 | 1053 of 2754 |  |
| Aubade | common | Science | 7% | 3.5 | 48 | -1 ±2 | 379 | 1185 of 2892 |  |
| Sirocco | common | Prestige | 7% | 3.4 | 52 | -6 ±2 | 524 | 936 of 2712 |  |
| Oriel | common | Energy | 6% | 3.8 | 47 | -4 ±2 | 332 | 1164 of 2900 |  |
| Tourmaline | common | Food | 6% | 3.5 | 45 | 0 ±2 | 438 | 1230 of 2916 |  |
| Candela | common | Science | 6% | 3.5 | 46 | -2 ±2 | 508 | 1251 of 2829 |  |
| Dawnmere | common | Energy | 6% | 3.7 | 46 | -4 ±2 | 473 | 1197 of 3039 |  |
| Lorelei | common | Prestige | 6% | 3.4 | 47 | -6 ±2 | 604 | 987 of 2768 |  |
| Varuna | common | Energy | 5% | 3.7 | 42 | -2 ±2 | 520 | 1212 of 2904 |  |
| Kiln | common | Science | 5% | 3.6 | 51 | -3 ±2 | 206 | 1045 of 3028 |  |
| Fumara | common | Energy | 5% | 3.7 | 48 | -6 ±2 | 396 | 1154 of 2896 |  |
| Anthra | common | Energy | 5% | 3.7 | 47 | -4 ±2 | 302 | 1146 of 2875 |  |
| Ferrow | common | Science | 4% | 3.5 | 53 | -3 ±2 | 210 | 971 of 2966 |  |
| Marisol | common | Science | 4% | 3.8 | 51 | -1 ±2 | 306 | 1057 of 2891 |  |
| Brimhold | common | Energy | 4% | 3.8 | 53 | -4 ±2 | 240 | 1060 of 2913 |  |
| Pinea | common | Science | 4% | 3.6 | 55 | -4 ±2 | 197 | 1061 of 2961 |  |
| Sunder | common | Energy | 3% | 3.7 | 42 | -3 ±2 | 320 | 1146 of 2888 |  |
| Gyre | common | Energy | 3% | 3.7 | 45 | -5 ±2 | 385 | 1099 of 2856 |  |
| Pelagia | common | Science | 3% | 3.7 | 52 | -1 ±2 | 250 | 1044 of 2944 |  |
| Corrin | common | Energy | 3% | 3.7 | 43 | -4 ±2 | 317 | 1081 of 2827 |  |
| Cenote | common | Science | 2% | 3.7 | 48 | -1 ±2 | 289 | 1088 of 3008 |  |
| Lagune | common | Science | 2% | 3.7 | 55 | -1 ±2 | 275 | 1078 of 2965 |  |
| Hollin | common | Science | 2% | 3.9 | 52 | -1 ±2 | 275 | 1067 of 3049 |  |
| Ashlar | common | Science | 1% | 3.8 | 60 | -3 ±2 | 151 | 989 of 3076 |  |

How the numbers were reached:
- **Its holder at the end won:** of the games in which some system took the world and still held it in year 90, the share that this system won, with its average place and the average year it took the world. "Games behind it" counts those games; the other column also counts games in which it was given up again.
- **Allowing for who took it:** a strong system takes more and better worlds, so the plain number flatters some. This one takes everybody who ever took the world, kept or not, and holds them against all systems that took any world at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that those who took it won 5 games in a hundred more than such systems do. It cannot allow for everything: who can pay for a legendary world has saved more.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases, a little wider where several games share a map. With 142 worlds, about 7 fall outside their margin by luck. A world is marked "too few" below 60 games.

### How often each technology wins

From 5000 games, counted from run to run since rules number 10. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Technology | Belongs to | A system that learned it won | Allowing for who learned it | Among its first three | With two or more planets of its element | Learned in year | Systems that learned it | |
|---|---|---|---|---|---|---|---|---|
| Shatter | Ice | 31% | +7 ±1 | - | +3 ±1 (10568) | 43 | 11719 of 25000 |  |
| Tempered Ice | Ice | 29% | +6 ±1 | +7 ±2 (1171) | +2 ±1 (9249) | 41 | 10322 of 25000 |  |
| Chorus | Shadow | 28% | +2 ±1 | - | +2 ±1 (10992) | 46 | 11622 of 25000 |  |
| Resonance | Shadow | 28% | 0 ±1 | -1 ±5 (210) | -1 ±1 (5519) | 49 | 5658 of 25000 |  |
| Nightfall | Shadow | 26% | +1 ±1 | 0 ±3 (879) | 0 ±1 (8997) | 44 | 9879 of 25000 |  |
| Glacier Plates | Ice | 26% | +6 ±1 | +5 ±1 (2834) | +4 ±1 (9929) | 35 | 14682 of 25000 |  |
| First Light | Light | 25% | -1 ±1 | - | +1 ±1 (10182) | 46 | 10670 of 25000 |  |
| Focus | Light | 25% | -1 ±1 | 0 ±3 (639) | +1 ±1 (10104) | 47 | 11276 of 25000 |  |
| Ambush | fighting | 24% | +4 ±1 | - | - | 40 | 13199 of 25000 |  |
| Great Lenses | Light | 23% | -2 ±1 | -2 ±3 (645) | -1 ±1 (7966) | 45 | 8614 of 25000 |  |
| Metropolis | Food | 23% | +2 ±1 | - | - | 46 | 17820 of 25000 |  |
| Irrigation | Food | 22% | +1 ±1 | +3 ±1 (8264) | - | 19 | 15890 of 25000 |  |
| Undertow | Water | 22% | -2 ±1 | -1 ±2 (1154) | 0 ±1 (9315) | 39 | 10343 of 25000 |  |
| Siege Craft | fighting | 21% | -3 ±1 | -2 ±4 (414) | - | 50 | 3460 of 25000 |  |
| Applied Theory | Science | 21% | 0 ±1 | - | - | 26 | 21178 of 25000 |  |
| Settlers | Food | 21% | 0 ±1 | +2 ±1 (7347) | - | 25 | 17848 of 25000 |  |
| Deep Wells | Water | 21% | -1 ±1 | -2 ±3 (852) | 0 ±1 (9889) | 41 | 10412 of 25000 |  |
| Shared Archives | Science | 21% | 0 ±1 | +1 ±1 (8117) | - | 17 | 15194 of 25000 |  |
| Flood | Water | 21% | -1 ±1 | - | +1 ±1 (12310) | 37 | 13678 of 25000 |  |
| Survey Corps | Science | 20% | -1 ±1 | 0 ±1 (7302) | - | 21 | 16972 of 25000 |  |
| Flashover | Fire | 20% | -1 ±1 | - | +1 ±1 (11582) | 31 | 21553 of 25000 |  |
| Wildfire | Fire | 20% | -2 ±1 | -8 ±2 (962) | 0 ±1 (8118) | 40 | 9149 of 25000 |  |
| Shining Capital | none | 19% | 0 ±1 | +1 ±1 (9409) | - | 19 | 16742 of 25000 |  |
| Slingshot | fighting | 19% | -2 ±2 | - | - | 59 | 1717 of 25000 |  |
| Bulk Orders | Energy | 19% | -2 ±1 | -3 ±1 (8129) | - | 24 | 18801 of 25000 |  |
| Arcologies | none | 19% | 0 ±1 | - | - | 30 | 17758 of 25000 |  |
| Star Collectors | Energy | 19% | -2 ±1 | -2 ±1 (8196) | - | 21 | 16756 of 25000 |  |
| Kindling | Fire | 18% | -3 ±1 | -5 ±2 (1326) | -1 ±1 (8533) | 37 | 10013 of 25000 |  |
| The Long Loan | Energy | 18% | -2 ±1 | - | - | 36 | 17206 of 25000 |  |
| Star Drive | none | 18% | +1 ±1 | +2 ±1 (3135) | - | 30 | 9753 of 25000 |  |
| Terraforming | none | 17% | -2 ±1 | - | - | 24 | 9323 of 25000 |  |
| Heralds | Prestige | 17% | -3 ±1 | -6 ±1 (2968) | - | 38 | 15350 of 25000 |  |
| Famous Skies | Prestige | 16% | -2 ±1 | -6 ±3 (761) | - | 48 | 12921 of 25000 |  |
| Monuments | Prestige | 15% | -2 ±1 | - | - | 55 | 14775 of 25000 |  |
| Hardened Crust | fighting | 14% | -2 ±2 | -5 ±5 (286) | - | 39 | 1046 of 25000 |  |

How the numbers were reached:
- **A system that learned it won:** of all systems that learned the technology, the share that won their game. A technology nearly everybody learns has to come out near a fifth, and a late one comes out high, because systems that are ahead get further.
- **Allowing for who learned it:** reached the same way as for planets. The systems that learned it are held against all systems that learned any technology at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that they won 5 games in a hundred more than such systems do. It cannot allow for the choice itself: a player takes the one of three that suits it best.
- **Among its first three, and with two or more planets of its element:** the same number for only these systems, held against others like them (those learning one of their first three; those with as many planets of that element at that moment). In brackets how many systems that is.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 35 technologies, about 2 fall outside their margin by luck.

### How often each calling of the capital wins

From 5000 games, counted from run to run since rules number 10. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Calling | Systems that chose it | Raised to, on average | Raised to the top | It won | Allowing for who chose it | |
|---|---|---|---|---|---|---|
| Exchange | 10453 of 25000 | level 4.8 | 87% | 22% | +3 ±1 |  |
| Academy | 10168 of 25000 | level 4.5 | 66% | 18% | -2 ±1 |  |
| Granary | 4379 of 25000 | level 4.4 | 63% | 19% | -2 ±1 |  |
| Court | 0 of 25000 | - | - | - | - | nobody chose it |
| War Council | 0 of 25000 | - | - | - | - | nobody chose it |
| Citadel | 0 of 25000 | - | - | - | - | nobody chose it |

How the numbers were reached:
- **Raised to:** the level at the end, from 1 to 5. **Allowing for who chose it:** the systems that chose it are held against all systems that chose any calling at a like moment (same part of the game, same place in Strength, first, second or further back in Prestige), as for planets.
- This table shows only what the players chose. The computer players of Tough and Fierce choose among the three that bring Energy, Food and Science, whichever they earn least of; so it cannot say whether one calling is better than another. The fair test can.

**The fair test of the callings.** 200 maps, each played six times, counted from run to run since rules number 10: the same game up to year 22, where the first player is dealt another calling each time and plays on as it otherwise would. These games are in no other table.

| Calling dealt to the first player | It won | Against the average of the six | Raised to, on average | Raised to the top | Games |
|---|---|---|---|---|---|
| Citadel, dealt | 20.0% ±5.6 | +3.3 ±3.9 | level 3.9 | 41% | 200 |
| Granary, dealt | 17.5% ±5.3 | +0.8 ±4.3 | level 4.2 | 50% | 200 |
| War Council, dealt | 16.5% ±5.2 | -0.2 ±4.2 | level 4.2 | 42% | 200 |
| Court, dealt | 16.0% ±5.1 | -0.7 ±3.8 | level 4.2 | 44% | 200 |
| Exchange, dealt | 15.5% ±5.0 | -1.2 ±3.9 | level 4.8 | 89% | 200 |
| Academy, dealt | 15.0% ±5.0 | -1.7 ±3.9 | level 4.2 | 47% | 200 |

| The Granary against | Points of winning | More than chance |
|---|---|---|
| Exchange, on the same maps | +2.0 ±6.4 | no |
| Academy, on the same maps | +2.5 ±6.4 | no |
| Court, on the same maps | +1.5 ±6.3 | no |
| War Council, on the same maps | +1.0 ±6.7 | no |
| Citadel, on the same maps | -2.5 ±6.3 | no |

It says what a calling is worth to this computer player, which raises it and builds around it by its own rules; the margins (±) are where chance alone falls in 95 of 100 cases.

### How often each set bonus wins

From 5000 games, rules number 10. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even. Each cell: how often such a system won, then how much more often than systems holding as many planets, then how many systems that was.

| In year 30 | Without it | The bonus of two | Of four | Of six |
|---|---|---|---|---|
| Fire | 22% (+3 ±1, 13123) | 18% (-2 ±1, 10076) | 15% (-6 ±2, 1742) | 17% (-6 ±11, 59) |
| Ice | 14% (-5 ±1, 13310) | 24% (+3 ±1, 10126) | 45% (+24 ±2, 1520) | 64% (+41 ±12, 44) |
| Water | 19% (0 ±1, 12180) | 21% (0 ±1, 10919) | 21% (0 ±2, 1852) | 29% (+6 ±12, 49) |
| Light | 20% (+1 ±1, 13644) | 19% (-2 ±1, 9948) | 25% (+3 ±2, 1382) | 35% (+11 ±16, 26, too few) |
| Shadow | 18% (-1 ±1, 13502) | 21% (+1 ±1, 9930) | 29% (+8 ±2, 1538) | 27% (+4 ±15, 30) |
| Energy | 22% (+3 ±1, 12113) | 18% (-2 ±1, 10760) | 18% (-4 ±2, 2049) | 22% (-1 ±9, 78) |
| Food | 16% (-3 ±1, 12513) | 22% (+2 ±1, 10924) | 37% (+15 ±2, 1546) | 47% (+24 ±20, 17, too few) |
| Science | 17% (-3 ±1, 12780) | 23% (+2 ±1, 10697) | 26% (+5 ±2, 1493) | 27% (+4 ±15, 30) |
| Prestige | 22% (+3 ±1, 17835) | 15% (-6 ±1, 6776) | 6% (-17 ±4, 388) | 0% (-23 ±83, 1, too few) |

| In year 60 | Without it | The bonus of two | Of four | Of six |
|---|---|---|---|---|
| Fire | 22% (+2 ±1, 9982) | 19% (-1 ±1, 10999) | 17% (-3 ±1, 3701) | 19% (-1 ±4, 318) |
| Ice | 14% (-6 ±1, 9827) | 17% (-3 ±1, 10456) | 37% (+17 ±1, 4223) | 52% (+31 ±4, 494) |
| Water | 20% (0 ±1, 8404) | 20% (-1 ±1, 13142) | 22% (+2 ±1, 3209) | 29% (+8 ±5, 245) |
| Light | 21% (+1 ±1, 9098) | 19% (-2 ±1, 11517) | 21% (+1 ±1, 4178) | 25% (+4 ±6, 207) |
| Shadow | 18% (-2 ±1, 9850) | 19% (-1 ±1, 10685) | 27% (+6 ±1, 4313) | 41% (+20 ±6, 152) |
| Energy | 22% (+3 ±1, 10481) | 19% (-2 ±1, 11513) | 17% (-3 ±1, 2863) | 17% (-3 ±7, 143) |
| Food | 16% (-4 ±1, 11539) | 18% (-2 ±1, 8477) | 32% (+11 ±1, 4804) | 39% (+19 ±6, 180) |
| Science | 17% (-2 ±1, 12479) | 22% (+2 ±1, 10591) | 24% (+4 ±2, 1858) | 28% (+7 ±9, 72) |
| Prestige | 23% (+4 ±1, 11571) | 19% (-2 ±1, 10307) | 12% (-8 ±1, 2970) | 9% (-11 ±6, 152) |

How the numbers were reached:
- **Which bonus:** the highest one a system had at the start of that year, as the game counts it, with every planet awake. A system with the bonus of six is not counted again under four or two, so a column shows what stopping there goes with.
- **More often than systems holding as many planets:** a system that is ahead holds more planets and so reaches more bonuses, which flatters the plain number. This one holds each system against all systems with the same number of planets in that year: +5 means 5 games in a hundred more than those. It cannot allow for everything: who reaches six of a kind has often chosen its worlds well in other ways too.
- **Elements carry resources:** the worlds of an element do not earn all resources equally often, so an element's numbers are partly those of its resources. Most often: Fire with Energy (14 worlds) and least with Science (5), Ice with Science (11 worlds) and least with Food (6), Water with Food (15 worlds) and least with Prestige (8), Light with Prestige (13 worlds) and least with Energy (6), Shadow with Science (12 worlds) and least with Food (6).
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 54 cells in a table, about 3 fall outside their margin by luck.
