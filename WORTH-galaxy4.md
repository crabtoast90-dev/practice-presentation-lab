# What each resource, planet, technology and calling of the capital is worth, by difficulty

Made every night on GitHub's machines (`.github/workflows/nightly.yml`), or by `npm run galaxy4-sim -- --foes=fierce --kinds=std --n=200` (and with `--size=large`): the first player thinks like the rivals but has no bonus. The same between equals: `BALANCE-galaxy4.md`.

## Fierce, Standard map

### What each resource is worth

From 5000 games on 5000 maps (numbers 1 to 5000), rules number 6. The games are played by the computer players, the four rivals with the bonus of Fierce, so this is what a resource is worth to them. A fifth is even.

| Worlds held that earn it | Year | Systems with none or one win | With two or three | With four or more | Goes together with winning | Sure |
|---|---|---|---|---|---|---|
| Energy | 30 | 22% (12765) | 18% (10506) | 16% (1729) | -0.06 ±0.01 | yes |
| Energy | 60 | 23% (11412) | 18% (11056) | 15% (2532) | -0.08 ±0.01 | yes |
| Food | 30 | 16% (12942) | 22% (10443) | 39% (1615) | +0.14 ±0.01 | yes |
| Food | 60 | 17% (12354) | 19% (7999) | 31% (4647) | +0.14 ±0.01 | yes |
| Science | 30 | 17% (12756) | 22% (10736) | 27% (1508) | +0.09 ±0.01 | yes |
| Science | 60 | 18% (13117) | 22% (10114) | 25% (1769) | +0.07 ±0.01 | yes |
| Prestige | 30 | 22% (19600) | 15% (5160) | 8% (240) | -0.10 ±0.01 | yes |
| Prestige | 60 | 23% (13648) | 18% (9113) | 13% (2239) | -0.08 ±0.01 | yes |

| Earned a year, all four taken together | Year | The winner earned | The others | Ten more a year goes with | The usual gap | That gap goes with | Sure |
|---|---|---|---|---|---|---|---|
| Energy | 30 | 54 | 52 | 0.0 ±0.2 points | 28 | 0 ±1 points | no |
| Energy | 60 | 172 | 145 | +0.2 ±0.0 points | 108 | +2 ±0 points | yes |
| Food | 30 | 77 | 63 | +1.4 ±0.1 points | 42 | +6 ±1 points | yes |
| Food | 60 | 204 | 160 | +0.3 ±0.0 points | 128 | +4 ±1 points | yes |
| Science | 30 | 68 | 62 | +0.9 ±0.1 points | 46 | +4 ±1 points | yes |
| Science | 60 | 172 | 156 | +0.2 ±0.0 points | 98 | +2 ±0 points | yes |
| Prestige | 30 | 26 | 30 | -0.6 ±0.2 points | 22 | -1 ±1 points | yes |
| Prestige | 60 | 118 | 119 | -0.1 ±0.1 points | 89 | -1 ±1 points | yes |

How the numbers were reached:
- **Worlds held:** how many worlds earning the resource a system had on its rings, awake or not, counted at the start of the year; in brackets how many systems that was. "Goes together with winning" compares the five systems of the same game: 0 is no link at all, +1 would mean that whoever holds most always wins.
- **Earned a year:** what planets, capital and technologies bring in, with every planet awake. Fights, comets and wrecks are left out, and so is the bonus a rival gets from the difficulty, so its extra earnings are not read as worth.
- **Ten more a year:** how many points of chance out of a hundred go with ten more of it, while the other three stay as they are, comparing only systems of the same game. Ten is much in year 30 and little in year 60, so "the usual gap" says how far apart the systems of one game typically are, and what that much more goes with. Prestige is the score itself, so part of its number is no surprise.
- **Sure:** the margin (±) is where 95 of 100 redraws of the maps fall; "no" means that the number could be nothing but chance. Going together is not the same as causing: a system that is winning also has the Energy for more worlds.

### What each planet is worth

From 5000 games, counted from run to run since rules number 6. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even, and a world a system begins the game with is not counted as taken.

| Rarity | Its holder at the end won | Allowing for who took it | Worlds held at the end, all games |
|---|---|---|---|
| The Heart | 81% | +22 ±1 | 4947 |
| Legendary | 32% | +4 ±1 | 26401 |
| Rare | 18% | -1 ±1 | 39474 |
| Common | 13% | -1 ±1 | 70542 |

