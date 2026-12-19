// Showreel: plays muted while visible, sound on request.
import { reduced, onVisible } from '../core/env.js';

export default function reel(el) {
  const video = el.querySelector('video');
  video.poster = video.dataset.poster; // fetched only once the reel is near
  const button = el.querySelector('button');
  let wanted = !reduced && !navigator.connection?.saveData;
  onVisible(el, (v) => { if (v && wanted) video.play().catch(() => {}); else video.pause(); }, { threshold: 0.35 });
  button.addEventListener('click', () => {
    video.muted = !video.muted;
    button.setAttribute('aria-pressed', String(!video.muted));
    if (!video.muted) { wanted = true; video.play().catch(() => {}); }
  });
}
