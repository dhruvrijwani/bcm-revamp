// Blog index, archives and posts (design v2). Post bodies are the imported live articles.
import { esc, map, picture, icon } from '../lib/html.js';
import { phead, postCard, fmtDate } from '../partials/v2/blocks.js';
import { closer } from '../partials/v2/footer.js';
import * as S from '../lib/schema.js';

const home = (ctx) => ({ label: ctx.pages.common.home, url: '/' });
const page = { v2: true, css: ['blog'] };

export function blogIndex(ctx) {
  const p = ctx.pages.blog;
  const trail = [home(ctx), { label: ctx.nav.primary.find((i) => i.url === '/blogs/').label, url: '/blogs/' }];
  const [first, ...rest] = ctx.posts;
  const used = new Set(rest.flatMap((x) => x.categories));
  const body = `${phead({ title: p.h1, intro: p.intro })}
<section class="wrap lead-post" aria-label="${esc(p.featured)}"><ul>${postCard(ctx, first, { level: 2, big: true })}</ul></section>
<section class="wrap posts" aria-labelledby="list-title" data-module="filter">
  <div class="posts__head"><h2 class="h-l" id="list-title">${esc(p.all)}</h2>
    <div class="chips" role="group" aria-label="${esc(p.all)}"><button type="button" data-filter="all" aria-pressed="true">${esc(p.all)}</button>${map(ctx.categories.filter((c) => used.has(c.slug) && c.slug !== 'blog'), (c) => `<button type="button" data-filter="${c.slug}" aria-pressed="false">${esc(c.name)}</button>`)}</div></div>
  <p class="sr-only" role="status" data-count-status></p>
  <ul class="cards">${map(rest, (x) => postCard(ctx, x))}</ul>
</section>
${closer(ctx, p.cta)}`;
  return {
    ...page, url: '/blogs/', title: p.seo.title, description: p.seo.description, body, cls: 'blog',
    schema: [S.breadcrumb(ctx, trail), S.organization(ctx)],
  };
}

export function archive(ctx, { url, title, posts }) {
  const p = ctx.pages.blog;
  const trail = [home(ctx), { label: ctx.nav.primary.find((i) => i.url === '/blogs/').label, url: '/blogs/' }, { label: title, url }];
  const body = `${phead({ title, extra: `<a class="textlink" href="/blogs/">${esc(p.back)}</a>` })}
<section class="wrap posts" aria-label="${esc(title)}"><ul class="cards">${map(posts, (x) => postCard(ctx, x, { level: 2 }))}</ul></section>
${closer(ctx, p.cta)}`;
  return {
    ...page, url, title: `${title} | ${ctx.site.name}`, description: `${title}: articles from ${ctx.site.name}.`, body, cls: 'blog',
    schema: [S.breadcrumb(ctx, trail)],
  };
}

/** Turns data-media images and tables in imported post HTML into final markup. */
export function content(ctx, html) {
  return html
    .replace(/<img data-media="([^"]+)" alt="([^"]*)">/g, (_, ref, alt) => {
      const m = ctx.images[ref.replace(/&amp;/g, '&')];
      if (!m) return '';
      return `<img src="${m.webp.at(-1)[0]}" srcset="${m.webp.map(([u, w]) => `${u} ${w}w`).join(', ')}" sizes="(min-width: 60em) 46em, 92vw" width="${m.w}" height="${m.h}" alt="${alt}" loading="lazy" decoding="async">`;
    })
    .replace(/<table/g, '<div class="table-wrap" tabindex="0" role="group" aria-label="Table"><table').replace(/<\/table>/g, '</table></div>');
}

const strip = (s) => s.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#8217;|&rsquo;/g, '’').trim();
const slugify = (s) => s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'section';

/** Gives every h2 an id and returns the headings, for the contents list. */
function sections(html) {
  const seen = new Set();
  const heads = [];
  const out = html.replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/g, (m, attrs, inner) => {
    const text = strip(inner);
    if (!text) return m;
    let id = slugify(text);
    for (let n = 2; seen.has(id); n++) id = `${slugify(text)}-${n}`;
    seen.add(id);
    heads.push({ id, text });
    return `<h2${attrs.replace(/\sid="[^"]*"/, '')} id="${id}">${inner}</h2>`;
  });
  return { html: out, heads };
}

/** Puts a block before the h2 nearest the middle of the article, or after the middle paragraph. */
function midway(html, block) {
  const at = (re) => [...html.matchAll(re)].map((m) => m.index);
  const h2s = at(/<h2[\s>]/g);
  if (h2s.length >= 3) { const i = h2s[Math.floor(h2s.length / 2)]; return html.slice(0, i) + block + html.slice(i); }
  const ends = at(/<\/p>/g);
  if (ends.length < 6) return html;
  const i = ends[Math.floor(ends.length / 2)] + 4;
  return html.slice(0, i) + block + html.slice(i);
}