| World | Rarity | Earns | Its holder at the end won | Holder's place | Taken in year | Allowing for who took it | Games behind it | Taken in, of games it was in | |
|---|---|---|---|---|---|---|---|---|---|
| Cynosure | the Heart | Energy and Food and Science and Prestige | 81% | 1.3 | 67 | +22 ±1 | 4947 | 4973 of 5000 |  |
| Nivane | legendary | Food | 44% | 2.3 | 41 | +15 ±2 | 1282 | 1325 of 1407 |  |
| Hestia | legendary | Food | 39% | 2.4 | 46 | +7 ±2 | 1243 | 1293 of 1409 |  |
| Orpheon | legendary | Science | 39% | 2.5 | 41 | +10 ±2 | 1340 | 1369 of 1432 |  |
| Isolde | legendary | Science | 39% | 2.4 | 40 | +7 ±2 | 1308 | 1355 of 1415 |  |
| Corvane | legendary | Science | 37% | 2.5 | 49 | +1 ±2 | 1273 | 1326 of 1431 |  |
| Aurelune | legendary | Prestige and Food | 36% | 2.3 | 42 | +5 ±2 | 1276 | 1316 of 1363 |  |
| Ondine | legendary | Food | 35% | 2.5 | 41 | +6 ±2 | 1366 | 1410 of 1470 |  |
| Gemina | legendary | Energy and Science | 34% | 2.4 | 39 | +8 ±2 | 1355 | 1404 of 1470 |  |
| Thetis | legendary | Science | 34% | 2.5 | 42 | +7 ±2 | 1196 | 1288 of 1422 |  |
| Morrow | legendary | Science | 34% | 2.7 | 44 | +5 ±2 | 1268 | 1305 of 1419 |  |
| Celestine | legendary | Prestige and Food | 34% | 2.4 | 42 | +4 ±2 | 1311 | 1367 of 1428 |  |
| Eldrane | legendary | Energy | 32% | 2.6 | 42 | +4 ±2 | 1304 | 1355 of 1451 |  |
| Nereid | legendary | Prestige | 30% | 2.4 | 43 | +4 ±2 | 1261 | 1350 of 1414 |  |
| Phaedra | legendary | Food | 30% | 2.7 | 43 | +2 ±2 | 1178 | 1237 of 1344 |  |
| Kharon | legendary | Energy | 29% | 2.7 | 43 | +1 ±2 | 1323 | 1380 of 1486 |  |
| Calypso | legendary | Food and Prestige | 29% | 2.4 | 44 | +2 ±2 | 1216 | 1310 of 1424 |  |
| Vernelle | rare | Food and Energy | 28% | 2.6 | 43 | +6 ±2 | 1248 | 1422 of 1743 |  |
| Iris | common | Food | 28% | 2.8 | 46 | +5 ±2 | 989 | 1542 of 3486 |  |
| Tenebra | rare | Science | 27% | 2.8 | 42 | +2 ±2 | 1538 | 1585 of 1809 |  |
| Mirador | legendary | Prestige | 27% | 2.6 | 47 | +1 ±2 | 1278 | 1348 of 1498 |  |
| Argent | legendary | Energy | 26% | 2.8 | 43 | -1 ±2 | 1143 | 1254 of 1417 |  |
| Proserpine | legendary | Prestige | 26% | 2.6 | 46 | -1 ±2 | 1187 | 1299 of 1447 |  |
| Halcyon | common | Food | 25% | 2.9 | 49 | +5 ±2 | 939 | 1591 of 3578 |  |
| Perenna | legendary | Energy | 25% | 2.7 | 43 | -1 ±2 | 1238 | 1300 of 1423 |  |
| Nocturne | rare | Food and Science | 24% | 2.8 | 41 | +3 ±2 | 1263 | 1449 of 1834 |  |
| Frostmere | common | Food | 24% | 2.9 | 44 | +4 ±2 | 986 | 1568 of 3577 |  |
| Cairn | rare | Food | 24% | 2.9 | 43 | +1 ±2 | 1282 | 1423 of 1816 |  |
| Aurelle | rare | Prestige | 23% | 2.8 | 47 | 0 ±2 | 1424 | 1496 of 1860 |  |
| Tarn | common | Energy | 22% | 3.0 | 42 | 0 ±2 | 1440 | 1809 of 3299 |  |
| Cypress | common | Food | 20% | 3.1 | 38 | +2 ±2 | 953 | 1520 of 3212 |  |
| Valdris | legendary | Energy | 20% | 2.9 | 47 | -3 ±2 | 1055 | 1200 of 1430 |  |
| Chiara | rare | Prestige | 20% | 2.9 | 49 | -1 ±2 | 1361 | 1418 of 1824 |  |
| Tansy | common | Food | 20% | 3.0 | 42 | +2 ±2 | 1069 | 1660 of 3358 |  |
| Dandelle | common | Food | 20% | 3.1 | 39 | +2 ±2 | 1115 | 1646 of 3352 |  |
| Cascada | rare | Food | 20% | 3.0 | 44 | +1 ±2 | 1220 | 1399 of 1843 |  |
| Umbriel | rare | Energy | 19% | 3.1 | 42 | -2 ±2 | 1195 | 1299 of 1807 |  |
| Hollowell | common | Food | 19% | 3.1 | 40 | +1 ±2 | 1094 | 1678 of 3301 |  |
| Dusken | common | Food | 19% | 3.1 | 37 | +2 ±2 | 1038 | 1587 of 3277 |  |
| Hoar | common | Science | 19% | 3.1 | 44 | +3 ±2 | 762 | 1489 of 3252 |  |
| Halgrim | rare | Science | 19% | 3.1 | 49 | -2 ±2 | 892 | 1227 of 1813 |  |
| Silvane | rare | Energy and Science | 19% | 2.9 | 44 | +2 ±2 | 1086 | 1368 of 1844 |  |
| Tarantelle | rare | Food | 19% | 3.0 | 45 | -1 ±2 | 1081 | 1298 of 1814 |  |
| Pellucid | rare | Science | 19% | 3.1 | 42 | 0 ±2 | 1260 | 1403 of 1851 |  |
| Rime | common | Science | 19% | 3.1 | 39 | +4 ±2 | 659 | 1438 of 3217 |  |
| Morwen | rare | Science | 18% | 3.2 | 44 | +1 ±2 | 1285 | 1415 of 1826 |  |
| Verdane | common | Food | 18% | 3.1 | 37 | +2 ±2 | 1015 | 1580 of 3273 |  |
| Cataline | rare | Energy and Food | 18% | 2.9 | 44 | 0 ±2 | 1188 | 1453 of 1829 |  |
| Nephele | rare | Prestige and Food | 18% | 2.9 | 46 | -1 ±2 | 1327 | 1470 of 1824 |  |
| Victrix | rare | Prestige | 18% | 2.9 | 50 | -2 ±2 | 1194 | 1311 of 1792 |  |
| Skadi | rare | Prestige and Science | 17% | 2.9 | 43 | -1 ±2 | 1351 | 1495 of 1855 |  |
| Thalor | rare | Food and Energy | 17% | 3.0 | 42 | 0 ±2 | 1211 | 1401 of 1809 |  |
| Auric | common | Food | 17% | 3.2 | 40 | 0 ±2 | 1114 | 1651 of 3409 |  |
| Elysia | common | Food | 17% | 3.1 | 42 | +1 ±2 | 1103 | 1677 of 3366 |  |
| Iridane | rare | Prestige and Science | 17% | 2.9 | 47 | -4 ±2 | 1287 | 1456 of 1842 |  |
| Mirage | rare | Prestige | 17% | 2.9 | 51 | -2 ±2 | 1190 | 1328 of 1836 |  |
| Skerry | rare | Energy | 17% | 3.1 | 44 | -1 ±2 | 1153 | 1349 of 1800 |  |
| Lucerne | rare | Prestige | 17% | 3.0 | 49 | -4 ±2 | 1234 | 1365 of 1803 |  |
| Solenne | rare | Prestige | 16% | 2.9 | 48 | -5 ±2 | 1342 | 1462 of 1850 |  |
| Magnolia | rare | Food and Prestige | 16% | 3.0 | 44 | -2 ±2 | 1324 | 1463 of 1765 |  |
| Tally | common | Prestige | 16% | 3.0 | 48 | -2 ±2 | 1026 | 1311 of 3255 |  |
| Vigil | common | Prestige | 16% | 3.0 | 47 | 0 ±2 | 1039 | 1327 of 3245 |  |
| Snowmere | common | Prestige | 16% | 3.1 | 46 | -2 ±2 | 1156 | 1382 of 3204 |  |
| Bellona | rare | Energy | 16% | 3.2 | 45 | -4 ±2 | 1237 | 1388 of 1783 |  |
| Crevane | common | Science | 15% | 3.3 | 45 | +4 ±2 | 795 | 1570 of 3265 |  |
| Olympe | rare | Prestige and Energy | 15% | 3.0 | 51 | -4 ±2 | 1231 | 1435 of 1767 |  |
| Pallas | common | Science | 15% | 3.3 | 44 | +5 ±2 | 455 | 1377 of 3297 |  |
| Zephyrine | rare | Energy and Prestige | 15% | 2.9 | 46 | -4 ±2 | 1273 | 1432 of 1767 |  |
| Meloria | common | Prestige | 15% | 3.0 | 46 | -1 ±2 | 1106 | 1381 of 3232 |  |
| Tephra | common | Food | 15% | 3.2 | 42 | -1 ±2 | 741 | 1532 of 3301 |  |
| Marigold | common | Food | 14% | 3.1 | 42 | -1 ±2 | 1031 | 1663 of 3369 |  |
| Hibernia | common | Prestige | 14% | 3.1 | 45 | -2 ±2 | 1116 | 1365 of 3169 |  |
| Vitrine | common | Science | 14% | 3.3 | 45 | +2 ±2 | 514 | 1378 of 3254 |  |
| Isfell | common | Prestige | 14% | 3.1 | 45 | -1 ±2 | 1115 | 1353 of 3185 |  |
| Maren | common | Energy | 14% | 3.3 | 39 | +2 ±2 | 761 | 1470 of 3317 |  |
| Umber | common | Prestige | 14% | 3.1 | 48 | -3 ±2 | 1069 | 1322 of 3254 |  |
| Gloam | common | Science | 14% | 3.4 | 40 | +1 ±2 | 751 | 1482 of 3331 |  |
| Violane | rare | Science | 14% | 3.3 | 50 | -4 ±2 | 853 | 1214 of 1816 |  |
| Amberley | common | Food | 14% | 3.2 | 42 | -1 ±2 | 687 | 1532 of 3357 |  |
| Kindle | common | Food | 13% | 3.3 | 41 | -3 ±2 | 667 | 1435 of 3334 |  |
| Fontane | common | Food | 13% | 3.3 | 41 | +3 ±2 | 854 | 1624 of 3316 |  |
| Ravel | common | Prestige | 13% | 3.1 | 48 | -3 ±2 | 1056 | 1309 of 3110 |  |
| Merrow | common | Food | 13% | 3.3 | 40 | +1 ±2 | 764 | 1508 of 3309 |  |
| Floe | common | Energy | 13% | 3.3 | 43 | +1 ±2 | 705 | 1478 of 3318 |  |
| Hush | common | Science | 13% | 3.4 | 38 | +1 ±2 | 737 | 1457 of 3303 |  |
| Helion | rare | Energy and Prestige | 13% | 3.0 | 50 | -5 ±2 | 1220 | 1489 of 1836 |  |
| Halden | common | Food | 13% | 3.2 | 40 | 0 ±2 | 878 | 1574 of 3370 |  |
| Glasswing | common | Science | 13% | 3.3 | 44 | 0 ±2 | 747 | 1461 of 3321 |  |
| Saffron | common | Prestige | 13% | 3.2 | 46 | -3 ±2 | 1066 | 1356 of 3153 |  |
| Calder | common | Food | 12% | 3.3 | 45 | 0 ±2 | 891 | 1586 of 3369 |  |
| Anvil | rare | Energy | 12% | 3.2 | 48 | -4 ±2 | 971 | 1273 of 1813 |  |
| Threshold | common | Science | 12% | 3.4 | 42 | -1 ±2 | 629 | 1364 of 3312 |  |
| Nacre | common | Prestige | 12% | 3.1 | 48 | -4 ±2 | 1229 | 1510 of 3256 |  |
| Bracken | common | Food | 12% | 3.4 | 41 | +1 ±2 | 804 | 1538 of 3334 |  |
| Heliodor | common | Energy | 12% | 3.3 | 45 | -2 ±2 | 1019 | 1661 of 3421 |  |
| Sirocco | common | Prestige | 12% | 3.2 | 53 | -4 ±2 | 751 | 1173 of 3207 |  |
| Lodestar | common | Science | 12% | 3.4 | 38 | +1 ±2 | 654 | 1406 of 3332 |  |
| Damson | common | Science | 12% | 3.5 | 42 | 0 ±2 | 581 | 1307 of 3331 |  |
| Nautile | rare | Science | 12% | 3.4 | 47 | -3 ±2 | 1038 | 1354 of 1905 |  |
| Mirk | common | Energy | 12% | 3.4 | 41 | -1 ±2 | 906 | 1453 of 3410 |  |
| Solfa | common | Food | 12% | 3.3 | 44 | 0 ±2 | 726 | 1466 of 3290 |  |
| Kelda | common | Energy | 11% | 3.4 | 43 | -1 ±2 | 735 | 1508 of 3354 |  |
| Bastion | common | Energy | 11% | 3.4 | 40 | -2 ±2 | 796 | 1410 of 3433 |  |
| Maw | common | Prestige | 11% | 3.2 | 44 | -4 ±2 | 1099 | 1326 of 3207 |  |
| Candela | common | Science | 11% | 3.5 | 42 | 0 ±2 | 710 | 1470 of 3249 |  |
| Citrine | common | Prestige | 11% | 3.2 | 48 | -7 ±2 | 1123 | 1438 of 3275 |  |
| Lazuline | rare | Energy | 10% | 3.3 | 52 | -5 ±2 | 831 | 1218 of 1817 |  |
| Pyrrha | rare | Energy | 10% | 3.3 | 49 | -5 ±2 | 884 | 1227 of 1807 |  |
| Dewlight | common | Energy | 10% | 3.4 | 42 | -3 ±2 | 855 | 1527 of 3350 |  |
| Coralie | common | Prestige | 10% | 3.2 | 49 | -5 ±2 | 1140 | 1421 of 3264 |  |
| Lorelei | common | Prestige | 10% | 3.2 | 46 | -3 ±2 | 1017 | 1368 of 3198 |  |
| Scoria | common | Prestige | 10% | 3.3 | 49 | -5 ±2 | 898 | 1286 of 3243 |  |
| Librane | common | Energy | 10% | 3.5 | 41 | -2 ±2 | 994 | 1574 of 3429 |  |
| Obsid | common | Energy | 10% | 3.4 | 46 | -2 ±2 | 755 | 1503 of 3462 |  |
| Quill | common | Science | 9% | 3.5 | 41 | -1 ±2 | 674 | 1440 of 3266 |  |
| Embry | common | Prestige | 9% | 3.2 | 51 | -5 ±2 | 830 | 1246 of 3193 |  |
| Lumen | common | Prestige | 9% | 3.2 | 47 | -4 ±2 | 946 | 1281 of 3174 |  |
| Aubade | common | Science | 9% | 3.4 | 39 | -1 ±2 | 676 | 1484 of 3304 |  |
| Cindral | common | Prestige | 9% | 3.2 | 53 | -5 ±2 | 796 | 1214 of 3163 |  |
| Brasier | common | Prestige | 9% | 3.3 | 48 | -6 ±2 | 953 | 1338 of 3235 |  |
| Dawnmere | common | Energy | 8% | 3.5 | 40 | -3 ±2 | 750 | 1386 of 3319 |  |
| Rill | common | Prestige | 8% | 3.3 | 47 | -5 ±2 | 895 | 1311 of 3282 |  |
| Varuna | common | Energy | 8% | 3.5 | 42 | -2 ±2 | 909 | 1614 of 3326 |  |
| Ferrow | common | Science | 8% | 3.6 | 45 | -1 ±2 | 446 | 1338 of 3415 |  |
| Marisol | common | Science | 7% | 3.6 | 47 | -2 ±2 | 563 | 1381 of 3383 |  |
| Fumara | common | Energy | 7% | 3.6 | 46 | -4 ±2 | 680 | 1510 of 3362 |  |
| Opaline | common | Energy | 7% | 3.5 | 43 | -4 ±2 | 804 | 1473 of 3361 |  |
| Strata | common | Prestige | 7% | 3.3 | 49 | -5 ±2 | 747 | 1151 of 3208 |  |
| Brimhold | common | Energy | 7% | 3.6 | 44 | -4 ±2 | 523 | 1435 of 3344 |  |
| Cenote | common | Science | 6% | 3.6 | 46 | -1 ±2 | 501 | 1314 of 3385 |  |
| Oriel | common | Energy | 6% | 3.6 | 47 | -5 ±2 | 441 | 1383 of 3319 |  |
| Anthra | common | Energy | 6% | 3.6 | 45 | -5 ±2 | 541 | 1459 of 3324 |  |
| Kiln | common | Science | 5% | 3.7 | 49 | -3 ±2 | 349 | 1295 of 3428 |  |
| Hollin | common | Science | 5% | 3.7 | 47 | 0 ±2 | 438 | 1349 of 3388 |  |
| Ashlar | common | Science | 5% | 3.7 | 52 | -1 ±2 | 334 | 1265 of 3453 |  |
| Sunder | common | Energy | 5% | 3.7 | 41 | -3 ±2 | 672 | 1410 of 3271 |  |
| Gyre | common | Energy | 5% | 3.6 | 43 | -3 ±2 | 765 | 1501 of 3352 |  |
| Pinea | common | Science | 5% | 3.6 | 50 | -3 ±2 | 351 | 1289 of 3353 |  |
| Corrin | common | Energy | 4% | 3.6 | 41 | -5 ±2 | 678 | 1444 of 3362 |  |
| Lagune | common | Science | 4% | 3.8 | 49 | -1 ±2 | 399 | 1342 of 3419 |  |
| Pelagia | common | Science | 3% | 3.7 | 46 | -2 ±2 | 457 | 1357 of 3359 |  |

