/** The phone bar slides away while the form's button would be behind it, and while someone is typing. */
export function setUpStickyBar(): void {
  const bar = document.querySelector<HTMLElement>('[data-sticky-bar]');
  const form = document.getElementById('call-back');
  if (!bar || !form) return;

  const buttons = form.querySelectorAll('button');
  const covered = new Set<Element>();
  let typing = false;
  const update = () => bar.toggleAttribute('data-away', typing || covered.size > 0);

  let observer: IntersectionObserver | undefined;
  const watch = () => {
    observer?.disconnect();
    covered.clear();
    // Only the strip at the bottom of the screen that the bar takes up, with a little room above it.
    const strip = bar.offsetHeight + 8;
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) covered.add(entry.target);
          else covered.delete(entry.target);
        }
        update();
      },
      { rootMargin: `${Math.min(0, strip - innerHeight)}px 0px 0px 0px` },
    );
    buttons.forEach((button) => observer?.observe(button));
  };
  watch();
  addEventListener('resize', watch);

  form.addEventListener('focusin', (event) => {
    typing = event.target instanceof HTMLInputElement && event.target.type !== 'checkbox';
    update();
  });
  form.addEventListener('focusout', () => {
    typing = false;
    update();
  });
}
