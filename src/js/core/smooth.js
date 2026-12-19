// Lenis on desktop only, stepped by GSAP's ticker so pins and tweens stay in sync.
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './gsap.js';

export default function smooth() {
  document.querySelectorAll('.voices__track, .mega, .drawer, .table-wrap, .flow, .phones').forEach((el) => el.setAttribute('data-lenis-prevent-touch', ''));
  const lenis = new Lenis({ lerp: 0.11, anchors: { offset: -72 }, autoRaf: false });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
