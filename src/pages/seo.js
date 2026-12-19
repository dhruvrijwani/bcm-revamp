// SEO, AEO & GEO (design v2). Its own layout: the hero is a search, typed out, answered by an AI
// that cites the brand. Then the three ways to be found, the Chalo proof, and slots for the
// team's proof points.
import { esc, map } from '../lib/html.js';
import { tag, toolRow, capabilities, process, faq, related, cases, resultItems, img, finish } from '../partials/v2/service.js';

export default function seoPage(ctx, s) {
  const p = s.page, q = s.showcase.query, m = s.showcase.mockups;

  const hero = `<header class="se-hero"><div class="wrap se-hero__grid">
  <div class="se-hero__copy">
    <h1 class="se-hero__title">${esc(s.hero.h1)}</h1>
    <p class="se-hero__text">${esc(s.hero.answer)}</p>
    <div class="svc-hero__actions"><a class="pill pill--lg" href="#talk">${esc(p.heroCta)}</a></div>
  </div>
  <figure class="ask" aria-label="${esc(q.intro)}">
    <p class="ask__q"><span class="ask__typed" style="--n:${q.text.length}">${esc(q.text)}</span></p>
    <div class="ask__a">
      <p>${esc(q.answer)}</p>
      <ul class="ask__src">${map(q.sources, (x, i) => `<li><b>${i + 1}</b>${esc(x)}</li>`)}</ul>
    </div>
  </figure>
</div></header>`;

  const platforms = `<section class="platforms" aria-labelledby="platforms-title"><div class="wrap platforms__row">
  <h2 class="platforms__title" id="platforms-title">${esc(ctx.pages.home.services.runsOn)}</h2>${toolRow(s.tools)}
</div></section>`;

  const three = `<section class="three" aria-labelledby="three-title"><div class="wrap">
  <h2 class="h-l" id="three-title">${esc(p.threeTitle)}</h2>
  <ol class="three__list">${map(p.three, (x) => `<li><span class="three__key">${esc(x.key)}</span><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></li>`)}</ol>
</div></section>`;

  const proof = `<section class="chalo is-dark" aria-labelledby="chalo-title"><div class="wrap">
  <div class="shead"><h2 class="h-l" id="chalo-title">${esc(p.caseTitle)}</h2><p>${esc(p.caseText)}</p></div>
  <div class="chalo__grid">
    <figure class="chalo__shot">${img(ctx, m.media, m.alt, '(min-width: 62em) 50vw, 92vw')}</figure>
    <ul class="results2 chalo__nums">${resultItems(ctx, s.results.items)}</ul>
  </div>
</div></section>`;

  // each proof point reads like a search result: who, the number, then the period and the detail
  const hit = (x) => `<li class="hit">
    <p class="hit__src"><span class="hit__fav" aria-hidden="true">${esc(x.client.charAt(0))}</span><span><b>${esc(x.client)}</b>${x.site ? `<small>${esc(x.site)}</small>` : ''}</span>${x.ended ? `<em class="hit__past">${esc(p.pastClient)}</em>` : ''}</p>
    <p class="hit__claim"><strong>${esc(x.result)}</strong> ${esc(x.label)}</p>
    <p class="hit__text">${x.period ? `<time>${esc(x.period)}</time>` : tag(x.periodPending)} ${esc(x.detail)}</p>
  </li>`;
  const points = `<section class="hits" aria-labelledby="points-title"><div class="wrap">
  <div class="shead"><h2 class="h-l" id="points-title">${esc(p.proofTitle)}</h2><p>${esc(p.proofText)}</p></div>
  <div class="hits__cols">${map(p.proof, (g, i) => `<div class="hits__col${i ? ' hits__col--ai' : ''}">
    <h3 class="hits__title">${esc(g.title)}</h3>
    <ul class="hits__list">${map(g.items, hit)}</ul>
  </div>`)}</div>
</div></section>`;

  return finish(ctx, s, {
    css: 'seo',
    body: hero + platforms + three + proof + points + capabilities(ctx, s) + process(s) + cases(ctx, s) + faq(ctx, s) + related(ctx, s),
  });
}