How the numbers were reached:
- **Its holder at the end won:** of the games in which some system took the world and still held it in year 90, the share that this system won, with its average place and the average year it took the world. "Games behind it" counts those games; the other column also counts games in which it was given up again.
- **Allowing for who took it:** a strong system takes more and better worlds, so the plain number flatters some. This one takes everybody who ever took the world, kept or not, and holds them against all systems that took any world at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that those who took it won 5 games in a hundred more than such systems do. It cannot allow for everything: who can pay for a legendary world has saved more.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases, a little wider where several games share a map. With 141 worlds, about 7 fall outside their margin by luck. A world is marked "too few" below 60 games.

### How often each technology wins

From 5000 games, counted from run to run since rules number 6. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Technology | Belongs to | A system that learned it won | Allowing for who learned it | Among its first three | With two or more planets of its element | Learned in year | Systems that learned it | |
|---|---|---|---|---|---|---|---|---|
| Shatter | Ice | 34% | +7 ±1 | - | +4 ±1 (9077) | 44 | 9565 of 25000 |  |
| Tempered Ice | Ice | 27% | +4 ±1 | +5 ±2 (1218) | +1 ±1 (8845) | 40 | 9930 of 25000 |  |
| Chorus | Shadow | 27% | +2 ±1 | - | +2 ±1 (11005) | 44 | 12065 of 25000 |  |
| Resonance | Shadow | 26% | 0 ±1 | -1 ±4 (328) | 0 ±1 (6727) | 47 | 6977 of 25000 |  |
| Nightfall | Shadow | 26% | 0 ±1 | -3 ±3 (683) | 0 ±1 (8249) | 45 | 8829 of 25000 |  |
| Focus | Light | 25% | 0 ±1 | 0 ±3 (906) | +1 ±1 (9818) | 45 | 11589 of 25000 |  |
| First Light | Light | 25% | 0 ±1 | - | 0 ±1 (11337) | 43 | 12980 of 25000 |  |
| Ambush | fighting | 25% | +4 ±1 | - | - | 44 | 11710 of 25000 |  |
| Slingshot | fighting | 24% | 0 ±1 | - | - | 55 | 5293 of 25000 |  |
| Glacier Plates | Ice | 24% | +4 ±1 | +3 ±1 (2850) | +2 ±1 (9505) | 35 | 14684 of 25000 |  |
| Great Lenses | Light | 23% | -1 ±1 | -1 ±3 (653) | -1 ±1 (7367) | 44 | 7903 of 25000 |  |
| Undertow | Water | 23% | -1 ±1 | +1 ±3 (929) | 0 ±1 (8154) | 40 | 8890 of 25000 |  |
| Metropolis | Food | 23% | +3 ±1 | - | - | 46 | 17279 of 25000 |  |
| Deep Wells | Water | 22% | 0 ±1 | -1 ±3 (556) | 0 ±1 (8388) | 42 | 8658 of 25000 |  |
| Flood | Water | 22% | +1 ±1 | - | +1 ±1 (12244) | 38 | 13810 of 25000 |  |
| Siege Craft | fighting | 22% | -2 ±1 | -2 ±4 (311) | - | 52 | 3295 of 25000 |  |
| Irrigation | Food | 22% | +1 ±1 | +3 ±1 (8340) | - | 19 | 15600 of 25000 |  |
| Applied Theory | Science | 21% | 0 ±1 | - | - | 26 | 20800 of 25000 |  |
| Shared Archives | Science | 21% | +1 ±1 | +1 ±1 (8272) | - | 16 | 15188 of 25000 |  |
| Settlers | Food | 21% | 0 ±1 | +2 ±1 (7279) | - | 25 | 17422 of 25000 |  |
| Survey Corps | Science | 21% | 0 ±1 | -1 ±1 (7298) | - | 20 | 16719 of 25000 |  |
| Flashover | Fire | 20% | -1 ±1 | - | +1 ±1 (11035) | 32 | 21069 of 25000 |  |
| Shining Capital | none | 20% | +1 ±1 | +3 ±1 (9508) | - | 19 | 17001 of 25000 |  |
| Wildfire | Fire | 19% | -3 ±1 | -6 ±3 (759) | -1 ±1 (7163) | 40 | 7833 of 25000 |  |
| Bulk Orders | Energy | 18% | -3 ±1 | -3 ±1 (8087) | - | 24 | 18375 of 25000 |  |
| Arcologies | none | 18% | 0 ±1 | - | - | 30 | 17860 of 25000 |  |
| Star Collectors | Energy | 18% | -2 ±1 | -3 ±1 (8354) | - | 21 | 16495 of 25000 |  |
| The Long Loan | Energy | 18% | -2 ±1 | - | - | 36 | 16908 of 25000 |  |
| Kindling | Fire | 17% | -3 ±1 | -7 ±2 (970) | -1 ±1 (7156) | 37 | 8019 of 25000 |  |
| Terraforming | none | 17% | -2 ±1 | - | - | 24 | 9389 of 25000 |  |
| Heralds | Prestige | 17% | -3 ±1 | -4 ±1 (2887) | - | 37 | 13870 of 25000 |  |
| Star Drive | none | 17% | 0 ±1 | +2 ±1 (3150) | - | 29 | 9607 of 25000 |  |
| Hardened Crust | fighting | 17% | -3 ±1 | -4 ±3 (986) | - | 31 | 2675 of 25000 |  |
| Famous Skies | Prestige | 16% | -2 ±1 | -7 ±3 (676) | - | 49 | 11442 of 25000 |  |
| Monuments | Prestige | 14% | -1 ±1 | - | - | 57 | 13269 of 25000 |  |

