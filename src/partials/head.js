import { esc } from '../lib/html.js';

export default function head(ctx, page) {
  const { site } = ctx;
  const url = site.origin + page.url;
  const image = site.origin + (page.ogImage || '/media/og.jpg');
  return `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
<link rel="canonical" href="${url}">
${page.noindex ? '<meta name="robots" content="noindex">' : ''}
<meta property="og:type" content="${page.type || 'website'}">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${image}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="${page.v2 ? '#F2E8D9' : '#0e0c0b'}">
<link rel="icon" href="/favicon.png" type="image/png">
<link rel="preload" href="/fonts/hanken-grotesk-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<script>(function(d){d.classList.add('js');try{if(!sessionStorage.getItem('bcm-seen')){d.classList.add('first-visit');sessionStorage.setItem('bcm-seen','1')}}catch(e){}setTimeout(function(){if(!d.classList.contains('ready'))d.classList.remove('js')},4000);var ok={latte:1,roast:1,live:1},v;try{var q=new URLSearchParams(location.search).get('palette');if(q&&ok[q])localStorage.setItem('bcm-palette',q);v=localStorage.getItem('bcm-palette')}catch(e){}if(v&&v!=='latte'&&ok[v])d.setAttribute('data-palette',v)})(document.documentElement)</script>
${page.v2 ? '<style>@layer tokens, base, chrome, page;</style>\n' : ''}${page.v2 ? '<link rel="stylesheet" href="/src/css/v2/main.css">' : '<link rel="stylesheet" href="/src/css/main.css">'}
${(page.css || []).map((c) => `<link rel="stylesheet" href="/src/css/${page.v2 ? 'v2/' : ''}${c}.css">`).join('\n')}
${page.v2 ? '<link rel="stylesheet" href="/src/css/v2/palettes.css">\n<meta name="bcm-palettes" content="latte roast live">' : ''}
${(page.schema || []).map((s) => `<script type="application/ld+json">${JSON.stringify(s).replace(/</g, '\\u003c')}</script>`).join('\n')}
</head>`;
}
