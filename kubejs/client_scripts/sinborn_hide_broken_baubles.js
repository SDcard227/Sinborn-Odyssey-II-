// SINBORN ODYSSEY 2 , hide the 16 broken Deck the Fir baubles from JEI (15 Dec 2026)
//
// Dye Depot adds 16 extra dye colours, so Deck the Fir registers a bauble for each of them too.
// Those 16 have no model, no name and no recipe, so they show as broken cubes. Nobody can craft them.
// The 16 normal colour baubles are not touched. The matching creative tab cleanup is in startup_scripts.
const SINBORN_BROKEN_BAUBLES = ['amber', 'aqua', 'beige', 'coral', 'forest', 'ginger', 'indigo', 'maroon',
  'mint', 'navy', 'olive', 'rose', 'slate', 'tan', 'teal', 'verdant']

JEIEvents.hideItems(event => {
  SINBORN_BROKEN_BAUBLES.forEach(c => event.hide('deck_the_fir:' + c + '_bauble'))
})
