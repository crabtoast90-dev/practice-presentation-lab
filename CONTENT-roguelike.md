# Everything in the three-act roguelike
Written from the game's own words by `tools/roguelike/content.mjs`. Attacks marked + are found on the way; the others are what a hero starts with. A mastered attack (rank 4) gains the second effect.

## Heroes and attacks

**Aldric. Steady blows. Easy. Payback:** Damage his guards stop is stored in his shield. His next heavy attack lets it all out with the last blow.
- Twin Cut (quick). Two steady cuts. *Mastered: The second cut strikes again*
- Shieldsplitter (heavy). Cuts through armour. *Mastered: Half the damage also hits every other enemy*
- Shield Bash (special). Land it all: they lose their next turn. *Mastered: The next blow on the party is blocked too*
- Ringing Blow + (quick). A perfect press breaks armour: they take 25% more all fight. *Mastered: His shield stores 60 Payback too*
- Long March + (heavy). Six even blows, each stronger than the last. *Mastered: The last blow strikes twice more*
- Bulwark Blow + (heavy). Land it all: the next blow on the party is blocked. *Mastered: Blocks the next two blows*
- Banner Call + (special). Land it all: everyone gains 1 Focus. *Mastered: Everyone gains 2 Focus instead of 1*
- Thunderclap + (special). Hits every enemy. Land it all: their next turns come later. *Mastered: Goes through armour*
- Answering Cut + (quick). Land it all: his shield stores 70 Payback. *Mastered: His shield stores 140 Payback instead*
- Kingfall + (heavy). Every time you land it all, it hits 30% harder for the rest of the fight. *Mastered: It grows by 50% each time instead*
- The Old King + (heavy). Up to 70% stronger, the healthier he is. *Mastered: Up to 120% stronger instead*
- Royal Decree + (special). Hits every enemy. Land it all: breaks the armour of all of them. *Mastered: Everyone gains 1 Focus too*
- Falling Swords + (heavy). A sword from the sky for every enemy. *Mastered: A perfect press breaks armour*

**Wren. Fast strings. Hard. Streak:** Every press she lands in a row makes the next hit 2.5% harder, up to 20 presses, from turn to turn. A miss or an unguarded blow halves it.
- Twin Fangs (quick). Two fast stabs. *Mastered: A perfect press is a critical hit: double damage*
- Flurry (heavy). Cuts through armour. *Mastered: Her next turn comes twice as soon*
- Fan of Knives (special). Hits every enemy. *Mastered: Double damage to enemies under half health*
- Needle + (quick). A perfect press is a critical hit: double damage. *Mastered: A perfect press does triple damage*
- Splinter Dance + (heavy). Land it all: half the damage also hits every other enemy. *Mastered: Three quarters of the damage hits every other enemy*
- Cutthroat + (special). Double damage to an enemy under half health. *Mastered: If it kills, she acts again at once (once a turn)*
- Shadowstep + (special). Land it all: she acts again at once (once a turn). *Mastered: The last cut strikes again*
- Silent Cut + (quick). Land it all: her next turn comes twice as soon. *Mastered: The next blow on the party is blocked*
- Bounty Cut + (special). If it kills: gain 15 gold and she gets 2 Focus back. *Mastered: A kill pays 25 gold*
- Blade Storm + (heavy). Land it all: the last cut strikes three more times. *Mastered: The last cut strikes six more times*
- Butterfly + (quick). Land it all: 4 more on her streak. *Mastered: 8 more on her streak instead*
- Thousand Petals + (special). Land it all: every perfect press strikes once more. *Mastered: Every perfect press strikes twice more*
- Ricochet + (special). Every press bounces on to another enemy. *Mastered: It bounces on to two enemies*

**Odile. Late blows. Medium. Embers:** Every late press she lands leaves an ember, up to 4. Her next heavy or special burns them all: 20% stronger for each.
- Ember (quick). A spark, then a late one. *Mastered: Each perfect press sets them on fire*
- Meteor (heavy). Burns through armour. *Mastered: Half the damage also hits every other enemy*
- Hearthlight (special). Heals the whole party. *Mastered: Everyone gains 1 Focus too*
- Spark + (quick). Each perfect press sets them on fire. *Mastered: The fire burns twice as hot*
- Soul Flare + (heavy). Each perfect press gives back 1 Focus. *Mastered: The last flame strikes again*
- Ember Rain + (special). Fire on every enemy. *Mastered: Each perfect press sets them all on fire*
- Kindle + (special). Land it all: they burn hard on their next 3 turns. *Mastered: Half the damage also hits every other enemy*
- Frostfall + (special). Land it all: they freeze and lose their next turn. *Mastered: A perfect press breaks armour*
- Candle Flick + (quick). Each late press leaves two embers. *Mastered: Each late press leaves three embers*
- Twin Suns + (heavy). Embers count double for it. *Mastered: Embers count triple for it*
- Dragon Breath + (heavy). Hits every enemy, 60% harder if they are on fire. *Mastered: Sets them all on fire on every perfect press*
- Black Sun + (special). One blow, very late. A perfect press does double damage. *Mastered: Half the damage also hits every other enemy*
- Chain Lightning + (special). Land it all: lightning jumps four times between enemies. *Mastered: It jumps three more times*

