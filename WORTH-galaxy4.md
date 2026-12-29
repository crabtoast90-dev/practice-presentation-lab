# What each resource, planet, technology and calling of the capital is worth, by difficulty

Made every night on GitHub's machines (`.github/workflows/nightly.yml`), or by `npm run galaxy4-sim -- --foes=fierce --kinds=std --n=200` (and with `--size=large`): the first player thinks like the rivals but has no bonus. The same between equals: `BALANCE-galaxy4.md`.

## Fierce, Standard map

### What each resource is worth

From 5000 games on 5000 maps (numbers 1 to 5000), rules number 9. The games are played by the computer players, the four rivals with the bonus of Fierce, so this is what a resource is worth to them. A fifth is even.

| Worlds held that earn it | Year | Systems with none or one win | With two or three | With four or more | Goes together with winning | Sure |
|---|---|---|---|---|---|---|
| Energy | 30 | 22% (12957) | 18% (10313) | 17% (1730) | -0.05 ±0.01 | yes |
| Energy | 60 | 22% (11514) | 19% (11050) | 16% (2436) | -0.06 ±0.01 | yes |
| Food | 30 | 17% (12749) | 21% (10604) | 36% (1647) | +0.13 ±0.01 | yes |
| Food | 60 | 17% (12283) | 19% (7852) | 30% (4865) | +0.14 ±0.02 | yes |
| Science | 30 | 17% (12920) | 23% (10634) | 25% (1446) | +0.09 ±0.01 | yes |
| Science | 60 | 17% (13306) | 22% (10028) | 26% (1666) | +0.09 ±0.01 | yes |
| Prestige | 30 | 22% (19310) | 12% (5427) | 6% (263) | -0.14 ±0.01 | yes |
| Prestige | 60 | 24% (13337) | 17% (9198) | 9% (2465) | -0.15 ±0.01 | yes |

| Earned a year, all four taken together | Year | The winner earned | The others | Ten more a year goes with | The usual gap | That gap goes with | Sure |
|---|---|---|---|---|---|---|---|
| Energy | 30 | 53 | 53 | -0.1 ±0.2 points | 29 | 0 ±1 points | no |
| Energy | 60 | 170 | 149 | +0.1 ±0.0 points | 111 | +1 ±1 points | yes |
| Food | 30 | 76 | 64 | +1.2 ±0.1 points | 42 | +5 ±1 points | yes |
| Food | 60 | 202 | 161 | +0.3 ±0.0 points | 128 | +4 ±1 points | yes |
| Science | 30 | 67 | 61 | +0.8 ±0.1 points | 46 | +4 ±1 points | yes |
| Science | 60 | 173 | 153 | +0.2 ±0.0 points | 98 | +2 ±0 points | yes |
| Prestige | 30 | 25 | 30 | -1.5 ±0.3 points | 23 | -3 ±1 points | yes |
| Prestige | 60 | 108 | 127 | -0.4 ±0.1 points | 91 | -4 ±1 points | yes |

How the numbers were reached:
- **Worlds held:** how many worlds earning the resource a system had on its rings, awake or not, counted at the start of the year; in brackets how many systems that was. "Goes together with winning" compares the five systems of the same game: 0 is no link at all, +1 would mean that whoever holds most always wins.
- **Earned a year:** what planets, capital and technologies bring in, with every planet awake. Fights, comets and wrecks are left out, and so is the bonus a rival gets from the difficulty, so its extra earnings are not read as worth.
- **Ten more a year:** how many points of chance out of a hundred go with ten more of it, while the other three stay as they are, comparing only systems of the same game. Ten is much in year 30 and little in year 60, so "the usual gap" says how far apart the systems of one game typically are, and what that much more goes with. Prestige is the score itself, so part of its number is no surprise.
- **Sure:** the margin (±) is where 95 of 100 redraws of the maps fall; "no" means that the number could be nothing but chance. Going together is not the same as causing: a system that is winning also has the Energy for more worlds.

### What each planet is worth

From 5000 games, counted from run to run since rules number 9. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even, and a world a system begins the game with is not counted as taken.

| Rarity | Its holder at the end won | Allowing for who took it | Worlds held at the end, all games |
|---|---|---|---|
| The Heart | 87% | +23 ±1 | 4933 |
| Legendary | 32% | +4 ±1 | 25928 |
| Rare | 19% | -1 ±1 | 40915 |
| Common | 12% | -1 ±1 | 70042 |

