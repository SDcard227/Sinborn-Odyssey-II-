// ============================================================
// SINBORN ODYSSEY 2 — Destiny Scatter
// On a player's first join, "shoots" them to a random SAFE-LAND
// location within 6000 blocks of world spawn. A player who picks a
// village on MCA's start screen is moved there instead, and this
// script then leaves them alone.
// ============================================================

var SCATTER_RADIUS = 6000   // max blocks from world spawn (0,0)
var MAX_ATTEMPTS   = 12     // re-roll if the landing is liquid, or too hot / too cold

// Minecraft's own biome temperature. Plains 0.8, forest 0.7, meadow 0.5 are in;
// taiga 0.25, snow 0.0, stony peaks 1.0, desert and savanna 2.0 are out.
var SCATTER_MILD_MIN = 0.4
var SCATTER_MILD_MAX = 0.96

PlayerEvents.loggedIn(function(event) {
  var player = event.player
  if (player.persistentData.getBoolean('sinborn_scattered')) return

  // ROLLOUT GUARD: established players must NOT be scattered.
  // starter_items.js stamps 'sinborn_starter_given' on every player's
  // first join — so anyone who already has it is a returning player
  // who pre-dates this script. Mark them done and never fling them.
  // ('sinborn_scatter_pending' = this script started on them and they
  // dropped before it finished, so they still need their launch.)
  if (player.persistentData.getBoolean('sinborn_starter_given') &&
      !player.persistentData.getBoolean('sinborn_scatter_pending')) {
    player.persistentData.putBoolean('sinborn_scattered', true)
    return
  }

  player.persistentData.putBoolean('sinborn_scatter_pending', true)
  var startX = player.x
  var startZ = player.z
  // let the player + spawn chunks settle, then launch
  player.server.scheduleInTicks(60, function() {
    // Single player pauses while the start screen is open, so there the village pick lands
    // BEFORE this runs. Already moved = leave them where they picked.
    if (Math.abs(player.x - startX) > 32 || Math.abs(player.z - startZ) > 32) {
      scatterDone(player)
      return
    }
    scatter(player, 0)
  })
})

function scatterDone(player) {
  player.persistentData.putBoolean('sinborn_scattered', true)
  player.persistentData.remove('sinborn_scatter_pending')
}

function scatter(player, attempt) {
  var server = player.server
  if (player.hasDisconnected()) return
  var name = player.username
  // spreadplayers handles chunk generation + surface placement
  var placed = server.runCommandSilent('spreadplayers 0 0 1 ' + SCATTER_RADIUS + ' false ' + name)
  var landedX = player.x
  var landedZ = player.z
  // wait for the teleport + chunk load, then inspect the landing
  server.scheduleInTicks(40, function() {
    if (player.hasDisconnected()) return
    // far from where we put them: the start screen already sent them to a village, leave them be
    if (Math.abs(player.x - landedX) > 64 || Math.abs(player.z - landedZ) > 64) {
      scatterDone(player)
      return
    }

    var dry = false
    try {
      var feet  = player.block
      var below = feet.down
      var liquid = ['minecraft:water', 'minecraft:lava']
      dry = liquid.indexOf(feet.id) === -1 && liquid.indexOf(below.id) === -1
    } catch (e) {
      dry = false
    }
    var mild = true
    try {
      var warmth = player.level.getBiome(player.block.pos).value().getBaseTemperature()
      mild = warmth >= SCATTER_MILD_MIN && warmth <= SCATTER_MILD_MAX
    } catch (e) {
      console.warn('[Sinborn] Destiny scatter: could not read the biome, ' + e)
    }

    var last = attempt + 1 >= MAX_ATTEMPTS
    // placed is 0 when the command itself failed, so they never left world spawn
    if (placed !== 0 && dry && (mild || last)) {
      scatterDone(player)
      // respawn point = the landing spot. A bare 'spawnpoint <name>' uses the SERVER's
      // position, which is world spawn, so it has to run as the player.
      server.runCommandSilent('execute as ' + name + ' at @s run spawnpoint @s ~ ~ ~')
      player.tell('You awaken stranded, far from anything you know.')
      console.info('[Sinborn] Scattered ' + name + ' to ' +
        Math.floor(player.x) + ', ' + Math.floor(player.z))
    } else if (last) {
      scatterDone(player)
      console.warn('[Sinborn] Destiny scatter: no safe land after ' +
        MAX_ATTEMPTS + ' tries for ' + name)
    } else {
      scatter(player, attempt + 1)
    }
  })
}
