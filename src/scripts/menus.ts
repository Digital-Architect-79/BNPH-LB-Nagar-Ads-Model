/** The header menus are <details>. This adds Escape, taps outside, and a page that can't be reached behind the phone menu. */
export function setUpMenus(): void {
  const menus = [...document.querySelectorAll<HTMLDetailsElement>('details[data-menu]')];
  const behind = document.querySelectorAll<HTMLElement>('main, footer, [data-sticky-bar]');
  const closeAll = () => menus.forEach((menu) => (menu.open = false));

  for (const menu of menus) {
    menu.addEventListener('toggle', () => {
      if ('mobileMenu' in menu.dataset) behind.forEach((part) => (part.inert = menu.open));
    });
    // Tabbing out of the desktop menu closes it.
    menu.addEventListener('focusout', (event) => {
      const next = event.relatedTarget;
      if (next instanceof Node && !menu.contains(next)) menu.open = false;
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    const open = menus.find((menu) => menu.open);
    if (!open) return;
    open.open = false;
    open.querySelector('summary')?.focus();
  });
  document.addEventListener('click', (event) => {
    for (const menu of menus) {
      if (menu.open && event.target instanceof Node && !menu.contains(event.target)) menu.open = false;
    }
  });
  // The phone menu has no place on a wide screen, and "Back" should not return to an open menu.
  matchMedia('(min-width: 1024px)').addEventListener('change', closeAll);
  addEventListener('pagehide', closeAll);
}