How the numbers were reached:
- **A system that learned it won:** of all systems that learned the technology, the share that won their game. A technology nearly everybody learns has to come out near a fifth, and a late one comes out high, because systems that are ahead get further.
- **Allowing for who learned it:** reached the same way as for planets. The systems that learned it are held against all systems that learned any technology at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that they won 5 games in a hundred more than such systems do. It cannot allow for the choice itself: a player takes the one of three that suits it best.
- **Among its first three, and with two or more planets of its element:** the same number for only these systems, held against others like them (those learning one of their first three; those with as many planets of that element at that moment). In brackets how many systems that is.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 35 technologies, about 2 fall outside their margin by luck.

### How often each calling of the capital wins

From 5000 games, counted from run to run since rules number 6. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Calling | Systems that chose it | Raised to, on average | Raised to the top | It won | Allowing for who chose it | |
|---|---|---|---|---|---|---|
| Exchange | 10863 of 25000 | level 4.8 | 83% | 23% | +3 ±1 |  |
| Academy | 9786 of 25000 | level 4.4 | 61% | 17% | -2 ±1 |  |
| Granary | 4351 of 25000 | level 4.4 | 61% | 19% | -3 ±1 |  |
| Court | 0 of 25000 | - | - | - | - | nobody chose it |
| War Council | 0 of 25000 | - | - | - | - | nobody chose it |
| Citadel | 0 of 25000 | - | - | - | - | nobody chose it |

How the numbers were reached:
- **Raised to:** the level at the end, from 1 to 5. **Allowing for who chose it:** the systems that chose it are held against all systems that chose any calling at a like moment (same part of the game, same place in Strength, first, second or further back in Prestige), as for planets.
- This table shows only what the players chose. The computer players of Tough and Fierce choose among the three that bring Energy, Food and Science, whichever they earn least of; so it cannot say whether one calling is better than another. The fair test can.

**The fair test of the callings.** 200 maps, each played six times, counted from run to run since rules number 6: the same game up to year 22, where the first player is dealt another calling each time and plays on as it otherwise would. These games are in no other table.

| Calling dealt to the first player | It won | Against the average of the six | Raised to, on average | Raised to the top | Games |
|---|---|---|---|---|---|
| Court, dealt | 24.0% ±5.9 | +3.3 ±3.8 | level 4.2 | 43% | 200 |
| Exchange, dealt | 22.0% ±5.8 | +1.2 ±4.3 | level 4.9 | 89% | 200 |
| Citadel, dealt | 21.5% ±5.7 | +0.8 ±4.1 | level 4.0 | 39% | 200 |
| Granary, dealt | 20.5% ±5.6 | -0.2 ±3.7 | level 4.2 | 49% | 200 |
| Academy, dealt | 20.0% ±5.6 | -0.7 ±4.4 | level 4.1 | 41% | 200 |
| War Council, dealt | 16.5% ±5.2 | -4.2 ±3.6 | level 4.1 | 43% | 200 |

| The Granary against | Points of winning | More than chance |
|---|---|---|
| Exchange, on the same maps | -1.5 ±6.0 | no |
| Academy, on the same maps | +0.5 ±6.4 | no |
| Court, on the same maps | -3.5 ±5.4 | no |
| War Council, on the same maps | +4.0 ±5.7 | no |
| Citadel, on the same maps | -1.0 ±6.2 | no |

