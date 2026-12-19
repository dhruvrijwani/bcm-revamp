// Line-by-line headline reveals. SplitText keeps the original text for assistive tech.
import { gsap } from './gsap.js';
import { SplitText } from 'gsap/SplitText';
import { reduced, nearViewport } from './env.js';

gsap.registerPlugin(SplitText);

export default async function split() {
  const heads = [...document.querySelectorAll('[data-split]')];
  if (reduced) return heads.forEach((h) => h.classList.add('is-split'));
  await document.fonts.ready;
  // Split each headline only as it approaches, so startup does not measure them all.
  for (const h of heads) nearViewport(h, () => {
    let tween, seen = false;
    SplitText.create(h, {
      type: 'lines', mask: 'lines', linesClass: 'split-line', autoSplit: true,
      onSplit(self) {
        h.classList.add('is-split');
        tween = gsap.from(self.lines, { yPercent: 110, duration: 1.1, stagger: 0.07, paused: !seen });
        if (seen) tween.progress(1);
        return tween;
      },
    });
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
      seen = true;
      tween.play();
      io.disconnect();
    }, { rootMargin: '0px 0px -10% 0px' });
    io.observe(h);
  }, '300px');
}