**Fenn. Hold and let go. Medium. Marked prey:** Every perfect press marks the target, up to 6 marks. Everyone hits it 8% harder for each. When it dies, half the marks jump to another.
- Loose (quick). Draw, then let go. Twice. *Mastered: The second arrow strikes again*
- Piercing Shot (heavy). Goes through armour. *Mastered: The arrow flies on: half the damage to every other enemy*
- Volley (special). Arrows on every enemy. *Mastered: A perfect release leaves one more mark on each*
- Pinning Shot + (quick). A perfect release leaves two more marks. *Mastered: His next turn comes twice as soon*
- Wolf at the Throat + (heavy). 15% stronger for every mark on them. *Mastered: 25% stronger for every mark instead*
- Black Rain + (heavy). A storm of arrows on every enemy. *Mastered: Their next turns come later*
- Snare Shot + (special). Land it all: they lose their next turn. *Mastered: A perfect release breaks armour*
- Howl + (special). Land it all: everyone’s next attack hits 40% harder. *Mastered: Everyone gains 1 Focus too*
- Mercy Arrow + (special). Double damage to an enemy under half health. *Mastered: If it kills, he acts again at once (once a turn)*
- Running Shot + (quick). If it kills, he acts again at once (once a turn). *Mastered: Double damage to an enemy under half health*
- Spirit Stag + (special). Land it all: everyone gets back 5 health for each mark on them. *Mastered: 8 health for each mark instead*
- Falcon Dive + (quick). Land it all: the falcon strikes the weakest other enemy just as hard. *Mastered: A perfect release leaves one more mark*
- Hunting Flock + (heavy). Land it all: one more arrow for each mark on them. *Mastered: Those arrows hit half again as hard*

**Bram. Paired blows. Medium. Blood oath:** The more he is hurt, the harder he hits: up to 50% more. What would give him Focus heals him instead.
- Hammer Beat (quick). Two blows, close together. *Mastered: A perfect press breaks armour*
- Judgement (heavy). Crushes through armour. *Mastered: Land it all: they lose their next turn*
- Groundbreaker (special). Hits every enemy. *Mastered: Their next turns come later*
- Blood Price + (heavy). Heals him for a tenth of the damage it does. *Mastered: Heals him for a fifth of the damage instead*
- Brand + (quick). Each perfect press sets them on fire. *Mastered: The fire burns twice as hot*
- Martyr’s Gift + (special). Land it all: heals the others for twice what it cost him. *Mastered: The next blow on the party is blocked*
- Last Stand + (heavy). Double damage while he is under half health. *Mastered: Triple damage under half health instead*
- Tempering Blow + (quick). Every time you land it all, it hits 25% harder for the rest of the fight. *Mastered: It grows by 40% each time instead*
- Shatter + (special). A perfect press breaks armour: they take 25% more all fight. *Mastered: Half the damage also hits every other enemy*
- Falling Star + (heavy). Three heartbeats, each stronger than the last. *Mastered: The last star falls twice more*
- Giant’s Fist + (heavy). Each press also takes 2% of their full health. *Mastered: Each press takes 4% instead*
- Lion’s Roar + (quick). Land it all: everyone’s next attack hits 20% harder. *Mastered: Everyone’s next attack hits 35% harder instead*
- Red Tide + (heavy). Hits every enemy, and heals him for a twentieth of the damage. *Mastered: Heals him for a tenth instead*

