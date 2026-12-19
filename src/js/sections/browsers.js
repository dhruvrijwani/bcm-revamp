// Touch screens have no hover, so drawn pages scroll while in view.
import { finePointer, reduced, onVisible } from '../core/env.js';

export default function browsers(el) {
  if (finePointer || reduced) return;
  el.querySelectorAll('.browser').forEach((b) => onVisible(b, (v) => b.classList.toggle('is-scrolling', v), { threshold: 0.6 }));
}