| World | Rarity | Earns | Its holder at the end won | Holder's place | Taken in year | Allowing for who took it | Games behind it | Taken in, of games it was in | |
|---|---|---|---|---|---|---|---|---|---|
| Cynosure | the Heart | Energy and Food and Science and Prestige | 87% | 1.2 | 66 | +23 ±1 | 4933 | 4972 of 5000 |  |
| Nivane | legendary | Food | 47% | 2.3 | 40 | +17 ±2 | 1372 | 1402 of 1469 |  |
| Hestia | legendary | Food | 40% | 2.5 | 44 | +6 ±2 | 1318 | 1377 of 1430 |  |
| Corvane | legendary | Science | 40% | 2.5 | 48 | +4 ±2 | 1301 | 1347 of 1429 |  |
| Orpheon | legendary | Science | 38% | 2.5 | 41 | +11 ±2 | 1262 | 1317 of 1435 |  |
| Isolde | legendary | Science | 37% | 2.5 | 41 | +8 ±2 | 1255 | 1316 of 1407 |  |
| Morrow | legendary | Science | 36% | 2.6 | 43 | +8 ±2 | 1231 | 1278 of 1417 |  |
| Tenebra | rare | Science | 33% | 2.6 | 41 | +7 ±2 | 1663 | 1704 of 1858 |  |
| Phaedra | legendary | Food | 33% | 2.6 | 43 | +4 ±2 | 1128 | 1222 of 1366 |  |
| Ondine | legendary | Food | 33% | 2.6 | 42 | +6 ±2 | 1260 | 1328 of 1450 |  |
| Gemina | legendary | Energy and Science | 32% | 2.5 | 40 | +6 ±2 | 1329 | 1382 of 1477 |  |
| Thetis | legendary | Science | 31% | 2.6 | 42 | +7 ±2 | 1232 | 1328 of 1469 |  |
| Eldrane | legendary | Energy | 31% | 2.6 | 41 | +5 ±2 | 1189 | 1287 of 1446 |  |
| Celestine | legendary | Prestige and Food | 31% | 2.5 | 41 | +3 ±2 | 1308 | 1355 of 1418 |  |
| Aurelune | legendary | Prestige and Food | 31% | 2.4 | 44 | +1 ±2 | 1288 | 1356 of 1425 |  |
| Kharon | legendary | Energy | 31% | 2.7 | 43 | +1 ±2 | 1230 | 1301 of 1413 |  |
| Nereid | legendary | Prestige | 29% | 2.4 | 41 | +1 ±2 | 1315 | 1369 of 1413 |  |
| Cairn | rare | Food | 29% | 2.8 | 42 | +5 ±2 | 1266 | 1390 of 1771 |  |
| Mirador | legendary | Prestige | 27% | 2.7 | 45 | -2 ±2 | 1276 | 1326 of 1439 |  |
| Halcyon | common | Food | 26% | 2.9 | 46 | +4 ±2 | 888 | 1507 of 3542 |  |
| Perenna | legendary | Energy | 25% | 2.8 | 46 | +1 ±2 | 1069 | 1194 of 1377 |  |
| Vernelle | rare | Food and Energy | 25% | 2.7 | 42 | +4 ±2 | 1266 | 1482 of 1827 |  |
| Nocturne | rare | Food and Science | 25% | 2.8 | 41 | +3 ±2 | 1271 | 1436 of 1844 |  |
| Proserpine | legendary | Prestige | 24% | 2.5 | 45 | -4 ±2 | 1273 | 1363 of 1465 |  |
| Frostmere | common | Food | 24% | 2.9 | 47 | +6 ±2 | 821 | 1463 of 3428 |  |
| Aurelle | rare | Prestige | 24% | 2.8 | 46 | +1 ±2 | 1432 | 1512 of 1832 |  |
| Iris | common | Food | 23% | 2.9 | 45 | +4 ±2 | 984 | 1566 of 3480 |  |
| Tarn | common | Energy | 23% | 2.9 | 43 | +1 ±1 | 1450 | 1846 of 3271 |  |
| Calypso | legendary | Food and Prestige | 23% | 2.7 | 44 | -2 ±2 | 1238 | 1318 of 1434 |  |
| Cypress | common | Food | 23% | 3.0 | 39 | +2 ±2 | 1039 | 1533 of 3179 |  |
| Pellucid | rare | Science | 21% | 3.1 | 43 | +2 ±2 | 1307 | 1449 of 1817 |  |
| Halgrim | rare | Science | 21% | 3.0 | 49 | 0 ±2 | 966 | 1286 of 1812 |  |
| Dusken | common | Food | 21% | 3.0 | 38 | 0 ±2 | 996 | 1542 of 3261 |  |
| Tarantelle | rare | Food | 21% | 3.0 | 43 | 0 ±2 | 1168 | 1333 of 1796 |  |
| Bellona | rare | Energy | 21% | 3.0 | 46 | 0 ±2 | 1268 | 1416 of 1777 |  |
| Argent | legendary | Energy | 21% | 2.9 | 46 | -3 ±2 | 1066 | 1210 of 1414 |  |
| Verdane | common | Food | 21% | 3.0 | 37 | 0 ±2 | 1014 | 1568 of 3211 |  |
| Hollowell | common | Food | 21% | 3.0 | 40 | +2 ±2 | 1137 | 1679 of 3262 |  |
| Umbriel | rare | Energy | 20% | 3.0 | 43 | -2 ±2 | 1277 | 1387 of 1856 |  |
| Dandelle | common | Food | 20% | 3.0 | 41 | +1 ±2 | 1119 | 1595 of 3272 |  |
| Valdris | legendary | Energy | 19% | 2.8 | 49 | -4 ±2 | 988 | 1188 of 1407 |  |
| Cascada | rare | Food | 19% | 3.0 | 43 | 0 ±2 | 1326 | 1485 of 1869 |  |
| Skadi | rare | Prestige and Science | 19% | 2.8 | 45 | 0 ±2 | 1285 | 1441 of 1846 |  |
| Skerry | rare | Energy | 19% | 3.0 | 45 | +2 ±2 | 1252 | 1433 of 1869 |  |
| Tansy | common | Food | 19% | 3.1 | 43 | +1 ±2 | 1005 | 1648 of 3296 |  |
| Auric | common | Food | 19% | 3.1 | 43 | +1 ±2 | 1036 | 1641 of 3350 |  |
| Chiara | rare | Prestige | 19% | 2.9 | 47 | -3 ±2 | 1429 | 1486 of 1833 |  |
| Silvane | rare | Energy and Science | 18% | 3.0 | 45 | 0 ±2 | 1097 | 1386 of 1839 |  |
| Morwen | rare | Science | 18% | 3.1 | 42 | +1 ±2 | 1286 | 1412 of 1828 |  |
| Elysia | common | Food | 18% | 3.1 | 42 | 0 ±2 | 1059 | 1645 of 3327 |  |
| Hoar | common | Science | 18% | 3.1 | 43 | +4 ±2 | 679 | 1454 of 3270 |  |
| Victrix | rare | Prestige | 18% | 2.9 | 49 | -2 ±2 | 1263 | 1371 of 1829 |  |
| Solenne | rare | Prestige | 17% | 3.0 | 48 | -6 ±2 | 1317 | 1436 of 1826 |  |
| Mirage | rare | Prestige | 17% | 2.9 | 52 | -5 ±2 | 1233 | 1376 of 1833 |  |
| Thalor | rare | Food and Energy | 17% | 3.0 | 42 | -1 ±2 | 1223 | 1424 of 1798 |  |
| Amberley | common | Food | 17% | 3.2 | 44 | 0 ±2 | 723 | 1509 of 3329 |  |
| Hibernia | common | Prestige | 16% | 3.0 | 44 | 0 ±2 | 1107 | 1366 of 3196 |  |
| Lucerne | rare | Prestige | 16% | 3.0 | 48 | -4 ±2 | 1323 | 1414 of 1828 |  |
| Violane | rare | Science | 16% | 3.2 | 46 | -4 ±2 | 1014 | 1251 of 1809 |  |
| Cataline | rare | Energy and Food | 16% | 3.1 | 44 | 0 ±2 | 1201 | 1482 of 1884 |  |
| Marigold | common | Food | 16% | 3.2 | 45 | +1 ±2 | 998 | 1634 of 3311 |  |
| Iridane | rare | Prestige and Science | 15% | 2.9 | 49 | -5 ±2 | 1275 | 1438 of 1810 |  |
| Anvil | rare | Energy | 15% | 3.1 | 49 | -3 ±2 | 1041 | 1296 of 1802 |  |
| Heliodor | common | Energy | 15% | 3.2 | 47 | -1 ±2 | 946 | 1609 of 3406 |  |
| Nephele | rare | Prestige and Food | 15% | 2.9 | 44 | -3 ±2 | 1343 | 1473 of 1775 |  |
| Magnolia | rare | Food and Prestige | 15% | 2.9 | 44 | -3 ±2 | 1362 | 1467 of 1753 |  |
| Zephyrine | rare | Energy and Prestige | 15% | 3.0 | 44 | -5 ±2 | 1382 | 1499 of 1783 |  |
| Crevane | common | Science | 15% | 3.2 | 44 | +3 ±2 | 705 | 1482 of 3208 |  |
| Tephra | common | Food | 14% | 3.2 | 43 | -1 ±2 | 627 | 1510 of 3282 |  |
| Tally | common | Prestige | 14% | 3.0 | 46 | -5 ±2 | 1105 | 1354 of 3183 |  |
| Lodestar | common | Science | 14% | 3.4 | 40 | +2 ±2 | 676 | 1416 of 3321 |  |
| Hush | common | Science | 14% | 3.3 | 36 | +1 ±2 | 664 | 1341 of 3306 |  |
| Umber | common | Prestige | 14% | 3.1 | 47 | -4 ±2 | 1129 | 1387 of 3199 |  |
| Pallas | common | Science | 14% | 3.3 | 47 | +4 ±2 | 501 | 1357 of 3258 |  |
| Kindle | common | Food | 14% | 3.3 | 41 | -1 ±2 | 654 | 1379 of 3291 |  |
| Calder | common | Food | 14% | 3.2 | 44 | 0 ±2 | 842 | 1535 of 3263 |  |
| Ravel | common | Prestige | 14% | 3.1 | 48 | -5 ±2 | 1180 | 1440 of 3143 |  |
| Snowmere | common | Prestige | 13% | 3.1 | 45 | -2 ±2 | 1088 | 1348 of 3199 |  |
| Obsid | common | Energy | 13% | 3.4 | 46 | -2 ±2 | 768 | 1495 of 3450 |  |
| Gloam | common | Science | 13% | 3.4 | 39 | 0 ±2 | 691 | 1450 of 3327 |  |
| Isfell | common | Prestige | 13% | 3.1 | 45 | -1 ±2 | 1079 | 1345 of 3126 |  |
| Rime | common | Science | 13% | 3.3 | 41 | +2 ±2 | 501 | 1388 of 3213 |  |
| Floe | common | Energy | 13% | 3.3 | 43 | 0 ±2 | 707 | 1468 of 3329 |  |
| Vitrine | common | Science | 12% | 3.4 | 47 | +4 ±2 | 449 | 1316 of 3194 |  |
| Meloria | common | Prestige | 12% | 3.1 | 48 | -2 ±2 | 1014 | 1276 of 3139 |  |
| Citrine | common | Prestige | 12% | 3.2 | 48 | -4 ±2 | 1101 | 1419 of 3172 |  |
| Threshold | common | Science | 12% | 3.4 | 44 | -1 ±2 | 600 | 1378 of 3303 |  |
| Vigil | common | Prestige | 12% | 3.1 | 48 | -2 ±2 | 974 | 1289 of 3161 |  |
| Kelda | common | Energy | 12% | 3.3 | 42 | +2 ±2 | 667 | 1459 of 3278 |  |
| Librane | common | Energy | 12% | 3.4 | 39 | -2 ±2 | 830 | 1443 of 3399 |  |
| Maren | common | Energy | 12% | 3.4 | 39 | 0 ±2 | 782 | 1511 of 3341 |  |
| Mirk | common | Energy | 12% | 3.4 | 40 | -1 ±2 | 888 | 1475 of 3390 |  |
| Pyrrha | rare | Energy | 12% | 3.3 | 49 | -4 ±2 | 932 | 1255 of 1773 |  |
| Helion | rare | Energy and Prestige | 12% | 3.1 | 51 | -6 ±2 | 1202 | 1456 of 1823 |  |
| Olympe | rare | Prestige and Energy | 12% | 3.0 | 50 | -7 ±2 | 1234 | 1487 of 1824 |  |
| Aubade | common | Science | 12% | 3.4 | 44 | +1 ±2 | 626 | 1489 of 3290 |  |
| Nacre | common | Prestige | 12% | 3.1 | 47 | -6 ±2 | 1250 | 1525 of 3167 |  |
| Maw | common | Prestige | 12% | 3.2 | 47 | -4 ±2 | 1114 | 1335 of 3117 |  |
| Glasswing | common | Science | 12% | 3.4 | 43 | 0 ±2 | 740 | 1478 of 3273 |  |
| Nautile | rare | Science | 12% | 3.3 | 47 | -3 ±2 | 1142 | 1391 of 1809 |  |
| Damson | common | Science | 12% | 3.5 | 40 | -1 ±2 | 554 | 1277 of 3241 |  |
| Lazuline | rare | Energy | 11% | 3.3 | 49 | -5 ±2 | 869 | 1218 of 1767 |  |
| Quill | common | Science | 10% | 3.5 | 39 | +1 ±2 | 744 | 1520 of 3241 |  |
| Bastion | common | Energy | 10% | 3.4 | 41 | -3 ±2 | 774 | 1411 of 3397 |  |
| Opaline | common | Energy | 10% | 3.4 | 44 | -2 ±2 | 892 | 1510 of 3420 |  |
| Merrow | common | Food | 9% | 3.3 | 41 | +3 ±2 | 676 | 1488 of 3225 |  |
| Bracken | common | Food | 9% | 3.3 | 40 | 0 ±2 | 762 | 1478 of 3266 |  |
| Scoria | common | Prestige | 9% | 3.2 | 51 | -4 ±2 | 899 | 1311 of 3210 |  |
| Saffron | common | Prestige | 9% | 3.2 | 47 | -5 ±2 | 1212 | 1473 of 3185 |  |
| Sirocco | common | Prestige | 9% | 3.2 | 54 | -5 ±2 | 810 | 1260 of 3210 |  |
| Coralie | common | Prestige | 9% | 3.2 | 46 | -6 ±2 | 1150 | 1434 of 3201 |  |
| Dewlight | common | Energy | 9% | 3.4 | 45 | -2 ±2 | 849 | 1595 of 3375 |  |
| Tourmaline | common | Food | 9% | 3.3 | 42 | +1 ±2 | 731 | 1530 of 3230 |  |
| Brasier | common | Prestige | 9% | 3.3 | 53 | -6 ±2 | 882 | 1293 of 3169 |  |
| Halden | common | Food | 9% | 3.4 | 40 | 0 ±2 | 815 | 1453 of 3290 |  |
| Candela | common | Science | 9% | 3.5 | 41 | -1 ±2 | 748 | 1514 of 3242 |  |
| Fontane | common | Food | 9% | 3.4 | 40 | +1 ±2 | 809 | 1545 of 3243 |  |
| Kiln | common | Science | 8% | 3.6 | 53 | -2 ±2 | 369 | 1322 of 3397 |  |
| Cindral | common | Prestige | 8% | 3.3 | 52 | -4 ±2 | 914 | 1305 of 3140 |  |
| Embry | common | Prestige | 8% | 3.3 | 51 | -6 ±2 | 802 | 1233 of 3184 |  |
| Fumara | common | Energy | 8% | 3.5 | 45 | -4 ±2 | 651 | 1430 of 3297 |  |
| Dawnmere | common | Energy | 8% | 3.5 | 44 | -3 ±2 | 716 | 1395 of 3311 |  |
| Solfa | common | Food | 7% | 3.4 | 41 | -1 ±2 | 723 | 1481 of 3224 |  |
| Oriel | common | Energy | 7% | 3.6 | 45 | -5 ±2 | 518 | 1414 of 3286 |  |
| Strata | common | Prestige | 7% | 3.3 | 49 | -6 ±2 | 862 | 1242 of 3151 |  |
| Pinea | common | Science | 7% | 3.5 | 50 | -4 ±2 | 330 | 1295 of 3370 |  |
| Varuna | common | Energy | 7% | 3.5 | 42 | -1 ±2 | 994 | 1664 of 3298 |  |
| Ashlar | common | Science | 7% | 3.5 | 56 | -4 ±2 | 310 | 1217 of 3382 |  |
| Gyre | common | Energy | 7% | 3.6 | 44 | -3 ±2 | 683 | 1427 of 3325 |  |
| Lagune | common | Science | 6% | 3.6 | 50 | +1 ±2 | 454 | 1334 of 3374 |  |
| Lorelei | common | Prestige | 6% | 3.3 | 47 | -6 ±2 | 1027 | 1389 of 3219 |  |
| Ferrow | common | Science | 5% | 3.6 | 51 | -2 ±2 | 368 | 1303 of 3415 |  |
| Anthra | common | Energy | 5% | 3.7 | 48 | -3 ±2 | 483 | 1365 of 3215 |  |
| Marisol | common | Science | 5% | 3.7 | 48 | -1 ±2 | 559 | 1366 of 3312 |  |
| Rill | common | Prestige | 5% | 3.4 | 46 | -5 ±2 | 1029 | 1379 of 3220 |  |
| Lumen | common | Prestige | 5% | 3.4 | 48 | -5 ±2 | 1018 | 1370 of 3235 |  |
| Hollin | common | Science | 4% | 3.6 | 50 | -1 ±2 | 452 | 1317 of 3353 |  |
| Corrin | common | Energy | 4% | 3.7 | 44 | -4 ±2 | 591 | 1386 of 3254 |  |
| Brimhold | common | Energy | 4% | 3.8 | 49 | -4 ±2 | 458 | 1347 of 3300 |  |
| Pelagia | common | Science | 3% | 3.7 | 47 | -1 ±2 | 431 | 1287 of 3318 |  |
| Sunder | common | Energy | 2% | 3.6 | 43 | -3 ±2 | 572 | 1391 of 3242 |  |
| Cenote | common | Science | 2% | 3.7 | 45 | -2 ±2 | 468 | 1305 of 3320 |  |

