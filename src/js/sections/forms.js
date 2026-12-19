// Front-end only: validates natively, then says plainly that nothing was sent.
export default function forms(form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const notice = form.querySelector('.form__notice');
    notice.hidden = false;
    notice.scrollIntoView({ block: 'nearest' });
  });
  const role = form.querySelector('[data-role-select], #role');
  if (role) document.querySelectorAll('[data-role]').forEach((a) => a.addEventListener('click', () => { role.value = a.dataset.role; }));
}
