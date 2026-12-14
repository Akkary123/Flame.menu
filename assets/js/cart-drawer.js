import { PRODUCTS } from './menu-data.js';
import { SETTINGS } from './config.js';
import { $, $$, esc, money, moneyHTML, icons, store, toast, cents } from './utils.js';
import { cart, unitPrice, findOption } from './cart.js';
import { openOverlay, closeTop, isOpen, enableSwipeToClose } from './overlays.js';

const root = $('[data-drawer]');
const body = $('[data-cart-body]');
const foot = $('[data-cart-foot]');
const DETAILS_KEY = 'flame.customer.v1';

const details = Object.assign(
  { branch: SETTINGS.branches[0]?.id, type: 'pickup', name: '', phone: '', address: '', notes: '' },
  store.get(DETAILS_KEY, {})
);
if (!SETTINGS.branches.some((b) => b.id === details.branch)) details.branch = SETTINGS.branches[0]?.id;
if (!SETTINGS.ordering.allowDelivery) details.type = 'pickup';

export function initCartDrawer() {
  enableSwipeToClose(root);

  root.addEventListener('click', (e) => {
    if (e.target.closest('[data-close-cart]')) return closeTop();
    const inc = e.target.closest('[data-line-inc]');
    const dec = e.target.closest('[data-line-dec]');
    const rem = e.target.closest('[data-line-remove]');
    if (inc) return changeQty(inc.dataset.lineInc, 1);
    if (dec) return changeQty(dec.dataset.lineDec, -1);
    if (rem) return cart.remove(rem.dataset.lineRemove);
    if (e.target.closest('[data-send-order]')) return sendOrder();
    if (e.target.closest('[data-clear-cart]')) {
      cart.clear();
      toast('Order cleared');
    }
    if (e.target.closest('[data-browse]')) {
      closeTop();
      setTimeout(() => $('#menu')?.scrollIntoView({ behavior: 'smooth' }), 360);
    }
  });

  root.addEventListener('input', (e) => {
    const f = e.target.dataset.field;
    if (!f) return;
    details[f] = e.target.value;
    store.set(DETAILS_KEY, { ...details });
    if (f === 'type') renderCheckout();
    $('[data-form-error]', root) && ($('[data-form-error]', root).textContent = '');
  });

  cart.subscribe(() => {
    if (isOpen(root)) render();
    renderPanel();
  });
  renderPanel();
  panel?.addEventListener('click', (e) => {
    const inc = e.target.closest('[data-line-inc]');
    const dec = e.target.closest('[data-line-dec]');
    const rem = e.target.closest('[data-line-remove]');
    if (inc) changeQty(inc.dataset.lineInc, 1);
    else if (dec) changeQty(dec.dataset.lineDec, -1);
    else if (rem) cart.remove(rem.dataset.lineRemove);
  });
}

export function changeQty(key, delta) {
  const l = cart.lines.find((x) => x.key === key);
  if (l) cart.setQty(key, l.qty + delta);
}

export function openCart() {
  render();
  openOverlay(root);
}

function render() {
  const lines = cart.lines;
  if (!lines.length) {
    body.innerHTML = `
      <div class="empty">
        <span class="empty__mark" aria-hidden="true">0</span>
        <p>Your order is empty. The grill is waiting.</p>
        <button class="btn btn--fire" type="button" data-browse><span>Browse the menu</span></button>
      </div>`;
    foot.hidden = true;
    return;
  }
  foot.hidden = false;

  const focusedKey = document.activeElement?.closest?.('[data-line]')?.dataset.line;
  const focusedAction = document.activeElement?.matches?.('[data-line-inc]') ? 'inc' : document.activeElement?.matches?.('[data-line-dec]') ? 'dec' : null;

  body.innerHTML = `
    <ul aria-label="Items in your order">${lines.map(lineHTML).join('')}</ul>
    <div class="checkout" data-checkout></div>`;

  renderCheckout();

  // Keep focus on the stepper the user was using
  if (focusedKey && focusedAction) {
    const li = $$('[data-line]', body).find((n) => n.dataset.line === focusedKey);
    li?.querySelector(focusedAction === 'inc' ? '[data-line-inc]' : '[data-line-dec]')?.focus();
  }

  const sub = cart.subtotal();
  foot.innerHTML = `
    <div class="totals">
      <div class="totals__row"><span>${cart.count()} item${cart.count() === 1 ? '' : 's'}</span><button class="line__remove" type="button" data-clear-cart>Clear order</button></div>
      <div class="totals__row totals__row--big"><span>Subtotal</span>${moneyHTML(sub)}</div>
    </div>
    <button class="btn btn--fire btn--block wa-btn" type="button" data-send-order>${icons.whatsapp}<span>Send order on WhatsApp</span></button>
    <p class="form-error" role="alert" data-form-error></p>`;
}

