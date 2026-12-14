/**
 * FLAME — central site settings.
 * Everything a non-developer may need to change lives here.
 *
 * ⚠ Items marked CONFIRM were not verifiable from the existing menu
 *   (https://zgharta.github.io/Menu/) and should be checked by FLAME.
 */
export const SETTINGS = {
  brand: 'FLAME',
  legalName: 'FLAME Food & Catering',
  instagram: {
    handle: 'flame_foodandcatering',
    url: 'https://www.instagram.com/flame_foodandcatering/',
  },

  // Currency — matches the existing menu (USD, two decimals).
  currency: { symbol: '$', position: 'before', decimals: 2 },

  /**
   * Branches. Phone numbers are taken verbatim from the existing menu header:
   *   "Zgharta 76-013667" and "Ehden 78-948448".
   * `whatsapp` must be the international number, digits only (961 = Lebanon).
   * CONFIRM: that both numbers accept WhatsApp messages for orders.
   * CONFIRM: replace `mapsUrl` with the exact Google Maps place link of each branch.
   * CONFIRM: add opening hours (leave null to hide).
   */
  branches: [
    {
      id: 'zgharta',
      name: 'Zgharta',
      area: 'Zgharta, North Lebanon',
      phoneDisplay: '76 013 667',
      phoneTel: '+96176013667',
      whatsapp: '96176013667',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=FLAME%20Food%20%26%20Catering%20Zgharta%20Lebanon',
      hours: null,
    },
    {
      id: 'ehden',
      name: 'Ehden — Almidan',
      area: 'Almidan, Ehden, North Lebanon',
      phoneDisplay: '78 948 448',
      phoneTel: '+96178948448',
      whatsapp: '96178948448',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=FLAME%20Food%20%26%20Catering%20Ehden%20Almidan%20Lebanon',
      hours: null,
    },
  ],

  ordering: {
    // Offer delivery as an order type. Delivery fees are not published on the
    // existing menu, so the message tells the customer FLAME will confirm them.
    allowDelivery: true,
    deliveryNote: 'Delivery fee depends on your area and will be confirmed by FLAME.',
  },
};
