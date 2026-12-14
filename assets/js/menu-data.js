/**
 * FLAME — menu data.
 *
 * Source of truth: the live menu at https://zgharta.github.io/Menu/
 * (snapshot dated 2026/08/14). Every product name and price below comes
 * from that menu. Nothing was invented.
 *
 * - `name`      Display name. Obvious spelling fixes are noted in `flag`.
 * - `price`     USD, as listed on the existing menu.
 * - `tagline`   Short brand-voice line. It intentionally makes NO ingredient
 *               claims, because the existing menu lists no ingredients.
 *               CONFIRM: replace with real descriptions when available.
 * - `options`   Add-on group ids (see OPTION_GROUPS).
 * - `flag`      Anything FLAME should confirm.
 */

/**
 * Add-ons. Names and prices come from items that exist in FLAME's POS export
 * on the existing page but are hidden from the public menu.
 * CONFIRM: that these add-ons are offered, and on which products.
 */
export const OPTION_GROUPS = {
  burgerExtras: {
    title: 'Make it yours',
    type: 'multi',
    choices: [
      { id: 'cheddar', name: 'Add cheddar cheese', price: 0.7 },
      { id: 'mozzarella', name: 'Add mozzarella', price: 1.0 },
      { id: 'sauce', name: 'Extra sauce', price: 0.55 },
    ],
  },
  doubleMeat: {
    title: 'Go bigger',
    type: 'multi',
    choices: [{ id: 'x2', name: 'Double meat (X2)', price: 3.0 }],
  },
  sandwichExtras: {
    title: 'Make it yours',
    type: 'multi',
    choices: [
      { id: 'cereal', name: 'Cereal bread', price: 1.0 },
      { id: 'cheddar', name: 'Add cheddar cheese', price: 0.7 },
      { id: 'mozzarella', name: 'Add mozzarella', price: 1.0 },
      { id: 'sauce', name: 'Extra sauce', price: 0.55 },
    ],
  },
};

