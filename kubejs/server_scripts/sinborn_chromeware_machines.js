// ============================================================
// SINBORN ODYSSEY 2 - Chromeware machine recipes need a scroll-locked part
// 15 Dec 2026. Server script: must be on dev, the test server and SIN.SMP (server pack).
//
// Why: History Stages blocks crafting-grid results per player, but not Create
// machines. 48 Chromeware recipes (sequenced assembly, mechanical crafting,
// mixing) used only Create parts, so the scroll only hid them in JEI.
// Fix (option B): each of those recipes also needs one extra part that can only
// be made in a crafting grid, and that grid recipe is locked by the same skill:
//   frame   = chromeware:kinetic_frame     (Kinetic Engineering)
//   circuit = chromeware:feedback_circuit  (Kinetic Engineering + Redstone Principles)
//   heart   = chromeware:blood_pump        (Kinetic + Carnal Anatomy + Flesh and Brass)
// Recipe ids, outputs, starting items and old steps stay the same.
// Each part is a real implant part and is used up (one per craft).
// Not listed: immovable_force (its recipe only loads with a gun mod; none in
// the pack). Not gated here: the 3 immunosuppressant mixing recipes. An empty-syringe gate
// leaks (Ripperdocs sell empty syringes and filled ones can be emptied), so
// those stay JEI-hide only. Chromed mobs drop feedback_circuit (8.5%): allowed
// by design, a found part stays usable.
//
//  - sequenced assembly: the part is ONE extra deploying step at the front.
//    Create repeats the whole sequence "loops" times, so with UNROLL = true the
//    loops are written out and loops becomes 1 (the part is used once, not once
//    per loop). Same steps, same output; the longest one is now 10 steps.
//    UNROLL = false keeps loops and the part is then used once per loop.
//  - mechanical crafting: the part takes one empty cell of the pattern, or the
//    pattern grows by one column when it has no empty cell (cyber_head,
//    cyberdeck and sandevistan grow).
//  - mixing: the part is one extra ingredient (used up).
// Safe to run twice: a recipe that already holds its part is skipped.
// ============================================================

const CW_PARTS = {
  frame: 'chromeware:kinetic_frame',
  circuit: 'chromeware:feedback_circuit',
  heart: 'chromeware:blood_pump'
};
const CW_UNROLL = true;

const CW_PLAN = {
  'chromeware:ankles_long_jump': ['frame'],
  'chromeware:berserk_militech': ['frame'],
  'chromeware:chest_machine_gun': ['frame'],
  'chromeware:chitin': ['frame'],
  'chromeware:chrome_compressor': ['frame'],
  'chromeware:cockatrice': ['circuit'],
  'chromeware:cyber_arm': ['frame'],
  'chromeware:cyber_head': ['frame'],
  'chromeware:cyber_leg': ['frame'],
  'chromeware:cyber_torso': ['frame'],
  'chromeware:cyberdeck': ['circuit'],
  'chromeware:cyberdeck_canto': ['circuit'],
  'chromeware:cyberdeck_rippler': ['circuit'],
  'chromeware:dense_marrow': ['frame'],
  'chromeware:epimorphic_skeleton': ['frame'],
  'chromeware:gorilla_arms': ['frame'],
  'chromeware:gorilla_feedbacker': ['frame'],
  'chromeware:gorilla_jackhammer': ['frame'],
  'chromeware:gorilla_manhandler': ['frame'],
  'chromeware:jenkins_reverse': ['frame'],
  'chromeware:lynx_climbing_soles': ['frame'],
  'chromeware:mantis_blades': ['frame'],
  'chromeware:mantis_long_long_man': ['frame'],
  'chromeware:mantis_spin_to_win': ['frame'],
  'chromeware:mantis_wallclimber': ['frame'],
  'chromeware:monowire': ['frame'],
  'chromeware:monowire_grapple': ['frame'],
  'chromeware:optical_camo': ['circuit'],
  'chromeware:os_automatic_activation': ['circuit'],
  'chromeware:pain_editor': ['circuit'],
  'chromeware:painducer': ['circuit'],
  'chromeware:para_bellum': ['frame'],
  'chromeware:pls_shotgun': ['frame'],
  'chromeware:projectile_launch_system': ['frame'],
  'chromeware:quantum_tuner': ['circuit'],
  'chromeware:relic_humanity_share': ['circuit'],
  'chromeware:relic_manual_override': ['circuit'],
  'chromeware:relic_netrunner': ['circuit'],
  'chromeware:sandevistan': ['circuit'],
  'chromeware:sandevistan_apogee': ['circuit'],
  'chromeware:sandevistan_blink': ['circuit'],
  'chromeware:sandevistan_falcon': ['circuit'],
  'chromeware:sandevistan_fast_forward': ['circuit'],
  'chromeware:sandevistan_limitbreaker': ['circuit'],
  'chromeware:second_heart': ['heart'],
  'chromeware:trajectory_analysis': ['circuit'],
  'chromeware:universal_booster': ['frame'],
  'chromeware:zetatech_berserk': ['frame'],
};

