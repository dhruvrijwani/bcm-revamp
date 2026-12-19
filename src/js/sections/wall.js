import { gsap } from '../core/gsap.js';

export default function wall(el) {
  gsap.matchMedia().add('(min-width: 48em) and (prefers-reduced-motion: no-preference)', () => {
    el.querySelectorAll('[data-speed]').forEach((col) => {
      const d = Number(col.dataset.speed) * 600;
      gsap.fromTo(col, { y: d }, { y: -d, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  });
}