**Isolde. Slow threes. Easy. Blessing:** Every perfect press makes the next attack 11% stronger, whoever makes it, up to 60%.
- Chime (quick). Each press also heals the weakest hero. *Mastered: That healing is twice as strong*
- Sun Lance (heavy). Burns through armour. *Mastered: Land it all: they burn hard on their next 3 turns*
- Hymn (special). Heals the whole party. *Mastered: Everyone’s next attack hits 25% harder*
- Three Bells + (special). Light on every enemy. *Mastered: A perfect press breaks armour*
- Verdict + (heavy). Two waltzes of light on every enemy. *Mastered: Heals everyone for a twentieth of the damage*
- Grace Note + (quick). Land it all: a random friend gains 1 Focus. *Mastered: The friend gains 2 Focus instead*
- Aegis + (special). Heals a little. Land it all: the next two blows are blocked. *Mastered: Blocks the next four blows*
- Dawnsong + (special). The blessing it leaves is twice as strong. *Mastered: The blessing is three times as strong instead*
- Long Psalm + (heavy). Six blows of light, each stronger than the last. *Mastered: Land it all: they lose their next turn*
- Mercy + (heavy). Heals everyone for a tenth of the damage it does. *Mastered: Heals everyone for a fifth of the damage instead*
- The Tall Angel + (special). Heals the whole party. Land it all: a fallen hero stands up with a quarter of their health. *Mastered: They stand up with half their health instead*
- Constellation + (heavy). Every perfect press makes the last blow 35% harder. *Mastered: Every perfect press makes it 60% harder*
- The Choir + (heavy). Land it all: every friend joins in with a quick attack. *Mastered: Every friend strikes twice*

## Relics
Whetstone: Perfect presses hit 30% harder. Ember Coal: Each hero’s first full attack in a fight sets its target on fire. Iron Thimble: Ordinary guards give 1 Focus too, not only perfect ones. Duelist’s Bell: Counter-attacks hit 80% harder. Red Thread: Every kill heals the party by 6. Full Purse: Fights pay twice as much gold. Quicksilver Vial: Everyone starts each fight with 2 more Focus. Marching Drum: Attacks and finishers of five presses or more hit 40% harder. Warden’s Key: Stunned enemies take double damage. Phoenix Feather: Once in this run, a hero who would fall stands up with 30% health. Steady Gloves: Every press window is a fifth wider. Clear Lens: The perfect moment is half as long again. Cracked Hourglass: Once in every fight, a missed press does not end the attack. Golden Apple: Everyone has 20% more health. Pilgrim’s Lantern: Everyone gets back 8% health after a fight. Pocket Anvil: Training at a campfire raises an attack two ranks. Mirror Shard: Guard every blow of a string perfectly: the enemy loses its next turn. Wolf Fang: Enemies under a third of their health take 40% more. Tinderbox: Fire hurts three times as much. Prayer Beads: All healing in a fight is 40% stronger. Giant’s Tooth: Each hero’s first attack in a fight hits 50% harder. Spiked Buckler: Every guarded blow hurts the attacker by 22. Drill Book: Attacks rank up after half as many full landings. Merchant’s Ring: Everything in a shop costs a third less. Loaded Dice: Chests and teachers show one more choice. Deep Satchel: Carry two more supplies. Every fight you win finds one. Swift Boots: Your party acts first in every fight. Bag of Salt: Quick attacks hit 35% harder. Broken Pike: Attacks that hit every enemy are 25% stronger. Serpent Scale: The first blow on each hero in a fight is blocked. War Horn: Everyone starts a boss fight with the finisher bar 2 steps fuller. Domino Stone: When an attack on one enemy kills it, the damage left over hits another. Echo Shell: Quick attacks with every press perfect happen again at half strength. Thunder Drum: Every fifth attack your party lands in full calls lightning on every enemy. Red Candle: Fire on an enemy never goes out. Splitting Wedge: Heavy attacks landed in full break armour. The enemy takes 25% more damage from then on. Miser’s Coin: All attacks hit 1% harder for every 10 gold you carry, up to 30%. Bloody Bandage: A hero under half health hits 40% harder. Falling Anvil: An attack that stuns an enemy also hurts it for 110, more in later acts. Master’s Medal: Mastered attacks hit 25% harder. Unbroken Chain: Every attack in a row your party lands in full adds 5% damage, up to 50%. A broken attack starts it over. Long Fuse: When a burning enemy dies, its fire jumps to every other enemy. Fencer’s Pin: After a perfect guard, that hero’s next attack hits 40% harder. Third Bell: Every third quick attack a hero lands in full hits three times as hard. Dented Crest (Aldric): Aldric’s shield stores twice the Payback. Sworn Gauntlet (Aldric): Specials let Payback out too. Red Ribbon (Wren): Wren starts each fight with a streak of 6. Quick Fingers (Wren): A miss or a blow costs Wren only 2 of her streak. Box of Wicks (Odile): Odile can hold 8 embers. Coal Heart (Odile): Odile starts each fight with 3 embers. Bone Whistle (Fenn): When marked prey dies, all its marks jump to the next. Notched Bow (Fenn): Everyone hits marked prey 16% harder for each mark, not 8%. Old Chalice (Bram): Bram’s full landings heal him three times as much. Martyr’s Nail (Bram): Wounds make Bram stronger still: up to 110% instead of 50%. Choir Book (Isolde): A blessing reaches the next two attacks. Sun Pin (Isolde): Isolde’s blessings are twice as strong. Banner Pole (Aldric): When Aldric guards a blow perfectly, his friends gain 1 Focus too. Iron Memory (Aldric): Half of the Payback he lets out stays in his shield. Second Dagger (Wren): With a streak of 10 or more, Wren’s quick attacks landed in full strike twice more. Dancer’s Bells (Wren): Wren’s perfect presses count twice for her streak. Salamander (Odile): Embers Odile spends also set her targets on fire. Ash Jar (Odile): Half of the embers she spends come straight back. Eagle Feather (Fenn): Fenn’s quick attacks mark twice as fast. Blood Trail (Fenn): When marked prey dies, everyone gets back 4 health for each mark. Red Ledger (Bram): Bram’s attacks cost him half as much health. Thorned Plate (Bram): Damage Bram takes hits the attacker back four times as hard. Warm Hands (Isolde): Whoever lands a blessed attack in full gets back 14 health. Overfull Cup (Isolde): Healing nobody needs strikes a random enemy instead, three times as hard. Conductor’s Baton: The last press of every attack hits twice as hard. Round Table: When a hero lands a heavy attack in full, a friend joins in with a quick attack. Hollow Crown: Heavy attacks cost 1 less Focus. Bram’s cost a third less health. The Fifth Ring: Every hero carries one more attack into a fight. Warden’s Crown: Everyone starts each fight with 3 more Focus, and every kill gives everyone 1. Giant’s Heart: Everyone has 30% more health and hits 12% harder. Storm Bottle: Every heavy attack landed in full calls lightning on every enemy. Broken Clock: Attacks landed in full bring that hero’s next turn a quarter sooner. Twin Moon Charm: Each hero’s first full attack in a fight happens again at half strength. Red Harvest: Every kill gives everyone 1 Focus and 8 health. Burnt Halo: Attacks hit 10% harder, and any attack landed in full sets what it hits on fire. Glass Needle: All attacks hit 45% harder, but every press window is a quarter tighter. Razor Ring: Perfect presses hit twice as hard, but every press window is a fifth tighter.