How the numbers were reached:
- **Its holder at the end won:** of the games in which some system took the world and still held it in year 90, the share that this system won, with its average place and the average year it took the world. "Games behind it" counts those games; the other column also counts games in which it was given up again.
- **Allowing for who took it:** a strong system takes more and better worlds, so the plain number flatters some. This one takes everybody who ever took the world, kept or not, and holds them against all systems that took any world at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that those who took it won 5 games in a hundred more than such systems do. It cannot allow for everything: who can pay for a legendary world has saved more.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases, a little wider where several games share a map. With 142 worlds, about 7 fall outside their margin by luck. A world is marked "too few" below 60 games.

### How often each technology wins

From 5000 games, counted from run to run since rules number 9. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Technology | Belongs to | A system that learned it won | Allowing for who learned it | Among its first three | With two or more planets of its element | Learned in year | Systems that learned it | |
|---|---|---|---|---|---|---|---|---|
| Shatter | Ice | 33% | +7 ±1 | - | +4 ±1 (9777) | 43 | 11061 of 25000 |  |
| Chorus | Shadow | 29% | +3 ±1 | - | +3 ±1 (10221) | 46 | 10909 of 25000 |  |
| Tempered Ice | Ice | 29% | +6 ±1 | +8 ±2 (1106) | +2 ±1 (8463) | 41 | 9552 of 25000 |  |
| Resonance | Shadow | 28% | 0 ±1 | 0 ±5 (246) | 0 ±1 (5130) | 47 | 5278 of 25000 |  |
| Nightfall | Shadow | 28% | +1 ±1 | 0 ±3 (858) | +1 ±1 (8212) | 43 | 9125 of 25000 |  |
| Focus | Light | 27% | 0 ±1 | +1 ±3 (708) | +1 ±1 (9050) | 47 | 10316 of 25000 |  |
| First Light | Light | 27% | 0 ±1 | - | +1 ±1 (9291) | 46 | 9772 of 25000 |  |
| Glacier Plates | Ice | 26% | +5 ±1 | +5 ±1 (2795) | +4 ±1 (9257) | 35 | 14243 of 25000 |  |
| Ambush | fighting | 25% | +4 ±1 | - | - | 41 | 13327 of 25000 |  |
| Great Lenses | Light | 25% | -1 ±1 | -2 ±3 (658) | 0 ±1 (7345) | 44 | 8050 of 25000 |  |
| Siege Craft | fighting | 25% | 0 ±1 | 0 ±4 (419) | - | 50 | 3544 of 25000 |  |
| Metropolis | Food | 24% | +2 ±1 | - | - | 46 | 17492 of 25000 |  |
| Undertow | Water | 23% | -1 ±1 | +1 ±2 (1166) | 0 ±1 (8706) | 39 | 9749 of 25000 |  |
| Deep Wells | Water | 22% | -1 ±1 | 0 ±3 (766) | 0 ±1 (9330) | 41 | 9875 of 25000 |  |
| Irrigation | Food | 21% | +1 ±1 | +3 ±1 (8393) | - | 19 | 16025 of 25000 |  |
| Applied Theory | Science | 21% | 0 ±1 | - | - | 26 | 20915 of 25000 |  |
| Flood | Water | 21% | 0 ±1 | - | +1 ±1 (11872) | 38 | 13288 of 25000 |  |
| Settlers | Food | 21% | 0 ±1 | +2 ±1 (7339) | - | 25 | 17757 of 25000 |  |
| Survey Corps | Science | 21% | 0 ±1 | -1 ±1 (7243) | - | 21 | 16826 of 25000 |  |
| Shared Archives | Science | 20% | 0 ±1 | 0 ±1 (8255) | - | 17 | 15360 of 25000 |  |
| Flashover | Fire | 20% | -1 ±1 | - | +1 ±1 (10841) | 32 | 21000 of 25000 |  |
| Slingshot | fighting | 20% | -1 ±1 | - | - | 58 | 1932 of 25000 |  |
| Wildfire | Fire | 19% | -3 ±1 | -6 ±2 (1053) | -1 ±1 (7426) | 39 | 8552 of 25000 |  |
| Shining Capital | none | 19% | 0 ±1 | +2 ±1 (9453) | - | 19 | 17170 of 25000 |  |
| Bulk Orders | Energy | 19% | -3 ±1 | -3 ±1 (8030) | - | 24 | 18401 of 25000 |  |
| Kindling | Fire | 19% | -3 ±1 | -6 ±2 (1278) | -1 ±1 (8013) | 37 | 9564 of 25000 |  |
| Star Collectors | Energy | 18% | -2 ±1 | -3 ±1 (8262) | - | 22 | 16507 of 25000 |  |
| The Long Loan | Energy | 18% | -2 ±1 | - | - | 37 | 17112 of 25000 |  |
| Arcologies | none | 18% | 0 ±1 | - | - | 31 | 18065 of 25000 |  |
| Terraforming | none | 17% | -2 ±1 | - | - | 25 | 9484 of 25000 |  |
| Star Drive | none | 17% | 0 ±1 | +2 ±1 (3123) | - | 30 | 9963 of 25000 |  |
| Heralds | Prestige | 16% | -4 ±1 | -6 ±1 (2809) | - | 39 | 14422 of 25000 |  |
| Famous Skies | Prestige | 15% | -4 ±1 | -7 ±3 (777) | - | 49 | 11884 of 25000 |  |
| Monuments | Prestige | 14% | -2 ±1 | - | - | 57 | 13851 of 25000 |  |
| Hardened Crust | fighting | 12% | -4 ±2 | -9 ±5 (263) | - | 40 | 1110 of 25000 |  |

