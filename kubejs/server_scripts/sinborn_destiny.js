// Start screen: thirteen starts on two pages (nine to a page), instead of MCA's list of every village (89).
// Page 1 is mild. Page 2 is the hard starts: desert, mesa, taiga, snow. (No mountain start: finding one froze the server for 23 to 146 seconds, 10 Dec 2026.) Random only picks from page 1.
//
// MCA builds that list on the server and sends it once, when the player logs in. No setting
// shortens it, so we send our own list right after. The last list to arrive is the one shown.
//
// A name that starts with # is a group of structures: kubejs/data/minecraft/tags/worldgen/structure/sinborn_*.json
// No mod name in front (no ":"), or the button shows "#sinborn" when you hover it.
// Button names and story lines: kubejs/assets/mca/lang/en_us.json
// Keep these as plain text. The client refuses anything else in that message.
var SINBORN_STARTS = [
  '#sinborn_random',
  '#sinborn_plains_village',
  '#sinborn_walled_village',
  '#sinborn_grand_capital',
  '#sinborn_dark_forest_village',
  '#sinborn_savanna_village',
  '#sinborn_jungle_village',
  '#sinborn_swamp_village',
  '#sinborn_beach_village',
  // page 2, the hard starts
  '#sinborn_desert_village',
  '#sinborn_mesa_village',
  '#sinborn_taiga_village',
  '#sinborn_snowy_village'
]
var sinbornMca = null

PlayerEvents.loggedIn(function (event) {
  sinbornSendStarts(event.player, 0)
})

// Single player PAUSES the moment the start screen opens, and nothing sent after that arrives.
// So the first ones go out right away: ticks 1, 2, 3, 5, 8, 12, 16, 20, 30 and 40 (10 Dec 2026).
// Then every 2 seconds while a new player is still making a character (15 minutes at most).
var SINBORN_GAPS = [1, 1, 1, 2, 3, 4, 4, 4, 10, 10]

function sinbornSendStarts(player, n) {
  player.server.scheduleInTicks(n < SINBORN_GAPS.length ? SINBORN_GAPS[n] : 40, function () {
    try {
      if (player.hasDisconnected()) return
      if (sinbornMca == null) sinbornMca = {
        List: Java.loadClass('java.util.ArrayList'),
        Config: Java.loadClass('forge.net.conczin.mca.Config'),
        Response: Java.loadClass('forge.net.conczin.mca.network.s2c.ConfigResponse'),
        Network: Java.loadClass('forge.net.conczin.mca.cobalt.network.NetworkHandler'),
        Saves: Java.loadClass('forge.net.conczin.mca.server.world.data.PlayerSaveData')
      }
      if (n >= 3 && sinbornMca.Saves.get(player).isEntityDataSet()) return
      var list = new sinbornMca.List()
      SINBORN_STARTS.forEach(function (start) { list.add(start) })
      sinbornMca.Network.sendToPlayer(new sinbornMca.Response(sinbornMca.Config.getInstance(), list), player)
    } catch (e) {
      console.error('[sinborn_destiny] ' + e)
      return
    }
    if (n < 460) sinbornSendStarts(player, n + 1)
  })
}
