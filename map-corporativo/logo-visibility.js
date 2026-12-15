(() => {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const carousels = [...document.querySelectorAll('.client-carousel, .logo-marquee, .brand-carousel')]
    .map(element => ({element, logos: [...element.querySelectorAll('img')]}));
  const visible = new Set();
  let frame = 0;

  function render() {
    frame = 0;
    if (motion.matches || !visible.size) return;
    for (const {element, logos} of visible) {
      const viewport = element.getBoundingClientRect();
      const opacity = logos.map(logo => {
        const box = logo.getBoundingClientRect();
        const inset = Math.min(box.left - viewport.left, viewport.right - box.right);
        return Math.max(0, Math.min(1, inset / 12));
      });
      logos.forEach((logo, index) => {
        const value = opacity[index] === 1 ? '' : opacity[index].toFixed(2);
        if (logo.style.opacity !== value) logo.style.opacity = value;
      });
    }
    frame = requestAnimationFrame(render);
  }

  function sync() {
    if (motion.matches) {
      cancelAnimationFrame(frame);
      frame = 0;
      carousels.forEach(({logos}) => logos.forEach(logo => logo.style.removeProperty('opacity')));
    } else if (!frame && visible.size) {
      render();
    }
  }

  const byElement = new Map(carousels.map(carousel => [carousel.element, carousel]));
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const carousel = byElement.get(entry.target);
      if (entry.isIntersecting) visible.add(carousel);
      else visible.delete(carousel);
    }
    sync();
  });
  carousels.forEach(({element}) => observer.observe(element));
  motion.addEventListener('change', sync);
})();
