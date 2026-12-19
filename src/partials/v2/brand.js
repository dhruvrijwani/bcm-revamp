// The BCM wordmark and the two product wordmarks, taken from their live sites.
import { esc } from '../../lib/html.js';

export const wordmark = () => `<span class="wordmark" translate="no">black<b>coffee</b> Media</span>`;

/** Pulse ships a white-on-black wordmark; the network ships a mask filled black and orange. */
export function productMark(l) {
  if (l.theme === 'network') return `<span class="pmark pmark--network" role="img" aria-label="${esc(l.brand)}" style="--mask:url(${l.wordmark})"></span>`;
  return `<img class="pmark pmark--pulse" src="${l.wordmark}" alt="${esc(l.brand)}" width="388" height="58" loading="lazy" decoding="async">`;
}
