'use strict';
(() => {
  // Start the form before it enters view, while keeping it off the critical path.
  const form = document.querySelector('.hs-form-frame');
  let formScript;
  function loadForm() {
    if (!form || formScript) return;
    formScript = document.createElement('script');
    formScript.src = 'https://js.hsforms.net/forms/embed/21981998.js';
    formScript.async = true;
    formScript.addEventListener('error', () => {
      formScript.remove();
      formScript = null;
    }, { once: true });
    document.head.append(formScript);
  }
  if (form && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        loadForm();
        observer.disconnect();
      }
    }, { rootMargin: '1200px 0px' });
    observer.observe(form);
    document.querySelectorAll('a[href="#contacto"]').forEach(link => {
      link.addEventListener('click', loadForm);
    });
    window.addEventListener('hashchange', () => {
      if (location.hash === '#contacto') loadForm();
    });
    if (location.hash === '#contacto') loadForm();
  } else {
    loadForm();
  }

  // Avoid animating client logos outside the viewport or in background tabs.
  const bands = [...document.querySelectorAll('.client-logos')];
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const inView = new Set();
  function syncLogos() {
    bands.forEach(band => band.classList.toggle('motion-visible', inView.has(band) && !document.hidden && !motion.matches));
  }
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.isIntersecting ? inView.add(entry.target) : inView.delete(entry.target));
      syncLogos();
    });
    bands.forEach(band => observer.observe(band));
  } else {
    bands.forEach(band => inView.add(band));
    syncLogos();
  }
  document.addEventListener('visibilitychange', syncLogos);
  motion.addEventListener('change', syncLogos);
})();
