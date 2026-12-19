// Pinned spend-to-revenue story. Without pinning it reads as a plain list.
import { gsap, ScrollTrigger } from '../core/gsap.js';

export default function sequence(el) {
  const stages = [...el.querySelectorAll('.seq__stage')];
  const cup = el.querySelector('.seq__vessel');
  const mm = gsap.matchMedia();
  mm.add('(min-width: 62em) and (prefers-reduced-motion: no-preference)', () => {
    el.classList.add('is-pinned');
    const set = (p) => {
      cup.style.setProperty('--fill', (0.06 + p * 0.9).toFixed(3));
      const i = Math.min(stages.length - 1, Math.floor(p * stages.length));
      stages.forEach((s, n) => s.classList.toggle('is-active', n === i));
    };
    set(0);
    const st = ScrollTrigger.create({
      trigger: el, start: 'top top', end: () => `+=${innerHeight * 3.2}`, pin: el.querySelector('.seq__pin'), anticipatePin: 1,
      onUpdate: (self) => set(self.progress),
    });
    // Sections below have already measured; let them re-measure with the pin spacer in place.
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
    return () => { st.kill(); el.classList.remove('is-pinned'); };
  });
}
