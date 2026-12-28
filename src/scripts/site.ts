/** Runs on every page. */
import { watchTaps } from './actions';
import { setUpCallbackForm } from './callback-form';
import { setUpMap } from './map';
import { setUpMenus } from './menus';
import { setUpStickyBar } from './sticky-bar';
import { labelWhatsAppLinks } from './visit';

labelWhatsAppLinks();
watchTaps();
setUpMenus();
setUpCallbackForm();
setUpStickyBar();
setUpMap();

// In a build without tracking this block, and the file it loads, do not exist.
if (__TRACKING__) {
  const ids = document.getElementById('tracking')?.textContent;
  if (ids) void import('./tracking').then(({ startTracking }) => startTracking(JSON.parse(ids)));
}