function lineHTML(l) {
  const p = PRODUCTS[l.id];
  const unit = unitPrice(l);
  return `
  <li class="line" data-line="${esc(l.key)}">
    <div class="line__top">
      <h3 class="line__name">${esc(p.name)}</h3>
      ${moneyHTML(unit * l.qty)}
    </div>
    ${l.options.length ? `<p class="line__opts">${l.options.map((o) => `+ ${esc(findOption(o).name)}`).join(' · ')}</p>` : ''}
    ${l.note ? `<p class="line__note">“${esc(l.note)}”</p>` : ''}
    <div class="line__row">
      <span class="stepper" role="group" aria-label="${esc(p.name)} quantity">
        <button type="button" data-line-dec="${esc(l.key)}" aria-label="Remove one ${esc(p.name)}">${icons.minus}</button>
        <output aria-live="polite">${l.qty}</output>
        <button type="button" data-line-inc="${esc(l.key)}" aria-label="Add one ${esc(p.name)}">${icons.plus}</button>
      </span>
      <button class="line__remove" type="button" data-line-remove="${esc(l.key)}">Remove</button>
    </div>
  </li>`;
}

/* ---------- Desktop order panel (always visible beside the menu) ---------- */
const panel = $('[data-panel]');
function renderPanel() {
  if (!panel) return;
  const lines = cart.lines;
  const n = cart.count();
  const focusedKey = panel.contains(document.activeElement) ? document.activeElement.closest?.('[data-line]')?.dataset.line : null;
  const focusedAction = document.activeElement?.matches?.('[data-line-inc]') ? 'inc' : 'dec';
  panel.innerHTML = `
    <div class="panel__inner">
      <div class="panel__head"><h2>Your order</h2><span>${n} item${n === 1 ? '' : 's'}</span></div>
      ${
        lines.length
          ? `<ul class="panel__lines" aria-label="Items in your order">${lines.map(lineHTML).join('')}</ul>
      <div class="panel__foot">
        <div class="totals"><div class="totals__row totals__row--big"><span>Subtotal</span>${moneyHTML(cart.subtotal())}</div></div>
        <button class="btn btn--fire btn--block" type="button" data-open-cart><span>Review &amp; send</span>${icons.arrow}</button>
      </div>`
          : `<div class="empty"><span class="empty__mark" aria-hidden="true">0</span><p>Tap + on any dish to start your order.</p></div>`
      }
    </div>`;
  if (focusedKey) {
    const li = $$('[data-line]', panel).find((x) => x.dataset.line === focusedKey);
    (li?.querySelector(focusedAction === 'inc' ? '[data-line-inc]' : '[data-line-dec]') || panel.querySelector('button'))?.focus();
  }
}