How the numbers were reached:
- **A system that learned it won:** of all systems that learned the technology, the share that won their game. A technology nearly everybody learns has to come out near a fifth, and a late one comes out high, because systems that are ahead get further.
- **Allowing for who learned it:** reached the same way as for planets. The systems that learned it are held against all systems that learned any technology at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that they won 5 games in a hundred more than such systems do. It cannot allow for the choice itself: a player takes the one of three that suits it best.
- **Among its first three, and with two or more planets of its element:** the same number for only these systems, held against others like them (those learning one of their first three; those with as many planets of that element at that moment). In brackets how many systems that is.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 35 technologies, about 2 fall outside their margin by luck.

### How often each calling of the capital wins

From 5000 games, counted from run to run since rules number 9. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Calling | Systems that chose it | Raised to, on average | Raised to the top | It won | Allowing for who chose it | |
|---|---|---|---|---|---|---|
| Exchange | 11176 of 25000 | level 4.8 | 85% | 22% | +3 ±1 |  |
| Academy | 9643 of 25000 | level 4.4 | 60% | 18% | -2 ±1 |  |
| Granary | 4181 of 25000 | level 4.3 | 57% | 18% | -3 ±1 |  |
| Court | 0 of 25000 | - | - | - | - | nobody chose it |
| War Council | 0 of 25000 | - | - | - | - | nobody chose it |
| Citadel | 0 of 25000 | - | - | - | - | nobody chose it |

How the numbers were reached:
- **Raised to:** the level at the end, from 1 to 5. **Allowing for who chose it:** the systems that chose it are held against all systems that chose any calling at a like moment (same part of the game, same place in Strength, first, second or further back in Prestige), as for planets.
- This table shows only what the players chose. The computer players of Tough and Fierce choose among the three that bring Energy, Food and Science, whichever they earn least of; so it cannot say whether one calling is better than another. The fair test can.

**The fair test of the callings.** 200 maps, each played six times, counted from run to run since rules number 9: the same game up to year 22, where the first player is dealt another calling each time and plays on as it otherwise would. These games are in no other table.

| Calling dealt to the first player | It won | Against the average of the six | Raised to, on average | Raised to the top | Games |
|---|---|---|---|---|---|
| Exchange, dealt | 25.5% ±6.1 | +4.6 ±4.2 | level 4.8 | 87% | 200 |
| War Council, dealt | 22.0% ±5.8 | +1.1 ±4.4 | level 4.1 | 41% | 200 |
| Granary, dealt | 20.5% ±5.6 | -0.4 ±4.2 | level 4.2 | 49% | 200 |
| Court, dealt | 20.0% ±5.6 | -0.9 ±4.2 | level 4.2 | 41% | 200 |
| Academy, dealt | 19.0% ±5.5 | -1.9 ±4.9 | level 4.1 | 42% | 200 |
| Citadel, dealt | 18.5% ±5.4 | -2.4 ±4.3 | level 3.9 | 42% | 200 |

| The Granary against | Points of winning | More than chance |
|---|---|---|
| Exchange, on the same maps | -5.0 ±5.7 | no |
| Academy, on the same maps | +1.5 ±7.5 | no |
| Court, on the same maps | +0.5 ±6.4 | no |
| War Council, on the same maps | -1.5 ±6.9 | no |
| Citadel, on the same maps | +2.0 ±6.7 | no |

It says what a calling is worth to this computer player, which raises it and builds around it by its own rules; the margins (±) are where chance alone falls in 95 of 100 cases.

### How often each set bonus wins

From 5000 games, rules number 9. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even. Each cell: how often such a system won, then how much more often than systems holding as many planets, then how many systems that was.

| In year 30 | Without it | The bonus of two | Of four | Of six |
|---|---|---|---|---|
| Fire | 22% (+3 ±1, 13796) | 17% (-3 ±1, 9656) | 15% (-6 ±2, 1490) | 17% (-4 ±11, 58) |
| Ice | 15% (-4 ±1, 14160) | 23% (+3 ±1, 9453) | 44% (+23 ±2, 1344) | 67% (+46 ±12, 43) |
| Water | 18% (-1 ±1, 12796) | 22% (+1 ±1, 10512) | 23% (+2 ±2, 1631) | 33% (+11 ±10, 61) |
| Light | 20% (0 ±1, 14207) | 20% (-1 ±1, 9479) | 26% (+5 ±2, 1295) | 21% (-1 ±19, 19, too few) |
| Shadow | 18% (-1 ±1, 14037) | 21% (+1 ±1, 9547) | 28% (+7 ±2, 1390) | 35% (+13 ±16, 26, too few) |
| Energy | 22% (+3 ±1, 12833) | 18% (-3 ±1, 10235) | 18% (-3 ±2, 1853) | 23% (+1 ±9, 79) |
| Food | 17% (-3 ±1, 12493) | 21% (+1 ±1, 10797) | 36% (+15 ±2, 1681) | 52% (+30 ±15, 29, too few) |
| Science | 17% (-3 ±1, 12748) | 23% (+2 ±1, 10632) | 26% (+5 ±2, 1583) | 32% (+11 ±13, 37) |
| Prestige | 22% (+3 ±1, 19080) | 13% (-8 ±1, 5646) | 7% (-15 ±5, 272) | 0% (-22 ±57, 2, too few) |

| In year 60 | Without it | The bonus of two | Of four | Of six |
|---|---|---|---|---|
| Fire | 22% (+2 ±1, 11103) | 19% (-1 ±1, 10512) | 16% (-4 ±1, 3117) | 20% (-1 ±5, 268) |
| Ice | 14% (-5 ±1, 11137) | 18% (-2 ±1, 9651) | 38% (+17 ±1, 3794) | 55% (+35 ±4, 418) |
| Water | 19% (-1 ±1, 9157) | 20% (0 ±1, 13116) | 23% (+3 ±2, 2495) | 34% (+14 ±5, 232) |
| Light | 19% (0 ±1, 10197) | 19% (-1 ±1, 10820) | 24% (+3 ±1, 3817) | 31% (+11 ±6, 166) |
| Shadow | 18% (-2 ±1, 10708) | 19% (-1 ±1, 10246) | 27% (+7 ±1, 3914) | 40% (+20 ±7, 132) |
| Energy | 22% (+2 ±1, 11275) | 19% (-1 ±1, 10996) | 17% (-3 ±2, 2597) | 20% (-1 ±7, 132) |
| Food | 16% (-4 ±1, 11922) | 18% (-2 ±1, 7863) | 31% (+11 ±1, 4987) | 39% (+18 ±5, 228) |
| Science | 17% (-3 ±1, 12973) | 22% (+2 ±1, 10107) | 27% (+7 ±2, 1849) | 37% (+16 ±9, 71) |
| Prestige | 24% (+4 ±1, 12905) | 17% (-3 ±1, 9470) | 10% (-11 ±2, 2446) | 4% (-16 ±6, 179) |

How the numbers were reached:
- **Which bonus:** the highest one a system had at the start of that year, as the game counts it, with every planet awake. A system with the bonus of six is not counted again under four or two, so a column shows what stopping there goes with.
- **More often than systems holding as many planets:** a system that is ahead holds more planets and so reaches more bonuses, which flatters the plain number. This one holds each system against all systems with the same number of planets in that year: +5 means 5 games in a hundred more than those. It cannot allow for everything: who reaches six of a kind has often chosen its worlds well in other ways too.
- **Elements carry resources:** the worlds of an element do not earn all resources equally often, so an element's numbers are partly those of its resources. Most often: Fire with Energy (14 worlds) and least with Science (5), Ice with Science (11 worlds) and least with Food (6), Water with Food (15 worlds) and least with Prestige (8), Light with Prestige (13 worlds) and least with Energy (6), Shadow with Science (12 worlds) and least with Food (6).
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 54 cells in a table, about 3 fall outside their margin by luck.
## Fierce, Large map

