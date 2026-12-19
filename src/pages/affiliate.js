// Affiliate Marketing (design v2). Its own layout: a yellow hero that is itself the money's path,
// partner to payout, with a coin running along it; then an affiliate landing page we market, live,
// in a browser; then what we measure, as a plain table.
import { esc, map } from '../lib/html.js';
import { out } from '../partials/v2/blocks.js';
import { project, frame, toolRow, capabilities, process, faq, related, finish } from '../partials/v2/service.js';

export default function affiliatePage(ctx, s) {
  const p = s.page, f = s.showcase.flow, m = s.results, c = ctx.pages.common;
  const site = project(ctx, p.client);

  const hero = `<header class="af-hero"><div class="wrap">
  <div class="af-hero__copy">
    <h1 class="af-hero__title">${esc(s.hero.h1)}</h1>
    <p class="af-hero__text">${esc(s.hero.answer)}</p>
    <div class="svc-hero__actions"><a class="pill pill--lg" href="#talk">${esc(p.heroCta)}</a><a class="textlink" href="#client-title">${esc(p.heroSecondary)}</a></div>
  </div>
  <figure class="path" aria-label="${esc(f.title)}: ${esc(f.intro)}">
    <ul class="path__from">${map(f.partners, (x) => `<li>${esc(x)}</li>`)}</ul>
    <ol class="path__steps">${map(f.steps, (x, i) => `<li${i === f.steps.length - 1 ? ' class="is-paid"' : ''}>${esc(x)}</li>`)}</ol>
    <span class="path__coin" aria-hidden="true">₹</span>
  </figure>
</div></header>`;

  const client = `<section class="af-client is-dark" aria-labelledby="client-title"><div class="wrap af-client__grid">
  <div class="af-client__copy">
    <h2 class="h-l" id="client-title">${esc(p.clientTitle)}</h2>
    <p class="af-client__name">${esc(site.name)}</p>
    <p>${esc(p.clientText)}</p>
    <a class="textlink" href="${site.url}" target="_blank" rel="noopener">${esc(p.visit)} ${esc(site.name)}${out(ctx)}<span class="sr-only">(${esc(c.newTab)})</span></a>
  </div>
  <a class="af-client__site" href="${site.url}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">${frame(site)}</a>
</div></section>`;

  const measure = `<section class="ledger" aria-labelledby="ledger-title"><div class="wrap">
  <div class="shead"><h2 class="h-l" id="ledger-title">${esc(m.title)}</h2><p>${esc(m.intro)}</p></div>
  <div class="ledger__scroll"><table>
    <thead><tr>${map(p.measureColumns, (x) => `<th scope="col">${esc(x)}</th>`)}</tr></thead>
    <tbody>${map(m.items, (r) => `<tr><th scope="row">${esc(r.title)}</th><td>${esc(r.text)}</td></tr>`)}</tbody>
  </table></div>
</div></section>`;

  const platforms = `<section class="platforms" aria-labelledby="platforms-title"><div class="wrap platforms__row">
  <h2 class="platforms__title" id="platforms-title">${esc(ctx.pages.home.services.runsOn)}</h2>${toolRow(s.tools)}
</div></section>`;

  return finish(ctx, s, {
    css: 'affiliate',
    body: hero + platforms + client + capabilities(ctx, s) + measure + process(s) + faq(ctx, s) + related(ctx, s),
  });
}
