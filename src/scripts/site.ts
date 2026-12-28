/** Runs on every page. */
import { watchTaps } from './actions';
import { setUpCallbackForm } from './callback-form';
import { setUpMap } from './map';
import { setUpMenus } from './menus';
import { setUpStickyBar } from './sticky-bar';
import type { TrackingIds } from './tracking';
import { labelWhatsAppLinks } from './visit';

labelWhatsAppLinks();
watchTaps();
setUpMenus();
setUpCallbackForm();
setUpStickyBar();
setUpMap();

// In a build without tracking this block, and the file it loads, do not exist.
// With it, the Google tag still runs on the hospital's own address only: not on a preview, not on this computer.
if (__TRACKING__) {
  const ids: TrackingIds = JSON.parse(document.getElementById('tracking')?.textContent ?? '{}');
  if (location.hostname === ids.host) void import('./tracking').then(({ startTracking }) => startTracking(ids));
}