### What each resource is worth

From 5000 games on 5000 maps (numbers 1 to 5000), rules number 9. The games are played by the computer players, the four rivals with the bonus of Fierce, so this is what a resource is worth to them. A fifth is even.

| Worlds held that earn it | Year | Systems with none or one win | With two or three | With four or more | Goes together with winning | Sure |
|---|---|---|---|---|---|---|
| Energy | 30 | 22% (12197) | 18% (10862) | 17% (1941) | -0.05 ±0.01 | yes |
| Energy | 60 | 23% (10749) | 19% (11593) | 16% (2658) | -0.07 ±0.01 | yes |
| Food | 30 | 16% (12742) | 22% (10762) | 37% (1496) | +0.14 ±0.02 | yes |
| Food | 60 | 17% (11931) | 19% (8504) | 31% (4565) | +0.14 ±0.01 | yes |
| Science | 30 | 17% (12927) | 23% (10705) | 24% (1368) | +0.08 ±0.01 | yes |
| Science | 60 | 18% (12858) | 22% (10495) | 22% (1647) | +0.06 ±0.01 | yes |
| Prestige | 30 | 22% (18048) | 15% (6585) | 6% (367) | -0.11 ±0.01 | yes |
| Prestige | 60 | 24% (12065) | 18% (10003) | 11% (2932) | -0.11 ±0.01 | yes |

| Earned a year, all four taken together | Year | The winner earned | The others | Ten more a year goes with | The usual gap | That gap goes with | Sure |
|---|---|---|---|---|---|---|---|
| Energy | 30 | 57 | 54 | +0.1 ±0.2 points | 30 | 0 ±1 points | no |
| Energy | 60 | 181 | 153 | +0.2 ±0.0 points | 117 | +2 ±1 points | yes |
| Food | 30 | 80 | 66 | +1.2 ±0.1 points | 44 | +6 ±1 points | yes |
| Food | 60 | 216 | 167 | +0.3 ±0.0 points | 134 | +5 ±1 points | yes |
| Science | 30 | 69 | 63 | +0.7 ±0.1 points | 46 | +4 ±1 points | yes |
| Science | 60 | 181 | 162 | +0.2 ±0.0 points | 102 | +2 ±1 points | yes |
| Prestige | 30 | 29 | 34 | -1.0 ±0.2 points | 25 | -3 ±1 points | yes |
| Prestige | 60 | 131 | 140 | -0.2 ±0.1 points | 100 | -2 ±1 points | yes |

How the numbers were reached:
- **Worlds held:** how many worlds earning the resource a system had on its rings, awake or not, counted at the start of the year; in brackets how many systems that was. "Goes together with winning" compares the five systems of the same game: 0 is no link at all, +1 would mean that whoever holds most always wins.
- **Earned a year:** what planets, capital and technologies bring in, with every planet awake. Fights, comets and wrecks are left out, and so is the bonus a rival gets from the difficulty, so its extra earnings are not read as worth.
- **Ten more a year:** how many points of chance out of a hundred go with ten more of it, while the other three stay as they are, comparing only systems of the same game. Ten is much in year 30 and little in year 60, so "the usual gap" says how far apart the systems of one game typically are, and what that much more goes with. Prestige is the score itself, so part of its number is no surprise.
- **Sure:** the margin (±) is where 95 of 100 redraws of the maps fall; "no" means that the number could be nothing but chance. Going together is not the same as causing: a system that is winning also has the Energy for more worlds.

### What each planet is worth

From 5000 games, counted from run to run since rules number 9. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even, and a world a system begins the game with is not counted as taken.

| Rarity | Its holder at the end won | Allowing for who took it | Worlds held at the end, all games |
|---|---|---|---|
| The Heart | 79% | +25 ±1 | 4950 |
| Legendary | 27% | +2 ±1 | 35368 |
| Rare | 17% | -1 ±1 | 57738 |
| Common | 13% | -1 ±1 | 45919 |

