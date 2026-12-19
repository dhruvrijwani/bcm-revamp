import { esc, map, picture, art, chip } from '../../lib/html.js';
import * as B from '../blocks.js';

export default function performance(ctx, show) {
  const { sequence: q, creatives: c, channels: ch } = show;
  return `
<section class="seq" data-module="sequence" aria-labelledby="seq-title"><div class="seq__pin"><div class="wrap seq__grid">
  <div class="seq__head"><h2 class="h2" id="seq-title">${esc(q.title)}</h2><p>${esc(q.intro)}</p></div>
  <div class="seq__vessel" aria-hidden="true">
    <svg viewBox="0 0 320 360" width="320" height="360">
      <defs><clipPath id="cup"><path d="M50 70h200l-22 236a26 26 0 0 1-26 24H98a26 26 0 0 1-26-24Z"/></clipPath>
      <linearGradient id="brew" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2c393"/><stop offset=".16" stop-color="#a8834f"/><stop offset="1" stop-color="#2a1a0e"/></linearGradient></defs>
      <rect class="seq__pour" x="147" y="0" width="6" height="330" fill="url(#brew)"/>
      <g clip-path="url(#cup)"><g class="seq__fill"><path class="seq__wave" d="M-200 14q50-14 100 0t100 0 100 0 100 0 100 0 100 0V420H-200Z" fill="url(#brew)"/></g></g>
      <path d="M50 70h200l-22 236a26 26 0 0 1-26 24H98a26 26 0 0 1-26-24Z" fill="none" stroke="#c4a370" stroke-width="1.5"/>
      <path d="M249 110c46-6 52 70-14 92" fill="none" stroke="#c4a370" stroke-width="1.5"/>
    </svg>
  </div>
  <ol class="seq__stages">${map(q.stages, (s, i) => `<li class="seq__stage"><p class="seq__key">${esc(s.key)}</p><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`)}</ol>
</div></div></section>

<section class="section wall" data-module="wall" aria-labelledby="wall-title"><div class="wrap">
  ${B.sectionHead({ title: c.title, text: c.intro, id: 'wall-title' })}
  <div class="wall__grid">${map([0, 1, 2], (col) => `<div class="wall__col" data-speed="${[0.06, -0.09, 0.12][col]}">${map(c.items.filter((_, i) => i % 3 === col), (i) => i.media
    ? `<figure class="wall__item">${picture(ctx, i.media, { alt: i.alt, sizes: '(min-width: 48em) 30vw, 46vw' })}<figcaption>${esc(i.caption)}</figcaption></figure>`
    : art(i.placeholder, { ratio: i.format.replace(':', '/') }))}</div>`)}</div>
</div></section>

<section class="section channels" aria-labelledby="channels-title"><div class="wrap">
  ${B.sectionHead({ title: ch.title, text: ch.intro, id: 'channels-title' })}
  <div class="channels__grid">${map(ch.items, (x, i) => `<article class="channel" data-reveal>
    <svg class="channel__flow" viewBox="0 0 400 120" aria-hidden="true" data-draw>${i === 0
      ? '<path d="M0 60C80 60 90 10 200 10s140 30 200 30"/><path d="M0 60h400"/><path d="M0 60C80 60 90 110 200 110s140-30 200-30"/>'
      : '<path d="M0 10c80 0 150 50 400 50"/><path d="M0 60h400"/><path d="M0 110c80 0 150-50 400-50"/>'}</svg>
    <p class="channel__role">${esc(x.role)}</p><h3 class="channel__name">${esc(x.name)}</h3>
    <ul>${map(x.lines, (l) => `<li>${esc(l)}</li>`)}</ul>
    <p class="channel__split">${chip(`${x.name} share of spend`)}</p>
  </article>`)}</div>
</div></section>`;
}
