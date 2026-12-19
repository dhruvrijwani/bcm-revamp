// Team (design v2): founders with their bios, then everyone else, each on their discipline's colour.
import { esc, map } from '../lib/html.js';
import { phead, person, group, groupKeys } from '../partials/v2/blocks.js';
import { closer } from '../partials/v2/footer.js';
import * as S from '../lib/schema.js';

export default function team(ctx) {
  const p = ctx.pages.team, c = ctx.pages.common;
  const trail = [{ label: c.home, url: '/' }, { label: p.eyebrow, url: '/our-team/' }];
  const lead = ctx.team.filter((m) => m.leadership), rest = ctx.team.filter((m) => !m.leadership);
  const present = new Set(rest.map((m) => group(ctx, m).key));
  const colour = (k) => group(ctx, rest.find((m) => group(ctx, m).key === k)).color;

  const founders = `<section class="founders" aria-labelledby="founders-title"><div class="wrap">
  <h2 class="sr-only" id="founders-title">${esc(p.leadershipTitle)}</h2>
  <ul class="founders__list">${map(lead, (m) => person(ctx, m, { bio: true }))}</ul>
</div></section>`;

  const crew = `<section class="crew" aria-labelledby="crew-title" data-module="filter"><div class="wrap">
  <div class="crew__head"><h2 class="h-l" id="crew-title">${esc(p.membersTitle)}</h2>
    <div class="chips" role="group" aria-label="${esc(p.filterLabel)}"><button type="button" data-filter="all" aria-pressed="true">${esc(p.groups.all)}</button>${map(groupKeys.filter((k) => present.has(k)), (k) => `<button type="button" data-filter="${k}" aria-pressed="false" style="--c:${colour(k)}">${esc(p.groups[k])}</button>`)}</div></div>
  <p class="sr-only" role="status" data-count-status></p>
  <ul class="crew__grid">${map(rest, (m) => person(ctx, m))}</ul>
</div></section>`;

  return {
    url: '/our-team/', title: p.seo.title, description: p.seo.description, v2: true, css: ['inner'], cls: 'team',
    body: phead({ title: p.h1, intro: p.intro }) + founders + crew + closer(ctx, p.cta, { form: false }),
    schema: [S.breadcrumb(ctx, trail), S.organization(ctx)],
  };
}
