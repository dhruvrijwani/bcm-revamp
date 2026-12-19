// Content & Creative (design v2), with the AI studio inside it. Its own layout: a violet hero
// holding real feed creative, a wall of frames in every format, the creator network, then the
// AI studio on espresso with its tools, a before and after, and the generated wall.
import { esc, map, icon } from '../lib/html.js';
import { productMark } from '../partials/v2/brand.js';
import { slot, toolRow, capabilities, process, faq, related, cases, resultItems, img, finish } from '../partials/v2/service.js';

export default function contentPage(ctx, s) {
  const p = s.page, c = ctx.pages.common;
  const ugc = ctx.site.linkOuts.find((l) => l.id === 'ugc');

  const hero = `<header class="cc-hero"><div class="wrap cc-hero__grid">
  <div class="cc-hero__copy">
    <h1 class="cc-hero__title">${esc(s.hero.h1)}</h1>
    <p class="cc-hero__text">${esc(s.hero.answer)}</p>
    <div class="svc-hero__actions"><a class="pill pill--lg" href="#talk">${esc(p.heroCta)}</a><a class="textlink" href="#formats-title">${esc(p.heroSecondary)}</a></div>
  </div>
  <figure class="cc-hero__art">${img(ctx, p.heroMedia, p.heroAlt, '(min-width: 62em) 48vw, 92vw', true)}</figure>
</div></header>`;

  const formats = `<section class="formats" aria-labelledby="formats-title"><div class="wrap">
  <div class="shead"><h2 class="h-l" id="formats-title">${esc(p.formatsTitle)}</h2><p>${esc(p.formatsText)}</p></div>
  <ul class="formats__row">${map(p.formats, (f) => `<li style="--ar:${f.ar}">
    ${f.media ? `<figure class="formats__media">${img(ctx, f.media, f.alt, '(min-width: 62em) 20vw, 45vw')}</figure>` : slot(`${f.label} to feature`, { ar: f.ar })}
    <span class="formats__label">${esc(f.label)}</span><span class="formats__ar">${esc(f.ar.replace('/', ':'))}</span>
  </li>`)}</ul>
</div></section>`;

  const network = `<section class="cc-ugc"><div class="wrap">
  <a class="cc-ugc__card" href="${ugc.url}" target="_blank" rel="noopener">
    <span class="cc-ugc__mark">${productMark(ugc)}</span>
    <span class="cc-ugc__copy"><span class="cc-ugc__title">${esc(p.ugcTitle)}</span><span>${esc(p.ugcText)}</span></span>
    <span class="cc-ugc__go">${esc(ugc.cta)}${icon('out')}<span class="sr-only">(${esc(c.newTab)})</span></span>
  </a>
</div></section>`;

  const gallery = s.showcase.gallery.items;
  const studio = `<section class="studio is-dark" aria-labelledby="studio-title"><div class="wrap">
  <div class="shead"><h2 class="h-l" id="studio-title">${esc(p.aiTitle)}</h2><p>${esc(p.aiText)}</p></div>
  <div class="studio__tools"><h3>${esc(p.aiToolsTitle)}</h3>${toolRow(p.aiTools)}</div>
  <div class="studio__compare">
    <div class="studio__ctext"><h3 class="h-m">${esc(p.compareTitle)}</h3><p>${esc(p.compareText)}</p></div>
    <div class="cmp" data-module="compare" style="--pos:50%">
      <div class="cmp__layer cmp__after">${slot(p.after, { ar: '4/5', cls: 'slot--dark' })}</div>
      <div class="cmp__layer cmp__before">${slot(p.before, { ar: '4/5' })}</div>
      <span class="cmp__handle" aria-hidden="true"><i></i></span>
      <input type="range" min="0" max="100" value="50" aria-label="${esc(p.compareTitle)}">
    </div>
  </div>
  <h3 class="studio__gtitle">${esc(p.galleryTitle)}</h3>
  <ul class="studio__wall">${map(gallery, (g) => `<li>${slot(p.gallerySlot, { ar: g.format.replace(':', '/'), cls: 'slot--dark' })}</li>`)}</ul>
</div></section>`;

  const results = `<section class="cc-results" aria-labelledby="cc-results-title"><div class="wrap">
  <h2 class="h-l" id="cc-results-title">${esc(s.results.title)}</h2>
  <ul class="results2">${resultItems(ctx, s.results.items)}</ul>
</div></section>`;

  return finish(ctx, s, {
    css: 'content',
    body: hero + formats + capabilities(ctx, s) + network + studio + process(s) + results + cases(ctx, s) + faq(ctx, s) + related(ctx, s),
  });
}
