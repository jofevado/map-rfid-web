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
    closeMenu(); menuButton.focus();
  }
});
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const header = document.querySelector('.header');
let scrollFrame = false;
function updateScroll() {
  const height = document.documentElement.scrollHeight - window.innerHeight;
  const position = window.scrollY;
  header.classList.toggle('is-scrolled', position > 35);
  header.style.setProperty('--scroll-progress', (height > 0 ? Math.min(100, position / height * 100) : 0) + '%');
  scrollFrame = false;
}
window.addEventListener('scroll', () => {
  if (!scrollFrame) { scrollFrame = true; requestAnimationFrame(updateScroll); }
}, { passive: true });
updateScroll();

if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.intro-grid, .intro > .eyebrow, .section-heading, .solution-item, .steps li, .technology-note, .experience-intro, .client-logos, .case-copy, .case-image, .contact-copy, .hubspot-form-panel').forEach(element => {
    element.dataset.reveal = '';
    if (element.getBoundingClientRect().top >= window.innerHeight) {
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
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navigation.querySelectorAll('a').forEach(link => {
          link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
        });
      }
    });
  }, { rootMargin: '-15% 0px -55% 0px', threshold: 0 });
  document.querySelectorAll('main section[id]').forEach(section => sectionObserver.observe(section));
}

// Animate the decorative RFID signals only while their section is visible.
if ('IntersectionObserver' in window) {
  const beaconObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => entry.target.classList.toggle('is-sending', entry.isIntersecting));
  }, { threshold: 0 });
  document.querySelectorAll('.rf-beacon, .device-orbits').forEach(beacon => beaconObserver.observe(beacon));
}

// Keep application motion local to visible figures and stop it in background tabs.
const animatedFigures = Array.from(document.querySelectorAll('.solution-figure'));
function syncIllustrationMotion() {
  const enabled = !reducedMotion.matches && !document.hidden;
  animatedFigures.forEach(figure => {
    figure.classList.toggle('is-animating', enabled && figure.classList.contains('in-view'));
  });
}
if ('IntersectionObserver' in window) {
  const illustrationObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => entry.target.classList.toggle('in-view', entry.isIntersecting));
    syncIllustrationMotion();
  }, { threshold: 0.12 });
  animatedFigures.forEach(figure => illustrationObserver.observe(figure));
} else {
  animatedFigures.forEach(figure => figure.classList.add('in-view'));
  syncIllustrationMotion();
}
reducedMotion.addEventListener('change', syncIllustrationMotion);
document.addEventListener('visibilitychange', syncIllustrationMotion);
