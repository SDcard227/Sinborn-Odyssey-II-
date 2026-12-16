// ============================================================
// SINBORN ODYSSEY 2 , every drink with a thirst value really gives the water (9 Dec 2026)
//
// The thirst mod adds water in two places: when the game "eats" the item, and when a drink that is not a food is
// finished. Some food mods (Hearth & Harvest: Moonshine, beer, wine, mead) feed the player with their own code and
// skip both, so their thirst value would show on the tooltip and do nothing.
// This runs when a player finishes a food or drink. If the normal bite already ran, it does nothing.
// The other half is kubejs/server_scripts/sinborn_thirst.js (it notes when the normal bite ran).
// The values themselves are in config/thirst/item_settings.toml.
// ============================================================
global.sinbornAteAt = {}

// only looked up when someone drinks: the thirst mod reads its settings the moment this class is touched,
// and they are not loaded yet while the game is starting
var sinbornThirst = null

ForgeEvents.onEvent('net.minecraftforge.event.entity.living.LivingEntityUseItemEvent$Finish', event => {
  try {
    var who = event.getEntity()
    if (who == null || !who.isPlayer() || who.level.isClientSide()) return
    var stack = event.getItem()
    if (!stack.getItem().isEdible()) return                    // the thirst mod counts these by itself
    if (global.sinbornAteAt[String(who.username)] == who.age) return   // a normal bite, already counted
    if (sinbornThirst == null) sinbornThirst = {
      values: Java.loadClass('dev.ghen.thirst.api.ThirstHelper'),
      player: Java.loadClass('dev.ghen.thirst.content.thirst.PlayerThirst'),
      Potion: Java.loadClass('net.minecraft.world.item.PotionItem')
    }
    if (stack.getItem() instanceof sinbornThirst.Potion) return // the thirst mod counts these by itself
    sinbornThirst.player.drink(stack, who)                      // does nothing for an item without a value
  } catch (e) {
    console.error('[sinborn_thirst] ' + e)
  }
})
