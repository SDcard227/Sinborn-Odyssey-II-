// 10 Dec 2026, update 5.12. The mail and package machines moved from Kinetic Engineering to The Wayhouse Logistics.
// Anyone who had already read Kinetic Engineering gets the Wayhouse scroll once, so nobody loses a recipe.
PlayerEvents.loggedIn(function (event) {
  var player = event.player
  if (player.persistentData.getBoolean('sinborn_grants_512')) return
  try {
    if (HistoryStages.isUnlockedFor(player, 'kinetic_engineering') && !HistoryStages.isUnlockedFor(player, 'wayhouse_logistics')) {
      HistoryStages.unlockFor(player, 'wayhouse_logistics')
      console.info('[sinborn_scroll_grants] Wayhouse Logistics given to ' + player.username)
    }
    player.persistentData.putBoolean('sinborn_grants_512', true)
  } catch (e) {
    console.warn('[sinborn_scroll_grants] ' + e)
  }
})
