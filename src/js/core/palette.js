// Palette switcher for review: three colour sets for the same design. The choice is kept across pages
// (localStorage) and can be linked to directly with ?palette=latte|roast|live. head.js applies it before paint.
export const PALETTES = [
  { id: 'latte', name: 'Latte', dots: ['#F2E8D9', '#FF5A1F', '#3D74FF'], theme: '#F2E8D9' },
  { id: 'roast', name: 'Dark roast', dots: ['#18110D', '#C8975A', '#93B096'], theme: '#18110D' },
  { id: 'live', name: 'Live site', dots: ['#111111', '#C4A370', '#2A1F17'], theme: '#111111' },
];
const KEY = 'bcm-palette';

function apply(id) {
  const d = document.documentElement;
  if (id === 'latte') d.removeAttribute('data-palette'); else d.setAttribute('data-palette', id);
  try { localStorage.setItem(KEY, id); } catch (e) { /* private mode */ }
  const meta = document.querySelector('meta[name="theme-color"]');
  const p = PALETTES.find((x) => x.id === id);
  if (meta && p) meta.content = p.theme;
  // keep the address bar in step, so a copied link opens in the same palette
  const url = new URL(location.href);
  if (id === 'latte') url.searchParams.delete('palette'); else url.searchParams.set('palette', id);
  history.replaceState(history.state, '', url);
  document.dispatchEvent(new CustomEvent('palettechange', { detail: id }));
}

export default function palette() {
  const current = document.documentElement.getAttribute('data-palette') || 'latte';
  const bar = document.createElement('div');
  bar.className = 'palette';
  bar.setAttribute('role', 'group');
  bar.setAttribute('aria-label', 'Colour palette');
  bar.innerHTML = `<span class="palette__label">Palette</span>${PALETTES.map((p) => `<button type="button" data-id="${p.id}" aria-pressed="${p.id === current}"><span class="palette__dots" aria-hidden="true">${p.dots.map((c) => `<i style="background:${c}"></i>`).join('')}</span><span>${p.name}</span></button>`).join('')}<button type="button" class="palette__hide" aria-label="Minimise the palette switcher" aria-expanded="true">–</button>`;
  bar.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.classList.contains('palette__hide')) {
      const min = bar.classList.toggle('is-min');
      b.textContent = min ? '+' : '–';
      b.setAttribute('aria-expanded', String(!min));
      b.setAttribute('aria-label', min ? 'Show all palettes' : 'Minimise the palette switcher');
      return;
    }
    bar.querySelectorAll('button[data-id]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    apply(b.dataset.id);
  });
  document.body.append(bar);
  if (current !== 'latte') apply(current);
}
