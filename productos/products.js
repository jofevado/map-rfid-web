'use strict';
const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('#navigation');
function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('is-open');
}
menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  navigation.classList.toggle('is-open', !expanded);
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
    closeMenu();
    menuButton.focus();
  }
});
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const header = document.querySelector('.header');
let scrollFrame = false;
function updateScroll() {
  const height = document.documentElement.scrollHeight - window.innerHeight;
  header.classList.toggle('is-scrolled', window.scrollY > 35);
  header.style.setProperty('--scroll-progress', (height > 0 ? Math.min(100, window.scrollY / height * 100) : 0) + '%');
  scrollFrame = false;
}
window.addEventListener('scroll', () => {
  if (!scrollFrame) { scrollFrame = true; requestAnimationFrame(updateScroll); }
}, { passive: true });
updateScroll();

const categoryButtons = Array.from(document.querySelectorAll('[data-filter]'));
const bestsellerButton = document.querySelector('#bestseller-filter');
const productCards = Array.from(document.querySelectorAll('.product-card'));
let activeCategory = 'all';
let bestsellersOnly = false;
function applyFilters() {
  let visible = 0;
  productCards.forEach(card => {
    const matchesCategory = activeCategory === 'all' || card.dataset.category === activeCategory;
    const matchesBestseller = !bestsellersOnly || card.dataset.bestseller === 'true';
    card.hidden = !(matchesCategory && matchesBestseller);
    if (!card.hidden) visible++;
  });
  categoryButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === activeCategory)));
  bestsellerButton.setAttribute('aria-pressed', String(bestsellersOnly));
  document.querySelector('#product-count').textContent = visible + (visible === 1 ? ' equipo' : ' equipos');
  document.querySelector('#catalog-empty').hidden = visible > 0;
}
categoryButtons.forEach(button => button.addEventListener('click', () => {
  activeCategory = button.dataset.filter;
  applyFilters();
}));
bestsellerButton.addEventListener('click', () => {
  bestsellersOnly = !bestsellersOnly;
  applyFilters();
});
document.querySelector('#clear-filters').addEventListener('click', () => {
  activeCategory = 'all';
  bestsellersOnly = false;
  applyFilters();
  categoryButtons[0].focus({ preventScroll: true });
});

const signalElements = Array.from(document.querySelectorAll('.rf-beacon, .device-orbits'));
function syncSignals() {
  signalElements.forEach(element => element.classList.toggle('is-sending', element.classList.contains('signal-visible') && !document.hidden && !reducedMotion.matches));
}
if ('IntersectionObserver' in window) {
  const signalObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => entry.target.classList.toggle('signal-visible', entry.isIntersecting));
    syncSignals();
  }, { threshold: 0 });
  signalElements.forEach(element => signalObserver.observe(element));
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) navigation.querySelectorAll('a').forEach(link => link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id));
    });
  }, { rootMargin: '-15% 0px -55% 0px', threshold: 0 });
  document.querySelectorAll('main section[id]').forEach(section => sectionObserver.observe(section));
  if (!reducedMotion.matches) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06 });
    document.querySelectorAll('.section-heading, .supplies-grid, .specialty-grid, .electronic-grid, .contact-copy, .hubspot-form-panel').forEach(element => {
      if (element.getBoundingClientRect().top >= window.innerHeight) {
        element.dataset.reveal = '';
        element.classList.add('reveal-ready');
        revealObserver.observe(element);
      }
    });
    reducedMotion.addEventListener('change', event => {
      if (event.matches) {
        revealObserver.disconnect();
        document.querySelectorAll('.reveal-ready').forEach(element => element.classList.add('is-visible'));
      }
    });
  }
} else {
  signalElements.forEach(element => element.classList.add('signal-visible'));
  syncSignals();
}
reducedMotion.addEventListener('change', syncSignals);
document.addEventListener('visibilitychange', syncSignals);
