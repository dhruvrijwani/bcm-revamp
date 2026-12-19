// Hover and focus play through CSS; tap and keyboard toggle here.
export default function reels(el) {
  el.addEventListener('click', (e) => {
    const tile = e.target.closest('.reel-tile');
    if (tile) tile.setAttribute('aria-pressed', String(tile.getAttribute('aria-pressed') !== 'true'));
  });
}
