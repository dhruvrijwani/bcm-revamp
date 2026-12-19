import { esc, map, chip } from '../../lib/html.js';
import * as B from '../blocks.js';

export default function affiliate(ctx, show) {
  const { flow: f, table: t } = show;
  const ys = [50, 140, 230, 320];
  const xs = [330, 510, 700, 890];
  return `
<section class="section" aria-labelledby="flow-title"><div class="wrap">
  ${B.sectionHead({ title: f.title, text: f.intro, id: 'flow-title' })}
  <div class="flow" data-reveal tabindex="0" role="group" aria-label="${esc(f.title)}">
    <svg viewBox="0 0 1000 370" role="img" aria-label="${esc(`${f.partners.join(', ')} send buyers through: ${f.steps.join(', then ')}.`)}">
      <g class="flow__wires">${map(ys, (y) => `<path d="M180 ${y}C260 ${y} 250 185 ${xs[0] - 62} 185"/>`)}<path d="M${xs[0] + 62} 185H${xs[1] - 62}M${xs[1] + 62} 185H${xs[2] - 62}M${xs[2] + 62} 185H${xs[3] - 62}"/>
        <path class="flow__back" d="M${xs[3]} 215C${xs[3]} 390 260 400 182 ${ys[3]}"/></g>
      <g class="flow__dots">${map(ys, (y, i) => `<circle r="4" style="offset-path:path('M180 ${y}C260 ${y} 250 185 ${xs[0] - 62} 185');--i:${i}"/>`)}<circle r="6" class="flow__coin" style="offset-path:path('M${xs[3]} 215C${xs[3]} 390 260 400 182 ${ys[3]}')"/></g>
      ${map(f.partners, (p, i) => `<g class="flow__node"><rect x="10" y="${ys[i] - 26}" width="170" height="52" rx="26"/><text x="95" y="${ys[i] + 5}">${esc(p)}</text></g>`)}
      ${map(f.steps, (s, i) => `<g class="flow__node flow__node--step"><rect x="${xs[i] - 62}" y="155" width="124" height="60" rx="12"/><text x="${xs[i]}" y="190">${esc(s)}</text></g>`)}
    </svg>
  </div>
</div></section>

<section class="section" aria-labelledby="table-title"><div class="wrap">
  ${B.sectionHead({ title: t.title, text: t.intro, id: 'table-title' })}
  <div class="table-wrap" data-reveal tabindex="0" role="group" aria-label="${esc(t.title)}"><table class="perf"><thead><tr>${map(t.columns, (c) => `<th scope="col">${esc(c)}</th>`)}</tr></thead>
  <tbody>${map(t.rows, (r) => `<tr><th scope="row">${esc(r)}</th>${map(t.columns.slice(1), (c) => `<td><span class="ph" data-placeholder>[[PLACEHOLDER: ${esc(c.toLowerCase())}]]</span></td>`)}</tr>`)}</tbody></table></div>
</div></section>`;
}