It says what a calling is worth to this computer player, which raises it and builds around it by its own rules; the margins (±) are where chance alone falls in 95 of 100 cases.
## Fierce, Large map

### What each resource is worth

From 5000 games on 5000 maps (numbers 1 to 5000), rules number 6. The games are played by the computer players, the four rivals with the bonus of Fierce, so this is what a resource is worth to them. A fifth is even.

| Worlds held that earn it | Year | Systems with none or one win | With two or three | With four or more | Goes together with winning | Sure |
|---|---|---|---|---|---|---|
| Energy | 30 | 22% (12078) | 19% (10914) | 17% (2008) | -0.05 ±0.01 | yes |
| Energy | 60 | 22% (10443) | 19% (11769) | 16% (2788) | -0.06 ±0.01 | yes |
| Food | 30 | 17% (13001) | 22% (10607) | 37% (1392) | +0.13 ±0.01 | yes |
| Food | 60 | 17% (12133) | 19% (8534) | 30% (4333) | +0.13 ±0.01 | yes |
| Science | 30 | 17% (12766) | 23% (10788) | 23% (1446) | +0.08 ±0.01 | yes |
| Science | 60 | 18% (12669) | 22% (10627) | 21% (1704) | +0.05 ±0.01 | yes |
| Prestige | 30 | 21% (18210) | 17% (6457) | 8% (333) | -0.07 ±0.01 | yes |
| Prestige | 60 | 22% (12309) | 19% (9915) | 16% (2776) | -0.05 ±0.01 | yes |

| Earned a year, all four taken together | Year | The winner earned | The others | Ten more a year goes with | The usual gap | That gap goes with | Sure |
|---|---|---|---|---|---|---|---|
| Energy | 30 | 59 | 55 | +0.2 ±0.1 points | 30 | +1 ±0 points | yes |
| Energy | 60 | 190 | 154 | +0.2 ±0.0 points | 118 | +3 ±1 points | yes |
| Food | 30 | 80 | 66 | +1.2 ±0.1 points | 44 | +6 ±1 points | yes |
| Food | 60 | 212 | 168 | +0.3 ±0.0 points | 133 | +4 ±1 points | yes |
| Science | 30 | 71 | 64 | +0.8 ±0.1 points | 47 | +4 ±1 points | yes |
| Science | 60 | 186 | 165 | +0.2 ±0.0 points | 104 | +2 ±0 points | yes |
| Prestige | 30 | 31 | 33 | -0.3 ±0.2 points | 25 | -1 ±1 points | yes |
| Prestige | 60 | 142 | 135 | 0.0 ±0.0 points | 99 | 0 ±0 points | no |

How the numbers were reached:
- **Worlds held:** how many worlds earning the resource a system had on its rings, awake or not, counted at the start of the year; in brackets how many systems that was. "Goes together with winning" compares the five systems of the same game: 0 is no link at all, +1 would mean that whoever holds most always wins.
- **Earned a year:** what planets, capital and technologies bring in, with every planet awake. Fights, comets and wrecks are left out, and so is the bonus a rival gets from the difficulty, so its extra earnings are not read as worth.
- **Ten more a year:** how many points of chance out of a hundred go with ten more of it, while the other three stay as they are, comparing only systems of the same game. Ten is much in year 30 and little in year 60, so "the usual gap" says how far apart the systems of one game typically are, and what that much more goes with. Prestige is the score itself, so part of its number is no surprise.
- **Sure:** the margin (±) is where 95 of 100 redraws of the maps fall; "no" means that the number could be nothing but chance. Going together is not the same as causing: a system that is winning also has the Energy for more worlds.

### What each planet is worth

From 5000 games, counted from run to run since rules number 6. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even, and a world a system begins the game with is not counted as taken.

| Rarity | Its holder at the end won | Allowing for who took it | Worlds held at the end, all games |
|---|---|---|---|
| The Heart | 72% | +22 ±1 | 4946 |
| Legendary | 27% | +1 ±1 | 36695 |
| Rare | 18% | -1 ±1 | 55590 |
| Common | 13% | -1 ±1 | 46471 |

