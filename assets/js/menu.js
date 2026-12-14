import { CATEGORIES, PRODUCTS, SIGNATURES, SIGNATURE_IDS } from './menu-data.js';
import { SETTINGS } from './config.js';
import { $, $$, esc, moneyHTML, money, icons } from './utils.js';
import { cart } from './cart.js';

const pad = (n) => String(n).padStart(2, '0');
const navName = (catId) => CATEGORIES.find((c) => c.id === catId)?.nav || '';
const countOf = (c) => c.items.length + (c.drinks?.length || 0);

/** Sections the navigation can jump to: Signatures + every collection. */
const SECTIONS = [
  { id: 'signatures', nav: 'Signatures', number: '★' },
  ...CATEGORIES.map((c) => ({ id: c.id, nav: c.nav, number: c.number })),
];

/* ---------- Navigation: sticky chips (mobile), sidebar (desktop), intro index ---------- */
export function renderCategoryNav() {
  $('[data-cats-track]').innerHTML =
    SECTIONS.map(
      (s) => `<a class="cats__btn" href="#cat-${s.id}" data-cat="${s.id}"><small aria-hidden="true">${s.number}</small>${esc(s.nav)}</a>`
    ).join('') + '<span class="cats__pill" aria-hidden="true"></span>';

  $('[data-side-nav]').innerHTML = SECTIONS.map(
    (s) => `<a class="side__link" href="#cat-${s.id}" data-cat="${s.id}"><small aria-hidden="true">${s.number}</small>${esc(s.nav)}</a>`
  ).join('');

  $('[data-index]').innerHTML =
    CATEGORIES.map(
      (c) => `<li><a href="#cat-${c.id}"><small aria-hidden="true">${c.number}</small><span>${esc(c.nav)}</span><em>${countOf(c)}<i> items</i></em></a></li>`
    ).join('');
}

/* ---------- Product row ---------- */
function addButton(p) {
  const label = p.options?.length ? `Choose options and add ${p.name}` : `Add ${p.name} to your order`;
  return `<button class="add" type="button" data-quick-add="${p.id}" aria-label="${esc(label)}">
    <span class="add__plus">${icons.plus}</span><span class="add__check">${icons.check}</span>
    <span class="add__count" data-qty-badge hidden></span>
  </button>`;
}

function row(p, i) {
  const sig = SIGNATURE_IDS.includes(p.id);
  const tags = [
    sig ? '<span class="tag tag--red">Signature</span>' : '',
    p.options?.length ? '<span class="tag">Add-ons</span>' : '',
  ].join('');
  return `
  <li class="item${sig ? ' item--sig' : ''}" data-product="${p.id}">
    <button class="item__hit" type="button" data-open-product="${p.id}" aria-label="${esc(p.name)}${p.meta ? `, ${esc(p.meta)}` : ''}, ${money(p.price)}. View details">
      <span class="item__no" aria-hidden="true">${pad(i + 1)}</span>
      <span class="item__body">
        <span class="item__name">${esc(p.name)}${p.meta ? `<small>${esc(p.meta)}</small>` : ''}</span>
        ${p.tagline ? `<span class="item__desc">${esc(p.tagline)}</span>` : ''}
        ${tags ? `<span class="item__tags">${tags}</span>` : ''}
      </span>
      <span class="item__price">${moneyHTML(p.price)}</span>
    </button>
    ${addButton(p)}
  </li>`;
}

/* ---------- Drinks list ---------- */
function drinks(list) {
  return `
  <div class="drinks">
    <div class="drinks__head"><h3>Drinks</h3><p>Ice cold</p></div>
    <ul aria-label="Drinks">
      ${list
        .map(
          (d) => `
        <li class="drink" data-drink="${d.id}">
          <span class="drink__name">${esc(d.name)}</span>
          ${moneyHTML(d.price)}
          <span data-drink-ctrl="${d.id}">${drinkControl(d.id)}</span>
        </li>`
        )
        .join('')}
    </ul>
  </div>`;
}

export function drinkControl(id) {
  const line = cart.plainLine(id);
  const name = PRODUCTS[id].name;
  if (!line)
    return `<button class="add" type="button" data-drink-add="${id}" aria-label="Add ${esc(name)}"><span class="add__plus">${icons.plus}</span></button>`;
  return `<span class="stepper" role="group" aria-label="${esc(name)} quantity">
    <button type="button" data-line-dec="${line.key}" aria-label="Remove one ${esc(name)}">${icons.minus}</button>
    <output aria-live="polite">${line.qty}</output>
    <button type="button" data-line-inc="${line.key}" aria-label="Add one ${esc(name)}">${icons.plus}</button>
  </span>`;
}

