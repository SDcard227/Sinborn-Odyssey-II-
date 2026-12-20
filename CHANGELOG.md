---
tags: [sinborn-dev]
---

# Sinborn Odyssey 2 — Changelog

> Format: see [[Changelog Template]]. Newest at top.

## v2.0.0-beta.5.14 , Dead Weight (December 2026)

> Heavy things finally weigh what they should, a night's sleep costs food and water, and every scroll comes back open. Also fixes rubber-banding on servers. No new mods.


### ⚖️ Weight
- **Heavy things are heavy.** Stone, ore, metal, logs and dirt now weigh by what they're made of. A stack of cobblestone weighs 32 pounds, not 6, and a block of iron is no longer lighter than one ingot. Many crates and sacks of food got heavier too: a stack of carrot crates weighs 96 pounds. Hauling bulk eats into your stamina, while your everyday kit feels about the same.
- Coins are lighter, and bottled drinks weigh the same as a potion.

### 😴 Sleep
- **A full night's sleep costs food and water.** You wake up 5 drumsticks and 3 water droplets down, with your saturation gone. It never takes your last drumstick or droplet. Sleep was always meant to cost food, but the pack's faster nights skipped the charge.
- **Your arm no longer swings while you sleep.** In bed, your own arm kept swinging at the edge of the screen.

### 📜 Scrolls
- **Every scroll comes back open after research,** yours to keep. To pass one on, the open scroll and one paper make a sealed copy, and the open scroll isn't used up. Until now, 60 of them came back sealed, all Tier II and up. Scrolls you researched before this update stay sealed, but a friend can still research them.
- **Hands-On station books hide recipes you haven't researched yet.** They show up once you unlock their scroll.

### 🧭 Moved to the right scroll
- **Tainted Pumpkins and Tainted Carved Pumpkins moved to On Command and Ruin,** with the rest of the Wither Storm items. The Agronomist Path was unlocking them early.
- **The Formidi-Blade also needs On Command and Ruin and The Master Arsenal: Blades,** like the Command Block Sword it's made from.
- **Deck the Fir baubles moved to Glassworking.** They're a glass pane, dye and a gold nugget, so now they need Glassworking and Foundations of the Forge. The tree and the Star Topper don't change.
- **Myalite blocks also need The End Passage.** Myalite only turns up in the End. They still need their building scroll too.
- **Soul Beads also need On Infernal Passage.** They drop from Wraiths, which only live in the Nether.
- The Cherry Rose Jar and Hairstreak Jar moved to The Curator's Vitrine, with the other butterfly jars.
- Disc Fragment 5 moved to The Record Press, with Music Disc 5. It used to unlock a scroll later than the disc it makes.
- Quest book "Opens" lines updated for the scrolls that changed.

### 📮 Mail
- **Refurbished Furniture's mailboxes and Post Box can't be built anymore.** The pack has plenty of other ways to send things, from Messenger Crows to Create's postboxes. Mailboxes you already have still work.

### 🎮 Controls
- **Chromeware's cyberware menu opens with Home now, not B.** B also opens your backpack. If you already play, the pack moves it once, unless you changed that key yourself or put something else on Home.

### 🖥️ Servers
- **Rubber-banding fix, server only.** Mobs frozen at the edge of your view made the Wither Storm mod flood players with updates, so the server's replies reached you up to two minutes late: you snapped back when you walked, and chests and clicks did nothing. SIN.SMP has run the fix since 16 Dec. Now it's in the server pack too.

**Updating:** CurseForge app → Sinborn Odyssey 2 → v2.0.0-beta.5.14. Works on your 5.9 to 5.13 worlds. On SIN.SMP, update before you join.


## v2.0.0-beta.5.13 , Flesh and Brass (December 2026)

> Chrome comes to the pack, the guillotine means business, and your home gets furniture and a Christmas tree. Six mods added, eight updated.


### 🦾 Create: Chromeware
- **Implants and cyber limbs for Create.** Mantis blades, gorilla arms, Sandevistans, cyberdecks, chrome arms and legs and more. Ripperdoc villagers trade them.
- **Dismemberment is on.** A fight can cost you an arm or a leg. Lost limbs only grow back under Regeneration, or when you die. Chrome limbs stay with you through death.
- **Scrolls only lock crafting.** Anyone can have chrome put in, use it, trade for it or find it.
- **Less gore on players.** No more blood painted on your skin, and a lost limb bursts once instead of spraying for five seconds.
- **Chrome gets dirty too,** the same as skin does.

### 🧑‍🔬 Chrome crafting, split by skill
- **Engineers:** limbs, arms and plating need **Kinetic Engineering**. Cyberdecks, optics, shards, Sandevistans and quickhacks also need **Redstone Principles**.
- **New scroll: Pharmacopoeia,** for the meds: immunosuppressants, syringes, the biomonitor and the rest. Needs Alchemy, The Apothecary's Tonic and Field Medicine. Find it in village temples and chemist houses, and in the apothecarist's mangrove hut.
- **Injectors take both skills:** Kinetic Engineering and Pharmacopoeia.
- **New scroll: Flesh and Brass,** for the true body pieces: Second Heart, Blood Pump, Surgery Chair and Body Pod. Needs Kinetic Engineering, Carnal Anatomy and The Apothecary's Tonic. Found in Dwarven ruins and legendary Create vaults.
- **Chrome made in Create machines takes one extra part:** a Kinetic Frame, a Feedback Circuit or a Blood Pump, and those are crafted with the matching scroll.
- Chrome made from Nether, End or deep dark materials also needs that place's scroll, like all other gear.
- Two new quests, Flesh and Brass in The Machine Age and Pharmacopoeia in The Apothecary. The pack has 172 scrolls now.
- **Keeper of All Knowledge** and **The Five Vessels Apocrypha** now also need Flesh and Brass and Pharmacopoeia.

### ⚔️ Cuffs and the guillotine
- **Cuffs only go on a player under 30% health,** and only a cuffed player can be chained up. This is on for SIN.SMP and new worlds. On your own older world, set `Require Low Health To Restrain` and `Only Restrained Players Can Be Restrained` to `true` in the world's `serverconfig/cuffed-server.toml`.
- **The guillotine is an execution.** It takes every heart, so the player stays out until someone brings them back. Their dropped head is the only way: place it and use a Revive Crystal on it. That head never despawns and can't burn or blow up.
- **The guillotine works on whoever is locked in the pillory under it, and a pillory won't take anyone in handcuffs.** Use leg cuffs or a head restraint instead.
- **Cuffed players can't use their implants.** Handcuffs block implant abilities. Leg cuffs and the pillory block implant jumps.
- **Revive Crystals only work on someone who is out of hearts,** so nobody can be pulled to a head while they're still alive.
- **Losing your torso to chrome no longer drops a player head.**

### 🔨 The mace
- **Craft it with an iron block, string and a blaze rod** in one column. It's on **The Master Arsenal: Polearms**.
- **Its enchants are at the enchanting table,** with Chromeware's two:
- Density I to V: obsidian, anvil, ancient debris, 2 netherite scrap, netherite ingot.
- Breach I to IV: 3 blaze powder, blaze rod, echo shard, end rod.
- Wind Burst I to III: piston, 2 phantom membranes, shulker shell.
- Electric I to II: lightning rod, 2 ender pearls.
- Venomous I to II: fermented spider eye, 2 pufferfish.
- Electric and Venomous come from Chromeware, so they also need **Flesh and Brass**.

### 🪑 Furniture
- **MrCrayfish's Refurbished Furniture.** Hundreds of pieces, kitchens that cook, and electricity to run them. You build them at its Workbench, which needs **The Homestead's Comfort** and **Redstone Principles**. The generators, recycle bin and TV remote need Redstone Principles too.
- **Hands-On Furniture.** Put things on the shelves by hand, anywhere on the shelf, turned and sized how you like.

