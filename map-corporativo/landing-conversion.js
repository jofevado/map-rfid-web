(() => {
  const contact = document.getElementById('contacto');
  const floating = document.querySelector('.map-floating-info');
  if (!contact || !floating) return;
  const sync = () => {
    const box = contact.getBoundingClientRect();
    floating.hidden = box.top < window.innerHeight && box.bottom > 0;
  };
  sync();
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(sync);
    observer.observe(contact);
  } else {
    window.addEventListener('scroll', sync, {passive: true});
    window.addEventListener('resize', sync);
  }
})();