| World | Rarity | Earns | Its holder at the end won | Holder's place | Taken in year | Allowing for who took it | Games behind it | Taken in, of games it was in | |
|---|---|---|---|---|---|---|---|---|---|
| Cynosure | the Heart | Energy and Food and Science and Prestige | 72% | 1.5 | 66 | +22 ±1 | 4946 | 4977 of 5000 |  |
| Corvane | legendary | Science | 34% | 2.6 | 57 | 0 ±2 | 1852 | 1944 of 2379 |  |
| Nivane | legendary | Food | 33% | 2.6 | 49 | +7 ±2 | 1808 | 1887 of 2419 |  |
| Aurelune | legendary | Prestige and Food | 32% | 2.5 | 51 | +4 ±2 | 1962 | 2012 of 2310 |  |
| Hestia | legendary | Food | 32% | 2.6 | 53 | +2 ±2 | 1766 | 1836 of 2375 |  |
| Isolde | legendary | Science | 29% | 2.7 | 49 | +2 ±2 | 1916 | 2003 of 2374 |  |
| Orpheon | legendary | Science | 29% | 2.7 | 50 | +3 ±2 | 1918 | 1973 of 2391 |  |
| Gemina | legendary | Energy and Science | 29% | 2.6 | 49 | +4 ±2 | 2006 | 2054 of 2399 |  |
| Ondine | legendary | Food | 28% | 2.7 | 51 | +1 ±2 | 1878 | 1968 of 2440 |  |
| Tenebra | rare | Science | 28% | 2.8 | 40 | +4 ±2 | 2356 | 2428 of 2992 |  |
| Eldrane | legendary | Energy | 28% | 2.8 | 50 | +2 ±2 | 1868 | 1944 of 2414 |  |
| Phaedra | legendary | Food | 27% | 2.8 | 50 | +2 ±2 | 1638 | 1764 of 2443 |  |
| Kharon | legendary | Energy | 27% | 2.8 | 50 | 0 ±2 | 1763 | 1852 of 2354 |  |
| Iris | common | Food | 27% | 2.8 | 47 | +4 ±2 | 746 | 1334 of 3208 |  |
| Morrow | legendary | Science | 26% | 2.8 | 52 | 0 ±2 | 1756 | 1812 of 2354 |  |
| Celestine | legendary | Prestige and Food | 26% | 2.6 | 51 | +1 ±2 | 1895 | 1961 of 2347 |  |
| Nereid | legendary | Prestige | 25% | 2.6 | 52 | +3 ±2 | 1891 | 2009 of 2369 |  |
| Vernelle | rare | Food and Energy | 25% | 2.8 | 39 | +4 ±2 | 1826 | 2217 of 3084 |  |
| Thetis | legendary | Science | 25% | 2.8 | 48 | +3 ±2 | 1576 | 1727 of 2380 |  |
| Nocturne | rare | Food and Science | 25% | 2.8 | 38 | +5 ±2 | 1815 | 2114 of 3009 |  |
| Cairn | rare | Food | 25% | 2.9 | 39 | +4 ±2 | 1796 | 2066 of 3033 |  |
| Calypso | legendary | Food and Prestige | 24% | 2.7 | 51 | +1 ±2 | 1664 | 1788 of 2378 |  |
| Halcyon | common | Food | 24% | 2.9 | 51 | +4 ±2 | 606 | 1249 of 3182 |  |
| Mirador | legendary | Prestige | 24% | 2.7 | 53 | 0 ±2 | 1589 | 1684 of 2372 |  |
| Aurelle | rare | Prestige | 24% | 2.8 | 44 | +2 ±2 | 2028 | 2158 of 3017 |  |
| Perenna | legendary | Energy | 23% | 2.9 | 50 | 0 ±2 | 1537 | 1643 of 2360 |  |
| Proserpine | legendary | Prestige | 22% | 2.7 | 52 | -1 ±2 | 1695 | 1840 of 2402 |  |
| Frostmere | common | Food | 22% | 3.0 | 46 | +3 ±2 | 637 | 1191 of 3129 |  |
| Tarn | common | Energy | 22% | 3.0 | 43 | +1 ±2 | 975 | 1385 of 2909 |  |
| Argent | legendary | Energy | 20% | 3.0 | 50 | -4 ±2 | 1493 | 1643 of 2407 |  |
| Dusken | common | Food | 19% | 3.1 | 40 | +1 ±2 | 683 | 1244 of 2854 |  |
| Magnolia | rare | Food and Prestige | 19% | 2.9 | 41 | +1 ±1 | 2062 | 2313 of 3048 |  |
| Skadi | rare | Prestige and Science | 18% | 2.9 | 41 | 0 ±2 | 1872 | 2158 of 3041 |  |
| Nephele | rare | Prestige and Food | 18% | 2.9 | 43 | 0 ±1 | 1942 | 2242 of 3031 |  |
| Chiara | rare | Prestige | 18% | 2.9 | 46 | -2 ±2 | 1922 | 2034 of 2989 |  |
| Cypress | common | Food | 18% | 3.2 | 38 | +2 ±2 | 681 | 1270 of 2844 |  |
| Silvane | rare | Energy and Science | 18% | 3.0 | 39 | +2 ±2 | 1530 | 2077 of 3082 |  |
| Tarantelle | rare | Food | 18% | 3.2 | 41 | -2 ±2 | 1509 | 1894 of 3047 |  |
| Victrix | rare | Prestige | 18% | 2.9 | 48 | -1 ±2 | 1651 | 1915 of 3036 |  |
| Verdane | common | Food | 18% | 3.1 | 40 | +1 ±2 | 691 | 1300 of 2859 |  |
| Elysia | common | Food | 18% | 3.1 | 44 | 0 ±2 | 755 | 1353 of 2990 |  |
| Skerry | rare | Energy | 18% | 3.1 | 41 | 0 ±2 | 1557 | 1953 of 3024 |  |
| Snowmere | common | Prestige | 17% | 3.0 | 42 | 0 ±2 | 786 | 1011 of 2756 |  |
| Hollowell | common | Food | 17% | 3.2 | 42 | +2 ±2 | 764 | 1332 of 2798 |  |
| Cataline | rare | Energy and Food | 17% | 3.0 | 40 | 0 ±2 | 1591 | 2102 of 3079 |  |
| Isfell | common | Prestige | 17% | 3.0 | 43 | 0 ±2 | 796 | 1075 of 2783 |  |
| Cascada | rare | Food | 17% | 3.2 | 40 | 0 ±2 | 1634 | 2026 of 3043 |  |
| Halgrim | rare | Science | 17% | 3.2 | 45 | -1 ±2 | 1208 | 1805 of 3038 |  |
| Mirage | rare | Prestige | 17% | 3.0 | 49 | -2 ±2 | 1628 | 1883 of 2999 |  |
| Tansy | common | Food | 17% | 3.2 | 46 | +1 ±2 | 700 | 1318 of 2956 |  |
| Dandelle | common | Food | 17% | 3.2 | 41 | 0 ±2 | 770 | 1328 of 2997 |  |
| Iridane | rare | Prestige and Science | 16% | 2.9 | 44 | -3 ±2 | 1859 | 2130 of 3036 |  |
| Umbriel | rare | Energy | 16% | 3.2 | 40 | -3 ±2 | 1650 | 1897 of 2994 |  |
| Valdris | legendary | Energy | 16% | 3.1 | 51 | -6 ±2 | 1224 | 1433 of 2333 |  |
| Auric | common | Food | 16% | 3.2 | 43 | +1 ±2 | 779 | 1322 of 2941 |  |
| Thalor | rare | Food and Energy | 16% | 3.1 | 39 | 0 ±2 | 1727 | 2162 of 3059 |  |
| Rime | common | Science | 16% | 3.3 | 40 | +3 ±2 | 434 | 1138 of 2806 |  |
| Zephyrine | rare | Energy and Prestige | 16% | 3.0 | 43 | -2 ±1 | 1946 | 2212 of 3026 |  |
| Solenne | rare | Prestige | 16% | 3.0 | 46 | -4 ±2 | 1875 | 2059 of 2982 |  |
| Amberley | common | Food | 16% | 3.2 | 42 | 0 ±2 | 451 | 1142 of 2893 |  |
| Vigil | common | Prestige | 16% | 3.1 | 44 | 0 ±2 | 704 | 1017 of 2791 |  |
| Crevane | common | Science | 16% | 3.2 | 43 | +2 ±2 | 493 | 1218 of 2887 |  |
| Lucerne | rare | Prestige | 16% | 3.0 | 46 | -3 ±2 | 1691 | 1893 of 3032 |  |
| Hibernia | common | Prestige | 15% | 3.0 | 43 | -1 ±2 | 820 | 1093 of 2791 |  |
| Tally | common | Prestige | 15% | 3.1 | 45 | -4 ±2 | 691 | 984 of 2800 |  |
| Marigold | common | Food | 15% | 3.2 | 46 | +1 ±2 | 615 | 1256 of 2881 |  |
| Kindle | common | Food | 15% | 3.3 | 45 | 0 ±2 | 448 | 1149 of 2863 |  |
| Ravel | common | Prestige | 15% | 3.1 | 48 | -1 ±2 | 733 | 1033 of 2710 |  |
| Pellucid | rare | Science | 15% | 3.2 | 40 | -2 ±2 | 1729 | 2036 of 2988 |  |
| Morwen | rare | Science | 15% | 3.3 | 40 | -2 ±2 | 1731 | 2019 of 3032 |  |
| Bellona | rare | Energy | 15% | 3.2 | 41 | -2 ±2 | 1797 | 2068 of 3003 |  |
| Meloria | common | Prestige | 15% | 3.0 | 47 | -1 ±2 | 760 | 1051 of 2746 |  |
| Merrow | common | Food | 15% | 3.2 | 42 | +3 ±2 | 436 | 1201 of 2886 |  |
| Hoar | common | Science | 15% | 3.2 | 44 | +3 ±2 | 461 | 1193 of 2884 |  |
| Helion | rare | Energy and Prestige | 14% | 3.1 | 47 | -3 ±1 | 1673 | 2108 of 2980 |  |
| Umber | common | Prestige | 13% | 3.2 | 49 | -3 ±2 | 758 | 1034 of 2746 |  |
| Floe | common | Energy | 13% | 3.3 | 44 | -1 ±2 | 457 | 1161 of 2988 |  |
| Bracken | common | Food | 13% | 3.3 | 42 | 0 ±2 | 481 | 1129 of 2875 |  |
| Olympe | rare | Prestige and Energy | 13% | 3.1 | 46 | -4 ±1 | 1843 | 2227 of 3039 |  |
| Maren | common | Energy | 13% | 3.3 | 42 | +1 ±2 | 498 | 1204 of 2968 |  |
| Maw | common | Prestige | 13% | 3.1 | 44 | -3 ±2 | 797 | 1055 of 2808 |  |
| Nacre | common | Prestige | 13% | 3.2 | 45 | -4 ±2 | 913 | 1215 of 2811 |  |
| Calder | common | Food | 13% | 3.2 | 46 | -1 ±2 | 556 | 1259 of 2946 |  |
| Candela | common | Science | 13% | 3.4 | 44 | +2 ±2 | 486 | 1212 of 2883 |  |
| Halden | common | Food | 13% | 3.3 | 41 | -1 ±2 | 543 | 1201 of 2915 |  |
| Kelda | common | Energy | 13% | 3.4 | 45 | +1 ±2 | 442 | 1173 of 2990 |  |
| Violane | rare | Science | 13% | 3.3 | 44 | -3 ±2 | 1180 | 1747 of 3008 |  |
| Solfa | common | Food | 13% | 3.3 | 43 | +1 ±2 | 445 | 1172 of 2871 |  |
| Vitrine | common | Science | 12% | 3.3 | 49 | +2 ±2 | 316 | 1111 of 2823 |  |
| Librane | common | Energy | 12% | 3.3 | 42 | 0 ±2 | 643 | 1240 of 3119 |  |
| Strata | common | Prestige | 12% | 3.2 | 47 | -4 ±2 | 514 | 902 of 2792 |  |
| Scoria | common | Prestige | 12% | 3.2 | 46 | -3 ±2 | 557 | 941 of 2771 |  |
| Anvil | rare | Energy | 12% | 3.3 | 42 | -4 ±2 | 1319 | 1855 of 3057 |  |
| Heliodor | common | Energy | 12% | 3.4 | 48 | -3 ±2 | 628 | 1309 of 3024 |  |
| Tephra | common | Food | 12% | 3.4 | 44 | 0 ±2 | 491 | 1228 of 2931 |  |
| Citrine | common | Prestige | 12% | 3.2 | 46 | -5 ±2 | 746 | 1085 of 2772 |  |
| Bastion | common | Energy | 12% | 3.5 | 44 | -2 ±2 | 615 | 1223 of 3105 |  |
| Gloam | common | Science | 12% | 3.4 | 45 | -1 ±2 | 520 | 1234 of 2929 |  |
| Saffron | common | Prestige | 11% | 3.2 | 45 | -3 ±2 | 738 | 1027 of 2740 |  |
| Fontane | common | Food | 11% | 3.3 | 40 | +2 ±2 | 531 | 1228 of 2904 |  |
| Pallas | common | Science | 11% | 3.3 | 47 | +2 ±2 | 257 | 1021 of 2819 |  |
| Coralie | common | Prestige | 11% | 3.2 | 45 | -4 ±2 | 755 | 1076 of 2759 |  |
| Glasswing | common | Science | 11% | 3.3 | 43 | 0 ±2 | 507 | 1162 of 2921 |  |
| Damson | common | Science | 11% | 3.4 | 45 | 0 ±2 | 390 | 1093 of 2880 |  |
| Nautile | rare | Science | 11% | 3.4 | 43 | -2 ±2 | 1301 | 1866 of 3076 |  |
| Hush | common | Science | 11% | 3.4 | 43 | -1 ±2 | 498 | 1156 of 2955 |  |
| Aubade | common | Science | 11% | 3.4 | 46 | +2 ±2 | 406 | 1159 of 2832 |  |
| Pyrrha | rare | Energy | 10% | 3.4 | 42 | -4 ±2 | 1249 | 1819 of 3038 |  |
| Cindral | common | Prestige | 10% | 3.3 | 50 | -5 ±2 | 539 | 945 of 2778 |  |
| Brasier | common | Prestige | 10% | 3.3 | 46 | -5 ±2 | 618 | 988 of 2691 |  |
| Mirk | common | Energy | 10% | 3.4 | 41 | -3 ±2 | 635 | 1237 of 3141 |  |
| Obsid | common | Energy | 10% | 3.4 | 49 | -3 ±2 | 536 | 1215 of 3119 |  |
| Lumen | common | Prestige | 10% | 3.3 | 46 | -3 ±2 | 590 | 978 of 2758 |  |
| Lodestar | common | Science | 10% | 3.6 | 40 | -1 ±2 | 443 | 1146 of 2972 |  |
| Threshold | common | Science | 10% | 3.5 | 44 | 0 ±2 | 445 | 1107 of 2952 |  |
| Dewlight | common | Energy | 9% | 3.5 | 42 | -3 ±2 | 526 | 1207 of 2986 |  |
| Lorelei | common | Prestige | 9% | 3.3 | 46 | -4 ±2 | 682 | 1046 of 2738 |  |
| Dawnmere | common | Energy | 8% | 3.6 | 46 | -2 ±2 | 524 | 1242 of 2949 |  |
| Quill | common | Science | 8% | 3.5 | 44 | -1 ±2 | 467 | 1162 of 2903 |  |
| Embry | common | Prestige | 8% | 3.3 | 49 | -5 ±2 | 599 | 1008 of 2766 |  |
| Fumara | common | Energy | 8% | 3.6 | 46 | -5 ±2 | 428 | 1191 of 2916 |  |
| Rill | common | Prestige | 8% | 3.3 | 43 | -6 ±2 | 546 | 949 of 2703 |  |
| Varuna | common | Energy | 8% | 3.5 | 44 | 0 ±2 | 536 | 1265 of 2925 |  |
| Lazuline | rare | Energy | 8% | 3.5 | 46 | -6 ±2 | 1093 | 1748 of 3058 |  |
| Gyre | common | Energy | 8% | 3.5 | 47 | -1 ±2 | 421 | 1184 of 2917 |  |
| Sirocco | common | Prestige | 8% | 3.4 | 53 | -5 ±2 | 488 | 873 of 2791 |  |
| Ferrow | common | Science | 8% | 3.5 | 50 | -1 ±2 | 285 | 1106 of 3081 |  |
| Marisol | common | Science | 8% | 3.6 | 48 | -2 ±2 | 293 | 1042 of 2948 |  |
| Opaline | common | Energy | 7% | 3.5 | 44 | -3 ±2 | 532 | 1196 of 2951 |  |
| Anthra | common | Energy | 6% | 3.7 | 43 | -3 ±2 | 354 | 1133 of 2997 |  |
| Kiln | common | Science | 6% | 3.6 | 52 | -1 ±2 | 251 | 1099 of 3054 |  |
| Brimhold | common | Energy | 6% | 3.7 | 44 | -3 ±2 | 302 | 1056 of 2944 |  |
| Hollin | common | Science | 6% | 3.7 | 50 | +1 ±2 | 258 | 1054 of 3073 |  |
| Pinea | common | Science | 6% | 3.7 | 50 | -3 ±2 | 251 | 1021 of 3027 |  |
| Oriel | common | Energy | 6% | 3.6 | 47 | -4 ±2 | 240 | 1072 of 2902 |  |
| Cenote | common | Science | 6% | 3.6 | 51 | 0 ±2 | 309 | 1055 of 3046 |  |
| Ashlar | common | Science | 5% | 3.7 | 53 | -3 ±2 | 233 | 1070 of 3119 |  |
| Sunder | common | Energy | 5% | 3.7 | 44 | -4 ±2 | 394 | 1190 of 2958 |  |
| Pelagia | common | Science | 5% | 3.8 | 46 | -1 ±2 | 272 | 1026 of 2996 |  |
| Corrin | common | Energy | 4% | 3.8 | 47 | -1 ±2 | 332 | 1112 of 2914 |  |
| Lagune | common | Science | 3% | 3.6 | 53 | -1 ±2 | 239 | 1006 of 2964 |  |