function share(ctx, x, p, cls) {
  const url = encodeURIComponent(ctx.site.origin + x.url);
  const text = encodeURIComponent(x.title);
  const links = [
    ['LinkedIn', `https://www.linkedin.com/sharing/share-offsite/?url=${url}`],
    ['X', `https://x.com/intent/post?url=${url}&text=${text}`],
    ['WhatsApp', `https://wa.me/?text=${text}%20${url}`],
  ];
  return `<div class="share ${cls}"><p class="share__title">${esc(p.share)}</p><ul class="share__list">${map(links, ([n, href]) => `<li><a href="${href}" target="_blank" rel="noopener">${n}<span class="sr-only"> (${esc(ctx.pages.common.newTab)})</span></a></li>`)}<li><button type="button" data-copy="${esc(ctx.site.origin + x.url)}" data-copied="${esc(p.copied)}">${esc(p.copy)}</button></li></ul></div>`;
}

export function post(ctx, x) {
  const p = ctx.pages.blog;
  const cat = ctx.categories.find((c) => x.categories.includes(c.slug) && c.slug !== 'blog');
  const trail = [home(ctx), { label: ctx.nav.primary.find((i) => i.url === '/blogs/').label, url: '/blogs/' }, { label: x.title, url: x.url }];
  const caseStudy = ctx.work.find((w) => w.slug === x.slug);
  const slugs = caseStudy ? caseStudy.services : [
    /seo|search|content/.test(x.slug) && 'seo-aeo-geo',
    /social|video|trend/.test(x.slug) && 'social-media-management',
    /landing|conversion|website|funnel/.test(x.slug) && 'website-development-maintenance',
    'performance-marketing'].filter(Boolean);
  const svc = slugs.map((slug) => ctx.services.find((y) => y.slug === slug)).filter(Boolean);
  const related = ctx.posts.filter((o) => o.slug !== x.slug && o.categories.some((c) => x.categories.includes(c))).slice(0, 3);
  const updated = x.modified.slice(0, 10) !== x.date.slice(0, 10);
  const { html, heads } = sections(content(ctx, x.body));
  const toc = heads.length >= 3;
  const lead = svc[0];
  const inline = lead ? `<aside class="inline-cta" style="--c:${lead.color}" aria-label="${esc(lead.name)}"><p class="inline-cta__name">${esc(lead.name)}</p><p class="inline-cta__text">${esc(lead.short)}</p><a class="inline-cta__go" href="/services/${lead.slug}/">${esc(p.inline)} ${icon('arrow')}</a></aside>` : '';
  const body = `<div class="progress" aria-hidden="true"></div>
<article class="article" data-module="article">
<header class="article__head wrap"><div class="article__frame">
  <p class="article__path"><a class="textlink" href="/blogs/">${esc(p.back)}</a>${cat ? `<a href="${cat.url}">${esc(cat.name)}</a>` : ''}</p>
  <h1 class="article__title">${esc(x.title)}</h1>
  <div class="article__by">
    <p class="article__meta"><span>${esc(p.published)} <time datetime="${x.date}">${fmtDate(x.date, 'long')}</time></span>${updated ? `<span>${esc(p.updated)} <time datetime="${x.modified}">${fmtDate(x.modified, 'long')}</time></span>` : ''}<span>${x.readingMinutes} ${esc(p.minutes)}</span></p>
    ${caseStudy ? `<p class="article__result"><span class="article__result-label">${esc(p.result)}</span><b>${esc(caseStudy.value)}</b><span>${esc(caseStudy.label)}</span></p>` : ''}
  </div>
  ${x.image ? `<figure class="article__cover">${picture(ctx, x.image, { alt: x.imageAlt, sizes: '(min-width: 70em) 65rem, 92vw', eager: true })}</figure>` : ''}
</div></header>
<div class="wrap"><div class="article__frame article__body${toc ? '' : ' article__body--plain'}">
  <aside class="rail" data-lenis-prevent aria-label="${esc(p.contents)}">
    ${toc ? `<details class="toc" data-toc><summary class="toc__title">${esc(p.contents)}</summary><ol class="toc__list">${map(heads, (h) => `<li><a href="#${h.id}">${esc(h.text)}</a></li>`)}</ol></details>` : ''}
    ${share(ctx, x, p, 'share--rail')}
    ${heads.length <= 7 ? `<div class="rail__cta"><p class="rail__title">${esc(p.rail.title)}</p><p class="rail__text">${esc(p.rail.text)}</p><a class="pill" href="#talk">${esc(p.rail.button)}</a></div>` : ''}
  </aside>
  <div class="prose">${midway(html, inline)}</div>
  ${share(ctx, x, p, 'share--end')}
</div></div>
</article>
<aside class="wrap also" aria-labelledby="rs-title">
  <h2 class="also__title" id="rs-title">${esc(p.relatedServices)}</h2>
  <ul class="also__list">${map(svc.slice(0, 3), (s) => `<li style="--c:${s.color}"><a href="/services/${s.slug}/"><span class="also__name">${esc(s.name)}</span><span>${esc(s.short)}</span></a></li>`)}</ul>
</aside>
${related.length ? `<section class="wrap posts posts--more" aria-labelledby="more-title"><h2 class="h-l" id="more-title">${esc(p.related)}</h2><ul class="cards">${map(related, (o) => postCard(ctx, o))}</ul></section>` : ''}
${closer(ctx, p.cta, { id: 'talk' })}`;
  return {
    ...page, url: x.url, title: x.seo.title, description: x.seo.description, body, cls: 'post', type: 'article',
    ogImage: x.image && ctx.images[x.image] ? ctx.images[x.image].webp.at(-1)[0] : undefined,
    schema: [S.article(ctx, x), S.breadcrumb(ctx, trail)],
  };
}
