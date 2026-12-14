import { PRODUCTS, OPTION_GROUPS } from './menu-data.js';
import { store, cents } from './utils.js';

const KEY = 'flame.cart.v1';
const listeners = new Set();

/**
 * A cart line: { key, id, qty, options: [ 'group:choice', ... ], note }
 * Lines with the same product, options and note merge into one.
 */
let lines = sanitize(store.get(KEY, []));

/** Drop anything that no longer exists in the menu (e.g. after a menu update). */
function sanitize(list) {
  if (!Array.isArray(list)) return [];
  return list
    .filter((l) => l && PRODUCTS[l.id] && Number.isFinite(l.qty) && l.qty > 0)
    .map((l) => ({ ...l, qty: Math.min(99, Math.floor(l.qty)), options: (l.options || []).filter((o) => findOption(o)), note: String(l.note || '').slice(0, 200) }));
}

export function findOption(ref) {
  const [g, c] = String(ref).split(':');
  return OPTION_GROUPS[g]?.choices.find((x) => x.id === c) || null;
}

export const lineKey = (id, options = [], note = '') => [id, [...options].sort().join(','), note.trim().toLowerCase()].join('|');

export function unitPrice(line) {
  const base = PRODUCTS[line.id]?.price || 0;
  return cents(base + line.options.reduce((s, o) => s + (findOption(o)?.price || 0), 0));
}

const emit = () => {
  store.set(KEY, lines);
  listeners.forEach((fn) => fn(lines));
};

export const cart = {
  get lines() { return lines; },
  subscribe(fn) { listeners.add(fn); fn(lines); return () => listeners.delete(fn); },

  add(id, qty = 1, options = [], note = '') {
    const key = lineKey(id, options, note);
    const existing = lines.find((l) => l.key === key);
    if (existing) existing.qty = Math.min(99, existing.qty + qty);
    else lines = [...lines, { key, id, qty, options: [...options], note: note.trim() }];
    emit();
  },
  setQty(key, qty) {
    lines = qty <= 0 ? lines.filter((l) => l.key !== key) : lines.map((l) => (l.key === key ? { ...l, qty: Math.min(99, qty) } : l));
    emit();
  },
  remove(key) { lines = lines.filter((l) => l.key !== key); emit(); },
  clear() { lines = []; emit(); },

  count() { return lines.reduce((s, l) => s + l.qty, 0); },
  countOf(id) { return lines.filter((l) => l.id === id).reduce((s, l) => s + l.qty, 0); },
  /** The single option-free, note-free line for a product (used by drink steppers). */
  plainLine(id) { return lines.find((l) => l.key === lineKey(id)); },
  subtotal() { return cents(lines.reduce((s, l) => s + unitPrice(l) * l.qty, 0)); },
};
