import { finePointer } from '../core/env.js';

export default async function voices(el) {
  const track = el.querySelector('.voices__track');
  const step = (dir) => track.scrollBy({ left: dir * (track.firstElementChild.offsetWidth + 24), behavior: 'smooth' });
  el.querySelector('[data-prev]').addEventListener('click', () => step(-1));
  el.querySelector('[data-next]').addEventListener('click', () => step(1));
  if (!finePointer) return;
  const [{ gsap }, { Observer }] = await Promise.all([import('../core/gsap.js'), import('gsap/Observer')]);
  gsap.registerPlugin(Observer);
  Observer.create({
    target: track, type: 'pointer', dragMinimum: 4,
    onPress: () => { track.style.scrollSnapType = 'none'; },
    onDrag: (self) => { track.scrollLeft -= self.deltaX; },
    onRelease: () => { track.style.scrollSnapType = ''; },
  });
}