| World | Rarity | Earns | Its holder at the end won | Holder's place | Taken in year | Allowing for who took it | Games behind it | Taken in, of games it was in | |
|---|---|---|---|---|---|---|---|---|---|
| Cynosure | the Heart | Energy and Food and Science and Prestige | 79% | 1.3 | 66 | +25 ±1 | 4950 | 4989 of 5000 |  |
| Corvane | legendary | Science | 38% | 2.5 | 55 | -1 ±2 | 1973 | 2042 of 2454 |  |
| Nivane | legendary | Food | 37% | 2.5 | 49 | +10 ±2 | 2031 | 2077 of 2433 |  |
| Hestia | legendary | Food | 36% | 2.5 | 53 | +3 ±2 | 2015 | 2063 of 2364 |  |
| Tenebra | rare | Science | 32% | 2.7 | 41 | +7 ±1 | 2488 | 2543 of 3044 |  |
| Orpheon | legendary | Science | 31% | 2.7 | 49 | +7 ±2 | 1591 | 1689 of 2371 |  |
| Morrow | legendary | Science | 30% | 2.7 | 51 | +4 ±2 | 1680 | 1741 of 2345 |  |
| Ondine | legendary | Food | 29% | 2.7 | 49 | +4 ±2 | 1574 | 1693 of 2356 |  |
| Aurelune | legendary | Prestige and Food | 29% | 2.5 | 51 | +2 ±2 | 1814 | 1917 of 2326 |  |
| Isolde | legendary | Science | 28% | 2.7 | 49 | +3 ±2 | 1679 | 1799 of 2360 |  |
| Cairn | rare | Food | 28% | 2.8 | 40 | +6 ±2 | 1859 | 2111 of 3010 |  |
| Gemina | legendary | Energy and Science | 27% | 2.7 | 48 | +4 ±2 | 1851 | 1941 of 2401 |  |
| Vernelle | rare | Food and Energy | 27% | 2.7 | 39 | +6 ±1 | 1795 | 2181 of 3004 |  |
| Mirador | legendary | Prestige | 26% | 2.7 | 53 | 0 ±2 | 1781 | 1838 of 2327 |  |
| Celestine | legendary | Prestige and Food | 26% | 2.6 | 50 | +1 ±2 | 1948 | 2019 of 2396 |  |
| Phaedra | legendary | Food | 25% | 2.9 | 49 | +1 ±2 | 1584 | 1748 of 2488 |  |
| Iris | common | Food | 25% | 2.9 | 46 | +6 ±2 | 670 | 1285 of 3178 |  |
| Eldrane | legendary | Energy | 25% | 2.8 | 50 | +3 ±2 | 1482 | 1666 of 2445 |  |
| Nocturne | rare | Food and Science | 25% | 2.8 | 38 | +5 ±2 | 1779 | 2119 of 3039 |  |
| Kharon | legendary | Energy | 24% | 2.9 | 51 | -1 ±2 | 1722 | 1823 of 2386 |  |
| Nereid | legendary | Prestige | 24% | 2.6 | 50 | -1 ±2 | 2053 | 2151 of 2381 |  |
| Proserpine | legendary | Prestige | 24% | 2.6 | 51 | -2 ±2 | 1725 | 1860 of 2315 |  |
| Tarn | common | Energy | 23% | 3.0 | 41 | +2 ±2 | 1023 | 1462 of 2925 |  |
| Thetis | legendary | Science | 22% | 2.9 | 49 | +3 ±2 | 1467 | 1630 of 2294 |  |
| Frostmere | common | Food | 22% | 3.0 | 46 | +3 ±2 | 599 | 1227 of 3155 |  |
| Halcyon | common | Food | 22% | 3.0 | 52 | +4 ±2 | 585 | 1201 of 3133 |  |
| Hollowell | common | Food | 22% | 3.0 | 41 | +3 ±2 | 733 | 1296 of 2812 |  |
| Verdane | common | Food | 21% | 3.1 | 38 | +2 ±2 | 735 | 1305 of 2868 |  |
| Cypress | common | Food | 21% | 3.0 | 38 | 0 ±2 | 643 | 1246 of 2871 |  |
| Aurelle | rare | Prestige | 21% | 2.9 | 44 | 0 ±1 | 2079 | 2177 of 2979 |  |
| Calypso | legendary | Food and Prestige | 21% | 2.7 | 51 | 0 ±2 | 1672 | 1812 of 2402 |  |
| Dandelle | common | Food | 19% | 3.1 | 43 | +2 ±2 | 782 | 1375 of 2933 |  |
| Tansy | common | Food | 19% | 3.1 | 46 | 0 ±2 | 692 | 1303 of 2924 |  |
| Cascada | rare | Food | 19% | 3.1 | 40 | +2 ±2 | 1707 | 2021 of 3018 |  |
| Dusken | common | Food | 19% | 3.1 | 39 | +1 ±2 | 632 | 1188 of 2831 |  |
| Tarantelle | rare | Food | 19% | 3.1 | 39 | -2 ±2 | 1711 | 1997 of 3081 |  |
| Perenna | legendary | Energy | 19% | 3.0 | 50 | 0 ±2 | 1335 | 1554 of 2365 |  |
| Umbriel | rare | Energy | 18% | 3.2 | 39 | -2 ±2 | 1775 | 1973 of 3009 |  |
| Halgrim | rare | Science | 18% | 3.1 | 43 | 0 ±2 | 1271 | 1792 of 3050 |  |
| Elysia | common | Food | 18% | 3.1 | 45 | +1 ±2 | 735 | 1304 of 2922 |  |
| Marigold | common | Food | 18% | 3.2 | 45 | +1 ±2 | 673 | 1257 of 2884 |  |
| Chiara | rare | Prestige | 18% | 3.0 | 44 | -3 ±1 | 2015 | 2120 of 2918 |  |
| Silvane | rare | Energy and Science | 18% | 3.0 | 40 | +2 ±2 | 1474 | 2033 of 3038 |  |
| Victrix | rare | Prestige | 17% | 3.0 | 47 | -2 ±2 | 1773 | 1996 of 3015 |  |
| Argent | legendary | Energy | 17% | 3.1 | 51 | -3 ±2 | 1264 | 1495 of 2401 |  |
| Thalor | rare | Food and Energy | 17% | 3.0 | 38 | +2 ±1 | 1703 | 2118 of 3053 |  |
| Skadi | rare | Prestige and Science | 17% | 2.9 | 42 | -1 ±1 | 1872 | 2119 of 3003 |  |
| Bellona | rare | Energy | 17% | 3.2 | 41 | -1 ±1 | 1870 | 2147 of 3028 |  |
| Tally | common | Prestige | 17% | 3.1 | 47 | -3 ±2 | 854 | 1116 of 2781 |  |
| Mirage | rare | Prestige | 17% | 3.0 | 47 | -3 ±1 | 1841 | 2066 of 3032 |  |
| Crevane | common | Science | 16% | 3.1 | 45 | +5 ±2 | 426 | 1129 of 2743 |  |
| Calder | common | Food | 16% | 3.2 | 45 | -1 ±2 | 534 | 1224 of 2923 |  |
| Umber | common | Prestige | 16% | 3.1 | 47 | -2 ±2 | 857 | 1114 of 2756 |  |
| Morwen | rare | Science | 16% | 3.3 | 39 | 0 ±2 | 1841 | 2083 of 3044 |  |
| Auric | common | Food | 16% | 3.2 | 43 | 0 ±2 | 698 | 1282 of 2895 |  |
| Skerry | rare | Energy | 16% | 3.2 | 40 | +1 ±2 | 1630 | 1955 of 2998 |  |
| Pellucid | rare | Science | 16% | 3.3 | 41 | -2 ±1 | 1861 | 2131 of 3078 |  |
| Nephele | rare | Prestige and Food | 16% | 3.0 | 42 | -2 ±1 | 2027 | 2267 of 3003 |  |
| Solenne | rare | Prestige | 16% | 3.1 | 45 | -4 ±1 | 2041 | 2211 of 3088 |  |
| Magnolia | rare | Food and Prestige | 15% | 2.9 | 41 | -2 ±1 | 1966 | 2238 of 3021 |  |
| Valdris | legendary | Energy | 15% | 3.0 | 52 | -5 ±2 | 1127 | 1401 of 2390 |  |
| Lucerne | rare | Prestige | 15% | 3.0 | 45 | -4 ±1 | 1877 | 2028 of 3050 |  |
| Iridane | rare | Prestige and Science | 15% | 3.0 | 45 | -4 ±1 | 1894 | 2197 of 3072 |  |
| Kindle | common | Food | 15% | 3.3 | 42 | -1 ±2 | 435 | 1150 of 2917 |  |
| Zephyrine | rare | Energy and Prestige | 15% | 3.0 | 42 | -5 ±1 | 2044 | 2283 of 3050 |  |
| Hoar | common | Science | 14% | 3.2 | 48 | +5 ±2 | 476 | 1189 of 2872 |  |
| Vigil | common | Prestige | 14% | 3.1 | 47 | 0 ±2 | 647 | 945 of 2712 |  |
| Hush | common | Science | 14% | 3.3 | 40 | +1 ±2 | 426 | 1121 of 2847 |  |
| Vitrine | common | Science | 14% | 3.2 | 51 | +5 ±2 | 295 | 1053 of 2831 |  |
| Violane | rare | Science | 14% | 3.3 | 41 | -4 ±2 | 1304 | 1743 of 3022 |  |
| Rime | common | Science | 14% | 3.3 | 47 | +4 ±2 | 316 | 1118 of 2756 |  |
| Hibernia | common | Prestige | 14% | 3.1 | 42 | -1 ±2 | 773 | 1016 of 2725 |  |
| Tephra | common | Food | 14% | 3.2 | 45 | -1 ±2 | 420 | 1120 of 2840 |  |
| Cataline | rare | Energy and Food | 14% | 3.1 | 42 | -1 ±1 | 1521 | 2094 of 3039 |  |
| Snowmere | common | Prestige | 13% | 3.1 | 45 | 0 ±2 | 730 | 1026 of 2747 |  |
| Ravel | common | Prestige | 13% | 3.2 | 45 | -3 ±2 | 770 | 1058 of 2664 |  |
| Damson | common | Science | 13% | 3.3 | 44 | 0 ±2 | 391 | 1072 of 2878 |  |
| Nacre | common | Prestige | 13% | 3.1 | 44 | -4 ±2 | 896 | 1200 of 2750 |  |
| Maren | common | Energy | 13% | 3.3 | 43 | +2 ±2 | 486 | 1215 of 2925 |  |
| Isfell | common | Prestige | 13% | 3.1 | 44 | -1 ±2 | 728 | 1035 of 2744 |  |
| Pallas | common | Science | 13% | 3.3 | 45 | +3 ±2 | 322 | 1059 of 2797 |  |
| Meloria | common | Prestige | 13% | 3.1 | 46 | -1 ±2 | 692 | 973 of 2732 |  |
| Obsid | common | Energy | 13% | 3.3 | 46 | 0 ±2 | 517 | 1181 of 3075 |  |
| Amberley | common | Food | 13% | 3.2 | 45 | -1 ±2 | 473 | 1209 of 2921 |  |
| Librane | common | Energy | 13% | 3.4 | 46 | -2 ±2 | 639 | 1286 of 3157 |  |
| Floe | common | Energy | 13% | 3.4 | 45 | +2 ±2 | 430 | 1155 of 2975 |  |
| Anvil | rare | Energy | 12% | 3.3 | 43 | -4 ±2 | 1404 | 1884 of 3049 |  |
| Lodestar | common | Science | 12% | 3.4 | 45 | +1 ±2 | 402 | 1058 of 2838 |  |
| Citrine | common | Prestige | 12% | 3.1 | 48 | -4 ±2 | 779 | 1117 of 2755 |  |
| Coralie | common | Prestige | 12% | 3.1 | 46 | -4 ±2 | 809 | 1116 of 2765 |  |
| Glasswing | common | Science | 12% | 3.4 | 48 | 0 ±2 | 500 | 1183 of 2863 |  |
| Threshold | common | Science | 12% | 3.4 | 45 | 0 ±2 | 392 | 1083 of 2951 |  |
| Helion | rare | Energy and Prestige | 12% | 3.2 | 47 | -5 ±1 | 1778 | 2229 of 3056 |  |
| Brasier | common | Prestige | 11% | 3.2 | 47 | -6 ±2 | 576 | 946 of 2701 |  |
| Olympe | rare | Prestige and Energy | 11% | 3.1 | 47 | -6 ±1 | 1740 | 2152 of 2978 |  |
| Opaline | common | Energy | 11% | 3.5 | 46 | -3 ±2 | 566 | 1207 of 2969 |  |
| Halden | common | Food | 11% | 3.3 | 39 | +2 ±2 | 510 | 1176 of 2827 |  |
| Scoria | common | Prestige | 11% | 3.3 | 48 | -4 ±2 | 532 | 954 of 2728 |  |
| Pyrrha | rare | Energy | 11% | 3.4 | 44 | -4 ±2 | 1158 | 1750 of 2992 |  |
| Fontane | common | Food | 11% | 3.4 | 41 | +1 ±2 | 502 | 1214 of 2820 |  |
| Gloam | common | Science | 10% | 3.5 | 44 | 0 ±2 | 414 | 1120 of 2904 |  |
| Bracken | common | Food | 10% | 3.4 | 43 | +1 ±2 | 452 | 1159 of 2807 |  |
| Maw | common | Prestige | 10% | 3.1 | 44 | -4 ±2 | 778 | 1031 of 2709 |  |
| Merrow | common | Food | 10% | 3.4 | 44 | -1 ±2 | 402 | 1147 of 2805 |  |
| Bastion | common | Energy | 10% | 3.5 | 43 | -3 ±2 | 479 | 1109 of 3024 |  |
| Heliodor | common | Energy | 10% | 3.4 | 48 | -2 ±2 | 637 | 1258 of 2962 |  |
| Strata | common | Prestige | 10% | 3.2 | 48 | -5 ±2 | 569 | 932 of 2738 |  |
| Kelda | common | Energy | 10% | 3.4 | 46 | -1 ±2 | 404 | 1154 of 2935 |  |
| Saffron | common | Prestige | 10% | 3.3 | 44 | -5 ±2 | 832 | 1082 of 2708 |  |
| Mirk | common | Energy | 10% | 3.5 | 42 | -4 ±2 | 597 | 1187 of 3060 |  |
| Nautile | rare | Science | 9% | 3.5 | 41 | -3 ±2 | 1456 | 1976 of 3065 |  |
| Dewlight | common | Energy | 9% | 3.5 | 48 | -3 ±2 | 574 | 1223 of 2957 |  |
| Quill | common | Science | 9% | 3.5 | 44 | -1 ±2 | 477 | 1209 of 2839 |  |
| Candela | common | Science | 9% | 3.5 | 45 | -2 ±2 | 500 | 1219 of 2829 |  |
| Solfa | common | Food | 9% | 3.4 | 44 | -1 ±2 | 401 | 1150 of 2830 |  |
| Tourmaline | common | Food | 9% | 3.5 | 43 | +1 ±2 | 441 | 1215 of 2916 |  |
| Lazuline | rare | Energy | 9% | 3.5 | 43 | -6 ±2 | 1184 | 1804 of 3074 |  |
| Sirocco | common | Prestige | 9% | 3.4 | 53 | -5 ±2 | 543 | 936 of 2712 |  |
| Cindral | common | Prestige | 9% | 3.3 | 50 | -6 ±2 | 580 | 957 of 2758 |  |
| Rill | common | Prestige | 8% | 3.3 | 45 | -4 ±2 | 642 | 1052 of 2730 |  |
| Lumen | common | Prestige | 8% | 3.4 | 47 | -6 ±2 | 632 | 1023 of 2754 |  |
| Aubade | common | Science | 8% | 3.4 | 47 | -1 ±2 | 414 | 1162 of 2892 |  |
| Lorelei | common | Prestige | 7% | 3.4 | 46 | -5 ±2 | 623 | 964 of 2768 |  |
| Brimhold | common | Energy | 7% | 3.6 | 51 | -4 ±2 | 235 | 1034 of 2913 |  |
| Oriel | common | Energy | 7% | 3.7 | 46 | -4 ±2 | 345 | 1163 of 2900 |  |
| Kiln | common | Science | 7% | 3.6 | 49 | -2 ±2 | 226 | 1027 of 3028 |  |
| Ferrow | common | Science | 7% | 3.5 | 53 | -3 ±2 | 211 | 962 of 2966 |  |
| Embry | common | Prestige | 6% | 3.4 | 50 | -7 ±2 | 548 | 957 of 2761 |  |
| Fumara | common | Energy | 6% | 3.6 | 44 | -4 ±2 | 424 | 1145 of 2896 |  |
| Anthra | common | Energy | 6% | 3.7 | 45 | -4 ±2 | 334 | 1139 of 2875 |  |
| Varuna | common | Energy | 6% | 3.5 | 43 | -2 ±2 | 537 | 1201 of 2904 |  |
| Dawnmere | common | Energy | 6% | 3.7 | 47 | -3 ±2 | 500 | 1197 of 3039 |  |
| Ashlar | common | Science | 5% | 3.6 | 59 | -3 ±2 | 180 | 976 of 3076 |  |
| Pinea | common | Science | 5% | 3.7 | 53 | -4 ±2 | 231 | 1066 of 2961 |  |
| Gyre | common | Energy | 5% | 3.6 | 46 | -4 ±2 | 400 | 1095 of 2856 |  |
| Pelagia | common | Science | 4% | 3.6 | 50 | -2 ±2 | 255 | 1028 of 2944 |  |
| Marisol | common | Science | 4% | 3.7 | 50 | -1 ±2 | 312 | 1064 of 2891 |  |
| Corrin | common | Energy | 3% | 3.7 | 46 | -6 ±2 | 340 | 1071 of 2827 |  |
| Cenote | common | Science | 3% | 3.6 | 47 | -2 ±2 | 265 | 1079 of 3008 |  |
| Sunder | common | Energy | 3% | 3.7 | 42 | -2 ±2 | 331 | 1139 of 2888 |  |
| Hollin | common | Science | 3% | 3.7 | 52 | -1 ±2 | 263 | 1061 of 3049 |  |
| Lagune | common | Science | 2% | 3.7 | 51 | 0 ±2 | 290 | 1082 of 2965 |  |