## Supplies, used once, three carried
Red Draught: Heals everyone by 30% of their health. Bright Salts: Everyone gains 2 Focus. Fire Pot: Hurts every enemy and sets them on fire, more in later acts. Smoke Pellet: The next two blows on the party are blocked. Blade Oil: This hero’s next attack hits 70% harder. Hand Gong: Every enemy that is winding up loses its turn. If none is, the next one to act does. Swift Feather: This hero acts again right after this turn. Lucky Chalk: This hero’s next attack: every press that lands counts as perfect. Echo Bell: This hero’s next attack, landed in full, happens again at half strength. Acid Flask: Breaks every enemy’s armour. They all take 25% more damage for the rest of the fight. War Paint: Everyone’s next attack hits 40% harder. Storm Jar: Lightning strikes every enemy for 170, more in later acts. Rally Flag: Your friends take their turns right after this hero. Alone, this hero acts again instead. Old Manual: This hero’s next attack, landed in full, counts as three toward its rank. Phoenix Ash: A fallen hero stands up with half health. If none has fallen, heals the weakest.

## Gifts that last three fights
Steady Breath: Every press window is 20% wider. Lucky Streak: Fights pay twice as much gold. Sworn Strength: All attacks hit 25% harder. Sworn Shield: The first blow on each hero in a fight is blocked. Full Belly: Everyone gets back 12% health after a fight. Moonlit: Everyone starts with 2 more Focus. Borrowed Steel: Quick attacks hit 50% harder.

## Events
The old swordmaster, The blood shrine, The robbed trader, The empty drill yard, The singing blade, The travelling players, The strength bell, The man with one card, The deep well, The smith with no village, The hot spring, The old battlefield, The field healer, Another party, Smoke over the hill, The two statues, The hungry fox, Tea under the maple, The dice tent, The kiln on the hill, The oath stones, The tired messenger, The cook at the crossroads, The overturned wagon, The kite fighters, The moon in the lake, The bone pedlar, The nest of swords, The toll bridge, The mushroom ring, The drowned chapel, The witch’s washing line, The ferryman’s game, Lights between the trees, The tall mirror, The burnt library, The Queen’s deserter, The fountain of embers, The Queen’s armoury, The open cells, The clock that waits, The empty choir, The small throne, The last dance.

## Enemies with a rule of their own
Big Bell Brother: When one brother falls, the other goes mad. The War Drummer: Each drum roll is one blow longer than the last, up to seven. The Old Snapper: Its shell turns light blows, except while it winds up. The Bone Shepherd: He calls his fallen back into the fight, one by one. The Royal Clockmaker: He turns faster after every move. The Hollow King: He answers with the rhythm of the last attack you used.
