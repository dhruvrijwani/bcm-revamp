export default function compare(el) {
  const range = el.querySelector('input');
  const set = () => el.style.setProperty('--pos', `${range.value}%`);
  range.addEventListener('input', set);
  set();
}
