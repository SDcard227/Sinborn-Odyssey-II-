// Every trader deals in cogs, not emeralds. 1 emerald = 1 cog, the same rate as villager_trades.js.
//
// villager_trades.js only reaches villagers and wandering traders. Iron's Spellbooks wizards
// (Pyromancer, Cryomancer, Priest, Apothecarist) and other mods' traders are neither, so this
// swaps the prices when the trade window opens, before they are sent to the player.
// Traders that were already out in the world are fixed the next time someone opens them.
var SinbornOffer = Java.loadClass('com.almostreliable.morejs.features.villager.OfferModification')

PlayerEvents.inventoryOpened(function (event) {
  try {
    var menu = event.inventoryContainer
    if (!menu || !menu.getOffers) return
    var offers = menu.getOffers()
    if (!offers) return
    for (var i = 0; i < offers.size(); i++) {
      var offer = new SinbornOffer(offers.get(i))
      var first = offer.getFirstInput()
      var second = offer.getSecondInput()
      var out = offer.getOutput()
      if (first && ('' + first.id) === 'minecraft:emerald') offer.setFirstInput(Item.of('numismatics:cog', first.count))
      if (second && !second.isEmpty() && ('' + second.id) === 'minecraft:emerald') offer.setSecondInput(Item.of('numismatics:cog', second.count))
      if (out && ('' + out.id) === 'minecraft:emerald') offer.setOutput(Item.of('numismatics:cog', out.count))
    }
  } catch (e) {
    console.error('[sinborn_trades] ' + e)
  }
})
