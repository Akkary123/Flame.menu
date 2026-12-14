# Items for FLAME to confirm

All product names and prices come from the existing menu (snapshot dated 2026/08/14). Nothing was invented.
The items below could not be verified and need confirmation.

## Contact & ordering — `assets/js/config.js`
- [ ] **WhatsApp:** confirm that **76 013 667** (Zgharta) and **78 948 448** (Ehden) accept WhatsApp orders. Both come from the existing menu header.
- [ ] **Google Maps:** replace the search links with each branch's exact place link.
- [ ] **Opening hours:** add hours for each branch. They are hidden until set.
- [ ] **Delivery:** fees are not on the public menu. The POS export lists zone charges in LBP (Zgharta, Kferzayna, Meziara). For now the order message says FLAME will confirm the fee.

## Names to confirm — `assets/js/menu-data.js`
- [ ] "THE UMBER KING": kept exactly as written.
- [ ] "TRENDER": kept exactly as written. Contents unknown.
- [ ] "fries sand" at **2.22 $**: shown as "Fries Sandwich". Confirm the name and price.
- [ ] "EXTRA 250 ML" at 0.45 $: which drink is this?
- [ ] "MR JUICY" at 0.33 $ and "ALMAZA ROSE" at 1.10 $: confirm the prices.
- [ ] Spelling fixes applied: FIKET → Filet, CEASAR → Caesar, ICETEA → Ice Tea.
- [ ] Half Grilled Salmon Filet: the weight is not listed.

## Add-ons — `OPTION_GROUPS`
These come from items in FLAME's POS export that are hidden on the public menu. Confirm they are offered, and on which products:
- [ ] Add cheddar cheese (+0.70), add mozzarella (+1.00), extra sauce (+0.55). Currently offered on burgers and sandwiches.
- [ ] Double meat (X2) (+3.00). Currently offered on Pork Burger, The Umber King and Cheddar Beast.
- [ ] Cereal bread (+1.00). Currently offered on sandwiches.

## Descriptions
- [ ] The menu lists no ingredients, so each dish has a short brand-voice line that makes no ingredient claims. Send real descriptions and they can replace these lines.

## FLAME Signatures — `SIGNATURES` in `menu-data.js`
- [ ] The featured signatures are The Umber King, Cheddar Beast, the whole Grilled Norway Salmon Filet and the Salmon Burger. Confirm or change the picks.
- [ ] Each has a one-line brand line (e.g. "Built different.") that makes no ingredient claims. Confirm or replace.

## Hidden POS items not shown
Pasta Salad, Quinoa, Crab Salad, Samke Harra, Tuna Fish, Tiramisu, Boul and Bisqui aux Chocola are hidden on the current menu, so they are left out here too. Add them to `menu-data.js` if they should appear.