### 🎄 Deck the Fir
- **A Christmas tree you decorate with your own things.** Hang items on its branches and it sways, glows and chimes. It's on **The Homestead's Comfort**. The Star Topper also needs **On Infernal Passage**, the baubles **Foundations of the Forge**.
- **Bags, boxes and pouches can't hang on it.** Nothing that holds other items, so the tree is no secret chest.

### 🚶 Looks
- **Fresh Animations: Player Extension is on by default.** Walking, running and swimming use Fresh Animations' moves now. Turn it off and it stays off.
- **Arrow In The Knee:** arrows stay stuck in the mobs and animals you shoot, not just in players.
- **Glowing Eyes show on the moving faces now,** and keep your picture when you die.

### 🔧 Fixes
- **Players and mobs no longer turn invisible on carpet or wool.** Sculk Sickness did that to everyone. Now it only happens while you're deep in the sickness.
- **Dirt, snow and wet marks on your skin no longer flicker,** and no dirt gets drawn where a lost limb used to be.
- The over-the-shoulder camera hides you less in low rooms.

### ⬆️ Mod updates
- **History Stages 6.2.0 → 6.3.0.** The game and the server must both have it, so everyone has to update to join.
- **MCA Reborn 7.7.3 → 7.7.5:** the village Blueprint's Refresh button no longer deletes buildings.
- **Spider Overhaul 0.1.0 → 0.1.1:** fixes a crash from being webbed.
- **Sophisticated Backpacks 3.26.26 → 3.26.27:** the backpack key places a backpack with a sleeping bag on more surfaces.
- **Hands-On Let's Do 1.3.1 → 1.3.2 and Hands-On Delight 1.8.1 → 1.9.0:** the tea kettle and brewing cauldron take cups, not only glass bottles, and the recipe book stays on the dish you clicked.
- **Diegesis beta.23 → beta.27:** a flint and steel in your hand no longer goes into a station as an ingredient, and a blocked click no longer takes your camera.
- ImmediatelyFast 1.5.5 → 1.5.6, small fixes.

**Updating:** CurseForge app → Sinborn Odyssey 2 → v2.0.0-beta.5.13. Works on your 5.9 to 5.12 worlds. On SIN.SMP, update before you join: a 5.12 game can't join anymore.


## v2.0.0-beta.5.12 , Old Magic (December 2026)

> Cataclysm magic is back, players have faces, and the scrolls and quest book got a big tidy. Five mods added, 28 updated.


### 🔮 Cataclysm magic is back
- **All 68 Cataclysm spells, with their armor and weapons.** They had to leave in 5.9.
- **The Technomancy School scroll is back in chests,** with its two quests.

### 🙂 Faces
- **Your eyes move and blink now.** It works on Steve, Alex and any skin made for Just Expressions. Other skins look the same as before. In a new world, press **Vanilla** on the start screen to get one.
- **Fresh Animations, Just Expressions and Ender Eyes turn themselves on** the first time you start. Turn one off and it stays off.

### 📜 Scrolls and quests
- **110 items moved to the scroll they belong on.** Mail and packages went from Kinetic Engineering to The Wayhouse Logistics. If you already read Kinetic Engineering, you get The Wayhouse Logistics free.
- **Early scrolls show up in more chests.**
- **75 quests now say which scroll they need,** and there are five new quests.
- **The same ingredient from two mods works in the same recipes.** We matched up 166 of them.

### 🤖 Dwarven ruins
- **Soul gems, weapon poisons and lockpicks.** Some chests in the ruins are locked now. Two iron nuggets make a lockpick.

### 💧 Water and heat
- **Waterskins are back in the starter kit.** Right-click drinks. Sneak and right-click pours it over you.
- **River water in a waterskin is dirty now.** Boil it in a furnace or on a campfire first.
- **Overheating makes you thirsty,** up to twice as fast.

### 🏘️ Start and skills
- **More places to wake up:** Savanna, Jungle, Swamp and Beach, plus four hard starts (Desert, Mesa, Taiga, Snow). Random still picks somewhere mild.
- **Combat points come slower.** Your first takes about six kills, not one. Points you already have are counted again, and the skills you bought stay yours.

### 🔧 Fixes
- **The time of day no longer jumps at random.**
- **Single player shows the short list of start places now,** and you stay where you picked.
- Dirt no longer floats off your hands, and snow no longer floats over tents.
- The item list is wider.

**Updating:** CurseForge app → Sinborn Odyssey 2 → v2.0.0-beta.5.12. Works on your 5.9, 5.10 and 5.11 worlds. On SIN.SMP, update before you join.


## v2.0.0-beta.5.11 , Fair Weather (December 2026)

> The temperature finally makes sense, you start somewhere livable, and there are two new skill trees. One mod added (Default Skill Trees), one updated (Cold Sweat).


### 🌡️ Temperature that makes sense
- **Campfires, fire, lava, magma and ice change the temperature around you again.** Our own settings had switched them off.
- **Standing near water no longer swings the temperature at random**, and swimming cools you instead of heating you.
- **Plains, forests and taigas are no longer freezing at night.**
- **Waterskins cool you down and warm you up again.**
- Cold Sweat 2.4.2 → 2.4.5.

### 🏘️ A kinder start
- **Five places to wake up, not 89:** Random, Plains Village, Walled Village, Grand Capital and Dark Forest Village, picked for mild weather.
- **Your first landing steers clear of deserts, savannas, taigas, snow and stony peaks.** Land at random, die before you find a bed, and you come back where you landed.

### 🌳 Two new skill trees
- **Press K: Combat (148 skills) and Mining (85 skills)** sit next to the magic tree. You earn points by fighting and by mining.

### 🪙 Every trader takes cogs
- **Pyromancers and the other wizards too.** One emerald is one cog.

### 🍔 Food, drink and weight
- **914 foods and drinks quench your thirst.** It was 45.
- **One craving system with 2,398 foods in it.** It was 713, and you no longer crave things that don't exist.
- **Weights make sense.** Rings, potions, discs and books no longer weigh 10 pounds, and most modded weapons no longer cost three times the stamina to swing.

### 🔧 Fixes
- **Breaking a block shows proper cracks again**, not gray squares, when the sea is in view.
- **Map pins save.** They used to vanish when you pressed Done.
- **The blinking regeneration icon is gone.** It never healed anyone.
- **New players get the pack's controls** on their first launch. If you already play, the pack moves only the keys you left on default.

### 📜 Scrolls, sorted
- **All 169 scrolls got a once-over, and over 500 items moved to the scroll they belong on.** Lamps, carpets, doors, music discs and drinks were filed in odd places.
- **To craft gear from the Nether, the End or the deep dark, you also need that place's scroll.** It's about 300 pieces, nearly all modded netherite. You already needed On Infernal Passage to enter the Nether.
- **Fairy Wings can be crafted now.** They're on The Evocation School. Sneak to float up.
- **The Survivor's Codex is survival basics now.** The Totem of Undying moved to The Codex of Kukulkan, TNT and fireworks to Oddments & Devices, and a few other things to scrolls that fit them.

### 🧹 Small things
- Tavern chests no longer hold diamonds.

**Updating:** CurseForge app → Sinborn Odyssey 2 → v2.0.0-beta.5.11. Works on your 5.9 and 5.10 worlds. On SIN.SMP, update before you join.


## v2.0.0-beta.5.10 , Turned Pages (December 2026)

> A small fix update one day after New Winds. No mods added or removed. SIN.SMP already runs these fixes.


### 📖 Books you can read again
- **The Scattered Archive opens.** All 62 lore folios showed "Invalid book tag", because their titles were too long for a Minecraft book. Folios you find from now on open normally. Ones you already hold stay broken, so pick up a fresh copy.
- **The Citadel's twelve tomes have their words back.**
- The lore hint book "The Compass That Would Not Choose" opens again.