How the numbers were reached:
- **Its holder at the end won:** of the games in which some system took the world and still held it in year 90, the share that this system won, with its average place and the average year it took the world. "Games behind it" counts those games; the other column also counts games in which it was given up again.
- **Allowing for who took it:** a strong system takes more and better worlds, so the plain number flatters some. This one takes everybody who ever took the world, kept or not, and holds them against all systems that took any world at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that those who took it won 5 games in a hundred more than such systems do. It cannot allow for everything: who can pay for a legendary world has saved more.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases, a little wider where several games share a map. With 141 worlds, about 7 fall outside their margin by luck. A world is marked "too few" below 60 games.

### How often each technology wins

From 5000 games, counted from run to run since rules number 6. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Technology | Belongs to | A system that learned it won | Allowing for who learned it | Among its first three | With two or more planets of its element | Learned in year | Systems that learned it | |
|---|---|---|---|---|---|---|---|---|
| Shatter | Ice | 32% | +7 ±1 | - | +4 ±1 (9724) | 44 | 10205 of 25000 |  |
| Tempered Ice | Ice | 27% | +4 ±1 | +6 ±2 (1271) | +1 ±1 (9530) | 41 | 10588 of 25000 |  |
| Chorus | Shadow | 25% | +1 ±1 | - | +1 ±1 (11826) | 44 | 12874 of 25000 |  |
| Nightfall | Shadow | 25% | 0 ±1 | -3 ±3 (714) | 0 ±1 (9017) | 45 | 9578 of 25000 |  |
| Resonance | Shadow | 25% | -1 ±1 | -2 ±4 (355) | -1 ±1 (7458) | 48 | 7655 of 25000 |  |
| Focus | Light | 24% | -1 ±1 | -1 ±3 (848) | 0 ±1 (10584) | 46 | 12326 of 25000 |  |
| Glacier Plates | Ice | 24% | +4 ±1 | +2 ±1 (2743) | +3 ±1 (10305) | 35 | 15157 of 25000 |  |
| First Light | Light | 24% | -1 ±1 | - | 0 ±1 (12024) | 44 | 13586 of 25000 |  |
| Ambush | fighting | 23% | +3 ±1 | - | - | 43 | 11722 of 25000 |  |
| Great Lenses | Light | 23% | -1 ±1 | -1 ±3 (643) | 0 ±1 (7830) | 46 | 8332 of 25000 |  |
| Metropolis | Food | 23% | +2 ±1 | - | - | 46 | 17698 of 25000 |  |
| Undertow | Water | 22% | -1 ±1 | -2 ±2 (1016) | 0 ±1 (8691) | 40 | 9437 of 25000 |  |
| Slingshot | fighting | 22% | -1 ±1 | - | - | 55 | 5222 of 25000 |  |
| Irrigation | Food | 22% | +1 ±1 | +2 ±1 (8258) | - | 19 | 15715 of 25000 |  |
| Deep Wells | Water | 21% | -1 ±1 | -2 ±3 (543) | 0 ±1 (8924) | 42 | 9179 of 25000 |  |
| Siege Craft | fighting | 21% | -2 ±1 | 0 ±4 (333) | - | 52 | 3254 of 25000 |  |
| Applied Theory | Science | 21% | +1 ±1 | - | - | 26 | 21101 of 25000 |  |
| Shared Archives | Science | 21% | +1 ±1 | +1 ±1 (8191) | - | 17 | 15250 of 25000 |  |
| Flood | Water | 21% | 0 ±1 | - | 0 ±1 (12815) | 38 | 14391 of 25000 |  |
| Survey Corps | Science | 21% | 0 ±1 | 0 ±1 (7319) | - | 20 | 16764 of 25000 |  |
| Settlers | Food | 21% | 0 ±1 | +1 ±1 (7290) | - | 25 | 17524 of 25000 |  |
| Shining Capital | none | 20% | +1 ±1 | +3 ±1 (9569) | - | 18 | 16730 of 25000 |  |
| Flashover | Fire | 20% | -1 ±1 | - | 0 ±1 (11694) | 32 | 21492 of 25000 |  |
| Wildfire | Fire | 20% | -2 ±1 | -7 ±3 (818) | -1 ±1 (7772) | 40 | 8461 of 25000 |  |
| Arcologies | none | 20% | +1 ±1 | - | - | 29 | 17821 of 25000 |  |
| The Long Loan | Energy | 19% | -1 ±1 | - | - | 36 | 17231 of 25000 |  |
| Star Collectors | Energy | 19% | -2 ±1 | -2 ±1 (8370) | - | 21 | 16846 of 25000 |  |
| Bulk Orders | Energy | 19% | -3 ±1 | -3 ±1 (8023) | - | 24 | 18565 of 25000 |  |
| Star Drive | none | 18% | +1 ±1 | +3 ±1 (3205) | - | 28 | 9328 of 25000 |  |
| Kindling | Fire | 17% | -3 ±1 | -5 ±3 (919) | -2 ±1 (7582) | 38 | 8404 of 25000 |  |
| Terraforming | none | 17% | -2 ±1 | - | - | 24 | 9279 of 25000 |  |
| Famous Skies | Prestige | 17% | -1 ±1 | -7 ±3 (678) | - | 48 | 12021 of 25000 |  |
| Heralds | Prestige | 17% | -3 ±1 | -4 ±1 (2914) | - | 37 | 14769 of 25000 |  |
| Monuments | Prestige | 16% | -1 ±1 | - | - | 55 | 14281 of 25000 |  |
| Hardened Crust | fighting | 15% | -3 ±1 | -5 ±3 (980) | - | 29 | 2493 of 25000 |  |

