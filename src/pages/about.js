// About (design v2). Same content as the live About page.
import { esc, map, picture } from '../lib/html.js';
import { phead, clients, person, points, group } from '../partials/v2/blocks.js';
import { closer } from '../partials/v2/footer.js';
import * as S from '../lib/schema.js';

export default function about(ctx) {
  const p = ctx.pages.about, c = ctx.pages.common, facts = ctx.pages.home.proof.facts;
  const trail = [{ label: c.home, url: '/' }, { label: ctx.nav.primary.find((i) => i.url === '/about-us/').label, url: '/about-us/' }];

  const story = `<section class="story" aria-labelledby="story-title"><div class="wrap story__grid">
  <figure class="story__img">${picture(ctx, p.story.image, { alt: p.story.imageAlt, sizes: '(min-width: 62em) 38vw, 92vw' })}</figure>
  <div class="story__copy">
    <h2 class="story__title" id="story-title">${esc(p.story.title)}</h2>
    ${map(p.story.paragraphs, (x) => `<p>${esc(x)}</p>`)}
    <ul class="facts" data-module="counters">${map(facts, (f) => `<li><span class="facts__n">${esc(f.prefix || '')}<span data-count="${f.value}">${f.value}</span>${esc(f.suffix)}</span><span class="facts__t">${esc(f.text)}</span></li>`)}</ul>
  </div>
</div></section>`;

  const stay = `<section class="stay" aria-labelledby="stay-title"><div class="wrap">
  <h2 class="stay__title" id="stay-title">${esc(p.stayTitle)}</h2>
  <ul class="stay__list">${map(p.stay, (x) => `<li>${esc(x)}</li>`)}</ul>
</div></section>`;

  const get = `<section class="gets" aria-labelledby="get-title"><div class="wrap">
  <h2 class="h-l" id="get-title">${esc(p.getTitle)}</h2>
  <ul class="gets__list">${map(p.get, (x) => `<li><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></li>`)}</ul>
</div></section>`;

  const lead = `<section class="leads" aria-labelledby="lead-title"><div class="wrap">
  <div class="leads__head"><h2 class="h-l" id="lead-title">${esc(p.leadership.title)}</h2><p>${esc(p.leadership.text)}</p><a class="textlink" href="/our-team/">${esc(p.leadership.all)}</a></div>
  <ul class="leads__list">${map(ctx.team.filter((m) => m.leadership), (m) => person(ctx, m, { bio: true }))}</ul>
  <a class="faces" href="/our-team/"><span class="faces__row" aria-hidden="true">${map(ctx.team.filter((m) => !m.leadership), (m) => `<span class="faces__one" style="--c:${group(ctx, m).color}"><img src="${m.cutout.src}" width="${m.cutout.w}" height="${m.cutout.h}" alt="" loading="lazy" decoding="async"></span>`)}</span><span class="faces__label">${esc(p.leadership.all)}</span></a>
</div></section>`;

  return {
    url: '/about-us/', title: p.seo.title, description: p.seo.description, v2: true, css: ['inner'], cls: 'about',
    body: phead({ title: p.h1, intro: p.intro, cls: 'phead--about' }) + story
      + points({ id: 'how-title', title: p.principlesTitle, items: p.principles })
      + stay
      + points({ id: 'operate-title', title: p.operateTitle, items: p.operate, cls: 'points--latte' })
      + get + lead + clients(ctx) + closer(ctx, p.cta),
    schema: [S.breadcrumb(ctx, trail), S.organization(ctx)],
  };
}
