// Retention & Lifecycle (design v2). Its own layout: a cyan hero with the WhatsApp cart reminder
// from the live site, then one customer's sixty days told as the messages they receive, each in
// the form of its channel, then the platforms and the numbers waiting to be filled in.
import { esc, map } from '../lib/html.js';
import { mark } from '../partials/v2/tools.js';
import { toolRow, capabilities, process, faq, related, resultItems, img, finish } from '../partials/v2/service.js';

const CHANNEL_MARK = { whatsapp: 'whatsapp', email: 'gmail', sms: null };

export default function retentionPage(ctx, s) {
  const p = s.page;

  const hero = `<header class="rt-hero"><div class="wrap rt-hero__grid">
  <div class="rt-hero__copy">
    <h1 class="rt-hero__title">${esc(s.hero.h1)}</h1>
    <p class="rt-hero__text">${esc(s.hero.answer)}</p>
    <div class="svc-hero__actions"><a class="pill pill--lg" href="#talk">${esc(p.heroCta)}</a><a class="textlink" href="#journey-title">${esc(p.heroSecondary)}</a></div>
  </div>
  <figure class="rt-hero__art">${img(ctx, p.heroMedia, p.heroAlt, '(min-width: 62em) 42vw, 92vw', true)}</figure>
</div></header>`;

  const platforms = `<section class="platforms" aria-labelledby="platforms-title"><div class="wrap platforms__row">
  <h2 class="platforms__title" id="platforms-title">${esc(ctx.pages.home.services.runsOn)}</h2>${toolRow(s.tools)}
</div></section>`;

  const msg = (m) => `<li class="msg msg--${m.channel}">
    <span class="msg__when">${esc(m.when)}</span>
    <div class="msg__body">
      <span class="msg__via">${CHANNEL_MARK[m.channel] ? mark(CHANNEL_MARK[m.channel], 16) : '<i aria-hidden="true"></i>'}${esc(p.channels[m.channel])}</span>
      <h3>${esc(m.title)}</h3><p>${esc(m.text)}</p>
    </div>
  </li>`;
  const journey = `<section class="journey is-dark" aria-labelledby="journey-title"><div class="wrap">
  <div class="shead"><h2 class="h-l" id="journey-title">${esc(p.journeyTitle)}</h2><p>${esc(p.journeyText)}</p></div>
  <ol class="journey__track">${map(p.journey, msg)}</ol>
</div></section>`;

  const results = `<section class="rt-results" aria-labelledby="rt-results-title"><div class="wrap">
  <div class="shead"><h2 class="h-l" id="rt-results-title">${esc(p.resultsTitle)}</h2><p>${esc(p.resultsText)}</p></div>
  <ul class="results2">${resultItems(ctx, s.results.items)}</ul>
</div></section>`;

  return finish(ctx, s, {
    css: 'retention',
    body: hero + platforms + journey + capabilities(ctx, s) + results + process(s) + faq(ctx, s) + related(ctx, s),
  });
}
