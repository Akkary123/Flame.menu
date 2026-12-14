/**
 * Motion layer — deliberately small (no animation library, no canvas, no images).
 * Everything is progressive: the page works without it, and it switches off
 * for visitors who prefer reduced motion.
 */
import { $, $$, reducedMotion } from './utils.js';

/* ---------- Scroll reveals (typography rises into place) ---------- */
export function reveals(root = document) {
  const targets = $$('.reveal, .item, .sig, .drink, .coll__head', root).filter((n) => !n.classList.contains('is-in'));
  if (reducedMotion() || !('IntersectionObserver' in window)) {
    targets.forEach((n) => n.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      let batch = 0;
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const n = e.target;
        // Stagger items that enter together, capped so long lists never feel slow.
        n.style.transitionDelay = `${Math.min(batch++, 5) * 55}ms`;
        n.classList.add('is-in');
        io.unobserve(n);
        setTimeout(() => (n.style.transitionDelay = ''), 1200);
      });
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.05 }
  );
  targets.forEach((n) => io.observe(n));
}

/* ---------- Header: hairline border once the page scrolls ---------- */
export function header() {
  const top = $('[data-top]');
  if (!top) return;
  let ticking = false;
  const update = () => {
    top.classList.toggle('is-solid', window.scrollY > 8);
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
  update();
}
