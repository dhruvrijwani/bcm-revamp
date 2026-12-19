import { esc, icon } from '../lib/html.js';

// External offerings (UGC, Pulse): small CSS-animated visual + external affordance.
const VISUAL = {
  ugc: `<span class="lv lv--ugc" aria-hidden="true"><i></i><i></i><i></i></span>`,
  pulse: `<span class="lv lv--pulse" aria-hidden="true"><b></b><i></i><i></i><i></i></span>`,
};

export default function linkCard(ctx, l, size = 'full') {
  return `<a class="link-card link-card--${size}" href="${l.url}" target="_blank" rel="noopener" data-cursor="Open">
    ${VISUAL[l.id]}
    <span class="link-card__body"><span class="link-card__name">${esc(l.name)}</span><span class="link-card__text">${esc(size === 'full' ? l.text : l.short)}</span>
    ${size === 'full' ? `<span class="link-card__cta">${esc(l.cta)}</span>` : ''}</span>
    <span class="link-card__out">${icon('out')}</span><span class="sr-only">(${esc(ctx.pages.common.newTab)})</span>
  </a>`;
}