How the numbers were reached:
- **Its holder at the end won:** of the games in which some system took the world and still held it in year 90, the share that this system won, with its average place and the average year it took the world. "Games behind it" counts those games; the other column also counts games in which it was given up again.
- **Allowing for who took it:** a strong system takes more and better worlds, so the plain number flatters some. This one takes everybody who ever took the world, kept or not, and holds them against all systems that took any world at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that those who took it won 5 games in a hundred more than such systems do. It cannot allow for everything: who can pay for a legendary world has saved more.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases, a little wider where several games share a map. With 142 worlds, about 7 fall outside their margin by luck. A world is marked "too few" below 60 games.

### How often each technology wins

From 5000 games, counted from run to run since rules number 9. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Technology | Belongs to | A system that learned it won | Allowing for who learned it | Among its first three | With two or more planets of its element | Learned in year | Systems that learned it | |
|---|---|---|---|---|---|---|---|---|
| Shatter | Ice | 31% | +7 ±1 | - | +3 ±1 (10592) | 43 | 11744 of 25000 |  |
| Tempered Ice | Ice | 29% | +6 ±1 | +6 ±2 (1171) | +2 ±1 (9217) | 40 | 10282 of 25000 |  |
| Chorus | Shadow | 28% | +2 ±1 | - | +2 ±1 (10982) | 46 | 11612 of 25000 |  |
| Resonance | Shadow | 27% | -1 ±1 | -2 ±5 (210) | -1 ±1 (5534) | 49 | 5668 of 25000 |  |
| Nightfall | Shadow | 26% | +1 ±1 | 0 ±3 (879) | 0 ±1 (9006) | 44 | 9906 of 25000 |  |
| Glacier Plates | Ice | 25% | +6 ±1 | +5 ±1 (2834) | +4 ±1 (9950) | 35 | 14730 of 25000 |  |
| Focus | Light | 25% | -1 ±1 | +1 ±3 (639) | 0 ±1 (10083) | 47 | 11248 of 25000 |  |
| First Light | Light | 25% | -1 ±1 | - | 0 ±1 (10133) | 46 | 10620 of 25000 |  |
| Ambush | fighting | 24% | +4 ±1 | - | - | 40 | 13194 of 25000 |  |
| Metropolis | Food | 23% | +2 ±1 | - | - | 46 | 17806 of 25000 |  |
| Great Lenses | Light | 23% | -2 ±1 | -3 ±3 (645) | -1 ±1 (7929) | 45 | 8565 of 25000 |  |
| Undertow | Water | 22% | -1 ±1 | 0 ±2 (1154) | 0 ±1 (9355) | 40 | 10376 of 25000 |  |
| Irrigation | Food | 22% | +1 ±1 | +3 ±1 (8264) | - | 19 | 15898 of 25000 |  |
| Applied Theory | Science | 21% | +1 ±1 | - | - | 26 | 21103 of 25000 |  |
| Settlers | Food | 21% | 0 ±1 | +1 ±1 (7347) | - | 25 | 17826 of 25000 |  |
| Siege Craft | fighting | 21% | -3 ±1 | -1 ±4 (414) | - | 49 | 3410 of 25000 |  |
| Deep Wells | Water | 21% | -1 ±1 | -2 ±3 (852) | 0 ±1 (9864) | 41 | 10402 of 25000 |  |
| Survey Corps | Science | 21% | 0 ±1 | 0 ±1 (7302) | - | 21 | 16961 of 25000 |  |
| Shared Archives | Science | 20% | 0 ±1 | +1 ±1 (8117) | - | 17 | 15167 of 25000 |  |
| Flashover | Fire | 20% | -1 ±1 | - | +1 ±1 (11572) | 32 | 21584 of 25000 |  |
| Slingshot | fighting | 20% | -2 ±2 | - | - | 59 | 1706 of 25000 |  |
| Flood | Water | 20% | -1 ±1 | - | 0 ±1 (12340) | 37 | 13717 of 25000 |  |
| Wildfire | Fire | 20% | -2 ±1 | -8 ±2 (962) | 0 ±1 (8167) | 40 | 9206 of 25000 |  |
| Shining Capital | none | 19% | 0 ±1 | +1 ±1 (9409) | - | 18 | 16727 of 25000 |  |
| Bulk Orders | Energy | 19% | -2 ±1 | -2 ±1 (8129) | - | 24 | 18840 of 25000 |  |
| Star Collectors | Energy | 19% | -2 ±1 | -2 ±1 (8196) | - | 21 | 16727 of 25000 |  |
| Arcologies | none | 19% | 0 ±1 | - | - | 31 | 17808 of 25000 |  |
| The Long Loan | Energy | 18% | -2 ±1 | - | - | 36 | 17259 of 25000 |  |
| Kindling | Fire | 18% | -3 ±1 | -6 ±2 (1326) | -1 ±1 (8555) | 37 | 10022 of 25000 |  |
| Star Drive | none | 17% | 0 ±1 | +2 ±1 (3135) | - | 29 | 9722 of 25000 |  |
| Terraforming | none | 17% | -2 ±1 | - | - | 24 | 9298 of 25000 |  |
| Heralds | Prestige | 17% | -3 ±1 | -6 ±1 (2968) | - | 38 | 15216 of 25000 |  |
| Famous Skies | Prestige | 16% | -2 ±1 | -8 ±3 (761) | - | 48 | 12939 of 25000 |  |
| Monuments | Prestige | 15% | -2 ±1 | - | - | 55 | 14846 of 25000 |  |
| Hardened Crust | fighting | 14% | -2 ±2 | -5 ±5 (286) | - | 39 | 1041 of 25000 |  |

