const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');
const brands = document.querySelector('.brands-details');

menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!open));
  navigation.classList.toggle('is-open', !open);
  if (open) brands.open = false;
});

document.addEventListener('click', (event) => {
  if (brands.open && !brands.contains(event.target)) brands.open = false;
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (brands.open) {
    brands.open = false;
    brands.querySelector('summary').focus();
  } else if (menu.getAttribute('aria-expanded') === 'true') {
    menu.click();
    menu.focus();
  }
});
