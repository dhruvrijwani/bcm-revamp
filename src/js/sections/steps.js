import { onVisible } from '../core/env.js';

export default function steps(el) {
  const items = [...el.children];
  const update = () => {
    const mark = innerHeight * 0.6;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--progress', Math.max(0, Math.min(1, (mark - r.top) / r.height)));
    items.forEach((s) => s.classList.toggle('is-active', s.getBoundingClientRect().top < mark));
  };
  onVisible(el, (v) => (v ? addEventListener('scroll', update, { passive: true }) : removeEventListener('scroll', update)));
  update();
}
