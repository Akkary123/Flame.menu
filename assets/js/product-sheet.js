import { PRODUCTS, OPTION_GROUPS, CATEGORIES } from './menu-data.js';
import { $, $$, esc, money, moneyHTML, icons, toast, cents } from './utils.js';
import { cart } from './cart.js';
import { openOverlay, closeTop, enableSwipeToClose } from './overlays.js';
import { flashAdded } from './menu.js';

const root = $('[data-sheet]');
const content = $('[data-sheet-content]');
let state = null;

export function initProductSheet() {
  root.addEventListener('click', (e) => {
    if (e.target.closest('[data-close-sheet]')) closeTop();
  });
  enableSwipeToClose(root);
}

export function openProduct(id) {
  const p = PRODUCTS[id];
  if (!p) return;
  state = { id, qty: 1, options: new Set() };

  const cat = CATEGORIES.find((c) => c.id === p.category);
  const groups = (p.options || []).map((g) => [g, OPTION_GROUPS[g]]).filter(([, g]) => g);

  content.innerHTML = `
    <div class="pd">
      <span class="pd__ghost" aria-hidden="true">${esc(cat?.number || '')}</span>
      <span class="pd__cat">${esc(p.drink ? 'Drinks' : p.categoryTitle)}</span>
      <h2 class="pd__name" id="sheet-title">${esc(p.name)}</h2>
      ${p.meta ? `<span class="pd__meta">${esc(p.meta)}</span>` : ''}
      <span class="pd__rule" aria-hidden="true"></span>
      ${p.tagline ? `<p class="pd__tag">${esc(p.tagline)}</p>` : ''}
      <div class="pd__price">${moneyHTML(p.price)}<span>Ask us about ingredients &amp; allergens</span></div>

      ${groups
        .map(
          ([gid, g]) => `
        <fieldset class="pd__fieldset">
          <legend class="pd__h">${esc(g.title)} <span>Optional</span></legend>
          ${g.choices
            .map(
              (c) => `
            <label class="opt">
              <input type="checkbox" value="${gid}:${c.id}" data-opt />
              <span class="opt__box">${icons.check}</span>
              <span class="opt__name">${esc(c.name)}</span>
              <span class="opt__price">+ ${money(c.price)}</span>
            </label>`
            )
            .join('')}
        </fieldset>`
        )
        .join('')}

      <label class="field pd__note">
        <span class="field__label">Special requests</span>
        <textarea rows="2" maxlength="200" placeholder="e.g. sauce on the side" data-note></textarea>
      </label>
    </div>

    <div class="pd__bar">
      <span class="stepper stepper--lg" role="group" aria-label="Quantity">
        <button type="button" data-qty="-1" aria-label="Decrease quantity">${icons.minus}</button>
        <output data-qty-out aria-live="polite">1</output>
        <button type="button" data-qty="1" aria-label="Increase quantity">${icons.plus}</button>
      </span>
      <button class="btn btn--fire" type="button" data-add-to-cart><span>Add</span><span data-total>${money(p.price)}</span></button>
    </div>`;

  const update = () => {
    const extra = [...state.options].reduce((s, ref) => {
      const [g, c] = ref.split(':');
      return s + (OPTION_GROUPS[g]?.choices.find((x) => x.id === c)?.price || 0);
    }, 0);
    $('[data-qty-out]', content).textContent = state.qty;
    $('[data-total]', content).textContent = money(cents((p.price + extra) * state.qty));
    $('[data-qty="-1"]', content).disabled = state.qty <= 1;
  };

  content.onclick = (e) => {
    const q = e.target.closest('[data-qty]');
    if (q) {
      state.qty = Math.max(1, Math.min(99, state.qty + Number(q.dataset.qty)));
      update();
    }
    if (e.target.closest('[data-add-to-cart]')) {
      const note = $('[data-note]', content).value;
      cart.add(p.id, state.qty, [...state.options], note);
      toast(`${state.qty} × ${p.name} added`);
      bumpCart();
      closeTop();
      setTimeout(() => flashAdded(p.id), 250);
    }
  };
  content.onchange = (e) => {
    if (e.target.matches('[data-opt]')) {
      e.target.checked ? state.options.add(e.target.value) : state.options.delete(e.target.value);
      update();
    }
  };

  update();
  content.scrollTop = 0;
  openOverlay(root);
}

export function bumpCart() {
  $$('.cart-btn, .orderbar').forEach((b) => {
    b.classList.remove('bump');
    void b.offsetWidth;
    b.classList.add('bump');
  });
}
