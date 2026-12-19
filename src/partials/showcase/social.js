import { esc, map, chip, art, seed } from '../../lib/html.js';
import * as B from '../blocks.js';

export default function social(ctx, show) {
  const { feed, calendar: cal, reels } = show;
  const phone = (p, i) => {
    const m = ctx.images[`${p.media}#${p.crop}`];
    return `<figure class="phone" data-reveal style="--d:${i}"><div class="phone__screen">
      <p class="phone__bar"><i></i><b>${esc(p.handle)}</b></p>
      <div class="phone__post"><img class="phone__img" src="${m.webp.at(-1)[0]}" width="${m.w}" height="${m.h}" alt="${esc(p.alt)}" loading="lazy" decoding="async"></div>
      <p class="phone__shop" aria-hidden="true">Shop now <span>›</span></p>
      <p class="phone__actions" aria-hidden="true"><span></span><span></span><span></span></p>
      <p class="phone__lines" aria-hidden="true"><i></i><i></i></p>
    </div></figure>`;
  };
  return `
<section class="section" aria-labelledby="feed-title"><div class="wrap">
  ${B.sectionHead({ title: feed.title, text: feed.intro, id: 'feed-title' })}
  <div class="phones">${map(feed.phones, phone)}</div>
</div></section>

<section class="section" aria-labelledby="cal-title"><div class="wrap">
  ${B.sectionHead({ title: cal.title, text: cal.intro, id: 'cal-title' })}
  <div class="cal" data-reveal>
    <ol class="cal__days" aria-hidden="true">${map(cal.weekdays, (d) => `<li>${d}</li>`)}</ol>
    <ol class="cal__grid">${map([...cal.plan], (k, i) => `<li class="cal__cell${k === '.' ? '' : ' cal__cell--' + k}" style="--i:${i}"><span>${i + 1}</span>${k === '.' ? '' : `<b data-k="${k}"><span>${esc(cal.formats[k])}</span></b>`}</li>`)}</ol>
    <ul class="cal__legend">${map(Object.entries(cal.formats), ([k, name]) => `<li><b>${k}</b> ${esc(name)}</li>`)}</ul>
  </div>
</div></section>

<section class="section" aria-labelledby="reels-title"><div class="wrap">
  ${B.sectionHead({ title: reels.title, text: reels.intro, id: 'reels-title' })}
  <ul class="reels" data-module="reels">${map(reels.items, (r, i) => `<li data-reveal style="--d:${i}"><button type="button" class="reel-tile reel-tile--${i % 4}" aria-pressed="false">
    <span class="reel-tile__scene" aria-hidden="true"><i></i><i></i><i></i></span>
    <span class="reel-tile__play" aria-hidden="true"></span>
    <span class="reel-tile__label">${esc(r.label)}</span>${chip(r.placeholder)}
  </button></li>`)}</ul>
</div></section>`;
}
