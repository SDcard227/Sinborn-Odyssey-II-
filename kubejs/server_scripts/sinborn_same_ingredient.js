// ============================================================
// SINBORN ODYSSEY 2 - same ingredient, any mod (generated 2026-12-10)
//
// Doubled ingredients (two mods each make a cucumber, a salt, a
// steel ingot...) are put in one tag per group, sinborn:same/<name>.
// Then the listed recipes (an exact twin used as ONE OF SEVERAL
// different ingredients) are rewritten so that slot takes the tag.
//
// Only ingredient keys are touched. Never result, results, output,
// container, remainder or anything like them. Count/amount and other
// fields next to "item" stay as they are. Nothing is removed or hidden.
// Tag files for the tag-side half live in kubejs/data/*/tags/items.
// ============================================================

// (1) twin groups: name -> item ids
const SAME = {
 "acorn": [
  "crittersandcompanions:acorn",
  "delightful:acorn"
 ],
 "allium_cake": [
  "compatdelight:allium_cake",
  "unusual_delight:allium_cake"
 ],
 "amethyst_apple": [
  "mineraldelight:amethyst_apple",
  "unusual_delight:amethyst_apple"
 ],
 "angler_fish": [
  "spawn:angler_fish",
  "tide:anglerfish"
 ],
 "animal_fat": [
  "delightful:animal_fat",
  "hardcore_torches:animal_fat"
 ],
 "apple_jam": [
  "fruitsdelight:apple_jelly",
  "hearthandharvest:apple_jam"
 ],
 "apple_juice": [
  "unusual_delight:apple_juice",
  "vinery:apple_juice"
 ],
 "apple_slices": [
  "ratatouille_fried_delights:apple_slices",
  "some_assembly_required:apple_slices"
 ],
 "bag_of_flour": [
  "farm_and_charm:flour_bag",
  "hearthandharvest:flour_bag"
 ],
 "baked_apple": [
  "burnt:baked_apple",
  "hearthandharvest:baked_apple"
 ],
 "barley": [
  "farm_and_charm:barley",
  "verdant:barley"
 ],
 "batter": [
  "hearthandharvest:batter",
  "rusticdelight:batter"
 ],
 "beer": [
  "brewinandchewin:beer",
  "hearthandharvest:beer"
 ],
 "black_concrete": [
  "minecraft:black_concrete",
  "tfmg:black_concrete"
 ],
 "blue_concrete": [
  "minecraft:blue_concrete",
  "tfmg:blue_concrete"
 ],
 "blueberry_jam": [
  "fruitsdelight:blueberry_jelly",
  "hearthandharvest:blueberry_jam"
 ],
 "brass_bars": [
  "create:brass_bars",
  "createdeco:brass_bars"
 ],
 "bronze_ingot": [
  "createbigcannons:bronze_ingot",
  "dungeons_and_combat:bronze_ingot"
 ],
 "brown_concrete": [
  "minecraft:brown_concrete",
  "tfmg:brown_concrete"
 ],
 "burger_bun": [
  "ratatouille_fried_delights:burger_bun",
  "some_assembly_required:burger_bun"
 ],
 "butter": [
  "farm_and_charm:butter",
  "hearthandharvest:butter",
  "ratatouille_fried_delights:butter",
  "youkaisfeasts:butter"
 ],
 "calamari_roll": [
  "culturaldelights:calamari_roll",
  "rusticdelight:calamari_roll"
 ],
 "caramel": [
  "compatdelight:caramel",
  "hearthandharvest:caramel"
 ],
 "cast_iron_ingot": [
  "createbigcannons:cast_iron_ingot",
  "tfmg:cast_iron_ingot"
 ],
 "cast_iron_nugget": [
  "createbigcannons:cast_iron_nugget",
  "tfmg:cast_iron_nugget"
 ],
 "cheese": [
  "alexsmobsdelight:cheese",
  "dungeons_and_combat:cheese",
  "ratatouille_fried_delights:cheese",
  "tidesdelight:cheese"
 ],
 "cheese_pizza": [
  "hearthandharvest:cheese_pizza",
  "vintagedelight:cheese_pizza"
 ],
 "cheese_pizza_slice": [
  "hearthandharvest:cheese_pizza_slice",
  "vintagedelight:cheese_pizza_slice"
 ],
 "cheese_slice": [
  "hearthandharvest:cheese_slice",
  "ratatouille_fried_delights:cheese_slice",
  "vintagedelight:cheese_slice"
 ],
 "cheese_wheel": [
  "hearthandharvest:cheese_wheel",
  "meadow:cheese_block",
  "vintagedelight:cheese_wheel"
 ],
 "cherry": [
  "hearthandharvest:cherry",
  "vinery:cherry"
 ],
 "cherry_jam": [
  "compatdelight:cherry_jem",
  "hearthandharvest:cherry_jam"
 ],
 "cherry_juice": [
  "compatdelight:cherry_juice",
  "hearthandharvest:cherry_juice"
 ],
 "cherry_pie": [
  "compatdelight:cherry_pie",
  "hearthandharvest:cherry_pie"
 ],
 "cherry_wine": [
  "hearthandharvest:cherry_wine",
  "vinery:cherry_wine"
 ],
 "clam": [
  "crittersandcompanions:clam",
  "spawn:clam"
 ],
 "cocoa_powder": [
  "foragersinsight:cocoa_powder",
  "ratatouille:cocoa_powder"
 ],
 "coconut": [
  "beachparty:coconut",
  "ecologics:coconut",
  "would:coconut"
 ],
 "cooked_calamari": [
  "culturaldelights:cooked_calamari",
  "rusticdelight:cooked_calamari"
 ],
 "cooked_cod": [
  "farm_and_charm:cooked_cod",
  "minecraft:cooked_cod"
 ],
 "cooked_lanternfish": [
  "alexscaves:cooked_lanternfish",
  "sullysmod:cooked_lanternfish"
 ],
 "cooked_lanternfish_slice": [
  "alexscavesdelight:cut_cooked_lanternfish",
  "caves_delight:cooked_lanternfish_slice"
 ],
 "cooked_radgill_slice": [
  "alexscavesdelight:cut_cooked_radgill",
  "cavedelight:cooked_radgill_slice",
  "caves_delight:cooked_radgill_slice"
 ],
 "cooked_salmon": [
  "farm_and_charm:cooked_salmon",
  "minecraft:cooked_salmon"
 ],
 "cooked_sausage": [
  "caves_delight:cooked_sausage",
  "hearthandharvest:cooked_sausage"
 ],
 "cooked_trilocaris_slice": [
  "alexscavesdelight:cut_cooked_trilocararis",
  "cavedelight:cooked_trilocaris_slice",
  "caves_delight:cooked_trilocaris_slice"
 ],
 "cooked_tripodfish_slice": [
  "alexscavesdelight:cut_cooked_tripodfish",
  "caves_delight:cooked_tripodfish_slice"
 ],
 "cooking_oil": [
  "hearthandharvest:cooking_oil",
  "rusticdelight:cooking_oil"
 ],
 "copper_bars": [
  "create:copper_bars",
  "createdeco:copper_bars"
 ],
 "copper_nugget": [
  "create:copper_nugget",
  "iceandfire:copper_nugget"
 ],
 "copper_wire": [
  "create_new_age:copper_wire",
  "powergrid:wire",
  "simpleradio:copper_wire",
  "tfmg:copper_wire"
 ],
 "corn": [
  "farm_and_charm:corn",
  "hearthandharvest:corn"
 ],
 "corn_kernels": [
  "culturaldelights:corn_kernels",
  "farm_and_charm:kernels",
  "hearthandharvest:corn_kernels"
 ],
 "cotton": [
  "hearthandharvest:cotton",
  "rusticdelight:cotton_boll"
 ],
 "cotton_seeds": [
  "hearthandharvest:cotton_seeds",
  "rusticdelight:cotton_seeds",
  "weaversparadise:cotton_seeds"
 ],
 "crab_meat": [
  "ecologics:crab_meat",
  "youkaisfeasts:crab_meat"
 ],
 "crimson_scales": [
  "immersive_weathering:crimson_scales",
  "verdant:crimson_scales"
 ],
 "crow_feather": [
  "hearthandharvest:crow_feather",
  "messenger_crow:crow_feather"
 ],
 "crushed_raw_lithium": [
  "createmetalwork:crushed_raw_lithium",
  "tfmg:crushed_raw_lithium"
 ],
 "cucumber": [
  "compatdelight:cucumber",
  "culturaldelights:cucumber",
  "vintagedelight:cucumber",
  "youkaisfeasts:cucumber"
 ],
 "cucumber_seeds": [
  "culturaldelights:cucumber_seeds",
  "vintagedelight:cucumber_seeds",
  "youkaisfeasts:cucumber_seeds"
 ],
 "cucumber_slice": [
  "compatdelight:cut_cucumber",
  "youkaisfeasts:cucumber_slice"
 ],
 "cyan_concrete": [
  "minecraft:cyan_concrete",
  "tfmg:cyan_concrete"
 ],
 "dog_food": [
  "farm_and_charm:dog_food",
  "farmersdelight:dog_food"
 ],
 "dough": [
  "create:dough",
  "farm_and_charm:dough"
 ],
 "eggplant": [
  "compatdelight:eggplant",
  "culturaldelights:eggplant"
 ],
 "flour": [
  "farm_and_charm:flour",
  "hearthandharvest:flour"
 ],
 "ghast_tentacle": [
  "dungeonsdelight:ghast_tentacle",
  "unusual_delight:ghast_tentacle"
 ],
 "glow_berry_jam": [
  "compatdelight:glow_berries_jem",
  "hearthandharvest:glow_berry_jam"
 ],
 "glow_squid": [
  "culturaldelights:glow_squid",
  "miners_delight:glow_squid"
 ],
 "goat_cheese_wheel": [
  "hearthandharvest:goat_cheese_wheel",
  "meadow:goat_cheese_block"
 ],
 "gray_concrete": [
  "minecraft:gray_concrete",
  "tfmg:gray_concrete"
 ],
 "green_concrete": [
  "minecraft:green_concrete",
  "tfmg:green_concrete"
 ],
 "hoglin_hide": [
  "cold_sweat:hoglin_hide",
  "mynethersdelight:hoglin_hide"
 ],
 "honey_cookie": [
  "compatdelight:honey_cookie",
  "farmersdelight:honey_cookie"
 ],
 "hotdog": [
  "caves_delight:hotdog",
  "mynethersdelight:hotdog"
 ],
 "industrial_iron_window": [
  "create:industrial_iron_window",
  "createdeco:industrial_iron_window"
 ],
 "jar": [
  "aquamirae_delight:jar",
  "hearthandharvest:jar",
  "redeco:jar"
 ],
 "jerky": [
  "brewinandchewin:jerky",
  "hearthandharvest:jerky"
 ],
 "light_blue_concrete": [
  "minecraft:light_blue_concrete",
  "tfmg:light_blue_concrete"
 ],
 "light_gray_concrete": [
  "minecraft:light_gray_concrete",
  "tfmg:light_gray_concrete"
 ],
 "lime_concrete": [
  "minecraft:lime_concrete",
  "tfmg:lime_concrete"
 ],
 "limestone": [
  "create:limestone",
  "meadow:limestone",
  "quark:limestone"
 ],
 "magenta_concrete": [
  "minecraft:magenta_concrete",
  "tfmg:magenta_concrete"
 ],
 "matcha": [
  "delightful:matcha",
  "youkaisfeasts:matcha"
 ],
 "mead": [
  "brewinandchewin:mead",
  "hearthandharvest:mead",
  "vinery:mead",
  "youkaisfeasts:mead"
 ],
 "meat_pizza": [
  "hearthandharvest:meat_pizza",
  "vintagedelight:meat_pizza"
 ],
 "meat_pizza_slice": [
  "hearthandharvest:meat_pizza_slice",
  "vintagedelight:meat_pizza_slice"
 ],
 "melon_jam": [
  "fruitsdelight:melon_jelly",
  "hearthandharvest:melon_jam"
 ],
 "melon_juice": [
  "farmersdelight:melon_juice",
  "unusual_delight:melon_juice"
 ],
 "minced_beef": [
  "farm_and_charm:minced_beef",
  "farmersdelight:minced_beef"
 ],
 "oat": [
  "farm_and_charm:oat",
  "vintagedelight:oat"
 ],
 "oat_bale": [
  "farm_and_charm:oat_ball",
  "vintagedelight:oat_bale"
 ],
 "oat_seeds": [
  "farm_and_charm:oat_seeds",
  "vintagedelight:oat_seeds"
 ],
 "onion": [
  "farm_and_charm:onion",
  "farmersdelight:onion"
 ],
 "orange_concrete": [
  "minecraft:orange_concrete",
  "tfmg:orange_concrete"
 ],
 "pancake": [
  "hearthandharvest:pancake",
  "ratatouille_fried_delights:pancake",
  "rusticdelight:pancake"
 ],
 "peanut": [
  "hearthandharvest:peanut",
  "vintagedelight:peanut"
 ],
 "pepper_powder": [
  "barbequesdelight:pepper_powder",
  "mynethersdelight:pepper_powder"
 ],
 "permafrost": [
  "immersive_weathering:permafrost",
  "quark:permafrost"
 ],
 "pickle": [
  "culturaldelights:pickle",
  "vintagedelight:pickle"
 ],
 "pink_concrete": [
  "minecraft:pink_concrete",
  "tfmg:pink_concrete"
 ],
 "pitchfork": [
  "farm_and_charm:pitchfork",
  "hearthandharvest:pitchfork"
 ],
 "pizza": [
  "brewinandchewin:pizza",
  "hearthandharvest:pizza"
 ],
 "pizza_slice": [
  "brewinandchewin:pizza_slice",
  "hearthandharvest:pizza_slice"
 ],
 "prickly_pear_juice": [
  "compatdelight:prickly_pear_juice",
  "delightful:prickly_pear_juice"
 ],
 "purple_concrete": [
  "minecraft:purple_concrete",
  "tfmg:purple_concrete"
 ],
 "quiche": [
  "brewinandchewin:quiche",
  "ramadandelight:quiche"
 ],
 "quiche_slice": [
  "brewinandchewin:quiche_slice",
  "ramadandelight:quiche_slice"
 ],
 "radgill_slice": [
  "alexscavesdelight:cut_radgill",
  "cavedelight:radgill_slice"
 ],
 "raw_calamari": [
  "culturaldelights:raw_calamari",
  "rusticdelight:calamari"
 ],
 "raw_pasta": [
  "farm_and_charm:raw_pasta",
  "farmersdelight:raw_pasta"
 ],
 "raw_sausage": [
  "caves_delight:raw_sausage",
  "hearthandharvest:raw_sausage",
  "ratatouille:raw_sausage"
 ],
 "raw_silver": [
  "dungeons_and_combat:raw_silver",
  "iceandfire:raw_silver"
 ],
 "raw_silver_block": [
  "dungeons_and_combat:raw_silver_block",
  "iceandfire:raw_silver_block"
 ],
 "raw_trilocaris_slice": [
  "cavedelight:raw_trilocaris_slice",
  "caves_delight:raw_trilocaris_slice"
 ],
 "raw_venison": [
  "luminousworld:raw_venison",
  "youkaisfeasts:raw_venison"
 ],
 "red_concrete": [
  "minecraft:red_concrete",
  "tfmg:red_concrete"
 ],
 "red_grape": [
  "vinery:red_grape",
  "youkaisfeasts:red_grape"
 ],
 "red_grape_juice": [
  "hearthandharvest:red_grape_juice",
  "youkaisfeasts:red_grape_juice"
 ],
 "red_grape_seeds": [
  "vinery:red_grape_seeds",
  "youkaisfeasts:red_grape_seeds"
 ],
 "red_wine": [
  "vinery:red_wine",
  "youkaisfeasts:red_wine"
 ],
 "rope": [
  "farmersdelight:rope",
  "supplementaries:rope"
 ],
 "rope_coil": [
  "hearthandharvest:rope_coil",
  "quark:rope"
 ],
 "rotten_tomato": [
  "farm_and_charm:rotten_tomato",
  "farmersdelight:rotten_tomato"
 ],
 "salt": [
  "compatdelight:salt",
  "hearthandharvest:salt",
  "ratatouille:salt",
  "unusual_delight:salt"
 ],
 "salt_block": [
  "desert:salt_block",
  "hearthandharvest:salt_block",
  "vintagedelight:salt_block"
 ],
 "scorpion_tail": [
  "desert:scorpion_tail",
  "dungeons_and_combat:scorpion_tail"
 ],
 "silver_block": [
  "dungeons_and_combat:silver_block",
  "iceandfire:silver_block"
 ],
 "silver_ingot": [
  "dungeons_and_combat:silver_ingot",
  "iceandfire:silver_ingot"
 ],
 "silver_nugget": [
  "dungeons_and_combat:silver_nugget",
  "iceandfire:silver_nugget"
 ],
 "silver_ore": [
  "dungeons_and_combat:silver_ore",
  "iceandfire:silver_ore"
 ],
 "slice_of_pumpkin_pie": [
  "delightfulcreators:pumpkin_pie_slice",
  "farmersdelight:pumpkin_pie_slice"
 ],
 "spider_leg": [
  "miners_delight:spider_leg",
  "unusual_delight:spider_leg"
 ],
 "spoon": [
  "compatdelight:spoon",
  "cuffed:spoon"
 ],
 "squid": [
  "culturaldelights:squid",
  "miners_delight:squid"
 ],
 "steel_ingot": [
  "dungeons_and_combat:steel_ingot",
  "createbigcannons:steel_ingot"
 ],
 "sugar_cane_bundle": [
  "hearthandharvest:sugar_cane_bundle",
  "quark:sugar_cane_block"
 ],
 "sugar_cube": [
  "supplementaries:sugar_cube",
  "unusual_delight:sugar_cube"
 ],
 "sulfur_dust": [
  "tfmg:sulfur_dust",
  "burnt_additions:sulphur"
 ],
 "sunflower": [
  "minecraft:sunflower",
  "spawn:sunflower"
 ],
 "sunflower_seeds": [
  "hearthandharvest:sunflower_seeds",
  "ratatouille_fried_delights:sunflower_seeds",
  "spawn:sunflower_seeds"
 ],
 "sweet_berry_jam": [
  "brewinandchewin:sweet_berry_jam",
  "hearthandharvest:sweet_berry_jam"
 ],
 "tentacles": [
  "miners_delight:tentacles",
  "oceansdelight:tentacles"
 ],
 "terracotta_bowl": [
  "handcrafted:terracotta_bowl",
  "thirst:terracotta_bowl"
 ],
 "thatch": [
  "beachparty:thatch",
  "quark:thatch"
 ],
 "tomato": [
  "farm_and_charm:tomato",
  "farmersdelight:tomato"
 ],
 "tomato_seeds": [
  "farm_and_charm:tomato_seeds",
  "farmersdelight:tomato_seeds"
 ],
 "tomato_slices": [
  "ratatouille_fried_delights:tomato_slices",
  "some_assembly_required:tomato_slices"
 ],
 "tortilla": [
  "culturaldelights:tortilla",
  "hearthandharvest:tortilla"
 ],
 "tuna_roll": [
  "spawn:tuna_roll",
  "tidesdelight:tuna_roll"
 ],
 "tuna_slice": [
  "spawn:tuna_slice",
  "tidesdelight:tuna_slice"
 ],
 "walnut": [
  "ecologics:walnut",
  "would:walnut"
 ],
 "warped_scales": [
  "immersive_weathering:warped_scales",
  "verdant:warped_scales"
 ],
 "wheat_flour": [
  "create:wheat_flour",
  "foragersinsight:wheat_flour"
 ],
 "white_concrete": [
  "minecraft:white_concrete",
  "tfmg:white_concrete"
 ],
 "white_flag": [
  "burnt:white_flag",
  "supplementaries:flag_white"
 ],
 "white_grape": [
  "vinery:white_grape",
  "youkaisfeasts:white_grape"
 ],
 "white_grape_seeds": [
  "vinery:white_grape_seeds",
  "youkaisfeasts:white_grape_seeds"
 ],
 "wild_coffee": [
  "herbalbrews:wild_coffee_plant",
  "rusticdelight:wild_coffee"
 ],
 "wild_corn": [
  "culturaldelights:wild_corn",
  "farm_and_charm:wild_corn"
 ],
 "wild_cotton": [
  "hearthandharvest:wild_cotton",
  "rusticdelight:wild_cotton",
  "weaversparadise:wild_cotton"
 ],
 "wild_cucumbers": [
  "culturaldelights:wild_cucumbers",
  "vintagedelight:wild_cucumbers"
 ],
 "wild_peanuts": [
  "hearthandharvest:wild_peanuts",
  "vintagedelight:wild_peanuts"
 ],
 "yellow_concrete": [
  "minecraft:yellow_concrete",
  "tfmg:yellow_concrete"
 ],
 "zinc_sheet": [
  "createdeco:zinc_sheet",
  "powergrid:zinc_sheet"
 ]
};

