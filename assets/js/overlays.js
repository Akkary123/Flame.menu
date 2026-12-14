/**
 * Overlay manager: product sheet + cart drawer.
 * - Locks page scroll, traps focus, restores focus on close.
 * - Integrates with the browser Back button (important on phones):
 *   opening pushes a history entry, Back closes the overlay.
 */
import { $, trapFocus, reducedMotion } from './utils.js';

const stack = [];

function lock() {
  document.body.classList.add('is-locked');
}
function unlock() {
  if (!stack.length) document.body.classList.remove('is-locked');
}

export function openOverlay(root, { onClose } = {}) {
  const panel = root.querySelector('[role="dialog"]');
  const entry = { root, panel, onClose, returnFocus: document.activeElement, keyHandler: null };
  root.hidden = false;
  root.classList.remove('is-closing');
  lock();
  entry.keyHandler = (e) => {
    if (e.key === 'Escape') closeTop();
    else trapFocus(panel, e);
  };
  root.addEventListener('keydown', entry.keyHandler);
  stack.push(entry);
  history.pushState({ overlay: stack.length }, '');
  requestAnimationFrame(() => panel.focus({ preventScroll: true }));
  return entry;
}

/** Close the top overlay via history so Back and UI close stay in sync. */
export function closeTop() {
  if (stack.length) history.back();
}

function finishClose() {
  const entry = stack.pop();
  if (!entry) return;
  const { root, onClose, returnFocus, keyHandler } = entry;
  root.removeEventListener('keydown', keyHandler);
  const done = () => {
    root.hidden = true;
    root.classList.remove('is-closing');
    unlock();
    onClose?.();
    if (returnFocus && document.contains(returnFocus)) returnFocus.focus({ preventScroll: true });
  };
  if (reducedMotion()) return done();
  root.classList.add('is-closing');
  setTimeout(done, 320);
}

window.addEventListener('popstate', () => {
  if (stack.length) finishClose();
});

export const isOpen = (root) => stack.some((e) => e.root === root);

/** Swipe down on a bottom sheet (mobile) to close it. */
export function enableSwipeToClose(root) {
  const panel = root.querySelector('[role="dialog"]');
  let startY = 0;
  let dy = 0;
  let active = false;
  panel.addEventListener('touchstart', (e) => {
    const scroller = panel.querySelector('.sheet__content, .drawer__body');
    if (window.innerWidth >= 900) return;
    if (scroller && scroller.scrollTop > 0 && !e.target.closest('.sheet__grip, .drawer__head')) return;
    startY = e.touches[0].clientY;
    dy = 0;
    active = true;
  }, { passive: true });
  panel.addEventListener('touchmove', (e) => {
    if (!active) return;
    dy = Math.max(0, e.touches[0].clientY - startY);
    if (dy > 0) panel.style.transform = `translateY(${dy}px)`;
  }, { passive: true });
  panel.addEventListener('touchend', () => {
    if (!active) return;
    active = false;
    panel.style.transform = '';
    if (dy > 110) closeTop();
  });
}

export { $ };