export const CATEGORIES = [
  {
    id: 'burgers',
    nav: 'Burgers',
    number: '01',
    title: 'The Burger Collection',
    kicker: 'Seven burgers. One obsession.',
    intro: 'From the everyday classic to the beast.',
    theme: 'burger',
    items: [
      { id: 'pork-burger', name: 'Pork Burger', price: 6, tagline: 'The everyday classic, done properly.', options: ['burgerExtras', 'doubleMeat'] },
      { id: 'umber-king', name: 'The Umber King', price: 8, tagline: 'The crown of the line-up.', options: ['burgerExtras', 'doubleMeat'], flag: 'Name kept exactly as listed ("THE UMBER KING"). Confirm spelling.' },
      { id: 'cheddar-beast', name: 'Cheddar Beast', price: 8, tagline: 'For the cheddar devoted.', options: ['burgerExtras', 'doubleMeat'] },
      { id: 'chicken-burger', name: 'Chicken Burger', price: 7, tagline: 'Chicken, in its finest burger form.', options: ['burgerExtras'] },
      { id: 'crispy-burger', name: 'Crispy Burger', price: 6, tagline: 'Golden crunch in every bite.', options: ['burgerExtras'] },
      { id: 'trender', name: 'Trender', price: 7, tagline: 'A FLAME original.', options: ['burgerExtras'], flag: 'Name kept exactly as listed ("TRENDER"). Confirm spelling and contents.' },
      { id: 'salmon-burger', name: 'Salmon Burger', price: 10, tagline: 'Our salmon obsession, in a bun.', options: ['burgerExtras'] },
    ],
  },
  {
    id: 'sandwiches',
    nav: 'Sandwiches',
    number: '02',
    title: 'The Sandwich Collection',
    kicker: 'Toasted. Pressed. Packed.',
    intro: 'From the street-food favourites to the Norwegian salmon sandwich.',
    theme: 'sandwich',
    items: [
      { id: 'grilled-norway-salmon', name: 'Grilled Norway Salmon', price: 14, tagline: 'Norwegian salmon from the grill, in a sandwich.', options: ['sandwichExtras'] },
      { id: 'smoked-salmon', name: 'Smoked Salmon', price: 10, tagline: 'Smoked salmon, simply served.', options: ['sandwichExtras'] },
      { id: 'crispy-chicken', name: 'Crispy Chicken', price: 7, tagline: 'Crunch-first chicken sandwich.', options: ['sandwichExtras'] },
      { id: 'steak', name: 'Steak', price: 9, tagline: 'Steak, sliced and stacked.', options: ['sandwichExtras'] },
      { id: 'submarine', name: 'Submarine', price: 9, tagline: 'The long one.', options: ['sandwichExtras'] },
      { id: 'chicken-submarine', name: 'Chicken Submarine', price: 9, tagline: 'The long one — chicken edition.', options: ['sandwichExtras'] },
      { id: 'tawouk', name: 'Tawouk', price: 5, tagline: 'The Lebanese favourite.', options: ['sandwichExtras'] },
      { id: 'soujouk', name: 'Soujouk', price: 6, tagline: 'Spiced, bold, unmistakable.', options: ['sandwichExtras'] },
      { id: 'fries-sandwich', name: 'Fries Sandwich', price: 2.22, tagline: 'Simple. Golden. Satisfying.', options: ['sandwichExtras'], flag: 'Listed as "fries sand" at 2.22 $. Confirm name and price.' },
    ],
  },
  {
    id: 'fire',
    nav: 'From the Fire',
    number: '03',
    title: 'Straight from the Fire',
    kicker: 'Norwegian salmon. Open flame.',
    intro: 'Whole and half Norwegian salmon filets, grilled — made for the table, the family and the celebration.',
    theme: 'fire',
    items: [
      { id: 'salmon-filet-whole', name: 'Grilled Norway Salmon Filet', meta: '1.7 kg', price: 90, tagline: 'A whole Norwegian salmon filet, grilled. Made to share.', options: [], feature: true, flag: 'Listed as "GRILLED NORWAY SALMON FIKET (1.7kgs)" — spelling corrected to "Filet".' },
      { id: 'salmon-filet-half', name: 'Half Grilled Salmon Filet', price: 45, tagline: 'Half a grilled salmon filet, for the smaller table.', options: [], feature: true, flag: 'Weight not listed on the existing menu.' },
    ],
  },
  {
    id: 'platters',
    nav: 'Platters',
    number: '04',
    title: 'The Platter Collection',
    kicker: 'A full plate. A full stop.',
    intro: 'Three platters, built as complete meals.',
    theme: 'platter',
    items: [
      { id: 'grilled-salmon-platter', name: 'Grilled Salmon Platter', price: 22, tagline: 'Our grilled salmon, plated.', options: [] },
      { id: 'grilled-chicken-platter', name: 'Grilled Chicken Platter', price: 15, tagline: 'Grilled chicken, plated.', options: [] },
      { id: 'chicken-crispy-platter', name: 'Chicken Crispy Platter', price: 10, tagline: 'Crispy chicken, plated.', options: [] },
    ],
  },
  {
    id: 'sides',
    nav: 'Sides',
    number: '05',
    title: 'Sides & Extras',
    kicker: 'The supporting cast.',
    intro: 'Potatoes, four ways.',
    theme: 'sides',
    items: [
      { id: 'french-fries', name: 'French Fries', price: 4, tagline: 'Golden, salted, essential.', options: [] },
      { id: 'roasted-baby-potato', name: 'Roasted Baby Potato', price: 4, tagline: 'Roasted until golden.', options: [] },
      { id: 'wedges', name: 'Wedges', price: 4, tagline: 'Thick-cut and generous.', options: [] },
      { id: 'twister', name: 'Twister', price: 4.5, tagline: 'The curly one.', options: [] },
    ],
  },
  {
    id: 'fresh',
    nav: 'Fresh & Drinks',
    number: '06',
    title: 'Fresh & Drinks',
    kicker: 'Cool down.',
    intro: 'Fresh salads and something cold.',
    theme: 'fresh',
    items: [
      { id: 'season-salad', name: 'Season Salad', price: 5, tagline: 'Fresh, seasonal, crisp.', options: [] },
      { id: 'chicken-caesar', name: 'Chicken Caesar', price: 8, tagline: 'The classic Caesar, with chicken.', options: [], flag: 'Listed as "CHICKEN CEASAR" — spelling corrected.' },
    ],
    drinks: [
      { id: 'water', name: 'Water', price: 0.5 },
      { id: 'soft-drink', name: 'Soft Drink', price: 1 },
      { id: 'ice-tea', name: 'Ice Tea', price: 1, flag: 'Listed as "ICETEA".' },
      { id: 'perrier', name: 'Perrier', price: 1 },
      { id: 'mr-juicy', name: 'Mr Juicy', price: 0.33, flag: 'Price 0.33 $ as listed. Confirm.' },
      { id: 'extra-250', name: 'Extra 250 ml', price: 0.45, flag: 'Listed as "EXTRA 250 ML". Confirm what this drink is.' },
      { id: 'almaza', name: 'Almaza', price: 1.5 },
      { id: 'almaza-rose', name: 'Almaza Rose', price: 1.1, flag: 'Listed as "ALMAZA ROSE" at 1.10 $. Confirm.' },
    ],
  },
];

/** Flat lookup of every orderable product by id. */
export const PRODUCTS = Object.fromEntries(
  CATEGORIES.flatMap((c) => [
    ...c.items.map((i) => [i.id, { ...i, category: c.id, categoryTitle: c.title }]),
    ...(c.drinks || []).map((d) => [d.id, { ...d, options: [], drink: true, category: c.id, categoryTitle: 'Drinks' }]),
  ])
);

/**
 * FLAME Signatures — featured at the top of the menu.
 * CONFIRM: which products FLAME considers its signatures.
 * `line` is a short brand-voice line with no ingredient claims.
 */
export const SIGNATURES = [
  { id: 'umber-king', line: 'The crown of the line-up.' },
  { id: 'cheddar-beast', line: 'Built different.' },
  { id: 'salmon-filet-whole', line: 'Made to share.' },
  { id: 'salmon-burger', line: 'Our salmon obsession, in a bun.' },
];
export const SIGNATURE_IDS = SIGNATURES.map((s) => s.id);
