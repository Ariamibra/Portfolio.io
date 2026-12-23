/* Project navigation and gallery controls. Kept separate from the site's theme/language/contact logic. */
(() => {
  const pages = Array.from(document.querySelectorAll('#pages > .proj'));
  const cards = document.getElementById('cards');

  const showProjectFromHash = () => {
    const id = decodeURIComponent(window.location.hash.replace(/^#/, ''));
    const active = pages.find(page => page.id === id);

    pages.forEach(page => {
      const visible = page === active;
      page.classList.toggle('show', visible);
      page.setAttribute('aria-hidden', String(!visible));
    });

    if (cards) cards.hidden = Boolean(active);

    if (active) {
      window.requestAnimationFrame(() => active.scrollIntoView({ block: 'start', behavior: 'smooth' }));
    }
  };

  window.addEventListener('hashchange', showProjectFromHash);
  showProjectFromHash();

  document.querySelectorAll('#pages .gal').forEach(gallery => {
    const imageLink = gallery.querySelector('.map');
    const image = gallery.querySelector('.map img');
    const tabs = Array.from(gallery.querySelectorAll('.tabs button'));
    if (!imageLink || !image || !tabs.length) return;

    tabs.forEach(button => {
      button.addEventListener('click', () => {
        const source = button.dataset.src;
        if (!source) return;

        tabs.forEach(tab => tab.setAttribute('aria-pressed', String(tab === button)));
        image.src = source;
        imageLink.href = source;

        const label = button.querySelector('.lang-target')?.textContent?.trim() || 'Project visual';
        image.alt = label;
        imageLink.setAttribute('aria-label', `Open full-size ${label}`);
      });
    });
  });
})();
