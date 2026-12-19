// Home page (design v2). Section order: hero, clients, showreel, proof,
// services, products, voices, journal, closing band with the contact form.
import { esc, map, icon } from '../lib/html.js';
import { toolList } from '../partials/v2/tools.js';
import { productMark } from '../partials/v2/brand.js';
import { closer } from '../partials/v2/footer.js';
import { clients as clientsBlock } from '../partials/v2/blocks.js';
import * as S from '../lib/schema.js';

const fmtDate = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

export default function home(ctx) {
  const p = ctx.pages.home;
  const h = p.hero;

  // Hero: the headline, the promise and one action. The services follow right after.
  const hero = `<section class="hero" aria-labelledby="hero-title">
  <div class="wrap hero__inner">
    <h1 class="hero__title" id="hero-title">${map(h.lines, (l, i) => `<span class="hero__line" style="--i:${i}"><span>${esc(l)}</span></span>`)}</h1>
    <div class="hero__foot">
      <p class="hero__text">${esc(h.text)}</p>
      <a class="pill pill--lg" href="${h.primary.url}">${esc(h.primary.label)}</a>
    </div>
  </div>
</section>`;

  const clients = clientsBlock(ctx);

  // The showreel: shot wide, so it gets the full width. It grows to the edges as it scrolls in.
  const reel = `<section class="reel" aria-label="${esc(p.reel.label)}" data-module="reel"><div class="reel__frame">
  <video muted loop playsinline preload="none" width="1920" height="1080" data-poster="${p.reel.poster}" aria-label="${esc(p.reel.label)}"><source src="${p.reel.src}" type="video/mp4"></video>
  <button class="reel__sound" type="button" aria-pressed="false"><span class="reel__on">${esc(p.reel.soundOn)}</span><span class="reel__off">${esc(p.reel.soundOff)}</span></button>
</div></section>`;

  const proof = `<section class="proof" aria-labelledby="proof-title" data-module="counters"><div class="wrap">
  <h2 class="sr-only" id="proof-title">${esc(p.proof.title)}</h2>
  <p class="proof__lead">${esc(p.proof.lead)}</p>
  <ul class="proof__facts">${map(p.proof.facts, (f) => `<li><span class="proof__n">${esc(f.prefix || '')}<span data-count="${f.value}">${f.value}</span>${esc(f.suffix)}</span> <span class="proof__t">${esc(f.text)}</span></li>`)}</ul>
</div></section>`;

  const card = (s, i) => `<li class="stack__card" style="--c:${s.color};--i:${i}">
    <article class="stack__inner" aria-labelledby="svc-${s.slug}">
      <div class="stack__main">
        <h3 class="stack__name" id="svc-${s.slug}"><a href="/services/${s.slug}/">${esc(s.name)}</a></h3>
        <p class="stack__short">${esc(s.short)}</p>
        <ul class="stack__caps">${map(s.capabilities, (c) => `<li>${esc(c.title)}</li>`)}</ul>
      </div>
      <div class="stack__side">
        <p class="stack__label">${esc(p.services.runsOn)}</p>
        ${toolList(s.tools)}
        <a class="pill pill--ink" href="/services/${s.slug}/" aria-label="${esc(p.services.explore)} ${esc(s.name)}">${esc(p.services.explore)}</a>
      </div>
    </article>
  </li>`;
  const services = `<section class="services" aria-labelledby="services-title"><div class="wrap">
  <div class="services__head"><h2 class="h-xl" id="services-title">${esc(p.services.title)}</h2><p class="services__text">${esc(p.services.text)}</p></div>
  <ol class="stack">${map(ctx.services, card)}</ol>
</div></section>`;

  const product = (l) => `<li class="product product--${l.theme}">
    <a href="${l.url}" target="_blank" rel="noopener">
      <span class="product__head">
        ${productMark(l)}
        <span class="product__text">${esc(l.text)}</span>
        <span class="product__cta">${esc(l.cta)} ${icon('out')}<span class="sr-only">(${esc(ctx.pages.common.newTab)})</span></span>
      </span>
      <span class="product__shot"><img src="${l.screen}" width="${l.theme === 'network' ? 888 : 900}" height="${l.theme === 'network' ? 452 : 563}" alt="${esc(l.brand)} website, home page" loading="lazy" decoding="async"></span>
    </a>
  </li>`;
  const products = `<section class="products" aria-labelledby="products-title"><div class="wrap">
  <div class="products__head"><h2 class="h-xl" id="products-title">${esc(p.products.title)}</h2><p>${esc(p.products.text)}</p></div>
  <ul class="products__grid">${map([...ctx.site.linkOuts].reverse(), product)}</ul>
</div></section>`;

  const total = ctx.testimonials.length;
  const voices = `<section class="voices" aria-labelledby="voices-title" data-module="quotes"><div class="wrap">
  <div class="voices__head"><h2 class="h-l" id="voices-title">${esc(p.voices.title)}</h2>
    <div class="quotes__nav"><button type="button" data-prev aria-label="${esc(ctx.pages.common.previous)}">${icon('arrow')}</button><p class="quotes__count" aria-live="polite"><span data-at>1</span> ${esc(p.voices.of)} ${total}</p><button type="button" data-next aria-label="${esc(ctx.pages.common.next)}">${icon('arrow')}</button></div></div>
  <ul class="quotes" tabindex="0" aria-label="${esc(p.voices.title)}">${map(ctx.testimonials, (t) => `<li><figure><blockquote><p>${esc(t.quote)}</p></blockquote><figcaption><strong>${esc(t.name)}</strong> ${esc(t.role)}, ${esc(t.company)}</figcaption></figure></li>`)}</ul>
</div></section>`;

  const cat = (slug) => ctx.categories.find((c) => c.slug === slug)?.name || '';
  const journal = `<section class="journal" aria-labelledby="journal-title"><div class="wrap">
  <div class="journal__head"><h2 class="h-l" id="journal-title">${esc(p.journal.title)}</h2><a class="textlink" href="/blogs/">${esc(p.journal.all)}</a></div>
  <ul class="journal__list">${map(ctx.posts.slice(0, p.journal.count), (x) => `<li><a href="${x.url}"><time datetime="${x.date.slice(0, 10)}">${fmtDate(x.date)}</time><span class="journal__title">${esc(x.title)}</span><span class="journal__cat">${esc(cat(x.categories[0]))}</span></a></li>`)}</ul>
</div></section>`;

  return {
    url: '/', title: p.seo.title, description: p.seo.description, cls: 'home', v2: true, css: ['home'],
    body: hero + clients + reel + proof + services + products + voices + journal + closer(ctx, p.cta),
    schema: [S.organization(ctx), { '@context': 'https://schema.org', '@type': 'WebSite', name: ctx.site.name, url: ctx.site.origin + '/' }],
  };
}
