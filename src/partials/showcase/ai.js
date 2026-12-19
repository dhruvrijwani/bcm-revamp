import { esc, map, chip, art } from '../../lib/html.js';
import * as B from '../blocks.js';

const bottle = (styled) => `<svg viewBox="0 0 800 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  ${styled
    ? `<defs><radialGradient id="ai-bg" cx="62%" cy="38%" r="80%"><stop offset="0" stop-color="#d9a45f"/><stop offset=".45" stop-color="#6b3d1f"/><stop offset="1" stop-color="#140d08"/></radialGradient></defs>
       <rect width="800" height="560" fill="url(#ai-bg)"/><ellipse cx="400" cy="500" rx="260" ry="46" fill="#1a0f08"/>
       <path d="M80 420c120-120 190 40 300-60s180-160 360-90" fill="none" stroke="#f4dcae" stroke-width="2" opacity=".6"/>
       <circle cx="190" cy="150" r="34" fill="#f1cf96" opacity=".5"/><circle cx="640" cy="300" r="14" fill="#f1cf96" opacity=".7"/><circle cx="560" cy="110" r="8" fill="#f1cf96"/>`
    : `<rect width="800" height="560" fill="#c9c6c1"/><ellipse cx="400" cy="498" rx="150" ry="18" fill="#a9a6a1"/>`}
  <path d="M352 120h96v60c0 18 46 40 46 96v196a24 24 0 0 1-24 24H330a24 24 0 0 1-24-24V276c0-56 46-78 46-96Z" fill="${styled ? '#2b1a0e' : '#6f6b66'}" stroke="${styled ? '#f1cf96' : '#5a5652'}" stroke-width="2"/>
  <rect x="352" y="86" width="96" height="40" rx="6" fill="${styled ? '#c4a370' : '#585450'}"/><rect x="322" y="300" width="156" height="110" rx="4" fill="${styled ? '#efe4d0' : '#dedbd5'}"/>
</svg>`;

export default function ai(ctx, show) {
  const { compare: c, gallery: g } = show;
  return `
<section class="section" aria-labelledby="ba-title"><div class="wrap">
  ${B.sectionHead({ title: c.title, text: c.intro, id: 'ba-title' })}
  <div class="compare" data-module="compare" data-reveal>
    <div class="compare__after">${bottle(true)}<span>${esc(c.after)}</span></div>
    <div class="compare__before">${bottle(false)}<span>${esc(c.before)}</span></div>
    <i class="compare__line" aria-hidden="true"></i>
    <input type="range" min="0" max="100" value="50" aria-label="${esc(c.title)}: ${esc(c.before)} / ${esc(c.after)}">
  </div>
  <p class="compare__note">${chip(c.placeholder)}</p>
</div></section>

<section class="section" aria-labelledby="gal-title"><div class="wrap">
  ${B.sectionHead({ title: g.title, text: g.intro, id: 'gal-title' })}
  <ul class="gallery">${map(g.items, (i, n) => `<li data-reveal style="--d:${n % 3}">${art(i.placeholder, { ratio: i.format.replace(':', '/'), n: i.seed })}</li>`)}</ul>
</div></section>`;
}
