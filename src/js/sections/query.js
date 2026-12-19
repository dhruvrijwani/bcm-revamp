// "Search query to AI answer": types, gathers sources, then writes the answer.
import { reduced, onVisible } from '../core/env.js';

export default function query(el) {
  if (reduced) return;
  const text = el.querySelector('[data-type]');
  const answer = el.querySelector('[data-words]');
  const full = text.textContent;
  answer.innerHTML = answer.textContent.split(' ').map((w, i) => `<span class="word" style="transition-delay:${i * 35}ms">${w.replace(/</g, '&lt;')}</span>`).join(' ');
  text.textContent = '';
  const io = onVisible(el, (v) => {
    if (!v) return;
    io.disconnect();
    let i = 0;
    const type = setInterval(() => {
      text.textContent = full.slice(0, ++i);
      if (i >= full.length) {
        clearInterval(type);
        setTimeout(() => el.classList.add('is-searching'), 250);
        setTimeout(() => el.classList.add('is-answering'), 1100);
      }
    }, 45);
  }, { threshold: 0.35 });
}
