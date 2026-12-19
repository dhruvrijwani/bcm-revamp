// [data-reveal] blocks and [data-draw] line drawings, driven by one observer.
import { reduced } from './env.js';

export default function reveal() {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting && e.boundingClientRect.top > 0) continue;
      e.target.classList.add('is-in');
      if (e.target.matches('[data-draw]')) e.target.querySelectorAll('path').forEach((p) => { p.style.strokeDashoffset = '0'; });
      io.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -8% 0px' });

  document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
  if (reduced) return;
  document.querySelectorAll('[data-draw]').forEach((el) => {
    el.querySelectorAll('path').forEach((p) => {
      p.setAttribute('pathLength', '1');
      p.style.strokeDasharray = '1';
      p.style.strokeDashoffset = '1';
      p.style.transition = 'stroke-dashoffset 1.8s cubic-bezier(.76,0,.24,1)';
    });
    io.observe(el);
  });
}
