// SINBORN ODYSSEY 2 , take the 16 broken Deck the Fir baubles out of the creative tab (15 Dec 2026)
//
// Dye Depot adds 16 extra dye colours, so Deck the Fir registers a bauble for each of them too.
// Those 16 have no model, no name and no recipe, so they show as broken cubes. Nobody can craft them.
// The 16 normal colour baubles stay. The JEI hide is in client_scripts.
const SINBORN_BROKEN_BAUBLE_COLOURS = ['amber', 'aqua', 'beige', 'coral', 'forest', 'ginger', 'indigo', 'maroon',
  'mint', 'navy', 'olive', 'rose', 'slate', 'tan', 'teal', 'verdant']

StartupEvents.modifyCreativeTab('pockymods:pocky_mods', event => {
  SINBORN_BROKEN_BAUBLE_COLOURS.forEach(c => event.remove('deck_the_fir:' + c + '_bauble'))
})
