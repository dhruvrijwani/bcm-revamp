// Category and service filtering with a Flip transition.
import { reduced, finePointer } from '../core/env.js';

export default async function filter(el) {
  const grid = el.querySelector('.work-grid, .post-grid, .crew__grid, .cards');
  const cards = [...grid.children];
  const buttons = [...el.querySelectorAll('[data-filter]')];
  const status = el.querySelector('[data-count-status]');
  let Flip, gsap;
  // Re-laying out the grid with Flip is a desktop flourish; phones just swap.
  if (!reduced && finePointer) {
    [{ gsap }, { Flip }] = await Promise.all([import('../core/gsap.js'), import('gsap/Flip')]);
    gsap.registerPlugin(Flip);
  }
  const apply = (key) => {
    const state = Flip?.getState(cards);
    let shown = 0;
    for (const card of cards) {
      const tags = (card.dataset.services || card.dataset.cats || '').split(' ');
      const on = key === 'all' || tags.includes(key);
      card.hidden = !on;
      card.style.display = on ? '' : 'none';
      card.classList.add('is-in');
      shown += on;
    }
    status.textContent = `${shown} shown`;
    // Flip only small sets: animating dozens of cards costs more than it shows.
    if (Flip && cards.length < 24) {
      Flip.from(state, { duration: 0.7, ease: 'expo.out', absolute: true, onEnter: (n) => gsap.fromTo(n, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1 }) });
    }
  };
  buttons.forEach((b) => b.addEventListener('click', () => {
    // Paint the pressed state first, then do the layout work in the next frame.
    buttons.forEach((other) => other.setAttribute('aria-pressed', String(other === b)));
    requestAnimationFrame(() => setTimeout(() => apply(b.dataset.filter)));
  }));
}