// (3) recipes to rewrite: recipe id -> groups whose twins are replaced
const RECIPES = {
 "alexscavesdelight:acid_pasta": [
  "raw_pasta"
 ],
 "alexscavesdelight:lanternfish_roll": [
  "cooked_lanternfish_slice"
 ],
 "alexscavesdelight:lanternfish_soup": [
  "cooked_lanternfish"
 ],
 "alexscavesdelight:mussel_soup": [
  "tomato"
 ],
 "alexscavesdelight:radgill_roll": [
  "cooked_radgill_slice"
 ],
 "alexscavesdelight:trilocararis_roll": [
  "cooked_trilocaris_slice"
 ],
 "alexscavesdelight:tripodfish_roll": [
  "cooked_tripodfish_slice"
 ],
 "alexsmobs:hummingbird_feeder": [
  "sunflower"
 ],
 "alexsmobsdelight:cooking/ants_climbing_a_tree": [
  "minced_beef"
 ],
 "brewinandchewin:fermenting/strongroot_ale_from_beer": [
  "jerky"
 ],
 "burnt:golden_apple": [
  "baked_apple"
 ],
 "burnt_additions:fire_barrel_sulphur": [
  "sulfur_dust"
 ],
 "burnt_additions:match": [
  "sulfur_dust"
 ],
 "cavedelight:cooking/dino_chop_pasta": [
  "raw_pasta"
 ],
 "cavedelight:cooking/dino_chop_pasta_with_chop": [
  "raw_pasta"
 ],
 "cavedelight:cooking/gamma_spaghetti": [
  "raw_pasta"
 ],
 "cavedelight:cooking/honey_glazed_dino_nugget": [
  "onion"
 ],
 "cavedelight:cooking/radgill_stew": [
  "onion"
 ],
 "cavedelight:cooking/slam_ramen": [
  "raw_pasta"
 ],
 "cavedelight:cooking/stuffed_trilo_tails": [
  "onion"
 ],
 "cavedelight:cooking/tectonic_pasta": [
  "onion",
  "raw_pasta",
  "tomato"
 ],
 "cavedelight:cooking/trilocaris_noodle_soup": [
  "raw_pasta",
  "raw_trilocaris_slice"
 ],
 "cavedelight:slam_breakfast": [
  "onion"
 ],
 "cavedelight:slam_burger": [
  "tomato"
 ],
 "cavedelight:volcanic_chop": [
  "onion"
 ],
 "cavedelight:volcanic_chop_from_dinosaur_cut": [
  "onion"
 ],
 "caves_delight:compat/create/deploying/hotdog": [
  "cooked_sausage"
 ],
 "caves_delight:cooking/sea_noodle_soup": [
  "cooked_lanternfish_slice"
 ],
 "caves_delight:cooking/toxic_turf": [
  "cooked_radgill_slice"
 ],
 "caves_delight:crafting/gummy_burger": [
  "onion",
  "tomato"
 ],
 "caves_delight:crafting/hotdog": [
  "cooked_sausage"
 ],
 "caves_delight:crafting/slam_burger": [
  "onion",
  "tomato"
 ],
 "caves_delight:crafting/stuffed_spelunkie": [
  "raw_sausage"
 ],
 "compatdelight:bossdelight/dragon_egg_soup": [
  "raw_pasta"
 ],
 "compatdelight:coraldelight/brain_coral_pasta": [
  "raw_pasta"
 ],
 "compatdelight:ecologicsdelight/crab_stew": [
  "crab_meat"
 ],
 "compatdelight:ecologicsdelight/prickly_pear_glazed_coconut_block": [
  "coconut",
  "walnut"
 ],
 "compatdelight:ecologicsdelight/walnut_cookie": [
  "walnut"
 ],
 "compatdelight:ecologicsdelight/walnut_salad": [
  "walnut"
 ],
 "compatdelight:ingredientsdelight/fork": [
  "spoon"
 ],
 "compatdelight:ingredientsdelight/pepper": [
  "salt"
 ],
 "compatdelight:ingredientsdelight/spices": [
  "salt"
 ],
 "compatdelight:mowziesdelight/hamburger_of_umvuthana": [
  "tomato"
 ],
 "compatdelight:naturedelight/pasta_with_mangrove": [
  "raw_pasta"
 ],
 "compatdelight:naturedelight/weeping_vines_pasta": [
  "raw_pasta"
 ],
 "compatdelight:sweetdelight/chocolate_caramel": [
  "caramel"
 ],
 "compatdelight:vegetablesdelight/canned_cucumber": [
  "cucumber",
  "salt"
 ],
 "compatdelight:vegetablesdelight/mix_vegetable_salad": [
  "cucumber_slice"
 ],
 "compatdelight:vegetablesdelight/pickled_cucumber": [
  "cucumber",
  "salt"
 ],
 "compatdelight:vegetablesdelight/vegetable_salad": [
  "cucumber",
  "onion",
  "tomato"
 ],
 "create:crafting/materials/prismarine_alloy": [
  "copper_nugget"
 ],
 "create:crafting/secret_seasoning_powder": [
  "onion",
  "salt",
  "wheat_flour"
 ],
 "create:mixing/cake_batter": [
  "wheat_flour"
 ],
 "create:mixing/mince_meat": [
  "salt"
 ],
 "create:mixing/pulp": [
  "salt"
 ],
 "create:mixing/salty_dough": [
  "salt",
  "wheat_flour"
 ],
 "create_aquatic_ambitions:mixing/prismarine_alloy": [
  "copper_nugget"
 ],
 "create_new_age:deploying/copper_circuit": [
  "copper_wire"
 ],
 "create_oppenheimered:compacting/layer_cake": [
  "dough"
 ],
 "create_oppenheimered:deploying/electron_tube_from_notor_gizmo": [
  "copper_nugget"
 ],
 "createdeco:brass_catwalk_forge": [
  "brass_bars"
 ],
 "createdeco:brass_catwalk_railing_forge": [
  "brass_bars"
 ],
 "createdeco:brass_catwalk_stairs": [
  "brass_bars"
 ],
 "createdeco:copper_catwalk_forge": [
  "copper_bars"
 ],
 "createdeco:copper_catwalk_railing_forge": [
  "copper_bars"
 ],
 "createdeco:copper_catwalk_stairs": [
  "copper_bars"
 ],
 "createdeco:pearl_bricks": [
  "limestone"
 ],
 "culturaldelights:beef_burrito": [
  "tortilla"
 ],
 "culturaldelights:calamari_roll": [
  "raw_calamari"
 ],
 "culturaldelights:chicken_taco": [
  "tortilla"
 ],
 "culturaldelights:cooking/eggplant_parmesan": [
  "raw_pasta"
 ],
 "culturaldelights:fish_taco": [
  "tortilla"
 ],
 "culturaldelights:hearty_salad": [
  "cucumber"
 ],
 "culturaldelights:pork_wrap": [
  "tortilla"
 ],
 "delightful:candle_from_animal_fat": [
  "animal_fat"
 ],
 "delightful:food/cooking/dog_food_from_animal_fat": [
  "animal_fat"
 ],
 "delightful:food/cooking/fish_stew_from_animal_fat": [
  "animal_fat"
 ],
 "delightful:food/pie_crust_from_fat": [
  "animal_fat"
 ],
 "delightful:food/pie_crust_from_flour_and_fat": [
  "animal_fat"
 ],
 "delightful:food/smore_from_chocolate": [
  "honey_cookie"
 ],
 "delightful:integration/mynethersdelight/chilidog_from_cactus_chili": [
  "hotdog"
 ],
 "delightful:integration/supplementaries/soap_from_animal_fat": [
  "animal_fat"
 ],
 "desert:enchanted_scorpion_tail": [
  "scorpion_tail"
 ],
 "dungeons_and_combat:barros_luco_recipe": [
  "cheese"
 ],
 "dungeons_and_combat:blazing_ingot_recipe": [
  "steel_ingot"
 ],
 "dungeons_and_combat:bronze_barbarian_helmet": [
  "bronze_ingot"
 ],
 "dungeons_and_combat:bronze_dagger_recipe": [
  "bronze_ingot"
 ],
 "dungeons_and_combat:bronze_hammer_light": [
  "bronze_ingot"
 ],
 "dungeons_and_combat:bronze_hand_drill_recipe": [
  "bronze_ingot"
 ],
 "dungeons_and_combat:bronze_shield_recipe": [
  "bronze_ingot"
 ],
 "dungeons_and_combat:bronze_sword_recipe": [
  "bronze_ingot"
 ],
 "dungeons_and_combat:bronze_war_hammer_recipe": [
  "bronze_ingot"
 ],
 "dungeons_and_combat:cursed_lamp_recipe": [
  "steel_ingot"
 ],
 "dungeons_and_combat:dragonsteel_fire_light": [
  "steel_ingot"
 ],
 "dungeons_and_combat:dragonsteel_ice_katana_light": [
  "steel_ingot"
 ],
 "dungeons_and_combat:dragonsteel_ice_light": [
  "steel_ingot"
 ],
 "dungeons_and_combat:dragonsteel_katana_fire_light": [
  "steel_ingot"
 ],
 "dungeons_and_combat:dragonsteel_katana_lightning_light": [
  "steel_ingot"
 ],
 "dungeons_and_combat:dragonsteel_lightning_light": [
  "steel_ingot"
 ],
 "dungeons_and_combat:elden_sensu": [
  "steel_ingot"
 ],
 "dungeons_and_combat:light_upgrade_gravedigger": [
  "steel_ingot"
 ],
 "dungeons_and_combat:light_upgrade_long_katana": [
  "steel_ingot"
 ],
 "dungeons_and_combat:light_upgrade_pitchfork": [
  "steel_ingot"
 ],
 "dungeons_and_combat:mimy_recipe": [
  "steel_ingot"
 ],
 "dungeons_and_combat:mortar_and_pestle_poison": [
  "scorpion_tail"
 ],
 "dungeons_and_combat:proccesed_antidote": [
  "scorpion_tail",
  "steel_ingot"
 ],
 "dungeons_and_combat:silver_carrot_recipe": [
  "silver_nugget"
 ],
 "dungeons_and_combat:slimy_knife_recipe": [
  "steel_ingot"
 ],
 "dungeons_and_combat:steel_wolf_sword_light": [
  "steel_ingot"
 ],
 "dungeons_and_combat:true_sword_light": [
  "steel_ingot"
 ],
 "dungeonsdelight:monster_cooking/meals/chicken_jockey_sandwich": [
  "rotten_tomato"
 ],
 "dungeonsdelight:monster_cooking/meals/ghoulash": [
  "rotten_tomato"
 ],
 "dungeonsdelight:monster_cooking/meals/gyudon": [
  "onion"
 ],
 "dungeonsdelight:monster_cooking/meals/ossobuco_block": [
  "rotten_tomato"
 ],
 "dungeonsdelight:monster_cooking/meals/snuffledog": [
  "tomato"
 ],
 "dungeonsdelight:monster_cooking/meals/spider_salmagundi": [
  "onion"
 ],
 "ecologics:tropical_stew": [
  "crab_meat"
 ],
 "endersdelight:cooking/stuffed_shulker": [
  "tomato"
 ],
 "fantasy_armor:dawncrest_boots": [
  "sunflower"
 ],
 "fantasy_armor:dawncrest_chestplate": [
  "sunflower"
 ],
 "fantasy_armor:dawncrest_helmet": [
  "sunflower"
 ],
 "fantasy_armor:dawncrest_leggings": [
  "sunflower"
 ],
 "farm_and_charm:roaster/sausage_with_oat_patty": [
  "minced_beef"
 ],
 "farmersdelight:compacting/honey_cookie": [
  "wheat_flour"
 ],
 "farmersdelight:compacting/sweet_berry_cookie": [
  "wheat_flour"
 ],
 "farmersdelight:cooking/pasta_with_meatballs": [
  "minced_beef"
 ],
 "farmersdelight:cooking/pasta_with_slimeballs": [
  "raw_pasta"
 ],
 "farmersdelight:integration/create/mixing/pie_crust_from_mixing": [
  "wheat_flour"
 ],
 "farmersdelight:mutton_wrap": [
  "tortilla"
 ],
 "farmersdelight:rope_fence": [
  "rope"
 ],
 "farmersdelight:rope_fence_gate": [
  "rope"
 ],
 "farmersdelight:sequenced_assembly/apple_pie": [
  "wheat_flour"
 ],
 "farmersdelight:tomato_seeds": [
  "rotten_tomato",
  "tomato"
 ],
 "farmersrespite:chilidog_alt": [
  "hotdog"
 ],
 "foragersinsight:cooking/cod_and_pumpkin_stew": [
  "tomato"
 ],
 "foragersinsight:cooking/savory_pasta_roll": [
  "raw_pasta"
 ],
 "foragersinsight:cooking/woodland_pasta": [
  "raw_pasta"
 ],
 "foragersinsight:kelp_wrap": [
  "cooked_cod"
 ],
 "foragersinsight:rainbow_sandwich": [
  "tomato"
 ],
 "frightsdelight:jack_o_lantern_candy_basket": [
  "rope"
 ],
 "frightsdelight:melon_candy_basket": [
  "rope"
 ],
 "frightsdelight:pumpkin_candy_basket": [
  "rope"
 ],
 "handcrafted:blue_bowl": [
  "terracotta_bowl"
 ],
 "handcrafted:white_bowl": [
  "terracotta_bowl"
 ],
 "handcrafted:yellow_bowl": [
  "terracotta_bowl"
 ],
 "hearthandharvest:arrows_from_crow_feather": [
  "crow_feather"
 ],
 "hearthandharvest:blueberry_muffin": [
  "batter"
 ],
 "hearthandharvest:book_and_quill_with_crow_feather": [
  "crow_feather"
 ],
 "hearthandharvest:brush_from_crow_feather": [
  "crow_feather"
 ],
 "hearthandharvest:cake_from_batter": [
  "batter"
 ],
 "hearthandharvest:carrot_cake_from_batter": [
  "batter"
 ],
 "hearthandharvest:chicken_pot_pie": [
  "onion"
 ],
 "hearthandharvest:chocolate_cake_from_batter": [
  "batter"
 ],
 "hearthandharvest:cooking/biscuits_and_gravy": [
  "cooked_sausage"
 ],
 "hearthandharvest:cooking/candy_corn": [
  "corn_kernels"
 ],
 "hearthandharvest:cooking/caramel_apple": [
  "caramel"
 ],
 "hearthandharvest:cooking/cherry_jam": [
  "cherry"
 ],
 "hearthandharvest:cooking/cider_donut": [
  "cooking_oil"
 ],
 "hearthandharvest:cooking/croissant": [
  "butter"
 ],
 "hearthandharvest:cooking/macaroni_and_cheese": [
  "butter",
  "raw_pasta"
 ],
 "hearthandharvest:cooking/mashed_potatoes": [
  "butter"
 ],
 "hearthandharvest:cooking/pancake": [
  "batter",
  "butter"
 ],
 "hearthandharvest:cooking/peanut_butter": [
  "peanut"
 ],
 "hearthandharvest:cooking/popcorn": [
  "cooking_oil",
  "corn_kernels"
 ],
 "hearthandharvest:cooking/waffle": [
  "batter"
 ],
 "hearthandharvest:fermenting/pickled_beetroots": [
  "jar"
 ],
 "hearthandharvest:fermenting/pickled_cabbage": [
  "jar"
 ],
 "hearthandharvest:fermenting/pickled_carrots": [
  "jar"
 ],
 "hearthandharvest:fermenting/pickled_onions": [
  "jar",
  "onion"
 ],
 "hearthandharvest:fermenting/pickled_potatoes": [
  "jar"
 ],
 "hearthandharvest:flour_dough_from_egg": [
  "flour"
 ],
 "hearthandharvest:flour_dough_from_water_bottle": [
  "flour"
 ],
 "hearthandharvest:flour_dough_from_water_bucket": [
  "flour"
 ],
 "hearthandharvest:hops_salad": [
  "cooking_oil"
 ],
 "hearthandharvest:hot_dog": [
  "cooked_sausage"
 ],
 "hearthandharvest:meat_pizza_from_cheese_pizza": [
  "cheese_pizza"
 ],
 "hearthandharvest:pie_crust_from_flour": [
  "butter",
  "flour"
 ],
 "hearthandharvest:pizza_from_cheese_pizza": [
  "cheese_pizza"
 ],
 "hearthandharvest:raspberry_scone": [
  "batter",
  "butter"
 ],
 "hearthandharvest:raw_skewered_sausage": [
  "raw_sausage"
 ],
 "hearthandharvest:skewered_sausage": [
  "cooked_sausage"
 ],
 "hearthandharvest:taco": [
  "tomato",
  "tortilla"
 ],
 "hearthandharvest:uncooked_corn_on_the_cob": [
  "butter"
 ],
 "hearthandharvest:veggie_pizza_from_cheese_pizza": [
  "cheese_pizza"
 ],
 "immersive_weathering:crimson_hyphae_from_scales": [
  "crimson_scales"
 ],
 "immersive_weathering:crimson_hyphae_unstrip": [
  "crimson_scales"
 ],
 "immersive_weathering:crimson_stem_unstrip": [
  "crimson_scales"
 ],
 "immersive_weathering:warped_hyphae_from_scales": [
  "warped_scales"
 ],
 "immersive_weathering:warped_hyphae_unstrip": [
  "warped_scales"
 ],
 "immersive_weathering:warped_stem_unstrip": [
  "warped_scales"
 ],
 "jadensnetherexpansiondelight:pasta_with_cooked_hogham": [
  "raw_pasta"
 ],
 "lendersdelight:pasta_with_witherite": [
  "raw_pasta"
 ],
 "minecraft:compacting/cookie": [
  "wheat_flour"
 ],
 "minecraft:filling/arcane_essence_flour_filling": [
  "wheat_flour"
 ],
 "mineraldelight:shinybrothrecp": [
  "onion"
 ],
 "mynethersdelight:cooking/chilidog": [
  "minced_beef"
 ],
 "mynethersdelight:cooking/giant_takoyaki": [
  "onion"
 ],
 "mynethersdelight:cooking/hot_cream": [
  "pepper_powder"
 ],
 "mynethersdelight:cooking/scotch_eggs": [
  "minced_beef"
 ],
 "mynethersdelight:cooking/spicy_hoglin_stew": [
  "pepper_powder"
 ],
 "mynethersdelight:crafting/blaze_powder_alt": [
  "pepper_powder"
 ],
 "mynethersdelight:crafting/hoglin_trophy": [
  "hoglin_hide"
 ],
 "mynethersdelight:crafting/hotdog_with_mixed_salad": [
  "hotdog"
 ],
 "mynethersdelight:crafting/hotdog_with_nether_salad": [
  "hotdog"
 ],
 "mynethersdelight:crafting/magma_cake": [
  "pepper_powder"
 ],
 "mynethersdelight:crafting/sizzling_pudding": [
  "pepper_powder"
 ],
 "mynethersdelight:crafting/skoglin_trophy": [
  "hoglin_hide"
 ],
 "oceanic_delight:shrimp_chips": [
  "sunflower"
 ],
 "oceansdelight:stuffed_cod": [
  "rope"
 ],
 "oceansdelight:tentacle_on_a_stick": [
  "tentacles"
 ],
 "powergrid:sequenced_assembly/unetched_circuit_board": [
  "dough"
 ],
 "railways:mixing/palettes/dye/limestone": [
  "limestone"
 ],
 "ramadandelight:raw_kebab": [
  "minced_beef"
 ],
 "ratatouille_fried_delights:mixing/burger_bun_mold_unbaked": [
  "butter",
  "wheat_flour"
 ],
 "ratatouille_fried_delights:mixing/ketchup": [
  "tomato"
 ],
 "ratatouille_fried_delights:mixing/puff_pastry": [
  "butter",
  "wheat_flour"
 ],
 "ratatouille_fried_delights:mixing/raw_cheese": [
  "salt"
 ],
 "ratatouille_fried_delights:mixing/raw_chicken_nuggets": [
  "salt",
  "wheat_flour"
 ],
 "ratatouille_fried_delights:mixing/raw_fish_fillet": [
  "salt"
 ],
 "ratatouille_fried_delights:sequenced_assembly/hotcake_meal": [
  "butter",
  "pancake"
 ],
 "ratatouille_fried_delights:sequenced_assembly/raw_apple_pie": [
  "apple_slices"
 ],
 "redeco:azalea_terrarium": [
  "jar"
 ],
 "redeco:bamboo_terrarium": [
  "jar"
 ],
 "redeco:brown_mushroom_terrarium": [
  "jar"
 ],
 "redeco:crimson_fungus_terrarium": [
  "jar"
 ],
 "redeco:dripleaf_terrarium": [
  "jar"
 ],
 "redeco:fern_terrarium": [
  "jar"
 ],
 "redeco:flowering_azalea_terrarium": [
  "jar"
 ],
 "redeco:glowberry_terrarium": [
  "jar"
 ],
 "redeco:grass_terrarium": [
  "jar"
 ],
 "redeco:mangrove_terrarium": [
  "jar"
 ],
 "redeco:pink_petals_terrarium": [
  "jar"
 ],
 "redeco:red_mushroom_terrarium": [
  "jar"
 ],
 "redeco:sculk_terrarium": [
  "jar"
 ],
 "redeco:warped_fungus_terrarium": [
  "jar"
 ],
 "rusticdelight:cherry_blossom_pancakes": [
  "batter"
 ],
 "rusticdelight:chocolate_pancakes": [
  "batter"
 ],
 "rusticdelight:coffee_pancakes": [
  "batter"
 ],
 "rusticdelight:cooking/cherry_blossom_pancakes": [
  "batter"
 ],
 "rusticdelight:cooking/chocolate_pancakes": [
  "batter"
 ],
 "rusticdelight:cooking/coffee_pancakes": [
  "batter"
 ],
 "rusticdelight:cooking/fried_calamari": [
  "batter"
 ],
 "rusticdelight:cooking/fried_chicken": [
  "batter"
 ],
 "rusticdelight:cooking/fried_fish": [
  "batter"
 ],
 "rusticdelight:cooking/honey_pancakes": [
  "batter"
 ],
 "rusticdelight:cooking/pancakes": [
  "batter"
 ],
 "rusticdelight:cooking/pumpkin_pancakes": [
  "batter"
 ],
 "rusticdelight:cooking/vegetable_pancakes": [
  "batter"
 ],
 "rusticdelight:honey_pancakes": [
  "batter"
 ],
 "rusticdelight:pancakes": [
  "batter"
 ],
 "rusticdelight:pancakes_from_pancake": [
  "pancake"
 ],
 "rusticdelight:pumpkin_pancakes": [
  "batter"
 ],
 "rusticdelight:rice_roll_royale": [
  "calamari_roll"
 ],
 "rusticdelight:vegetable_pancakes": [
  "batter"
 ],
 "simpleradio:listener_module": [
  "copper_wire"
 ],
 "simpleradio:microphone": [
  "copper_wire"
 ],
 "simpleradio:radio": [
  "copper_wire"
 ],
 "simpleradio:radiosmither": [
  "copper_wire"
 ],
 "simpleradio:receiver": [
  "copper_wire"
 ],
 "simpleradio:receiving_module": [
  "copper_wire"
 ],
 "simpleradio:speaker": [
  "copper_wire"
 ],
 "simpleradio:speaker_module": [
  "copper_wire"
 ],
 "simpleradio:spuddie_talkie": [
  "copper_wire"
 ],
 "simpleradio:transceiver": [
  "copper_wire"
 ],
 "simpleradio:transmitter": [
  "copper_wire"
 ],
 "simpleradio:transmitting_module": [
  "copper_wire"
 ],
 "simpleradio:walkie_talkie": [
  "copper_wire"
 ],
 "spawn:cooking/crab_boil_block": [
  "onion"
 ],
 "spawn:hummingbird_feeder": [
  "sunflower"
 ],
 "tfmg:mixing/gunpowder": [
  "sulfur_dust"
 ],
 "tfmg:mixing/n_semiconductor": [
  "sulfur_dust"
 ],
 "tfmg:sequenced_assembly/potentiometer": [
  "copper_wire"
 ],
 "thirst:compat/create/terracotta_water_bowl": [
  "terracotta_bowl"
 ],
 "tidesdelight:anglerfish_hotpot": [
  "raw_pasta"
 ],
 "tidesdelight:barracuda_burger": [
  "tomato"
 ],
 "tidesdelight:caprese": [
  "tomato"
 ],
 "tidesdelight:crystal_shrimp_scampi": [
  "raw_pasta"
 ],
 "tidesdelight:grouper_caprese": [
  "tomato"
 ],
 "tidesdelight:poke_bowl": [
  "corn_kernels"
 ],
 "tidesdelight:seafood_paella": [
  "tomato"
 ],
 "tidesdelight:tuna_salad": [
  "onion"
 ],
 "unusual_delight:allcakerecp": [
  "sugar_cube"
 ],
 "unusual_delight:arbbcrecp": [
  "spider_leg"
 ],
 "unusual_delight:bluerecp": [
  "salt"
 ],
 "unusual_delight:candslimerecp": [
  "sugar_cube"
 ],
 "unusual_delight:ccakerecp": [
  "sugar_cube"
 ],
 "unusual_delight:clasnrecp": [
  "sugar_cube"
 ],
 "unusual_delight:coated_2": [
  "sugar_cube"
 ],
 "unusual_delight:coldjrecp": [
  "salt"
 ],
 "unusual_delight:dcakerecp": [
  "sugar_cube"
 ],
 "unusual_delight:depsoulrecp": [
  "salt"
 ],
 "unusual_delight:dryberryrecp": [
  "sugar_cube"
 ],
 "unusual_delight:frostrecp": [
  "sugar_cube"
 ],
 "unusual_delight:gbloodrecp": [
  "ghast_tentacle"
 ],
 "unusual_delight:ghastcreamrecp": [
  "ghast_tentacle"
 ],
 "unusual_delight:ghastrollrecp_2": [
  "ghast_tentacle"
 ],
 "unusual_delight:ghoulrecp": [
  "onion"
 ],
 "unusual_delight:glow_gummyrecp": [
  "sugar_cube"
 ],
 "unusual_delight:gpuddrecp": [
  "ghast_tentacle"
 ],
 "unusual_delight:gtoastreco": [
  "ghast_tentacle"
 ],
 "unusual_delight:lcakerecp": [
  "sugar_cube"
 ],
 "unusual_delight:nemomuf": [
  "sugar_cube"
 ],
 "unusual_delight:njambottlerecp": [
  "amethyst_apple"
 ],
 "unusual_delight:obread": [
  "salt"
 ],
 "unusual_delight:palapprecp": [
  "ghast_tentacle"
 ],
 "unusual_delight:paledumrecp": [
  "ghast_tentacle"
 ],
 "unusual_delight:palepoprecp": [
  "ghast_tentacle"
 ],
 "unusual_delight:pbreakrecp": [
  "ghast_tentacle"
 ],
 "unusual_delight:pbrecp": [
  "ghast_tentacle"
 ],
 "unusual_delight:ppierecp": [
  "sugar_cube"
 ],
 "unusual_delight:saltfishrecp": [
  "salt"
 ],
 "unusual_delight:sculkcandyrecp": [
  "sugar_cube"
 ],
 "unusual_delight:sculkpudrepc": [
  "sugar_cube"
 ],
 "unusual_delight:slimesyrecp": [
  "sugar_cube"
 ],
 "unusual_delight:spbabbecuerecp": [
  "spider_leg"
 ],
 "unusual_delight:spidermasgrecp": [
  "spider_leg"
 ],
 "unusual_delight:stirlightrecp": [
  "tomato"
 ],
 "unusual_delight:warpedvinerecp": [
  "salt"
 ],
 "unusual_delight:witherrosetrecp": [
  "sugar_cube"
 ],
 "verdant:crimson_hyphae_from_scales": [
  "crimson_scales"
 ],
 "verdant:crimson_hyphae_unstrip": [
  "crimson_scales"
 ],
 "verdant:crimson_stem_unstrip": [
  "crimson_scales"
 ],
 "verdant:warped_hyphae_from_scales": [
  "warped_scales"
 ],
 "verdant:warped_hyphae_unstrip": [
  "warped_scales"
 ],
 "verdant:warped_stem_unstrip": [
  "warped_scales"
 ],
 "vinery:wine_fermentation/bolvar_wine": [
  "cherry"
 ],
 "vinery:wine_fermentation/bottle_mojang_noir": [
  "cherry",
  "red_wine"
 ],
 "vinery:wine_fermentation/lilitu_wine": [
  "cherry"
 ],
 "vintagedelight:cooking/cheese_pasta": [
  "raw_pasta"
 ],
 "vintagedelight:cooking/ghostly_chili": [
  "minced_beef",
  "tomato"
 ],
 "vintagedelight:cooking/nut_milk": [
  "peanut"
 ],
 "vintagedelight:cooking/pad_thai": [
  "peanut",
  "raw_pasta"
 ],
 "vintagedelight:cooking/pickle_soup": [
  "pickle"
 ],
 "vintagedelight:cooking/relish_jar": [
  "pickle"
 ],
 "vintagedelight:evaporator": [
  "salt_block"
 ],
 "vintagedelight:fermenting/brashing_tonic": [
  "tomato_seeds"
 ],
 "vintagedelight:fermenting/ochre_froglight_from_fermenting": [
  "salt_block"
 ],
 "vintagedelight:fermenting/pearlescent_froglight_from_fermenting": [
  "salt_block"
 ],
 "vintagedelight:fermenting/pickled_onion_from_fermenting": [
  "onion"
 ],
 "vintagedelight:fermenting/verdant_froglight_from_fermenting": [
  "salt_block"
 ],
 "vintagedelight:salt_lamps/salt_lamp_black": [
  "salt_block"
 ],
 "vintagedelight:salt_lamps/salt_lamp_blue": [
  "salt_block"
 ],
 "vintagedelight:salt_lamps/salt_lamp_brown": [
  "salt_block"
 ],
 "vintagedelight:salt_lamps/salt_lamp_cyan": [
  "salt_block"
 ],
 "vintagedelight:salt_lamps/salt_lamp_default": [
  "salt_block"
 ],
 "vintagedelight:salt_lamps/salt_lamp_gray": [
  "salt_block"
 ],
 "vintagedelight:salt_lamps/salt_lamp_green": [
  "salt_block"
 ],
 "vintagedelight:salt_lamps/salt_lamp_light_blue": [
  "salt_block"
 ],
 "vintagedelight:salt_lamps/salt_lamp_light_gray": [
  "salt_block"
 ],
 "vintagedelight:salt_lamps/salt_lamp_lime": [
  "salt_block"
 ],
 "vintagedelight:salt_lamps/salt_lamp_magenta": [
  "salt_block"
 ],
 "vintagedelight:salt_lamps/salt_lamp_orange": [
  "salt_block"
 ],
 "vintagedelight:salt_lamps/salt_lamp_pink": [
  "salt_block"
 ],
 "vintagedelight:salt_lamps/salt_lamp_purple": [
  "salt_block"
 ],
 "vintagedelight:salt_lamps/salt_lamp_red": [
  "salt_block"
 ],
 "vintagedelight:salt_lamps/salt_lamp_white": [
  "salt_block"
 ],
 "vintagedelight:salt_lamps/salt_lamp_yellow": [
  "salt_block"
 ],
 "weaversparadise:dye_core/dye_core_day_time_recipe": [
  "sunflower"
 ],
 "weaversparadise:misc/kozinaki_recipe": [
  "cotton_seeds"
 ],
 "witherstorm_delight:cooking/withered_onion": [
  "onion"
 ],
 "witherstorm_delight:cooking/withered_tomato_seeds": [
  "tomato_seeds"
 ],
 "youkaisfeasts:mayonnaise_bottle": [
  "butter"
 ],
 "youkaisfeasts:pastitsio": [
  "butter"
 ],
 "youkaisfeasts:sekibankiyaki": [
  "butter"
 ],
 "youkaisfeasts:senbei": [
  "butter"
 ],
 "youkaisfeasts:tofu_burger": [
  "butter"
 ]
};

