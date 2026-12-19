// Testimonials: one at a time, with previous and next. Swiping works without this script.
import { reduced } from '../core/env.js';

export default function quotes(el) {
  const list = el.querySelector('.quotes');
  const items = [...list.children];
  const at = el.querySelector('[data-at]');
  const step = () => (items[1] ? items[1].offsetLeft - items[0].offsetLeft : list.clientWidth);
  const index = () => Math.round(list.scrollLeft / step());
  const go = (d) => {
    const n = (index() + d + items.length) % items.length;
    list.scrollTo({ left: n * step(), behavior: reduced ? 'instant' : 'smooth' });
  };
  el.querySelector('[data-prev]').addEventListener('click', () => go(-1));
  el.querySelector('[data-next]').addEventListener('click', () => go(1));
  let raf = 0;
  list.addEventListener('scroll', () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => { at.textContent = String(index() + 1); });
  }, { passive: true });
  list.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
  });
}
