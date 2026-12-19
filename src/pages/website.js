// Website Development & CRO (design v2). Its own layout: a green hero with a live site scrolling
// in a browser, the platforms, then one chapter per capability, each shown with real client work:
// sites we built, landing pages for paid campaigns, and the stores we look after.
import { esc, map } from '../lib/html.js';
import { out } from '../partials/v2/blocks.js';
import { host, frame, stack, toolRow, process as processBlock, faq as faqBlock, related as relatedBlock, finish } from '../partials/v2/service.js';

export default function websitePage(ctx, s) {
  const c = ctx.pages.common, p = s.page, kinds = ctx.pages.home.work.kinds;
  const pick = (slugs) => slugs.map((x) => ctx.projects.find((y) => y.slug === x)).filter((x) => x && x.shot);
  const [build, cro, care] = s.capabilities;

  const item = (x, kind) => `<li class="work-item">
    <a href="${x.url}" target="_blank" rel="noopener">
      ${frame(x)}
      <span class="work-item__meta"><span class="work-item__name">${esc(x.name)}</span><span class="work-item__sector">${esc(x.sector)}, ${esc(kinds[kind].charAt(0).toLowerCase() + kinds[kind].slice(1))}</span>${stack(x)}</span>
      <span class="sr-only">${esc(p.visit)} ${esc(x.name)} (${esc(c.newTab)})</span>
    </a>
  </li>`;
  const chapterHead = (cap, id) => `<div class="chapter__head">
    <h2 class="chapter__title" id="${id}">${esc(cap.title)}</h2>
    <div class="chapter__about"><p class="chapter__text">${esc(cap.text)}</p><ul class="chapter__items">${map(cap.items, (x) => `<li>${esc(x)}</li>`)}</ul></div>
  </div>`;

  const hero = `<header class="wd-hero"><div class="wrap wd-hero__grid">
  <div class="wd-hero__copy">
    <h1 class="wd-hero__title">${esc(s.hero.h1)}</h1>
    <p class="wd-hero__text">${esc(s.hero.answer)}</p>
    <div class="wd-hero__actions"><a class="pill pill--lg" href="#talk">${esc(p.heroCta)}</a><a class="textlink" href="#build-title">${esc(p.heroSecondary)}</a></div>
  </div>
  <div class="wd-hero__site" aria-hidden="true">${frame(ctx.projects.find((x) => x.slug === p.heroShot), { lazy: false })}</div>
</div></header>`;

  const platforms = `<section class="platforms" aria-labelledby="platforms-title"><div class="wrap platforms__row">
  <h2 class="platforms__title" id="platforms-title">${esc(p.platformsTitle)}</h2>
  ${toolRow(s.tools)}
</div></section>`;

  const builtSites = pick(p.chapters.build.show);
  const chBuild = `<section class="chapter chapter--build" aria-labelledby="build-title"><div class="wrap">
  ${chapterHead(build, 'build-title')}
  <div class="chapter__work"><h3 class="chapter__worktitle">${esc(p.chapters.build.work)}</h3><p class="chapter__hint">${esc(p.hover)}</p></div>
  <ul class="work-grid2">${map(builtSites, (x) => item(x, 'build'))}</ul>
</div></section>`;

  const chCro = `<section class="chapter chapter--cro" aria-labelledby="cro-title"><div class="wrap">
  ${chapterHead(cro, 'cro-title')}
  <div class="chapter__work"><h3 class="chapter__worktitle">${esc(p.chapters.cro.work)}</h3><p class="chapter__hint">${esc(p.hover)}</p></div>
  <ul class="work-tall">${map(pick(p.chapters.cro.show), (x) => item(x, 'landing'))}</ul>
</div></section>`;

  const steps = s.showcase.care.steps;
  const chCare = `<section class="chapter chapter--care" aria-labelledby="care-title"><div class="wrap">
  ${chapterHead(care, 'care-title')}
  <div class="care">
    <div class="loop" role="img" aria-label="${esc(s.showcase.care.title)}: ${esc(steps.join(', '))}">
      <ol class="loop__steps" aria-hidden="true">${map(steps, (x, i) => `<li style="--i:${i};--n:${steps.length}"><span>${esc(x)}</span></li>`)}</ol>
      <p class="loop__center" aria-hidden="true">${esc(p.loopCenter)}</p>
    </div>
    <div class="care__list">
      <h3 class="chapter__worktitle">${esc(p.chapters.care.work)}</h3>
      <ul>${map(pick(p.chapters.care.show), (x) => `<li><a href="${x.url}" target="_blank" rel="noopener">
        <span class="care__thumb"><img src="${x.shot.src}" width="${x.shot.w}" height="${x.shot.h}" alt="" loading="lazy" decoding="async"></span>
        <span class="care__name">${esc(x.name)}</span><span class="care__sector">${esc(x.sector)}</span>${stack(x)}
        <span class="care__visit">${esc(host(x.url))}${out(ctx)}</span>
      </a></li>`)}</ul>
    </div>
  </div>
</div></section>`;

  return finish(ctx, s, {
    css: 'website', website: true,
    body: hero + platforms + chBuild + chCro + chCare + processBlock(s) + faqBlock(ctx, s) + relatedBlock(ctx, s),
  });
}
