// Blog post: the contents list follows the reader, and "Copy link" copies the article's address.
export default function article(el) {
  const toc = el.querySelector('[data-toc]');
  if (toc) {
    const wide = matchMedia('(min-width: 62em)');
    const sync = () => { toc.open = wide.matches; };
    sync();
    wide.addEventListener('change', sync);

    const links = new Map([...toc.querySelectorAll('a')].map((a) => [a.hash.slice(1), a]));
    const heads = [...links.keys()].map((id) => document.getElementById(id)).filter(Boolean);
    let current;
    const mark = () => {
      // the last heading whose top has passed a line a third of the way down the screen
      const line = innerHeight / 3;
      let at = null;
      for (const h of heads) if (h.getBoundingClientRect().top < line) at = h; else break;
      const a = at && links.get(at.id);
      if (a === current) return;
      current?.removeAttribute('aria-current');
      a?.setAttribute('aria-current', 'location');
      current = a;
    };
    let ticking = false;
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; mark(); }); } }, { passive: true });
    mark();
    // on phones, close the list once the reader has picked a section
    toc.addEventListener('click', (e) => { if (e.target.closest('a') && !wide.matches) toc.open = false; });
  }

  for (const b of el.querySelectorAll('[data-copy]')) {
    const label = b.textContent;
    b.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(b.dataset.copy); } catch { return; }
      b.textContent = b.dataset.copied;
      b.classList.add('is-done');
      setTimeout(() => { b.textContent = label; b.classList.remove('is-done'); }, 2000);
    });
  }
}
