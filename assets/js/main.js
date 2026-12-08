(() => {
  const button = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#site-nav');
  if (!button || !nav) return;

  const mobile = window.matchMedia('(max-width: 799px)');
  const setOpen = (open) => {
    button.setAttribute('aria-expanded', String(open));
    nav.hidden = mobile.matches && !open;
  };
  const sync = () => {
    button.hidden = !mobile.matches;
    setOpen(false);
  };

  sync();
  mobile.addEventListener('change', sync);
  button.addEventListener('click', () => {
    setOpen(button.getAttribute('aria-expanded') !== 'true');
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      button.focus();
    }
  });
  nav.addEventListener('click', (event) => {
    const link = event.target.closest('a[href]');
    if (!link || !mobile.matches) return;
    const target = new URL(link.href, window.location.href);
    if (target.pathname === window.location.pathname && target.hash) {
      const section = document.getElementById(target.hash.slice(1));
      if (section) {
        section.tabIndex = -1;
        section.focus({ preventScroll: true });
      }
    }
    setOpen(false);
  });
})();
