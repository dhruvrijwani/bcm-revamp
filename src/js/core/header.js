// Header state, services mega-menu and mobile drawer.
export default function header() {
  const bar = document.querySelector('.header');
  if (!bar) return;

  let last = 0;
  const onScroll = () => {
    const y = scrollY;
    bar.classList.toggle('is-scrolled', y > 16);
    if (Math.abs(y - last) > 6) {
      bar.classList.toggle('is-hidden', y > last && y > 400 && !bar.classList.contains('is-open'));
      last = y;
    }
  };
  addEventListener('scroll', onScroll, { passive: true });
  requestAnimationFrame(onScroll); // reading scrollY during startup would force a layout

  /* mega-menu */
  const mega = bar.querySelector('#mega');
  const toggle = bar.querySelector('.mega-toggle');
  const item = bar.querySelector('.has-mega');
  let timer;
  const setMega = (open) => {
    clearTimeout(timer);
    mega.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    bar.classList.toggle('is-open', open);
  };
  const later = (open, ms) => { clearTimeout(timer); timer = setTimeout(() => setMega(open), ms); };
  toggle.addEventListener('click', () => setMega(mega.hidden));
  if (matchMedia('(hover: hover)').matches) {
    item.addEventListener('pointerenter', () => later(true, 80));
    item.addEventListener('pointerleave', () => later(false, 250));
    mega.addEventListener('pointerenter', () => clearTimeout(timer));
    mega.addEventListener('pointerleave', () => later(false, 250));
  }
  // Keep the panel next in the tab order after its toggle.
  toggle.addEventListener('keydown', (e) => {
    if (e.key === 'Tab' && !e.shiftKey && !mega.hidden) { e.preventDefault(); mega.querySelector('a').focus(); }
  });
  bar.addEventListener('focusout', (e) => {
    if (!mega.hidden && e.relatedTarget && !mega.contains(e.relatedTarget) && !item.contains(e.relatedTarget)) setMega(false);
  });
  document.addEventListener('pointerdown', (e) => { if (!mega.hidden && !bar.contains(e.target)) setMega(false); });

  /* mobile drawer */
  const burger = bar.querySelector('.burger');
  const drawer = bar.querySelector('#drawer');
  const outside = () => document.querySelectorAll('main, .footer');
  const setDrawer = (open) => {
    drawer.hidden = !open;
    burger.setAttribute('aria-expanded', String(open));
    bar.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    outside().forEach((el) => { el.inert = open; });
  };
  burger.addEventListener('click', () => setDrawer(drawer.hidden));
  matchMedia('(min-width: 62em)').addEventListener('change', () => setDrawer(false));

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!mega.hidden) { setMega(false); toggle.focus(); }
    if (!drawer.hidden) { setDrawer(false); burger.focus(); }
  });
  addEventListener('pageshow', (e) => { if (e.persisted) { setMega(false); setDrawer(false); } });
}
