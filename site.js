(() => {
  const menu = document.querySelector('#site-menu');
  const toggle = document.querySelector('.menu-toggle');
  const Collapse = window.bootstrap?.Collapse;

  if (Collapse) {
    menu.classList.add('collapse');
    const navigation = Collapse.getOrCreateInstance(menu, { toggle: false });
    toggle.hidden = false;

    let pendingSection;

    menu.addEventListener('click', (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (!link || toggle.offsetWidth === 0 || event.defaultPrevented ||
          event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      pendingSection = link.hash;
      navigation.hide();
    });

    menu.addEventListener('shown.bs.collapse', () => {
      if (pendingSection) navigation.hide();
    });

    menu.addEventListener('hidden.bs.collapse', () => {
      if (!pendingSection) return;
      const hash = pendingSection;
      pendingSection = undefined;
      const destination = document.getElementById(hash.slice(1));
      destination.focus({ preventScroll: true });
      if (location.hash === hash) destination.scrollIntoView();
      else location.hash = hash;
    });

    document.querySelector('.header').addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && toggle.offsetWidth && menu.classList.contains('show')) {
        navigation.hide();
        toggle.focus();
      }
    });
  }

  if (!('IntersectionObserver' in window) || !matchMedia('(prefers-reduced-motion: no-preference)').matches) return;

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.14 });

  document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element));
})();
