// ============================================================
// SINBORN ODYSSEY 2 , a full night's sleep costs food and water again (17 Dec 2026)
//
// Sleep Hunger takes food when you wake up, but only if the clock reads exactly the start of a new day,
// which is where the vanilla night skip lands. Better Days runs the night in this pack instead: it speeds
// the clock up and ends the night at dawn (23500), then Serene Seasons Plus moves the clock to its own wake-up time
// (1000 in this pack) just before everyone gets up. Neither is the exact start of a day, so Sleep Hunger never charged anyone.
// This takes the same food at that wake-up, plus some water.
// If the clock does land exactly on a new day (for example with Better Days' sleep turned off),
// Sleep Hunger charges by itself and this does nothing, so one night is never paid twice.
//
// Food: config/SleepHunger.json ("Saturation Cost", "Hunger Cost"), read from Sleep Hunger itself.
// Water: the two numbers just below. The thirst bar holds 20, like the food bar.
// The bed minimum ("Hunger Needed For Sleep") is still Sleep Hunger's own check.
// Runs on the server only. Changes need a restart (startup script).
// ============================================================

// water taken by a full night's sleep (6 = three droplets)
var SINBORN_SLEEP_THIRST_COST = 6
// the hidden "quenched" reserve taken, the water version of saturation (Sleep Hunger takes all 20 saturation)
var SINBORN_SLEEP_QUENCHED_COST = 20
// sleep never takes water below this (2 = one droplet). At 0 the thirst mod hurts you every 2 seconds and can kill on Normal.
// Food is already safe: the bed needs 12 and a night costs 10, so 2 is always left.
var SINBORN_SLEEP_THIRST_FLOOR = 2

global.sinbornSleepPaid = {}   // player id -> the night they last paid for
// a new list for every world: in singleplayer a second world can be on the same night number as the first
ForgeEvents.onEvent('net.minecraftforge.event.server.ServerAboutToStartEvent', event => { global.sinbornSleepPaid = {} })

// looked up at the first wake-up, once every mod has finished loading
var sinbornSleep = null

// the clock Serene Seasons Plus sets when the night ends: config/sereneseasonsplus-common.toml, 1000 if it can't be read
function sinbornWakeClock() {
  try {
    return Number(Java.loadClass('com.Gabou.sereneseasonsplus.config.SereneExtendedConfig').BETTER_DAYS_SLEEP_WAKE_TIME.get())
  } catch (e0) { return 1000 }
}

ForgeEvents.onEvent('net.minecraftforge.event.entity.player.PlayerWakeUpEvent', event => {
  try {
    var p = event.getEntity()
    if (p == null || p.level.isClientSide()) return
    if (p.isCreative() || p.isSpectator()) return          // Sleep Hunger only charges survival and adventure
    if (!p.isSleepingLongEnough()) return                  // still counts as asleep here; under 5 seconds in bed is free
    var clock = Number(p.level.getDayTime())
    var t = clock % 24000
    if (t == 0) return                                     // exactly a new day: Sleep Hunger charges this one
    // only the end of the night, not leaving the bed early: dawn itself, or the wake-up clock (20 ticks of slack)
    // 500 and not 1000, because hammocks can be used from 501 on and a short nap in one is not a night
    if (!(t >= 23000 || t < 500 || Math.abs(t - sinbornWakeClock()) <= 20)) return
    var night = Math.floor((clock + 1000) / 24000)
    var who = String(p.getStringUuid())                    // KubeJS spells it this way, getStringUUID does not exist in scripts
    if (global.sinbornSleepPaid[who] == night) return
    global.sinbornSleepPaid[who] = night

    if (sinbornSleep == null) {
      sinbornSleep = { hunger: null, thirst: null }
      try {
        sinbornSleep.hunger = Java.loadClass('net.mcreator.sleephunger.network.SleepHungerModVariables')
      } catch (e1) { console.error('[sinborn_sleep_cost] Sleep Hunger not found, using 20 saturation / 10 food: ' + e1) }
      try {
        sinbornSleep.thirst = Java.loadClass('dev.ghen.thirst.foundation.common.capability.ModCapabilities').PLAYER_THIRST
      } catch (e2) { console.error('[sinborn_sleep_cost] thirst mod not found, no water cost: ' + e2) }
    }

    // food, the same way Sleep Hunger takes it, never below zero
    var satCost = 20, foodCost = 10
    if (sinbornSleep.hunger != null) {
      satCost = Number(sinbornSleep.hunger.SaturationCost)
      foodCost = Number(sinbornSleep.hunger.HungerCost)
    }
    var food = p.getFoodData()
    var food0 = food.getFoodLevel()
    food.setSaturation(Math.max(0, food.getSaturationLevel() - satCost))
    food.setFoodLevel(Math.max(0, Math.floor(food0 - foodCost)))

    // water, unless thirst is switched off for this player
    var waterNote = ''
    if (sinbornSleep.thirst != null) {
      var th = p.getCapability(sinbornSleep.thirst, null).orElse(null)
      if (th != null && th.getShouldTickThirst()) {
        var w0 = th.getThirst()
        th.setThirst(Math.max(Math.min(w0, SINBORN_SLEEP_THIRST_FLOOR), w0 - SINBORN_SLEEP_THIRST_COST))
        th.setQuenched(Math.max(0, th.getQuenched() - SINBORN_SLEEP_QUENCHED_COST))
        th.updateThirstData(p)                             // the thirst mod does not send this by itself
        waterNote = ', water ' + w0 + ' -> ' + th.getThirst()
      }
    }
    console.info('[sinborn_sleep_cost] ' + p.username + ' woke at dawn: food ' + food0 + ' -> ' + food.getFoodLevel() + waterNote)
  } catch (e) {
    console.error('[sinborn_sleep_cost] ' + e)
  }
})
