(()=> {
  const menus = [...document.querySelectorAll('details.game-menu')];
  const button = document.querySelector('.menu-toggle');
  const nav = document.getElementById('primary-nav');
  const desktop = matchMedia('(min-width:1024px)');
  function closeMenus() { menus.forEach(menu => menu.open = false); }
  document.addEventListener('click', event => {
    menus.forEach(menu => {
      if (!menu.contains(event.target) || event.target.closest('a[href]')) menu.open = false;
    });
  });
  document.addEventListener('focusin', event => {
    menus.forEach(menu => { if (!menu.contains(event.target)) menu.open = false; });
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const openMenu = menus.find(menu => menu.open);
    if (openMenu) {
      event.preventDefault();
      closeMenus();
      openMenu.querySelector('summary')?.focus();
    } else if (button && nav && !desktop.matches && button.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      button.focus();
    }
  });
  function setOpen(open) {
    button.setAttribute('aria-expanded', String(open));
    nav.hidden = !desktop.matches && !open;
    if (!open) closeMenus();
  }
  if (!button || !nav) return;
  function sync() { button.hidden = desktop.matches; setOpen(false); }
  button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));
  desktop.addEventListener('change', sync);
  sync();
})();

/* Reveal homepage sections once, without hiding content when JS is unavailable. */
(()=> {
  if (!document.querySelector('.hero') || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('home-section-arrive');
      observer.unobserve(entry.target);
    }
  }, {threshold: 0.08});
  document.querySelectorAll('main > .hero ~ .section').forEach(section => observer.observe(section));
})();
