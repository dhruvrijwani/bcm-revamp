import { esc, map, chip, picture } from '../../lib/html.js';
import * as B from '../blocks.js';

export default function seo(ctx, show) {
  const { query: q, mockups: m, charts: c } = show;
  const chart = (x, n) => {
    const pts = x.points.map((v, i) => [20 + i * (360 / (x.points.length - 1)), 180 - v * 1.6]);
    const d = pts.map((p, i) => (i ? 'L' : 'M') + p.join(' ')).join('');
    return `<figure class="chart" data-reveal><figcaption>${esc(x.title)}</figcaption>
      <svg viewBox="0 0 400 200" aria-hidden="true">
        <path class="chart__grid" d="M20 20h360M20 60h360M20 100h360M20 140h360M20 180h360"/>
        <path class="chart__area" d="${d}L380 180L20 180Z"/>
        <g data-draw><path class="chart__line" d="${d}"/></g>
        <circle cx="${pts.at(-1)[0]}" cy="${pts.at(-1)[1]}" r="4"/>
      </svg>${chip(x.placeholder)}</figure>`;
  };
  return `
<section class="section" aria-labelledby="q-title"><div class="wrap">
  ${B.sectionHead({ title: q.title, text: q.intro, id: 'q-title' })}
  <div class="qa" data-module="query">
    <p class="qa__bar"><span class="qa__lens" aria-hidden="true"></span><span class="qa__text" data-type>${esc(q.text)}</span><span class="qa__caret" aria-hidden="true"></span></p>
    <ul class="qa__sources">${map(q.sources, (s, i) => `<li style="--i:${i}">${esc(s)}</li>`)}</ul>
    <svg class="qa__wires" viewBox="0 0 800 80" preserveAspectRatio="none" aria-hidden="true"><path d="M100 0C100 50 400 30 400 80"/><path d="M300 0C300 45 400 35 400 80"/><path d="M500 0C500 45 400 35 400 80"/><path d="M700 0C700 50 400 30 400 80"/></svg>
    <div class="qa__answer"><p class="qa__label">AI answer (illustration)</p><p data-words>${esc(q.answer)}</p><p class="qa__cite">${chip('cited brand name')}</p></div>
  </div>
</div></section>

<section class="section" aria-labelledby="mock-title"><div class="wrap">
  ${B.sectionHead({ title: m.title, text: m.intro, id: 'mock-title' })}
  <div class="mock-grid">
    <figure class="mock-shot" data-reveal>${picture(ctx, m.media, { alt: m.alt, sizes: '(min-width: 60em) 55vw, 92vw' })}</figure>
    <div class="serp" data-reveal aria-label="Drawn search result example">
      <p class="serp__url">yourbrand.com › guide</p><p class="serp__title">The question your buyer asks, answered</p><p class="serp__desc">A direct 50-word answer, followed by the detail that earns the click.</p>
      <p class="serp__paa">People also ask</p><ul><li>How much does it cost?</li><li>Which option is right for me?</li><li>How long does it take?</li></ul>
    </div>
  </div>
</div></section>

<section class="section" aria-labelledby="chart-title"><div class="wrap">
  ${B.sectionHead({ title: c.title, text: c.intro, id: 'chart-title' })}
  <div class="charts">${map(c.items, chart)}</div>
</div></section>`;
}
