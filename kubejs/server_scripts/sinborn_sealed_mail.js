// ============================================================
// SINBORN ODYSSEY 2 , Crayfish mail sealed (SD asked, 17 Dec 2026)
// Refurbished Furniture's 10 mailboxes + the Post Box are in the
// Sealed Vault (config/historystages/individual/sealed_vault.json).
// History Stages does not gate Refurbished's own workbench, so their
// workbench recipes are removed here as well.
// Mailboxes already placed or owned keep working (the Sealed Vault
// only locks recipes and hides the icons).
// Mail that stays in the pack: Messenger Crow, Create postboxes,
// Package Couriers, Mobile Packages, MCA villager letters.
// ============================================================

ServerEvents.recipes(event => {
  const woods = ['oak', 'spruce', 'birch', 'jungle', 'acacia', 'dark_oak',
    'crimson', 'warped', 'mangrove', 'cherry']
  const ids = woods.map(w => w + '_mail_box').concat(['post_box'])
  let removed = 0
  ids.forEach(id => {
    const recipe = { id: 'refurbished_furniture:constructing/' + id }
    removed += Number(event.countRecipes(recipe))   // remove() itself returns nothing to count
    event.remove(recipe)
  })
  console.info('[Sinborn] sealed mail: Refurbished mailbox + post box workbench recipes removed: ' + removed + ' of ' + ids.length)
})
