document.addEventListener('DOMContentLoaded', () => {
  const menu = document.querySelector('.mobile-menu');
  const nav = document.querySelector('.main-nav');
  const department = document.querySelector('.department-menu');
  if (menu && nav) {
    menu.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(open));
    });
  }
  document.addEventListener('click', event => {
    if (department && !department.contains(event.target)) department.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      if (department) department.open = false;
      if (nav) nav.classList.remove('open');
      if (menu) menu.setAttribute('aria-expanded', 'false');
    }
  });
});
