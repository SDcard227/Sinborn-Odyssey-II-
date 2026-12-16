// SINBORN ODYSSEY 2 , the saving half of kubejs/startup_scripts/sinborn_packs.js (10 Dec 2026)
// Once a player is in a world, remember that their resource packs were turned on, so one they turn off later stays off.
// Writes kubejs/sinborn_packs_done.json (never ship that file).
ClientEvents.loggedIn(function (event) {
  Client.scheduleInTicks(120, function () {
    try {
      var packs = global.sinbornPacks
      if (!packs) return
      var done = null
      try { done = JsonIO.read(packs.doneFile) } catch (e) { done = null }
      var out = {}, fresh = false
      packs.list.forEach(function (pack) {
        out[pack.family] = pack.file
        if (done == null || done.get(pack.family) == null || String(done.get(pack.family)) != pack.file) fresh = true
      })
      if (!fresh) return
      Java.loadClass('net.minecraft.client.Minecraft').getInstance().options.save()
      JsonIO.write(packs.doneFile, out)
    } catch (e) {
      console.warn('[sinborn_packs] could not remember the resource packs: ' + e)
    }
  })
})
