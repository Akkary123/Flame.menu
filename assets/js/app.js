/**
 * FLAME — app entry.
 */
import { $, $$, money, toast, isDesktop } from './utils.js';
import { PRODUCTS } from './menu-data.js';
import { cart } from './cart.js';
import { renderCategoryNav, renderMenu, renderSignature, renderBranches, syncMenuWithCart, flashAdded } from './menu.js';
import { initProductSheet, openProduct, bumpCart } from './product-sheet.js';
import { initCartDrawer, openCart, changeQty } from './cart-drawer.js';
import { reveals, header } from './motion.js';

document.documentElement.classList.add('js');

/* ---------- Render ---------- */
renderCategoryNav();
renderMenu();
renderSignature();
renderBranches();
$$('[data-year]').forEach((n) => (n.textContent = new Date().getFullYear()));

initProductSheet();
initCartDrawer();

/* ---------- Cart → UI ---------- */
const orderbar = $('[data-orderbar]');
let shownOnce = false;
cart.subscribe(() => {
  const n = cart.count();
  $$('[data-cart-count]').forEach((el) => (el.textContent = n));
  $$('[data-cart-total]').forEach((el) => (el.textContent = money(cart.subtotal())));
  $$('.cart-btn').forEach((b) => {
    b.classList.toggle('has-items', n > 0);
    b.setAttribute('aria-label', `Open your order, ${n} item${n === 1 ? '' : 's'}`);
  });
  // Bottom order bar: slides in once the first item is added.
  if (n > 0) {
    orderbar.hidden = false;
    if (!shownOnce) requestAnimationFrame(() => requestAnimationFrame(() => orderbar.classList.add('is-on')));
    else orderbar.classList.add('is-on');
    shownOnce = true;
  } else {
    orderbar.classList.remove('is-on');
    shownOnce = false;
    setTimeout(() => cart.count() === 0 && (orderbar.hidden = true), 550);
  }
  syncMenuWithCart();
});

function quickAdd(p) {
  cart.add(p.id, 1);
  toast(`${p.name} added`);
  bumpCart();
  flashAdded(p.id);
}

/* ---------- Global interactions ---------- */
document.addEventListener('click', (e) => {
  const t = e.target;

  const quick = t.closest('[data-quick-add]');
  if (quick) {
    const p = PRODUCTS[quick.dataset.quickAdd];
    if (p.options?.length) openProduct(p.id);
    else quickAdd(p);
    return;
  }

  const open = t.closest('[data-open-product]');
  if (open) return openProduct(open.dataset.openProduct);

  if (t.closest('[data-open-cart]')) return openCart();

  const drinkAdd = t.closest('[data-drink-add]');
  if (drinkAdd) {
    const p = PRODUCTS[drinkAdd.dataset.drinkAdd];
    cart.add(p.id, 1);
    toast(`${p.name} added`);
    bumpCart();
    requestAnimationFrame(() => $(`[data-drink-ctrl="${p.id}"] [data-line-inc]`)?.focus());
    return;
  }
  // Drink steppers live in the menu (outside the drawer)
  const inc = t.closest('.drinks [data-line-inc]');
  const dec = t.closest('.drinks [data-line-dec]');
  if (inc) return changeQty(inc.dataset.lineInc, 1);
  if (dec) return changeQty(dec.dataset.lineDec, -1);
});

/* ---------- Mobile navigation ---------- */
const burger = $('[data-burger]');
const mnav = $('[data-mnav]');
const setMenu = (open) => {
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  mnav.hidden = !open;
  document.body.classList.toggle('is-locked', open);
};
burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
mnav.addEventListener('click', (e) => e.target.closest('a') && setMenu(false));
document.addEventListener('keydown', (e) => e.key === 'Escape' && !mnav.hidden && setMenu(false));
window.addEventListener('resize', () => isDesktop() && !mnav.hidden && setMenu(false));

/* ---------- Category scroll-spy (chips on phones, sidebar on desktop) ---------- */
(function categoryScrollSpy() {
  const track = $('[data-cats-track]');
  const pill = $('.cats__pill', track);
  const chips = $$('[data-cat]', track);
  const sideLinks = $$('[data-side-nav] [data-cat]');
  const sections = $$('[data-coll]');
  let current = null;

  const movePill = (b) => {
    pill.style.width = `${b.offsetWidth}px`;
    pill.style.transform = `translateX(${b.offsetLeft}px)`;
  };

  const setActive = (id) => {
    if (id === current) return;
    current = id;
    chips.forEach((b) => b.setAttribute('aria-current', String(b.dataset.cat === id)));
    sideLinks.forEach((b) => b.setAttribute('aria-current', String(b.dataset.cat === id)));
    const b = chips.find((x) => x.dataset.cat === id);
    if (!b) return;
    movePill(b);
    // Keep the active chip in view, centred where possible.
    const target = b.offsetLeft - (track.clientWidth - b.offsetWidth) / 2;
    track.scrollTo({ left: Math.max(0, target) });
  };

  const pick = () => {
    const line = window.innerHeight * 0.3;
    let best = sections[0];
    for (const s of sections) if (s.getBoundingClientRect().top <= line) best = s;
    setActive(best.dataset.coll);
  };
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(() => { pick(); ticking = false; }); ticking = true; }
  }, { passive: true });
  const reset = () => { current = null; pick(); };
  window.addEventListener('resize', reset);
  document.fonts?.ready.then(reset);
  pick();
})();

/* ---------- Motion ---------- */
reveals();
header();
