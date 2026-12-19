// Client logo marquee: runs only while visible, with a pause button.
import { onVisible } from '../core/env.js';

export default function marquee(el) {
  const rows = el.querySelectorAll('.marquee');
  onVisible(el, (v) => rows.forEach((r) => r.classList.toggle('is-running', v)));
  const button = el.querySelector('.logos__pause, .marquee__pause');
  if (!button) return;
  const on = button.dataset.on || 'Pause';
  const off = button.dataset.off || 'Play';
  button.addEventListener('click', () => {
    const paused = el.classList.toggle('is-paused');
    button.setAttribute('aria-pressed', String(paused));
    button.textContent = paused ? off : on;
  });
}