How the numbers were reached:
- **A system that learned it won:** of all systems that learned the technology, the share that won their game. A technology nearly everybody learns has to come out near a fifth, and a late one comes out high, because systems that are ahead get further.
- **Allowing for who learned it:** reached the same way as for planets. The systems that learned it are held against all systems that learned any technology at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that they won 5 games in a hundred more than such systems do. It cannot allow for the choice itself: a player takes the one of three that suits it best.
- **Among its first three, and with two or more planets of its element:** the same number for only these systems, held against others like them (those learning one of their first three; those with as many planets of that element at that moment). In brackets how many systems that is.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 35 technologies, about 2 fall outside their margin by luck.

### How often each calling of the capital wins

From 5000 games, counted from run to run since rules number 6. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Calling | Systems that chose it | Raised to, on average | Raised to the top | It won | Allowing for who chose it | |
|---|---|---|---|---|---|---|
| Exchange | 10411 of 25000 | level 4.8 | 87% | 24% | +4 ±1 |  |
| Academy | 10131 of 25000 | level 4.5 | 69% | 17% | -2 ±1 |  |
| Granary | 4458 of 25000 | level 4.4 | 64% | 18% | -3 ±1 |  |
| Court | 0 of 25000 | - | - | - | - | nobody chose it |
| War Council | 0 of 25000 | - | - | - | - | nobody chose it |
| Citadel | 0 of 25000 | - | - | - | - | nobody chose it |

How the numbers were reached:
- **Raised to:** the level at the end, from 1 to 5. **Allowing for who chose it:** the systems that chose it are held against all systems that chose any calling at a like moment (same part of the game, same place in Strength, first, second or further back in Prestige), as for planets.
- This table shows only what the players chose. The computer players of Tough and Fierce choose among the three that bring Energy, Food and Science, whichever they earn least of; so it cannot say whether one calling is better than another. The fair test can.

**The fair test of the callings.** 200 maps, each played six times, counted from run to run since rules number 6: the same game up to year 22, where the first player is dealt another calling each time and plays on as it otherwise would. These games are in no other table.

| Calling dealt to the first player | It won | Against the average of the six | Raised to, on average | Raised to the top | Games |
|---|---|---|---|---|---|
| Granary, dealt | 21.5% ±5.7 | +6.1 ±4.4 | level 4.3 | 52% | 200 |
| Court, dealt | 17.0% ±5.2 | +1.6 ±4.2 | level 4.1 | 36% | 200 |
| Exchange, dealt | 15.5% ±5.0 | +0.1 ±3.8 | level 4.8 | 86% | 200 |
| Academy, dealt | 15.0% ±5.0 | -0.4 ±4.1 | level 4.1 | 44% | 200 |
| War Council, dealt | 12.0% ±4.5 | -3.4 ±3.6 | level 4.1 | 40% | 200 |
| Citadel, dealt | 11.5% ±4.4 | -3.9 ±3.6 | level 4.0 | 45% | 200 |

| The Granary against | Points of winning | More than chance |
|---|---|---|
| Exchange, on the same maps | +6.0 ±6.3 | no |
| Academy, on the same maps | +6.5 ±6.7 | no |
| Court, on the same maps | +4.5 ±6.7 | no |
| War Council, on the same maps | +9.5 ±6.3 | yes |
| Citadel, on the same maps | +10.0 ±6.2 | yes |

It says what a calling is worth to this computer player, which raises it and builds around it by its own rules; the margins (±) are where chance alone falls in 95 of 100 cases.