const TAG_OF = {};
Object.keys(SAME).forEach(g => { SAME[g].forEach(i => { TAG_OF[i] = g; }); });

// (2) one tag per group
ServerEvents.tags('item', event => {
  let n = 0;
  Object.keys(SAME).forEach(g => {
    event.add('sinborn:same/' + g, SAME[g]);
    n++;
  });
  console.info('[sinborn_same_ingredient] tags filled: ' + n);
});

// only these keys of a recipe are ingredient places
const ING_KEYS = ['key', 'ingredients', 'ingredient', 'addition', 'base', 'template'];

// rewrite one ingredient element (object, or array of them). Returns count.
function fixEl(el, allowed) {
  if (el == null) return 0;
  if (el.isJsonArray()) {
    let c = 0;
    for (let i = 0; i < el.size(); i++) c += fixEl(el.get(i), allowed);
    return c;
  }
  if (el.isJsonObject()) {
    if (el.has('item')) {
      if (el.has('type') || el.has('nbt')) return 0;   // special ingredient, leave alone
      let id = String(el.get('item').getAsString());
      let g = TAG_OF[id];
      if (g && allowed.indexOf(g) >= 0) {
        el.remove('item');
        el.addProperty('tag', 'sinborn:same/' + g);
        return 1;
      }
    }
  }
  return 0;
}

