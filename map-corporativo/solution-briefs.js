(() => {
  const reveal = (hash) => {
    if (!hash || !/^#[a-z0-9-]+$/.test(hash)) return;
    const card = document.getElementById(hash.slice(1));
    const details = card?.matches('.map-spec') ? card : card?.querySelector('.map-spec');
    if (details) details.open = true;
  };
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (link) reveal(link.hash);
  });
  addEventListener('hashchange', () => reveal(location.hash));
  reveal(location.hash);
})();
