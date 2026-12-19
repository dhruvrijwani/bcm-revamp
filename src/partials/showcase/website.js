import { esc, map, chip, picture } from '../../lib/html.js';
import * as B from '../blocks.js';

// Drawn page used until real full-page screenshots are supplied.
const drawn = (variant) => `<div class="drawn drawn--${variant}" aria-hidden="true">
  <div class="drawn__nav"><i></i><i></i><i></i></div><div class="drawn__hero"><b></b><b></b><em></em></div>
  <div class="drawn__row"><span></span><span></span><span></span></div><div class="drawn__band"><b></b><b></b></div>
  <div class="drawn__row"><span></span><span></span></div><div class="drawn__hero drawn__hero--alt"><b></b><em></em></div>
  <div class="drawn__row"><span></span><span></span><span></span></div><div class="drawn__foot"></div></div>`;

export default function website(ctx, show) {
  const { browsers: b, scores: s, care } = show;
  return `
<section class="section" aria-labelledby="browsers-title"><div class="wrap">
  ${B.sectionHead({ title: b.title, text: b.intro, id: 'browsers-title' })}
  <div class="browsers" data-module="browsers">${map(b.items, (i) => `<figure class="browser" data-reveal>
    <div class="browser__bar" aria-hidden="true"><i></i><i></i><i></i><span>${esc(i.url)}</span></div>
    <div class="browser__view" tabindex="0" aria-label="${esc(i.media ? i.alt : i.placeholder)}">${i.media ? picture(ctx, i.media, { alt: i.alt, sizes: '(min-width: 60em) 60vw, 92vw' }) : drawn(i.variant)}</div>
    <figcaption>${i.media ? esc(i.caption) : chip(i.placeholder)}</figcaption>
  </figure>`)}</div>
</div></section>

<section class="section" aria-labelledby="scores-title"><div class="wrap">
  ${B.sectionHead({ title: s.title, text: s.intro, id: 'scores-title' })}
  <ul class="rings">${map(s.items, (r) => `<li data-reveal><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><circle class="rings__arc" cx="60" cy="60" r="52" pathLength="100"/></svg><p class="rings__label">${esc(r.label)}</p>${chip(r.placeholder)}</li>`)}</ul>
</div></section>

<section class="section" aria-labelledby="care-title"><div class="wrap care">
  ${B.sectionHead({ title: care.title, text: care.intro, id: 'care-title' })}
  <ol class="loop" data-reveal style="--n:${care.steps.length}">${map(care.steps, (x, i) => `<li style="--i:${i}"><span>${esc(x)}</span></li>`)}</ol>
</div></section>`;
}