function fixRecipe(json, allowed) {
  let c = 0;
  ING_KEYS.forEach(k => {
    if (!json.has(k)) return;
    let el = json.get(k);
    if (k === 'key' && el.isJsonObject()) {
      let ks = [];
      let it = el.keySet().iterator();
      while (it.hasNext()) ks.push(String(it.next()));
      ks.forEach(kk => { c += fixEl(el.get(kk), allowed); });
    } else {
      c += fixEl(el, allowed);
    }
  });
  // sequenced assembly: the steps hold their own ingredient lists
  if (json.has('sequence') && json.get('sequence').isJsonArray()) {
    let seq = json.get('sequence');
    for (let i = 0; i < seq.size(); i++) {
      let step = seq.get(i);
      if (step.isJsonObject() && step.has('ingredients')) c += fixEl(step.get('ingredients'), allowed);
    }
  }
  return c;
}

ServerEvents.recipes(event => {
  let ok = 0, changed = 0, noop = 0, failed = 0, missing = 0, slots = 0;
  Object.keys(RECIPES).forEach(id => {
    try {
      let seen = false;
      event.forEachRecipe({ id: id }, r => {
        seen = true;
        let n = fixRecipe(r.json, RECIPES[id]);
        if (n > 0) { r.save(); changed++; slots += n; } else { noop++; }
        ok++;
      });
      if (!seen) missing++;
    } catch (e) {
      failed++;
      console.error('[sinborn_same_ingredient] failed on ' + id + ': ' + e);
    }
  });
  console.info('[sinborn_same_ingredient] recipes listed ' + Object.keys(RECIPES).length +
    ', reached ' + ok + ', rewritten ' + changed + ' (' + slots + ' slots), unchanged ' + noop +
    ', not found ' + missing + ', failed ' + failed);
});