/* ---------- Collections ---------- */
export function renderMenu() {
  $('[data-menu]').innerHTML = CATEGORIES.map((c) => {
    const items = c.items.map((i) => PRODUCTS[i.id]);
    return `
    <section class="coll coll--${c.theme}" id="cat-${c.id}" data-coll="${c.id}" aria-labelledby="t-${c.id}">
      <header class="coll__head">
        <span class="coll__no" aria-hidden="true">${c.number}</span>
        <h2 class="coll__title" id="t-${c.id}">${esc(c.title)}</h2>
        <p class="coll__kicker">${esc(c.kicker)}</p>
        <p class="coll__meta"><span>${esc(c.intro)}</span><b>${countOf(c)} items</b></p>
      </header>
      <ul class="items">${items.map(row).join('')}</ul>
      ${c.drinks ? drinks(c.drinks) : ''}
    </section>`;
  }).join('');
}

/* ---------- Signatures (typographic feature cards) ---------- */
export function renderSignature() {
  $('[data-signatures]').innerHTML = SIGNATURES.map((s, i) => {
    const p = PRODUCTS[s.id];
    if (!p) return '';
    const label = p.options?.length ? `Choose options and add ${p.name}` : `Add ${p.name} to your order`;
    return `
    <li class="sig" data-product="${p.id}">
      <span class="sig__ghost" aria-hidden="true">${pad(i + 1)}</span>
      <div class="sig__top"><span>Signature <b>${pad(i + 1)}</b></span><span>${esc(navName(p.category))}</span></div>
      <button class="sig__hit" type="button" data-open-product="${p.id}" aria-label="${esc(p.name)}, ${money(p.price)}. View details">
        <span class="sig__name">${esc(p.name)}</span>
        ${p.meta ? `<span class="sig__meta">${esc(p.meta)}</span>` : ''}
        <span class="sig__line">${esc(s.line)}</span>
      </button>
      <div class="sig__foot">
        ${moneyHTML(p.price)}
        <button class="btn btn--fire sig__add" type="button" data-quick-add="${p.id}" aria-label="${esc(label)}"><span>Add</span>${icons.plus}</button>
      </div>
    </li>`;
  }).join('');
}

/** Update quantity badges and drink steppers whenever the cart changes. */
export function syncMenuWithCart() {
  $$('.item[data-product]').forEach((el) => {
    const n = cart.countOf(el.dataset.product);
    const badge = $('[data-qty-badge]', el);
    badge.hidden = n === 0;
    badge.textContent = n || '';
  });
  $$('[data-drink-ctrl]').forEach((el) => {
    const had = el.contains(document.activeElement);
    const html = drinkControl(el.dataset.drinkCtrl);
    el.innerHTML = html;
    if (had) (el.querySelector('[data-line-inc]') || el.querySelector('button'))?.focus();
  });
}

/** Brief visual confirmation on the row/button that was used. */
export function flashAdded(id) {
  $$(`.item[data-product="${id}"]`).forEach((el) => {
    el.classList.remove('is-added');
    void el.offsetWidth;
    el.classList.add('is-added');
    const btn = $('.add', el);
    btn?.classList.add('is-added');
    setTimeout(() => {
      el.classList.remove('is-added');
      btn?.classList.remove('is-added');
    }, 1100);
  });
}

/* ---------- Branches ---------- */
export function renderBranches() {
  $('[data-branches]').innerHTML = SETTINGS.branches
    .map(
      (b, i) => `
    <article class="branch reveal">
      <span class="branch__label">Branch ${pad(i + 1)}</span>
      <h3>${esc(b.name)}</h3>
      <p class="branch__area">${esc(b.area)}</p>
      <a class="branch__phone" href="tel:${b.phoneTel}"><small>+961</small>${esc(b.phoneDisplay)}</a>
      ${b.hours ? `<p class="branch__hours">${esc(b.hours)}</p>` : ''}
      <div class="branch__actions">
        <a class="btn btn--ghost" href="tel:${b.phoneTel}">${icons.phone}<span>Call</span></a>
        <a class="btn btn--ghost" href="https://wa.me/${b.whatsapp}" target="_blank" rel="noopener">${icons.whatsapp}<span>WhatsApp</span></a>
        <a class="btn btn--fire" href="${b.mapsUrl}" target="_blank" rel="noopener">${icons.pin}<span>Directions</span></a>
      </div>
    </article>`
    )
    .join('');

  const cat = $('[data-catering-wa]');
  if (cat && SETTINGS.branches[0]) {
    const msg = 'Hello FLAME, I would like to plan an event with your catering service.\n\nDate:\nNumber of guests:\nLocation:';
    cat.href = `https://wa.me/${SETTINGS.branches[0].whatsapp}?text=${encodeURIComponent(msg)}`;
    cat.target = '_blank';
    cat.rel = 'noopener';
  }
}
