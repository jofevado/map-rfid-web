(() => {
  const section = document.getElementById('marcas-rfid');
  const toggle = section?.querySelector('.map-brand-toggle');
  if (!toggle) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let manualPause = false;
  const render = () => {
    const run = !reduced.matches && !manualPause;
    section.dataset.motion = run ? 'on' : 'off';
    toggle.hidden = reduced.matches;
    toggle.textContent = run ? 'Pausar carrusel' : 'Reanudar carrusel';
  };
  toggle.addEventListener('click', () => {
    manualPause = !manualPause;
    render();
  });
  reduced.addEventListener('change', render);
  render();
})();