function cwJson(o) { return JsonIO.parseRaw(JSON.stringify(o)); }

function cwHas(j, item) { return String(j.toString()).indexOf('"' + item + '"') >= 0; }

function cwSequence(j, items) {
  let trans = j.get('transitionalItem').getAsJsonObject().get('item').getAsString();
  let loops = j.has('loops') ? j.get('loops').getAsInt() : 5;
  let old = [];
  let seq = j.get('sequence').getAsJsonArray();
  for (let i = 0; i < seq.size(); i++) old.push(String(seq.get(i).toString()));
  let steps = [];
  items.forEach(it => steps.push(JSON.stringify({
    type: 'create:deploying',
    ingredients: [{ item: trans }, { item: it }],
    results: [{ item: trans }]
  })));
  let reps = CW_UNROLL ? loops : 1;
  for (let r = 0; r < reps; r++) old.forEach(s => steps.push(s));
  j.add('sequence', JsonIO.parseRaw('[' + steps.join(',') + ']'));
  // loops must be a JSON number: addProperty('loops', 1) from Rhino wrote the string "1.0" and Create dropped
  // all 30 recipes ("Expected loops to be a Int, was "1.0""). parseRaw('1') gives a real integer.
  if (CW_UNROLL) j.add('loops', JsonIO.parseRaw('1'));
}

function cwMechanical(j, items) {
  let pat = [];
  let arr = j.get('pattern').getAsJsonArray();
  for (let i = 0; i < arr.size(); i++) pat.push(String(arr.get(i).getAsString()));
  let key = j.get('key').getAsJsonObject();
  let letters = ['Z', 'Y', 'X', 'W'];
  items.forEach((it, n) => {
    let L = letters[n];
    let done = false;
    for (let r = 0; r < pat.length && !done; r++) {
      let c = pat[r].indexOf(' ');
      if (c >= 0) { pat[r] = pat[r].substring(0, c) + L + pat[r].substring(c + 1); done = true; }
    }
    if (!done) {
      // no empty cell: add one column on the right, the part goes in the first row
      pat = pat.map(row => row + ' ');
      pat[0] = pat[0].substring(0, pat[0].length - 1) + L;
    }
    key.add(L, cwJson({ item: it }));
  });
  j.add('pattern', cwJson(pat));
}

function cwMixing(j, items) {
  // rebuild the list in one go: JsonArray.add(JsonObject) is ambiguous in Rhino
  let ing = j.get('ingredients').getAsJsonArray();
  let parts = [];
  for (let i = 0; i < ing.size(); i++) parts.push(String(ing.get(i).toString()));
  items.forEach(it => parts.push(JSON.stringify({ item: it })));
  j.add('ingredients', JsonIO.parseRaw('[' + parts.join(',') + ']'));
}

ServerEvents.recipes(event => {
  let done = 0, skipped = 0, missing = 0, failed = 0;
  Object.keys(CW_PLAN).forEach(id => {
    try {
      let seen = false;
      event.forEachRecipe({ id: id }, r => {
        seen = true;
        let j = r.json;
        let items = CW_PLAN[id].map(k => CW_PARTS[k]).filter(it => !cwHas(j, it));
        if (items.length === 0) { skipped++; return; }
        let type = String(j.get('type').getAsString());
        if (type === 'create:sequenced_assembly') cwSequence(j, items);
        else if (type === 'create:mechanical_crafting') cwMechanical(j, items);
        else if (type === 'create:mixing') cwMixing(j, items);
        else throw new Error('unexpected type ' + type);
        r.save();
        done++;
      });
      if (!seen) { missing++; console.warn('[sinborn_chromeware_machines] recipe not found: ' + id); }
    } catch (e) {
      failed++;
      console.error('[sinborn_chromeware_machines] failed on ' + id + ': ' + e);
    }
  });
  console.info('[sinborn_chromeware_machines] planned ' + Object.keys(CW_PLAN).length +
    ', gated ' + done + ', skipped ' + skipped + ', not found ' + missing + ', failed ' + failed);
});
