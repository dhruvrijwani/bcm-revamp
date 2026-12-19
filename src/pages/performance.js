// Performance Marketing (design v2), the flagship. Its own layout: an orange hero, a running
// ticker of published results, every client logo (the same list as the home page), the path
// a rupee takes from spend to revenue, the two engines, then results and the accounts' work.
import { esc, map, icon } from '../lib/html.js';
import { mark } from '../partials/v2/tools.js';
import { slot, logoWall, capabilities, process, faq, related, cases, resultItems, img, finish } from '../partials/v2/service.js';

export default function performancePage(ctx, s) {
  const p = s.page, sc = s.showcase;
  const client = (slug) => (ctx.work.find((w) => w.slug === slug) || {}).client || '';

  const hero = `<header class="pm-hero"><div class="wrap pm-hero__grid">
  <div class="pm-hero__copy">
    <h1 class="pm-hero__title">${esc(s.hero.h1)}</h1>
    <p class="pm-hero__text">${esc(s.hero.answer)}</p>
    <div class="svc-hero__actions"><a class="pill pill--lg" href="#talk">${esc(p.heroCta)}</a><a class="textlink" href="#results-title">${esc(p.heroSecondary)}</a></div>
  </div>
  <figure class="pm-hero__art">${img(ctx, p.heroMedia, p.heroAlt, '(min-width: 62em) 40vw, 92vw', true)}</figure>
</div></header>`;

  // Published results, looping. Each one opens its case study.
  const tick = (r) => `<li><a href="/${r.case}/"><b>${esc(r.value)}${esc(r.suffix)}</b><span>${esc(r.label)}</span><i>${esc(client(r.case))}</i></a></li>`;
  const ticker = `<section class="ticker" aria-label="${esc(p.tickerLabel)}" data-module="marquee">
  <div class="marquee"><ul>${map(s.results.items, tick)}</ul><ul aria-hidden="true" inert>${map(s.results.items, tick)}</ul></div>
</section>`;

  // A rupee in, revenue out: the first four bars narrow like a funnel, the last one pays it back.
  const stages = sc.sequence.stages;
  const funnel = `<section class="funnel is-dark" aria-labelledby="funnel-title"><div class="wrap">
  <div class="shead"><h2 class="h-l" id="funnel-title">${esc(sc.sequence.title)}</h2><p>${esc(sc.sequence.intro)}</p></div>
  <ol class="funnel__stages">${map(stages, (x, i) => `<li style="--i:${i}"${i === stages.length - 1 ? ' class="is-revenue"' : ''}>
    <span class="funnel__bar" aria-hidden="true"></span>
    <span class="funnel__key">${esc(x.key)}</span>
    <h3>${esc(x.title)}</h3><p>${esc(x.text)}</p>
  </li>`)}</ol>
</div></section>`;

  const [meta, google] = sc.channels.items;
  const engine = (e, slug) => `<li class="engine engine--${slug}">
    <span class="engine__mark">${mark(slug, 44)}</span>
    <h3 class="engine__name">${esc(e.name)}</h3><p class="engine__role">${esc(e.role)}</p>
    <ul>${map(e.lines, (l) => `<li>${esc(l)}</li>`)}</ul>
  </li>`;
  const channels = `<section class="engines" aria-labelledby="engines-title"><div class="wrap">
  <div class="shead"><h2 class="h-l" id="engines-title">${esc(sc.channels.title)}</h2><p>${esc(sc.channels.intro)}</p></div>
  <ul class="engines__pair">${engine(meta, 'meta')}${engine(google, 'googleads')}</ul>
  <p class="engines__also"><span>${esc(p.channelsAlso)}</span>${map(p.channelsMore, (x) => `<span class="engines__chip">${esc(x)}</span>`)}</p>
</div></section>`;

  const results = `<section class="pm-results" aria-labelledby="results-title"><div class="wrap">
  <div class="shead"><h2 class="h-l" id="results-title">${esc(p.resultsTitle)}</h2><p>${esc(p.resultsText)}</p></div>
  <ul class="results2">${resultItems(ctx, s.results.items)}</ul>
  <div class="pm-pending"><h3>${esc(p.pendingTitle)}</h3><p>${esc(p.pendingText)}</p>
    <ul class="results2">${resultItems(ctx, p.pending.map((x) => ({ placeholder: x, label: '' })))}</ul></div>
</div></section>`;

  const work = `<section class="pm-work is-dark" aria-labelledby="work-title"><div class="wrap">
  <div class="shead"><h2 class="h-l" id="work-title">${esc(p.workTitle)}</h2><p>${esc(p.workText)}</p></div>
  <ul class="pm-work__grid">${map(p.work, (w) => (w.placeholder
    ? `<li${w.wide ? ' class="is-wide"' : ''}>${slot(w.placeholder, { ar: w.ar })}</li>`
    : `<li><figure>${img(ctx, w.media, w.alt, '(min-width: 62em) 33vw, 92vw')}<figcaption>${esc(w.caption)}</figcaption></figure></li>`))}</ul>
</div></section>`;

  const pl = ctx.pages.services.pledge;
  const pledge = `<section class="pledge" aria-labelledby="pledge-title"><div class="wrap pledge__grid">
  <div><h2 class="h-l" id="pledge-title">${esc(pl.title)}</h2><p>${esc(pl.text)}</p></div>
  <ul class="pledge__stats">${map(pl.stats, (x) => `<li><b>${esc(x.value)}</b><span>${esc(x.label)}</span></li>`)}</ul>
</div></section>`;

  return finish(ctx, s, {
    css: 'performance',
    body: hero + ticker + logoWall(ctx, { title: p.clientsTitle }) + funnel + channels + results + work
      + capabilities(ctx, s) + process(s) + pledge + cases(ctx, s) + faq(ctx, s) + related(ctx, s),
  });
}