function renderCheckout() {
  const wrap = $('[data-checkout]', body);
  if (!wrap) return;
  const active = document.activeElement?.dataset?.field;
  const delivery = details.type === 'delivery';
  wrap.innerHTML = `
    <h3>Branch</h3>
    <div class="seg" role="radiogroup" aria-label="Branch">
      ${SETTINGS.branches
        .map((b) => `<label><input type="radio" name="branch" value="${b.id}" data-field="branch" ${details.branch === b.id ? 'checked' : ''} /><span>${esc(b.name)}</span></label>`)
        .join('')}
    </div>
    ${
      SETTINGS.ordering.allowDelivery
        ? `<h3>Order type</h3>
    <div class="seg" role="radiogroup" aria-label="Order type">
      <label><input type="radio" name="otype" value="pickup" data-field="type" ${!delivery ? 'checked' : ''} /><span>Pick-up</span></label>
      <label><input type="radio" name="otype" value="delivery" data-field="type" ${delivery ? 'checked' : ''} /><span>Delivery</span></label>
    </div>
    ${delivery ? `<p class="checkout__hint">${esc(SETTINGS.ordering.deliveryNote)}</p>` : ''}`
        : ''
    }
    <label class="field"><span class="field__label">Your name *</span>
      <input type="text" autocomplete="name" maxlength="60" value="${esc(details.name)}" data-field="name" required /></label>
    <label class="field"><span class="field__label">Phone (optional)</span>
      <input type="tel" autocomplete="tel" inputmode="tel" maxlength="20" value="${esc(details.phone)}" data-field="phone" /></label>
    ${
      delivery
        ? `<label class="field"><span class="field__label">Delivery address *</span>
      <textarea rows="2" autocomplete="street-address" maxlength="200" data-field="address" required>${esc(details.address)}</textarea></label>`
        : ''
    }
    <label class="field"><span class="field__label">Order notes (optional)</span>
      <textarea rows="2" maxlength="200" data-field="notes" placeholder="Pick-up time, cutlery, anything else">${esc(details.notes)}</textarea></label>`;
  if (active) wrap.querySelector(`[data-field="${active}"]:checked, input[data-field="${active}"]:not([type=radio]), textarea[data-field="${active}"]`)?.focus();
}

/** Build the WhatsApp order message. */
export function buildMessage() {
  const branch = SETTINGS.branches.find((b) => b.id === details.branch) || SETTINGS.branches[0];
  const delivery = details.type === 'delivery';
  const out = [];
  out.push(`*NEW ORDER — ${SETTINGS.brand}*`);
  out.push(`Branch: ${branch.name}`);
  out.push(`Order type: ${delivery ? 'Delivery' : 'Pick-up'}`);
  out.push('');
  out.push('*Items*');
  cart.lines.forEach((l) => {
    const p = PRODUCTS[l.id];
    const unit = unitPrice(l);
    out.push(`${l.qty} × ${p.name}${p.meta ? ` (${p.meta})` : ''} — ${money(unit * l.qty)}`);
    l.options.forEach((o) => {
      const opt = findOption(o);
      out.push(`    + ${opt.name} (${money(opt.price)})`);
    });
    if (l.note) out.push(`    Note: ${l.note}`);
  });
  out.push('');
  out.push(`*Subtotal: ${money(cart.subtotal())}*`);
  if (delivery) out.push(`_${SETTINGS.ordering.deliveryNote}_`);
  out.push('');
  out.push(`Name: ${details.name.trim()}`);
  if (details.phone.trim()) out.push(`Phone: ${details.phone.trim()}`);
  if (delivery) out.push(`Address: ${details.address.trim()}`);
  if (details.notes.trim()) out.push(`Notes: ${details.notes.trim()}`);
  return { text: out.join('\n'), branch };
}

function sendOrder() {
  const err = $('[data-form-error]', root);
  if (!cart.lines.length) return;
  if (!details.name.trim()) {
    err.textContent = 'Please add your name so we know who the order is for.';
    $('[data-field="name"]', root)?.focus();
    return;
  }
  if (details.type === 'delivery' && !details.address.trim()) {
    err.textContent = 'Please add a delivery address.';
    $('[data-field="address"]', root)?.focus();
    return;
  }
  const { text, branch } = buildMessage();
  const url = `https://wa.me/${branch.whatsapp}?text=${encodeURIComponent(text)}`;
  // Note: window.open with 'noopener' always returns null, so detach manually.
  const win = window.open(url, '_blank');
  if (win) win.opener = null;
  else window.location.href = url;
  toast(`Opening WhatsApp — ${branch.name}`);
}

export { cents };
