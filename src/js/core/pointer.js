// Desktop only: buttons marked data-magnetic lean toward the pointer. No custom cursor.
import { gsap } from './gsap.js';

export default function pointer() {
  for (const el of document.querySelectorAll('[data-magnetic]')) {
    const mx = gsap.quickTo(el, 'x', { duration: 0.6 });
    const my = gsap.quickTo(el, 'y', { duration: 0.6 });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      mx((e.clientX - r.left - r.width / 2) * 0.22);
      my((e.clientY - r.top - r.height / 2) * 0.35);
    });
    el.addEventListener('pointerleave', () => { mx(0); my(0); });
  }
}
