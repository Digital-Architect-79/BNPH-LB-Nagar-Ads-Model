/** /visit/: a tap on the drawn map loads Google's map in its place. Before that, nothing comes from Google. */
export function setUpMap(): void {
  const link = document.querySelector<HTMLAnchorElement>('a[data-map-embed]');
  link?.addEventListener('click', (event) => {
    event.preventDefault();
    const map = document.createElement('iframe');
    map.src = link.dataset.mapEmbed ?? '';
    map.title = 'Google map of Bharosa Neuro Psychiatry Hospital, LB Nagar';
    map.className = 'absolute inset-0 size-full';
    map.allowFullscreen = true;
    link.closest('[data-map]')?.replaceChildren(map);
    map.focus();
  });
}
