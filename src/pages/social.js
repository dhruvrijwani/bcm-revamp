// Social Media Management (design v2). Its own layout: a pink hero with three feed posts fanned
// out, then the accounts we run, each as a profile with space for the posts to feature, then
// the month's rhythm and the reels.
import { esc, map } from '../lib/html.js';
import { out } from '../partials/v2/blocks.js';
import { tag, slot, project, capabilities, process, faq, related, cases, resultItems, img, finish } from '../partials/v2/service.js';

export default function socialPage(ctx, s) {
  const p = s.page, sc = s.showcase, c = ctx.pages.common;

  const hero = `<header class="sm-hero"><div class="wrap sm-hero__grid">
  <div class="sm-hero__copy">
    <h1 class="sm-hero__title">${esc(s.hero.h1)}</h1>
    <p class="sm-hero__text">${esc(s.hero.answer)}</p>
    <div class="svc-hero__actions"><a class="pill pill--lg" href="#talk">${esc(p.heroCta)}</a><a class="textlink" href="#accounts-title">${esc(p.heroSecondary)}</a></div>
  </div>
  <ul class="sm-fan" aria-label="${esc(sc.feed.title)}">${map(sc.feed.phones, (x, i) => `<li style="--i:${i}"><span class="sm-post__top"><i aria-hidden="true"></i>${esc(x.handle)}</span>${img(ctx, `${x.media}#${x.crop}`, x.alt, '(min-width: 62em) 16vw, 40vw', i === 1)}</li>`)}</ul>
</div></header>`;

  const account = (a) => {
    const site = a.cover && project(ctx, a.cover);
    const ig = a.handle ? `https://www.instagram.com/${a.handle}/` : '';
    return `<li class="acct">
    <div class="acct__cover">${site ? `<img src="/media/work/${site.slug}-cover.webp" width="560" height="210" alt="" loading="lazy" decoding="async">` : ''}</div>
    <div class="acct__head">
      <span class="acct__avatar" aria-hidden="true">${esc(a.name.charAt(0))}</span>
      <div class="acct__id"><h3>${esc(a.name)}</h3>${a.handle ? `<a href="${ig}" target="_blank" rel="noopener">@${esc(a.handle)}${out(ctx)}<span class="sr-only">${esc(p.follow)} (${esc(c.newTab)})</span></a>` : tag('Instagram handle')}</div>
      ${a.sector ? `<span class="acct__sector">${esc(a.sector)}</span>` : ''}
    </div>
    <ul class="acct__posts">${map([1, 2, 3], () => `<li>${slot(p.postSlot)}</li>`)}</ul>
  </li>`;
  };
  const accounts = `<section class="accounts" aria-labelledby="accounts-title"><div class="wrap">
  <div class="shead"><h2 class="h-l" id="accounts-title">${esc(p.accountsTitle)}</h2><p>${esc(p.accountsText)}</p></div>
  <ul class="accounts__grid">${map(p.accounts, account)}</ul>
</div></section>`;

  const cal = sc.calendar;
  const calendar = `<section class="month is-dark" aria-labelledby="month-title"><div class="wrap month__grid">
  <div>
    <div class="shead shead--stack"><h2 class="h-l" id="month-title">${esc(cal.title)}</h2><p>${esc(cal.intro)}</p></div>
    <ul class="month__key">${map(Object.entries(cal.formats), ([k, v]) => `<li class="f-${k}"><i aria-hidden="true"></i>${esc(v)}</li>`)}</ul>
  </div>
  <div class="month__cal">
    <ol class="month__days" aria-hidden="true">${map(cal.weekdays, (d) => `<li>${esc(d)}</li>`)}</ol>
    <ol class="month__dates">${map([...cal.plan], (ch, i) => `<li${ch !== '.' ? ` class="f-${ch}"` : ''}><span class="month__n">${i + 1}</span>${ch !== '.' ? `<span class="month__f">${esc(cal.formats[ch])}</span>` : ''}</li>`)}</ol>
  </div>
</div></section>`;

  const reels = `<section class="reels2" aria-labelledby="reels-title"><div class="wrap">
  <div class="shead"><h2 class="h-l" id="reels-title">${esc(sc.reels.title.replace('Hover to play', 'Reels we make'))}</h2><p>${esc(sc.reels.intro)}</p></div>
  <ul class="reels2__row">${map(sc.reels.items, (r) => `<li>${slot(r.placeholder, { ar: '9/16' })}<span>${esc(r.label)}</span></li>`)}</ul>
</div></section>`;

  const results = `<section class="sm-results" aria-labelledby="sm-results-title"><div class="wrap">
  <h2 class="h-l" id="sm-results-title">${esc(s.results.title)}</h2>
  <ul class="results2">${resultItems(ctx, s.results.items)}</ul>
</div></section>`;

  return finish(ctx, s, {
    css: 'social',
    body: hero + accounts + calendar + reels + results + capabilities(ctx, s) + process(s) + cases(ctx, s) + faq(ctx, s) + related(ctx, s),
  });
}
