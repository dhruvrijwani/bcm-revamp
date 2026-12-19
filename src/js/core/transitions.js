// Fallback for browsers without cross-document View Transitions.
// The click is never prevented: the page dims while the browser is already navigating.
import { gsap } from './gsap.js';

export default function transitions() {
  const main = document.querySelector('main');
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
    if (a.origin !== location.origin || (a.pathname === location.pathname && a.hash)) return;
    gsap.to(main, { opacity: 0.2, y: -12, duration: 0.25, ease: 'power2.in' });
  });
  addEventListener('pageshow', () => gsap.set(main, { clearProps: 'all' }));
}