### 🧭 Scrolls sorted right
- **Barks and leaf piles follow their tree.** A leaf pile needs the same scroll as its leaves, a bark the same as its log. Nether and End barks also need their realm.
- **Dungeon's Delight sculk food is consistent.** Ancient Eggs, Sculk Polyps and everything cooked from them need On Sculk Sickness: the whole Sculk Tart, Monster Cake, Terrine Loaf, Chicken Jockey Sandwich and Cleaved Ancient Egg.
- Spider Bubble Tea, the Stained Cleaver and the Stained Knife need On Infernal Passage, like the Nether materials in them.
- Quest book "Opens" lines updated for the 11 scrolls that changed.

### 🔨 Small things
- **51 Luminous decorations can be crafted.** Log stacks, candle stands, fire pits and the decorative swords, pickaxes and potion pots now take one piece of string.
- **Lighter loads.** A research scroll weighs half a pound, not ten. A Totem of Undying weighs one. 177 weapon and armour weights for Ice and Fire, Cataclysm and Celestisynth gear are back in force.
- **MCA auto scan is on by default**, so villages pick up their buildings as you move through them.
- Dungeon's Delight foods show their rarity as "Dungeon".

**Updating:** CurseForge app → Sinborn Odyssey 2 → v2.0.0-beta.5.10. Works on your 5.9 worlds.

## v2.0.0-beta.5.9 , New Winds (December 2026)

> The biggest update since Two Keys. The wind is real now, you can craft and cook with your own hands, the magic mods made a big jump, and boss drops are plain materials again. 9 mods in, 5 out, 60 updated. The server starts a fresh world with this one.


### 🌬️ Living Wind
- **Wind has a direction and a strength now.** It shifts with the weather and with storms. Leaves, particles, ships and gliders all feel it.
- **Wind pushes you.** Players, mobs, arrows, boats and dropped items get moved, and the push doubles toward build height. Pressure punishes the deep, the wind punishes the high. Shelter blocks it.
- **Create windmills follow the wind.** Strong wind spins them up to 2.5x faster, calm days slow them right down. Plan backup power for factories that can't stop.

### 🖐️ Hands-On
- **Craft and smelt on the block.** The crafting table and the furnace open right where they stand, with no menu screen.
- **Cook with your own hands.** The Farmer's Delight cooking pot opens in the world and you stir the soup yourself. The Let's Do barrel, cooking pot and tea kettle work the same way.
- **Hands-On Fishing.** Build your rod by hand, watch a live fish come to your bait, and reel it in against its runs. Its 24 items live in **The Angler's Arts**.
- Visual Workbench is out to make room for this.

### 🔮 Magic moves forward
- **T.O Magic 'n Extras 6.3 → 7.2** and **L_Ender's Cataclysm 3.16 → 3.31**, with Iron's Spells 3.16.4.
- **Cataclysm: Spellbooks is gone**, along with its two compat mods. It could not follow the new Cataclysm.
- **The Technomancy School is retired.** Everything in it came from Cataclysm: Spellbooks. The pack now has 169 scrolls.
- The Eye of Moonlight and the Chlorosis Bracelet also need **The Abyssal Chasm**, where their pearl comes from.

