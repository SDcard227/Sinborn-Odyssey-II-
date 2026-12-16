// ============================================================
// SINBORN ODYSSEY 2 , the pack's resource packs are on by default (10 Dec 2026, SD's word)
//
// Turns the pack's own resource packs on once per player, while the game is starting, so they load the first time
// with no extra loading screen. If a player turns one off later, it stays off. If a new version of the pack file
// ships, a player who had the old one on gets the new one on.
// Nothing is saved here: the game's key list is not ready yet, and saving now would lose the mods' keys.
// The saving half is kubejs/client_scripts/sinborn_packs.js, which runs once the player is in a world.
//
// To ship a new version of a resource pack: change its "file" below (the name CurseForge gives the file).
// Order matters, the last one sits on top. "newer: true" = the file says it is made for a newer game, so it also
// has to go on the game's "I know, use it anyway" list or the game throws it back out.
// Write each name as one plain piece of text (no joining with +), the game needs a real Java string.
// ============================================================
global.sinbornPacks = {
  doneFile: 'kubejs/sinborn_packs_done.json',
  list: [
    { family: 'EnderEyes', start: 'file/EnderEyes', file: 'file/EnderEyes_26.1_v3.1.zip', newer: true },
    { family: 'FreshAnimations', start: 'file/FreshAnimations', file: 'file/FreshAnimations_v1.11.2_1.20.zip', newer: false },
    { family: 'JustExpressions', start: 'file/JustExpressions', file: 'file/JustExpressions_v1.2.1.zip', newer: false },
    // 14 Dec 2026 (SD's yes): Fresh Animations: Player Extension 1.1 = the walk/run/swim that SPA's straight-limb mode plays.
    // Without it SPA falls back to vanilla movement. On top so EMF also gets body + Just Expressions' face if SPA is ever off.
    // Name is the Modrinth file name; check the CurseForge file name matches before the next CurseForge build.
    { family: 'FAPlayer', start: 'file/FA+Player', file: 'file/FA+Player-v1.1.zip', newer: false }
  ]
}

if (Platform.isClientEnvironment()) {
  try {
    var sinbornPacksDone = null
    try { sinbornPacksDone = JsonIO.read(global.sinbornPacks.doneFile) } catch (e) { sinbornPacksDone = null }
    var sinbornPacksOptions = Java.loadClass('net.minecraft.client.Minecraft').getInstance().options
    var sinbornPacksOn = sinbornPacksOptions.resourcePacks
    var sinbornPacksAnyway = sinbornPacksOptions.incompatibleResourcePacks
    global.sinbornPacks.list.forEach(function (pack) {
      var here = false, old = -1
      for (var i = 0; i < sinbornPacksOn.size(); i++) {
        var name = String(sinbornPacksOn.get(i))
        if (name == pack.file) here = true
        else if (name.indexOf(pack.start) == 0) old = i
      }
      if (!here) {
        if (old >= 0) sinbornPacksOn.set(old, pack.file)
        else if (sinbornPacksDone == null || sinbornPacksDone.get(pack.family) == null) sinbornPacksOn.add(pack.file)
        else return
      }
      if (pack.newer && !sinbornPacksAnyway.contains(pack.file)) sinbornPacksAnyway.add(pack.file)
    })
  } catch (e) {
    console.warn('[sinborn_packs] could not turn the resource packs on: ' + e)
  }
}