How the numbers were reached:
- **A system that learned it won:** of all systems that learned the technology, the share that won their game. A technology nearly everybody learns has to come out near a fifth, and a late one comes out high, because systems that are ahead get further.
- **Allowing for who learned it:** reached the same way as for planets. The systems that learned it are held against all systems that learned any technology at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that they won 5 games in a hundred more than such systems do. It cannot allow for the choice itself: a player takes the one of three that suits it best.
- **Among its first three, and with two or more planets of its element:** the same number for only these systems, held against others like them (those learning one of their first three; those with as many planets of that element at that moment). In brackets how many systems that is.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 35 technologies, about 2 fall outside their margin by luck.

### How often each calling of the capital wins

From 5000 games, counted from run to run since rules number 9. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Calling | Systems that chose it | Raised to, on average | Raised to the top | It won | Allowing for who chose it | |
|---|---|---|---|---|---|---|
| Exchange | 10453 of 25000 | level 4.8 | 87% | 23% | +3 ±1 |  |
| Academy | 10168 of 25000 | level 4.5 | 66% | 18% | -2 ±1 |  |
| Granary | 4379 of 25000 | level 4.4 | 63% | 19% | -2 ±1 |  |
| Court | 0 of 25000 | - | - | - | - | nobody chose it |
| War Council | 0 of 25000 | - | - | - | - | nobody chose it |
| Citadel | 0 of 25000 | - | - | - | - | nobody chose it |

How the numbers were reached:
- **Raised to:** the level at the end, from 1 to 5. **Allowing for who chose it:** the systems that chose it are held against all systems that chose any calling at a like moment (same part of the game, same place in Strength, first, second or further back in Prestige), as for planets.
- This table shows only what the players chose. The computer players of Tough and Fierce choose among the three that bring Energy, Food and Science, whichever they earn least of; so it cannot say whether one calling is better than another. The fair test can.

**The fair test of the callings.** 200 maps, each played six times, counted from run to run since rules number 9: the same game up to year 22, where the first player is dealt another calling each time and plays on as it otherwise would. These games are in no other table.

| Calling dealt to the first player | It won | Against the average of the six | Raised to, on average | Raised to the top | Games |
|---|---|---|---|---|---|
| Exchange, dealt | 18.0% ±5.3 | +1.2 ±4.3 | level 4.9 | 90% | 200 |
| Court, dealt | 17.5% ±5.3 | +0.7 ±3.6 | level 4.3 | 45% | 200 |
| War Council, dealt | 17.5% ±5.3 | +0.7 ±3.8 | level 4.2 | 45% | 200 |
| Citadel, dealt | 17.0% ±5.2 | +0.2 ±3.8 | level 3.9 | 41% | 200 |
| Granary, dealt | 16.5% ±5.2 | -0.3 ±4.0 | level 4.2 | 50% | 200 |
| Academy, dealt | 14.5% ±4.9 | -2.3 ±3.8 | level 4.1 | 46% | 200 |

| The Granary against | Points of winning | More than chance |
|---|---|---|
| Exchange, on the same maps | -1.5 ±6.4 | no |
| Academy, on the same maps | +2.0 ±6.2 | no |
| Court, on the same maps | -1.0 ±5.6 | no |
| War Council, on the same maps | -1.0 ±6.1 | no |
| Citadel, on the same maps | -0.5 ±6.1 | no |

It says what a calling is worth to this computer player, which raises it and builds around it by its own rules; the margins (±) are where chance alone falls in 95 of 100 cases.

### How often each set bonus wins

From 5000 games, rules number 9. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even. Each cell: how often such a system won, then how much more often than systems holding as many planets, then how many systems that was.

| In year 30 | Without it | The bonus of two | Of four | Of six |
|---|---|---|---|---|
| Fire | 22% (+3 ±1, 13123) | 18% (-3 ±1, 10076) | 15% (-6 ±2, 1742) | 17% (-6 ±11, 59) |
| Ice | 14% (-5 ±1, 13310) | 24% (+3 ±1, 10126) | 45% (+23 ±2, 1520) | 64% (+41 ±12, 44) |
| Water | 19% (0 ±1, 12180) | 21% (0 ±1, 10919) | 22% (+1 ±2, 1852) | 33% (+10 ±12, 49) |
| Light | 20% (+1 ±1, 13644) | 19% (-2 ±1, 9948) | 25% (+3 ±2, 1382) | 42% (+19 ±16, 26, too few) |
| Shadow | 18% (-1 ±1, 13502) | 21% (0 ±1, 9930) | 28% (+6 ±2, 1538) | 37% (+14 ±15, 30) |
| Energy | 22% (+3 ±1, 12113) | 19% (-2 ±1, 10760) | 18% (-4 ±2, 2049) | 23% (0 ±9, 78) |
| Food | 16% (-3 ±1, 12513) | 22% (+2 ±1, 10924) | 38% (+16 ±2, 1546) | 47% (+24 ±20, 17, too few) |
| Science | 17% (-2 ±1, 12780) | 23% (+2 ±1, 10697) | 25% (+4 ±2, 1493) | 23% (+1 ±15, 30) |
| Prestige | 22% (+3 ±1, 17835) | 15% (-6 ±1, 6776) | 7% (-16 ±4, 388) | 0% (-23 ±83, 1, too few) |

| In year 60 | Without it | The bonus of two | Of four | Of six |
|---|---|---|---|---|
| Fire | 22% (+2 ±1, 9982) | 19% (-1 ±1, 10999) | 17% (-3 ±1, 3701) | 19% (-2 ±4, 318) |
| Ice | 14% (-6 ±1, 9827) | 17% (-3 ±1, 10456) | 37% (+17 ±1, 4223) | 52% (+32 ±4, 494) |
| Water | 20% (0 ±1, 8404) | 19% (-1 ±1, 13142) | 22% (+2 ±1, 3209) | 31% (+10 ±5, 245) |
| Light | 21% (+1 ±1, 9098) | 18% (-2 ±1, 11517) | 21% (+1 ±1, 4178) | 27% (+6 ±6, 207) |
| Shadow | 18% (-2 ±1, 9850) | 19% (-1 ±1, 10685) | 26% (+6 ±1, 4313) | 41% (+21 ±6, 152) |
| Energy | 22% (+3 ±1, 10481) | 19% (-2 ±1, 11513) | 18% (-3 ±1, 2863) | 15% (-5 ±7, 143) |
| Food | 16% (-4 ±1, 11539) | 18% (-2 ±1, 8477) | 32% (+11 ±1, 4804) | 41% (+20 ±6, 180) |
| Science | 18% (-2 ±1, 12479) | 22% (+2 ±1, 10591) | 23% (+3 ±2, 1858) | 29% (+9 ±9, 72) |
| Prestige | 23% (+3 ±1, 11571) | 19% (-1 ±1, 10307) | 12% (-9 ±1, 2970) | 14% (-7 ±6, 152) |

How the numbers were reached:
- **Which bonus:** the highest one a system had at the start of that year, as the game counts it, with every planet awake. A system with the bonus of six is not counted again under four or two, so a column shows what stopping there goes with.
- **More often than systems holding as many planets:** a system that is ahead holds more planets and so reaches more bonuses, which flatters the plain number. This one holds each system against all systems with the same number of planets in that year: +5 means 5 games in a hundred more than those. It cannot allow for everything: who reaches six of a kind has often chosen its worlds well in other ways too.
- **Elements carry resources:** the worlds of an element do not earn all resources equally often, so an element's numbers are partly those of its resources. Most often: Fire with Energy (14 worlds) and least with Science (5), Ice with Science (11 worlds) and least with Food (6), Water with Food (15 worlds) and least with Prestige (8), Light with Prestige (13 worlds) and least with Energy (6), Shadow with Science (12 worlds) and least with Food (6).
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 54 cells in a table, about 3 fall outside their margin by luck.
