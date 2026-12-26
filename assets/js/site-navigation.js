(() => {
  const root = document.documentElement;
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  const preferenceKey = 'wael-theme';
  let preference;

  try {
    preference = localStorage.getItem(preferenceKey);
  } catch {
    // A theme can still be selected when storage is unavailable.
  }

  const selectedTheme = () => {
    if (preference === 'light' || preference === 'dark') return preference;
    return systemTheme.matches ? 'dark' : 'light';
  };

  root.dataset.theme = selectedTheme();

  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('.theme-toggle');
    const updateTheme = () => {
      const theme = selectedTheme();
      root.dataset.theme = theme;
      toggle.setAttribute('aria-checked', String(theme === 'dark'));
    };

    updateTheme();
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      preference = selectedTheme() === 'dark' ? 'light' : 'dark';
      updateTheme();
      try {
        localStorage.setItem(preferenceKey, preference);
      } catch {
        // Keep the selection for the current page.
      }
    });
    systemTheme.addEventListener('change', updateTheme);

    const nav = document.getElementById('navigation');
    const moreSummary = nav.querySelector('.nav-more summary');
    const navItem = target => {
      if (target?.closest('.nav-more')) return moreSummary;
      const link = target?.closest('a');
      return link?.parentElement === nav ? link : null;
    };
    const currentItem = navItem(nav.querySelector('[aria-current="page"]'));
    let hoveredItem;
    let focusedItem;

    const updateHighlight = () => {
      const item = hoveredItem || focusedItem || currentItem;
      if (!item || !nav.clientWidth) {
        nav.classList.remove('has-highlight');
        return;
      }

      const bounds = nav.getBoundingClientRect();
      const itemBounds = item.getBoundingClientRect();
      const padding = 7;
      nav.style.setProperty('--highlight-x', `${itemBounds.left - bounds.left - padding}px`);
      nav.style.setProperty('--highlight-y', `${itemBounds.top - bounds.top}px`);
      nav.style.setProperty('--highlight-width', `${itemBounds.width + 2 * padding}px`);
      nav.style.setProperty('--highlight-height', `${itemBounds.height}px`);
      nav.classList.add('has-highlight');
    };

    nav.addEventListener('pointerover', event => {
      if (event.pointerType === 'touch') return;
      const item = navItem(event.target);
      if (!item) return;
      hoveredItem = item;
      updateHighlight();
    });
    nav.addEventListener('pointerleave', () => {
      hoveredItem = null;
      updateHighlight();
    });
    nav.addEventListener('focusin', event => {
      focusedItem = event.target.matches(':focus-visible') ? navItem(event.target) : null;
      updateHighlight();
    });
    nav.addEventListener('focusout', () => {
      focusedItem = null;
      updateHighlight();
    });
    new ResizeObserver(updateHighlight).observe(nav);
    updateHighlight();
  });
})();
