(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const menu = document.querySelector('#primary-menu');

  if (menuButton && menu) {
    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
      menu.dataset.open = String(!isOpen);
    });

    menu.addEventListener('click', (event) => {
      if (event.target.closest('a') && window.matchMedia('(max-width: 680px)').matches) {
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Open navigation menu');
        menu.dataset.open = 'false';
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Open navigation menu');
        menu.dataset.open = 'false';
        menuButton.focus();
      }
    });
  }

  const filterButtons = [...document.querySelectorAll('[data-filter]')];
  const productCards = [...document.querySelectorAll('.product-card[data-category]')];
  const resultStatus = document.querySelector('.filter-status');
  const emptyState = document.querySelector('.no-results');

  if (filterButtons.length && productCards.length) {
    filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const selected = button.dataset.filter;
        let visibleCount = 0;

        filterButtons.forEach((item) => {
          const isActive = item === button;
          item.classList.toggle('is-active', isActive);
          item.setAttribute('aria-pressed', String(isActive));
        });

        productCards.forEach((card) => {
          const isVisible = selected === 'all' || card.dataset.category === selected;
          card.hidden = !isVisible;
          if (isVisible) visibleCount += 1;
        });

        if (resultStatus) {
          resultStatus.textContent = `Showing ${visibleCount} example ${visibleCount === 1 ? 'item' : 'items'}`;
        }
        if (emptyState) emptyState.hidden = visibleCount > 0;
      });
    });
  }
})();
