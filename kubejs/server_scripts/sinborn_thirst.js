// SINBORN ODYSSEY 2 , notes the tick a player took a normal bite, so kubejs/startup_scripts/sinborn_thirst.js
// does not give the water twice. 9 Dec 2026.
ItemEvents.foodEaten(event => {
  var who = event.entity
  if (who == null || !who.isPlayer()) return
  if (!global.sinbornAteAt) global.sinbornAteAt = {}
  global.sinbornAteAt[String(who.username)] = who.age
})