### 🦴 Boss drops are materials again
- **Fangs, horns, Lunar Stone, Solar Crystal and other boss drops are no longer Sealed Relics.** They live with their mod's scroll now, and the kill is what earns them.
- Things made from them (Angler's Soup, the Monstrous Helm, the Netherfused Gem and more) no longer show up scrolls before you could make them.

### 🪙 Bounty payouts fixed
- **Bounties were paying far too much in big coins.** A Sun paid like 64 times its real worth. Coin rewards now match what each coin is actually worth.

### 🌊 Sky and sea
- **Better Clouds**, new clouds in the vanilla style.
- **Realistic Waves** replaces Coastal Waves.

### 🔧 Fixes
- **Giant clams no longer vanish** when you leave the area.
- **No more long freeze after a restart.** Spawn 4.0.8 fixes an island search that could hang the world for about a minute when new land first loaded.
- **Snow stays under your feet.** The Roads More Travelled was wearing it away as you walked.
- **One cold breath puff, not two.** Two mods were drawing it at once.
- **Stray spawn eggs are hidden from JEI.**
- Worn paths now make you a little faster, 8 to 25% depending on how worn they are.

### 🧹 Small things
- MCA Reborn 7.7.3: the start screen lets you pick the village you wake up in, from every village type in the pack. The Awaken button is gone.
- Quest book "Opens" lines updated for every scroll that changed.
- 60 mods updated, among them Spawn, Supplementaries, Sophisticated Backpacks, ModernFix, GeckoLib and FancyMenu.

**Updating:** CurseForge app → Sinborn Odyssey 2 → v2.0.0-beta.5.9. The server starts a new world with this update. On your own worlds, back up first: items from the removed mods are gone.

## v2.0.0-beta.5.8 , No Gaps (November 2026)

> A follow-up to Two Keys. If you can see a piece of gear in JEI, you can now make it. Mage robes and a handful of weapons and upgrades no longer show up long before their materials, and Distant Horizons stops cutting holes into cliffs.


### 🧥 Mage robes wait for their school
- **94 mage armor pieces** kept The Tanner's Craft (or their armor scroll) and now **also need the school their cloth or gem comes from**. You no longer see 30-armor robes on day one that you can't make until much later.
- Crimson Wizard and Cultist sets need **The Blood School**, Pyromancer needs **The Fire School**, Priest needs **The Holy School**, Archevoker needs **The Evocation School**, Forlorn Harbinger and the Excelsius sets need **The Eldritch School**, Abyssal Warlock needs **The Abyssal School**, Engineer needs **The Technomancy School**, and Electromancer and the other Arcane robes need **The Arcane Codex**.
- Armor still lives in armor scrolls. The school is the second key, the same way Nether materials need On Infernal Passage.

### 🪜 The last skips
- **Runic weapons** (sai, rapier, longsword, katana, cutlass, claymore, chakram) need **The Master Arsenal: Blades**, where their netherite base is.
- **Weapon upgrades follow their weapon.** The Obliterator, the Thorns of Oblivion, the Wand of Final Light and the three Dragonsteel sickles need **The Legendary Arsenal: Named Blades**. The Gauntlet of Gattling and the Charged Sands need **The Legendary Arsenal: Named Ranged**.
- **The Undead Eye and the Witch Eye** also need **Eye Synthesis**, like their ingredients.
- Dog food needs The Forager's Almanac (animal fat), the mutton wrap needs The Maize Codex (tortilla), and molten slag needs Kinetic Engineering.

### 🌄 Distant Horizons
- **Cave culling is off by default.** It was hiding cliff faces it thought were underground, which left grey stripes and holes in far terrain.
- Tip: set your video render distance to **8**. The server sends 8 chunks, and anything lower hands nearby terrain to the low-detail view.

### 🧹 Small things
- Quest book "Opens" lines updated for every scroll that gained items.
- Your own JEI search history from other servers is no longer included in the pack.

**Updating:** CurseForge app → Sinborn Odyssey 2 → v2.0.0-beta.5.8. Scrolls you already researched stay researched.

## v2.0.0-beta.5.7 , Two Keys (November 2026)

> The biggest tidy-up of the scroll system so far. Recipes now unlock in the order you can actually build them, the strongest gear waits for its tier, the eyes work again, and the quest book and starter book were rebuilt to explain it all.


### 🗝️ Two keys
- **Nether and End materials need their realm.** About 590 Nether items (crimson and warped wood furniture, blackstone and basalt blocks, netherite gear, ghast, hoglin and strider foods, soul torches, every Incision block) now need **On Infernal Passage** as well as their craft scroll. 54 End items (shulker boxes, chorus foods and blocks, purpur, elytra) need **The End Passage**.
- **Boss gear needs the boss's scroll.** Cursium, ignitium and witherite gear also needs **Chronicle of the World-Enders**. Dragonsteel and dragonbone gear also needs **The Dragonslayer's Codex**. Anything crafted from a boss material follows the same rule.
- **Boss and creature food needs its source** as well as its kitchen. Cataclysm meats need Chronicle of the World-Enders, Alex's Mobs meats need Beasts of the Wide World, warden and sculk dishes need On Sculk Sickness, and Alex's Caves foods need the cave their ingredient comes from.
- **New: the Two Keys quests.** Twelve short quests explain why some recipes need two scrolls (the craft, and where the material came from), with the exact pair for Nether, End, dragon, boss, sculk, cave and beast materials.

### 🪜 You can make what you can see
- **About 1,700 items unlocked before the things they are made of.** Now an item keeps its craft scroll and also needs the scroll of its hardest ingredient or station. Brass and zinc gear needs Kinetic Engineering, iron lanterns and candle holders need Foundations of the Forge, and foods made from creature drops need the creature's scroll.
- **More kitchen stations come with the Forge:** the Farm and Charm cooking pot, roaster, stove, mincer and crafting bowl, and the Meadow cooking cauldron.
- **End basics come with The End Passage:** end stone, chorus fruit, purpur, end stone bricks and shulker shells.
- **Silver is a Forge metal.** Silver ore, ingots and blocks moved to Foundations of the Forge. The tripwire hook moved there too, so a crossbow no longer waits on Redstone.
- **Scrolls ask for what their contents need.** The Legendary Arsenal: Named Ranged needs Chronicle of the World-Enders. The Feast at the World's Edge needs The End Passage. Beehive Logistics needs Kinetic Engineering. Cannoneer, The Void School and On the Masterless Apex need the realm they drop in.
- **The Lamp of Wishes is endgame now.** Excalibur, the Immortal Lamp and Instant Wish need a Tier III pedestal.

### ⚔️ Power in the right order
- **Nothing beats netherite before netherite.** Ebony, Titanium and the three Molten Blazing armor sets now also need **The Legendary Forge**. Bronze and Copper dragon scale armor need Scales and Steel like the other dragon colours.
- **New scroll: The Mythic Forge.** A fourth forge tier past The Legendary Forge (Tier IV pedestal, 35 levels). Crimson armor, every dragonsteel armor set and the three dragon priest sets now need it. It turns up in the same chests as The Legendary Forge.
- **Weapons follow the same line.** Eighteen weapons that out-hit a netherite sword now need **The Master Arsenal: Blades**. Ebony and Crimson long swords, daggers and scythes moved up to the Master Arsenal with the rest of their family.
- **The seven celestial weapons** (Aquaflora, Breezebreaker, Crescentia, Frostbound, Poltergeist, Rainfall Serenity, Solaris) now also need Eye Synthesis.
- **The Magnetic Deep and The Primordial Strata** can be learned a step earlier. Their strongest gear (Tectonic Crest and Primordial Crest armor, the Gauntlet of Extinction upgrades, the Galenic Polarizer) needs The Legendary Forge.
- **Jetpacks wait for flight.** The Andesite, Brass and Copper Jetpacks moved from Kinetic Engineering to **The Aeronaut's Craft**, next to the gliders.
- **Food that works like a potion needs Alchemy.** Eighteen dishes with potion-strength buffs now also need Alchemy, the scroll where potions open: the Century Egg, the Enchanted Golden Apple and its Slices, the mango dishes, Lychee Chicken, Cucumber Salad, Azalea Tea, Imitation Bear Paw, Power Soup and a few more.

### 👁️ The eyes
- **Fixed: three eyes could not be crafted at all.** The Witch Eye, the Lost Eye and the Frostmaw Eye had recipes that named items that do not exist. That also blocked the Arcane Eye, the Ancient Eye and the Vault Eye. All of them can be made now. The Witch Eye asks for an Evoker Spell Book and a Naga Fang, and the Frostmaw Eye asks for a Frozen Key.
- **The Evoker Spell Book drops more often:** one evoker in ten, and more with Looting. It was one in eighty.
- **The Vault Eye is fused the way its own book says.** It takes the five combined eyes (Ancient, Arcane, Enhancement, Environment, Weird) and the Wither Eye, which together hold all sixteen End Remastered eyes. The Cataclysm and Mowzie dungeon eyes and the Eye of Nothingness are no longer part of it.
- **The Eyes are Sealed Relics.** Anyone can hold one, but you cannot throw it or set it in the frame until you learn its scroll.
- **The "eye pool" chat messages are gone.** They promised a loot pool that was never built.

### 🏛️ Relics and the Five Vessels
- **Sealed Relics tell you which scroll they need.** The tooltip reads "Learn the scroll" and names it.
- **Relics are relics, not tech.** Power Grid, Create New Age, TFMG, Big Cannons, teleporters and the Exotic Armory show their real names again. True relics stay sealed, and you have to learn a relic's scroll before you can use it.
- **The Five Vessels are together at the very end.** The Monarch robes and Iron's Crown now belong to The Five Vessels Apocrypha with the Philosopher's Stone, the Vault Eye and Keres. That scroll needs every other scroll first.
- **New capstone quest: The Monarch.** Hold all five Vessels of Divinity and the archive has a name for you.
- Black Liquid, Mysterious Fluid and Bottle of Blood are ordinary Alchemy now.

### 📖 Quest book and starter book
- **New starter book.** The Tale of the Sinborn is rebuilt: 21 short pages that fit the page, and it now explains the pedestal, prerequisites, copying scrolls, Two Keys and Sealed Relics.
- **Quests hand you the scroll, not the knowledge.** Quests that used to teach a scroll for walking into a place now give you the sealed scroll. You still research it, with its pedestal and its prerequisites.
- **Quests that could never be finished are fixed.** The Pontiff's Jungle and The Wish-Seller's Tomb now lead to the Pontiff's Monkey Temple and the Genie Tombstone. Ten more quests pointed at creatures or places that are not in the game and are fixed or hidden. Slaying Hydra, Slaying The Warden and Slaying Warped Mosco can be unlocked now.
- **The Door Under the Stone** counts the stronghold the Eye of Ender actually leads to.
- **Practice quests ask for things you can make** with that scroll alone. The Angler's Arts asks for a Nautilus Bobber, The Arcane Codex for an Alchemist Cauldron, and the Fire School and the Legendary Forge have new test pieces.
- **The Hoarfrost Covenant** asks for a dish you can cook. Three fish dishes that need a mod this pack does not have are out of the Nine Kitchens book.
- **Slaying Warborn Aegis** is out of the book until the boss has a place to spawn.

### 🍲 Kitchen
- **Shiny Pudding and Spring Rolls can be cooked.** Both had a typo in the mod's own recipe.
- **Foods are filed where they belong.** 24 foods moved to the right scroll, and three that had no kitchen got one. Onion, cabbage, tomato, cucumber and yeast are Pantry staples now.
- **Starter kit:** the waterskin is replaced by a purified water bottle. The waterskin never filled the thirst bar. You can still craft it to cool down or warm up.

### 🧹 Cleanup
- 94 items that could never be crafted or found (made for mods this pack does not include) no longer show up in the scrolls or in JEI.

### 🛡️ Stability
- **A guard against the random kick.** A few players were dropped with an "Internal Exception" error when another player's held or worn item changed at the wrong moment. The server now tries again instead of closing your connection.

### ⚠️ Heads up
Items moved between scrolls again, and many now need a second scroll. If something you could make is suddenly hidden, play the Two Keys quests to see which pair it needs. Scrolls you already researched stay researched.

Update in the CurseForge app.

> Earlier 2.0.0 betas (beta.3 to beta.5.6): see each file's changelog on CurseForge.


## v1.7.0 — The Comeback (August 2026)

> The disciplines get honest. Armor is forged, not conjured; the Nether and the End make you re-learn your craft in a foreign land; and nothing sits in your recipe book that you haven't earned. Plus 50 mod updates and a full pass over every item in the pack.

### ⚒️ Armor is a smith's work now
- **Armor no longer comes from magic scrolls.** It's gated behind **smithing disciplines** — metalworking and leatherworking — so the path to protection runs through the forge and the tannery, not the library.
- **12 magic schools** stand on their own, each with its own discipline, and three of them now open with dedicated school quests.

### 🌋 The Nether and the End make you re-learn
- **Dimensional double-gates.** Building in another dimension now needs *two* things: the overworld craft that taught you the skill, and the passage scroll that got you there. Woodworking plus *On Infernal Passage*. Stoneworking plus *The End Passage*.
- The six redundant dimensional craft scrolls have been **retired** — the passage scrolls carry that weight instead. Cleaner ladder, same gating, **169 scrolls** total.
- **Wither Storm content is double-gated** behind *The Command Ruin*: corruption is its own foreign country, and the Ruin is the way in.

### 🔒 A truly empty book at spawn
- Every item in the pack is now accounted for by the discipline system. A final sweep caught **251 previously ungated items** (the Spawn mod's fish, reefstone, date palms and ant hills) and sorted them into the disciplines they belong to — the sea-roads, the bestiary, stoneworking, woodworking, the forager's almanac.
- Library debug items no longer clutter the recipe book.

### ✨ New
- **Room For Two** — share a bed with your spouse or a villager. MCA spouses finally get to sleep next to you.
- **Recruits** gains an 11th unit: the siege engineer.
- Four new visual packs ride along: **Complementary Reimagined** shaders, **Fresh Animations**, **Ender Eyes**, and **Just Expressions**.

### 🔧 Fixed
- **Nine mods are deliberately held at earlier versions.** A batch of Farmer's Delight add-ons had moved to builds that require Farmer's Delight 1.3, while the pack runs 1.2.10 — the mismatch caused mods to fail on load, missing textures, and a crash when hovering food in the creative inventory. The whole family is now internally consistent. Those add-on updates return in a future release when Farmer's Delight itself moves.
- Create Big Cannons held at 5.11.0 — 5.11.4 removed a method that Canon Nukes depends on.
- **Distant Horizons renders out of the box** (verified in this build).
- Quest and scroll pass: **720 quests, zero dangling references.**
- Canon fix: the Ice Civilization is properly the **Hoarfrost** everywhere it appears.

### 🔄 Under the hood
- **50 mods updated**, none removed.
- **HistoryStages 5.4.0**, with the pack's own compatibility patch.
- 17 mods that used to ship as bundled jars are now proper linked downloads.
- Full drift audit after the update wave: every mob, item, food, structure and biome in the pack is classified — **3,424 foods, 1,444 mobs**.

### 🖥️ Server
- The plug-and-play server pack ships alongside this release, hosted on GitHub (it's larger than Modrinth allows as an attachment). Same gameplay, same gating, client-only mods stripped.

---

## v1.6.2 — Discovery Polish (June 2026)

> Polish patch , turns Distant Horizons on by default and tidies up loot homes and
> cravings.

### 🎨 Fixed
- **Distant Horizons renders by default** , it was shipping with rendering OFF, so
  the world looked fog-walled at vanilla distance even with the mod installed. Now
  the full 64-chunk LOD view is on out of the box. (Already installed? Options →
  Distant Horizons → enable rendering.) The far view builds in as you explore.
- **Forlorn Hollows findable** , Alex's Caves' rarest cave was tuned way out (650
  blocks, rarity offset 4) so it almost never appeared. Loosened to distance 400 /
  rarity offset 2 (still rarer than the common caves). Find one via a Woodland
  Mansion Cave Tablet → Cave Map, or just by exploring now. New chunks only.
- **Scroll loot homes fixed** , End research scrolls were dropping in overworld chests
  (and Nether scrolls too) after a remap. End-material scrolls now come from End loot,
  Nether ones from Nether loot. Dwarven End-tech scrolls stay in the dwarven observatory
  by design.
- **Cravings make sense** , the food-craving system was asking for crafting bases (raw
  mash, dough, flour, sauces). Scrubbed 77 ingredients; it only craves finished meals now.

### 📖 Setup
- **Allocate 6-8 GB RAM** , this is a 380+ mod pack, 2-4 GB crashes on boot with an
  OutOfMemory error. The Modrinth App sets it for you. Full setup notes pinned to
  the top of the pack page.

## v1.6.1 — Spawn, Discovery & a Cleaner Vault (June 2026)

> The ocean just got crowded, the gating runs deeper than ever, and the crash
> that killed your world on creation is dead. Pure explore-and-discover, no maps
> holding your hand.

### 💀 What we killed
- **The Create-World crash** , Create Big Cannons was choking on Spawn's recipe
  files and hard-crashing the world-creation screen before you ever spawned in.
  Ripped the bad files out, every Spawn mob, item, and food still works.
- **Biome trackers** , trialed a biome locator and biome compaction, then cut
  both. The world stays vanilla worldgen, you find it on foot or you don't.

### ✨ New content
- **Spawn 4.0** , 270+ new creatures, items, and foods. Firekeeper, Dodo,
  Stranded, Flukeshroom, and a full ocean roster, all folded into the nine-civ
  lore. Gated and waiting to be discovered.

### 🔥 Pack integration
- **Every Spawn item is scroll-gated** , all 276 holdable items lock behind
  research, down to potted plants, buckets, and dev variants. Nothing leaks into
  JEI early.
- **119 food variants reconciled** , served, bowl, slice, and feast dishes now
  match their base food's form and culture. Pies form-gated, raw fish moved into
  the food scrolls.
- **Spawn eggs sealed** , all 744 creative spawn eggs tucked into the Sealed Vault.
- **Sealed Vault audit** , cross-checked every sealed item against every recipe to
  prove nothing craftable got hidden by mistake. Moved 4 survival items home: the
  Ice & Fire dragon egg into Dragon Husbandry, 3 Burnt fluid buckets into
  Oddments & Devices.
- **Nether access fixed** , the Infernal Passage scroll now drops in overworld
  ruined portals instead of only inside the Nether.

### 🎨 What we polished
- **Empty-JEI is relog-proof** , gated items stay hidden across reconnects.
- **Keybinds restored** , back to pack defaults, quest book on `[`.

### 🧹 Under the hood
- **Mob lore map** , all 1,436 pack mobs sorted into the nine civilizations.
- **Clean deterministic export** , verified integrity, test-deployed to the live
  server, GitHub-synced.

## v1.6.0 — The Discovery Update (June 2026)

> The headline: **JEI starts completely empty.** A fresh player opens the recipe
> book and sees nothing but the Quest Book, then watches the whole world unfold
> as they research scrolls. Plus the gating system is airtight, fluids hide with
> their mods, and the pack is verified plug-and-play on dedicated servers.

### 🔍 Empty JEI, true discovery (the headline)
- **JEI now hides everything you haven't unlocked.** Load into a fresh world and
  the recipe list is empty except the Quest Book. Every item, block, and fluid
  reveals itself only once you research the scroll that gates it.
- **Why it never worked before:** HistoryStages' built-in JEI hiding only checks
  *global* stages. This pack gates 100% via *individual* (per-player) stages, so
  the hide found nothing and showed all ~22,500 items.
- **Fix: a coremod (`sinborn_hs_patch`) that does the hide right** using the
  individual-aware lock check, re-scanning late-loading items and hiding fluids
  whose mod is still locked. Items + liquids, all hidden until earned.

### 🚪 Gating, airtight
- **Sealed Vault is now dev-only.** Full audit pulled every craftable, lootable,
  and real-named item out of the dev catch-all (dragon gear, Twisted organs, oils,
  the Corroding Flame Scepter, and more got proper homes). Render-states, spawn
  eggs, and broken-name junk stay sealed.
- **Dimensional double-gate, complete.** End and Nether content (vanilla *and*
  modded) now needs dimension access **plus** its discipline scroll. Access chains
  (ender pearls, blaze rods) stay open so you can still reach the dimensions.
- **Everything has a home.** Barks, leaf piles, smithing templates, sign posts,
  the Beast Pit, and every stray got sorted. Fixed a 5-scroll over-gate on the
  metal-casting mods (one item was asking for five scrolls at once).

### 🌐 Server / client plug-and-play (verified)
- **Content-mod sets are now identical on client and server** (272/272, zero
  mismatches either direction). A player pulls the pack off Modrinth and connects
  straight to the server, no fiddling. Only per-user setup is voice chat.
- Server pack synced: HistoryStages 5.4.0, the hide coremod, all gating configs,
  KubeJS, all dependency libs verified present. Client-only rendering mods
  correctly stripped from the server.

### 🍲 Fixes
- **"I'd like to eat some Air."** The food-craving system could crave an empty
  diet (Dragon Survival / TerraFirmaCraft diets that aren't installed). Every
  diet now points at the real food pools, so no more craving air.
- **+ Multi Arrow Effects** added (combine potion effects onto a single arrow).

## v1.5.0 — The Coats of Paint Update (May 2026)

> A polish + content update. Starter backpacks finally dye properly. Clouds stay
> up between launches. The scroll system is the cleanest it's been (zero empty
> scrolls, zero junk, zero double-gates). Plus a new aerial-loot mod, a
> rendering tier upgrade, and two real worldgen crash fixes.

### 💥 Crashes fixed
- **Formations dep installed** — Echovoids' structure JSONs reference
  `formations:simple` structure_type. Without Formations (Structure Library),
  clicking *Select World* crashed with "Failed to load registries." Formations
  1.0.4 is now bundled.
- **Grim Kingdoms v1.0.0 → v1.0.3** — v1.0.0 had a structure NBT bug
  (`minecraft:andesite_air` doesn't exist in 1.20.1) that crashed worldgen
  during `frozen_onion_fort` placement. v1.0.3 fixed the bad block refs.

### ✨ New content
- **Realm RPG: Treasure Balloons** — rare floating balloons spawn above
  players. Shoot them down for chest loot, 5 rarity tiers (common → legendary).
  Not scroll-gated by design; the rarity system IS the progression gate.
- **Distant Horizons 2.4.5 enabled** — was disabled in 1.4.x. Players see
  terrain way past their render distance as LOD chunks. In-game toggle if you
  want to disable; we ship it on for the visual ceiling.

### 🎨 Visual fixes
- **Starter backpacks actually dye now.** The kit-color NBT was using the wrong
  keys (`main_color`/`accent_color`); Sophi 1.20.1 reads `clothColor`/`trimColor`.
  Result: every fresh kit was rendering as basic brown. Fixed. Existing players
  get a one-shot migration on login that re-keys the NBT in place (your backpack
  contents are preserved).
- **16 themed wanderer kits** — every kit now reads as its actual color:
  Forest Ranger, Desert Nomad, Storm Sailor, Ash Wanderer, Volcanic Forge, Sun
  Pilgrim, Jade Canopy, Bone Tundra, Crimson Warden, Sky Voyager, Tideborn,
  Twilight Scholar, Aurora Mystic, Petal Wanderer, Shadow Acolyte, Hearth
  Forager. 1-in-16 roll per new player. No more universal brown.
- **Better Clouds + Distant Horizons compatibility workaround** — Better Clouds
  1.3.37 aborts its init when it detects DH 2.4.5's API (which postdates BC's
  last release). KubeJS script `clouds_force_on.js` now auto-toggles the cloud
  setting 3 seconds after world join to force a re-init. Clouds stay up
  between launches without manual options-menu fiddling.
- **Fresh Animations swapped to 1.20.1-compatible build** — the pack had been
  shipping `FA+All_Extensions-v1.9.1.zip` which is for MC 1.21+
  (pack_format 84). MC 1.20.1 silently hid it. Replaced with
  `FreshAnimations_v1.10.4.zip` (proper pack_format 15 compat).

### 🤫 Chat noise reduced
- **HistoryStages welcome banner silenced** — the "Welcome! Loaded N stages"
  message that ran on every world join is now off by default.
- **HistoryStages 790-warning spam silenced** — `showDebugErrors=false`. The
  underlying scroll-data warnings still log to file for devs; players don't see
  them in chat anymore.
- **KubeJS error [1] fixed** — `crimson_robe_divinity.js` was registering an
  `ItemEvents.modification` handler in a server script (it's startup-only).
  Split into two files: `startup_scripts/crimson_robe_divinity_items.js` handles
  the item modifications, `server_scripts/crimson_robe_divinity.js` keeps the
  Resistance-on-full-regalia tick. KubeJS no longer reports an error.

### 📜 Scroll system — cleanest state ever
- **Zero empty scrolls** (down from 37 in 1.4.7). Eight scrolls newly populated
  with proper item lists (mythril_age, gunsmithing, ballistics_engineering,
  arsenal_legendary_ranged, cuisine_mesoamerican, god_nightwarden, god_void_worm,
  fermentation_age, five_vessels_apocrypha, oil_age, steam_age, infernal_age).
- **Zero junk items** — 293 stray spawn eggs, `.desc` lang artifacts, command
  blocks, incomplete crafting intermediates, and creative-only items removed
  from scroll item lists across the system.
- **Zero double-gated items** — 502 cross-scroll duplicates resolved by keeping
  each item in its most-focused scroll (smaller scroll wins).
- **23 dead-content scrolls deleted** (+ their 17 research quests) — eight civ_*
  scrolls, four god_* scrolls, six abstract _age scrolls, five deep-lore scrolls
  that referenced removed mods or had no actionable game content.
- **6 age progression-marker scrolls restored** (kindled_age, hearth_age,
  water_age, culture_age, eye_hunt_age, cursed_age) — these gate chapter unlocks
  in Heracles and were referenced by chapter `gate.json` files.
- **2 empty Pale Shore quests populated** (ch10_gate + ch10_wither) — both had
  description text but no actual tasks; now they have proper check-tasks
  matching the description.

### 🧹 Config cleanup
- **46 orphan config files archived** — `.bak` configs from previously-removed
  mods (gobber, knightquest, just_leveling, eeeabsmobs, legendary_monsters,
  mutantmonsters, sky_arena, somnia, limbs, relics, itemphysic, toms_storage,
  modular_backpacks, beansbackpacks, and others) moved to
  `config/_archive_2026-05-21_orphans/` rather than deleted. Pack is cleaner.
- **Etched extension orphan configs removed** — `etched_extension-*.toml` had
  been left behind after the extension mod was removed from the pack; the
  parent Etched mod doesn't read them.

### 🛠 Other
- **Crystal Ball wiki page for Treasure Balloons** — full content drop:
  items, loot pools per rarity tier, advancements, gamerules,
  `extra_balloon_drops` tag hooks for Sinborn-flavored injections.
- **Crystal Ball doc for shaderpacks + resource packs** — captures what
  visual layer ships with the pack so it can be restored if Modrinth-managed
  Prism wipes user content on the next refresh.

---

## v1.4.5 — Server Setup Hotfix (May 2026)

> Makes the pack install and run server-side with **zero manual file-shuffling**.

### 🔧 Fixes
- **Cut Simply Bows + Simply Tooltips; restored Obscure Tooltips + Fragmentum.**
  Simply Bows hard-depends on Simply Tooltips, which is client-only — so fresh
  dedicated-server installs kept crashing with *"simplytooltips not installed."*
  Cutting the pair removes the dependency conflict at the root. Obscure Tooltips
  (the pack's original tooltip mod) is back. This permanently retires the 1.4.4
  server-side workaround.
- **Pre-tuned `server.properties` ships with the pack** — fresh dedicated-server
  installs auto-get `view-distance=8 / simulation-distance=6`, fixing the
  join-timeout players hit during worldgen.

### v1.4.4 — Server-Compatibility Hotfix (superseded)
- Fixed dedicated-server boot crash by force-bundling Simply Tooltips server-side.
  Now obsolete — 1.4.5 removes the mods entirely.

## v1.4.3 — The Discovery Update (May 2026)

> The biggest progression overhaul the pack has had. Sinborn Odyssey 2 is now a
> full **crafting-as-discovery** modpack — you don't just *get* recipes, you
> research the knowledge to craft them.

### 🔮 Pack-wide scroll gating
- **238 research scrolls** now gate the pack — 176 of 209 content mods fully
  gated, plus vanilla processed goods. Find a scroll, research it, unlock its
  knowledge.
- **Gate knowledge, not gathering** — raw materials stay free (logs, planks,
  ore, stone, gathered plants). What you research is the *crafted result*:
  ingots, tools, bricks, furniture, doors.
- Weapons re-sorted — 293 Simply Swords / Simply More weapons placed into the
  tiered arsenal scrolls (iron / master / legendary, by material).
- Found a locked item? Its tooltip names the scroll you need — a breadcrumb
  toward where to hunt.

### 📜 9 new scrolls
- **The Magnetic Deep · The Primordial Strata · The Blighted Hollows · The
  Forlorn Hollows · The Abyssal Chasm · The Sugarstone Caverns** — Alex's Caves
  is no longer one unlock; each of its 6 biomes is its own pocket of knowledge.
- **Woodworking** — vanilla joinery: doors, fences, boats, signs, stairs.
- **Alchemy** — brewing: potions, splash/lingering draughts, tipped arrows,
  food infusion.
- **Runesmithing** — the Simply Swords gem / rune / relic socketing system.

### 📖 The Scattered Archive + lore books
- **55+ collectible history folios** telling the world-before — found in chests
  and dropped by major bosses. Assemble the library of a lost age.
- **Lore-hint books** — cryptic notes that point you toward where specific
  scrolls are hidden. 85 of them now, including hints for every new scroll.

### 🗺 Heracles questbook — full coverage
- 658 quests; **every scroll has a discovery quest**. The questbook is the
  progression spine.

### 🧹 EMI cleanup
- Spawn eggs and dev/creative items (command blocks, barriers, debug items,
  etc.) **hidden from the EMI item list** — less clutter when you browse.

### 🛠 Stability & fixes
- **Cold Sweat worldgen deadlock fixed** — the biome-temperature modifier that
  hung world generation is disabled. Cold Sweat → 2.4, fiahi → 3.1.6.
- **Scroll sync-packet overflow fixed** — the scroll system was converted to a
  mod-gating model so definitions stay under Minecraft's network limit (no more
  "Invalid player data" disconnects).
- **Early-game progression fix** — planks are no longer gated. They were
  briefly locked behind Woodworking, which would have soft-locked the entire
  early game (no planks → no tools → no crafting table).
- Dedicated-server boot verified — the pack loads clean on a fresh Forge server.

### 🖼 Tooltip overhaul
- **Simply Tooltips** is now the pack's tooltip system — themed pack-wide
  across vanilla and all mods (dark-brown/gold default theme, plus 34 built-in
  themes and tailored ones for tools and Simply weapons).
- **Obscure Tooltips removed** — redundant with Simply Tooltips once it went
  pack-wide.

### ✨ New mods
- **Realm RPG: Treasure Balloons** — loot-balloon encounters, wired into the
  pack's loot tiers.
- **Simply Bows**, **Simply Tooltips**.

## v2.X (April 2026)

### 📸 New Content (2026-04-19)
- **Exposure: Polaroid** added — instant-camera addon for Exposure. Gated behind the *Artisan's Ledger* scroll alongside the base Exposure camera.
- **Exposure** upgraded `1.9.13` → `1.9.20` (required for Polaroid compatibility).

### 🔄 Wither Storm drop migration (2026-04-19)
- The *On the Wither* scroll now drops **from the Withered Symbiont mob itself** instead of Nether chests. Killing the Wither Storm's final form now guarantees both `scroll_end_passage` and `the_wither` scrolls.
- Previous chest drops removed from `nether_bridge` and `bastion_hoglin_stable`.

### 🧹 Scroll gate cleanup (2026-04-19)
- Base **Create** mod and basic workstations (`crafting_table`, `furnace`) removed from scroll gating — these are now available from first spawn.
- Base **Farmer's Delight** removed from scroll gating — food content available from start.
- Create addons (TFMG, Create: New Age, Create: Oppenheimered, Create Teleporters, etc.) and FD addons (Ender's Delight, Nether's Delight, Cultural Delights, Youkai's Feasts, etc.) still gated.

### 🔧 Shader fix (2026-04-18)
- **Complementary Reimagined r5.7.1** volumetric clouds crash fixed — `GetVolumetricClouds` undefined error in `deferred1.fsh` resolved by setting `CLOUD_STYLE_DEFINE=0` in the pack's config.

### ✨ New Content
- **Wither Storm Delight** added — Farmer's Delight–style food and tools themed around Cracker's Wither Storm. Gated behind the *On the Wither* scroll (ch12 Cursed Age).
- **Entropic Weapons** added — netherite-tier Command Block tools for late-game Wither Storm progression. Gated behind the *On the Wither* scroll.

### 🔄 Mod Swaps
- **Spice of Life: Apple Pie Edition → Spice of Life: Onion Edition**
  Same "eat diverse foods → gain max hearts" mechanic, actively maintained by creativemd, no more DEDICATED_SERVER dist-load error on dedicated servers. Starter kit's Food Book automatically upgraded to the Onion variant.

### 🛠 Fixes
- **Desertification** updated to 0.41.2 — resolves *Missing layer definitions* crash on startup (scorpion, sandstorm, gust, nameless_construct, rolling_cactus, and others).
- **Better Clouds sky fix — clouds actually stay on now.** Previous config shipped with `cloudOverride: true`, which wrote `renderClouds:"false"` into every player's `options.txt` at startup — meaning clouds flipped off on every boot and had to be re-toggled in the Embeddium menu every session. Flipped to `cloudOverride: false` so Better Clouds rides the vanilla cloud toggle instead of fighting it. Set once, stays forever. Better Clouds JAR bundled into `overrides/mods/` so new players get it on first launch, and the fixed cloud config ships in `overrides/config/`.
- **Server compatibility** overhauled — dedicated server pack rebuilt (339 server-side mods, 65 client-only excluded).
- **Starter items** — Food Book item ID updated to match new SoL mod.

### 🛠 Fixes (continued)
- **Scroll loot pools repaired** — 16 stale scroll IDs in `scroll_loot_tables.js` were left behind by the Session 12 consolidation and silently rolled dead NBT in chests. Remapped to their canonical IDs:
  - `rec_atlas`, `rec_via_romana`, `wanderers_notes` → `long_road`
  - `rec_music`, `rec_etching` → `sound_archive`
  - `rec_seasons`, `rec_meadow` → `cultivated_table`
  - `rec_beachparty`, `rec_winter_wear` → `herbal_arts`
  - `rec_bounty`, `warlord_compact`, `rec_dummy` → `rec_companions`
  - `rec_carry`, `rec_pack` → `rec_horses`
  - `survival_torches` → `kindled_fire`
  - Village houses, shipwrecks, igloos, mineshafts, dungeons, pyramids, jungle temples, pillager outposts, buried treasure, stronghold library, and ancient city pools all now hand out scrolls that actually exist.
- **Warden fight quest fixed** — `ch08_r_warden_fight.json` was pointing at a non-existent `sinborn:scrolls/sculk_warning` advancement. Restored to `sculk_warding` to match the advancement file and config on disk. Quest now completes correctly when the scroll is found.
- **Sculk scroll naming converged** — the Session 12 rename had partially landed (KubeJS used `warning`, advancements/configs used `warding`). Pack now consistently uses `sculk_warding` across all five layers (config, advancement, KubeJS SCROLL_IDS, loot table, quest reference).

### 🍽 Food Cravings — Mod Coverage
- 55 new food items added to the Food Memory pool: Witherstorm Delight (22), Miner's Delight (5), Vintage Delight (7), Compat Delight (14), Nether Vinery (2), Delightful Creators (3). These mods were previously invisible to the craving rotation.

### 📖 Behind the Scenes
- Scroll system fully audited and consolidated (8 canonical scrolls, 16 gate quests redirected).
- 414 mods now have Obsidian vault pages with icons, links, and category color-coding.
- Scroll Wiki authored ([[Scroll Wiki]]) — full hub doc covering the three-layer architecture, drop sources, research process, and authoring guide.

---

## v1.1.1 — Hotfix

### Crash Fixes
- **Fixed crash when any mob dies** — all 9 scroll drop scripts were using `event.drops.add()` which injects raw ItemStacks into an ItemEntity list, causing a ClassCastException. Replaced with `event.addDrop()` (116 occurrences across 9 scripts)
- **Fixed scroll drop scripts crashing on entity type checks** — `event.entity.type` returns a Java object, not a string. Calling `.startsWith()` on it threw a TypeError. Added string coercion in all 9 scripts
- Fixed `fixes.js` spamming "No such element pressure:pressure_resistance" error every 2 seconds
- Fixed `eye_loot.js` crash on load — removed broken APIs incompatible with KubeJS 6
- Fixed `food_memory.js` crash when non-player entities (wolves, foxes) eat food

### Mod Swap
- Replaced **Sleeping Overhaul 2** with **Seamless Sleep** — Sleeping Overhaul's timelapse mixin was crashing the game on random entity ticks

### Cold Sweat Tuning
- Water now cools the player instead of heating — added water as a cooling block and set per-biome water temperatures (desert 62°F, ocean 45°F, frozen 32°F, etc.)
- World temperature gauge moved to the left side of the hotbar to avoid overlap with the roll button
- Disabled Cold Sweat "Auto Update" to prevent config overwrites on boot

### Economy
- **All villager trades now use Numismatics cogs instead of emeralds** — applies to both vanilla and MCA villagers, plus wandering traders
- MCA village taxes now collect cogs instead of emeralds
- Villager Recruits mod now uses cogs as recruitment currency

### Scroll Drop Fixes
- **Fixed villager scroll drops being 100% instead of intended rates** — operator precedence bug made vanilla/male MCA villager drops unconditional. Affected 6 scroll drops across 3 scripts
- MCA villagers (`mca:male_villager`, `mca:female_villager`) now correctly drop scrolls — previously only vanilla `minecraft:villager` was checked, but MCA replaces all vanilla villagers

### Starter Kit
- Starter backpack, tent, and sleeping bag now come in coordinated complementary color kits (tactical/outdoor palette — blacks, grays, olives, navy, dark reds, burnt orange)
- Each new player gets a randomly selected kit from 9 curated combinations

### Config Fixes
- Fixed sbf_utils configured for FTB Quests (not installed) — cleared broken inventory button and starting items
- Fixed starter backpack quest book not appearing — item ID typo
- Added 5 bread to starter backpack
- Fixed Path to Divinity scroll referencing wrong items — now gates PTD mod items (Philosopher's Stone, Soul Keeper, etc.) instead of totem of undying
- Removed 3 missing mod references from scroll configs (bakery, brewery, candlelight) — these "Let's Do" mods aren't installed; scrolls still gate their paired mods
- World temperature gauge moved further left to clear the offhand slot

### World Generation
- Abyssal Chasms spawn more frequently — lowered rarity offset and widened continentalness range so `/locate` reliably finds one

### Field Guide
- Added 20+ modded bosses to the boss category — Cataclysm, Alex's Caves, Mowzie's Mobs, Ice & Fire, Iron's Spellbooks, Aquamirae, Celestisynth, and more were incorrectly listed as monsters/animals

### Known Issues
- Critters and Companions: Ferrets can crash the game when attacking. Avoid ferrets or check for a mod update

---

## v1.1.0 — The Meal Update

Every civilization that entered the End was consumed by it. The Sinborn consume what waits inside.

---

### Questbook Overhaul
- Consolidated 120 quest groups into 8 clean categories: The Journey, Combat Log, Scrolls & Research, Survival, Technology, Crafting, Lore, The Twelve Eyes
- **All 524 quests now have real rewards** — boss drops, crafting materials, progression gear, and themed loot alongside Numismatics coins
  - Combat hunts reward actual boss drops (ignitium ingots, dragon blood, gorgon heads, nether stars, etc.)
  - Main phase quests reward progression items (cooking pot, water wheel, brass, netherite)
  - Survival, tech, and craft quests reward thematic materials
- Quest icons now show the actual reward item instead of random decorative blocks

### Stamina System — Full Integration
- Peak Stamina now recognizes **all modded armor and weapons** — Ice & Fire dragonsteel, Cataclysm ignitium/cursium, Celestisynth cosmic gear, Simply Swords, and more (~130 items)
- **70+ modded foods** now restore stamina (Farmer's Delight, Cataclysm, Alex's Delight, End's Delight)
- **30 status effects** now drain stamina — thirst, temperature extremes, radiation, sculk sickness, Cataclysm boss debuffs (blazing brand, bone fracture, stun), Aquamirae crystallization, Iron's Spellbooks combat effects, Mowzie's frozen
- Fixed 7 vanilla food entries that were silently broken (stamina penalty resistance on cooked meats/fish wasn't applying)

### Food Cravings — Modded Food Support
- Food Desire craving pool expanded from ~70 to **250+ foods** across all installed food mods
- Covers meat, fish, soups, teas, wines, cocktails, cheeses, pastries, and more from Farm & Charm, Farmer's Delight+, Vinery, Herbal Brews, Beach Party, Meadow, End's Delight, and others

### Sculk Sickness — Lifesteal Integration
- Dying while infected with Sculk Sickness now costs **1 Lifesteal heart** instead of using a separate health system
- Lost hearts show up in your Lifesteal heart count and **can be recovered with Heart Crystals**
- Floor at 3 hearts — sculk alone can't eliminate you

### Starter Kit
- Starter items now load **inside your backpack** instead of cluttering your hotbar
- Removed duplicate combat manual (the mod already gives you one)
- Lore book updated

### Wither Storm Safety
- Command blocks dropped by the Wither Storm are now automatically converted to command block fragments for survival players — no more accidental Wither Storm spam

### Eye Recovery Fix
- The Eye recovery system (detects when quest Eyes are destroyed and re-spawns them) is now functional — was broken due to incorrect event registration

### Bug Fixes
- Fixed 7 missing semicolons in Peak Stamina food config (penalty resistance buffs were silently failing)
- Fixed Eye recovery script using wrong KubeJS event
- Disabled broken villager emerald-to-cog trade swap (was throwing errors every load)
- Removed duplicate sculk death handler that conflicted with Lifesteal integration

## See Also

- [[Dev Log]] — Session-by-session build history
- [[Modpack goal]] — High-level pack goals and design constraints
- [[sinborn_release_state]] — Live Modrinth v2 state and version history
