# FLAME — Digital Menu & Website

Premium, typography-driven digital menu for **FLAME Food & Catering** (Zgharta · Ehden — Almidan, Lebanon).
Live at <https://akkary123.github.io/Flame.menu/>. It replaces the old menu at <https://zgharta.github.io/Menu/>.

It is a static site in plain HTML, CSS and ES modules, with no build step and no dependencies. It is built mobile-first for QR-code use on phones and uses no food photography: the design is carried by type, spacing and one red accent.

## Run locally

```powershell
node scripts/serve.mjs
```

Then open <http://localhost:5173>. You need a local server because ES modules don't load over `file://`.

## Deploy (GitHub Pages)

The site is published with GitHub Pages from the `main` branch (root folder) of <https://github.com/Akkary123/Flame.menu>.
Commit and push to `main` and the live site updates within a minute or two.

QR codes printed for the old address (`zgharta.github.io/Menu`) will keep showing the old menu until they are reprinted or that repository redirects here.

## Where to change things

| What | File |
|---|---|
| Products, prices, categories, add-ons | `assets/js/menu-data.js` |
| WhatsApp/phone numbers, branches, maps links, hours, currency, delivery | `assets/js/config.js` |
| FLAME Signatures (which dishes, and their one-line copy) | `SIGNATURES` in `assets/js/menu-data.js` |
| Copy for the intro, About and Catering sections | `index.html` |
| Design tokens (colours, fonts, spacing) | top of `assets/css/styles.css` |

To add a product, add an entry to the right category in `menu-data.js`. It appears in the menu, the category count and the intro index automatically.

## Architecture

```
index.html               page shell, static sections, SEO / Open Graph / JSON-LD
assets/css/styles.css    design system + all styles (mobile-first, breakpoints at 700px / 1100px)
assets/js/
  app.js                 entry point: wiring, scroll-spy category nav, mobile nav
  config.js              central settings (numbers, branches, currency)
  menu-data.js           structured menu data (the single source of truth)
  menu.js                renders category nav, product rows, drinks, signatures, branches
  product-sheet.js       product detail (bottom sheet on mobile, centred modal on desktop)
  cart.js                cart store (localStorage-backed, sanitised on load)
  cart-drawer.js         cart drawer, desktop order panel, checkout, WhatsApp message
  overlays.js            dialog manager: focus trap, scroll lock, Back-button closes, swipe-down
  motion.js              scroll reveals, header state
  utils.js               formatting, escaping, icons, storage helpers
scripts/serve.mjs        zero-dependency local preview server
```

## Ordering flow

1. The customer opens a dish, chooses add-ons, adds a note and sets a quantity, then taps **Add to order**.
2. The cart persists across reloads. On phones a bottom order bar appears after the first item; on desktop an order panel sits beside the menu.
3. The customer chooses a branch, pick-up or delivery, and fills in their name, plus an address for delivery.
4. **Send order on WhatsApp** opens `wa.me/<branch number>` with a formatted order message.

## Performance and accessibility notes

- No photographs: the only images are the logo and favicon, so the page loads in a few kilobytes plus fonts.
- There is no animation library. Motion uses CSS plus IntersectionObserver.
- `prefers-reduced-motion` turns off all motion.
- Dialogs trap focus, close on Esc and the Back button, and return focus when closed. Touch targets are at least 44px.

See `CONTENT-TODO.md` for the items FLAME needs to confirm.
