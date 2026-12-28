/** Runs on every page. */
import { DEFAULT_SOURCE } from '../lib/lead';
import { watchTaps } from './actions';
import { setUpCallbackForm } from './callback-form';
import { setUpMap } from './map';
import { setUpMenus } from './menus';
import { setUpStickyBar } from './sticky-bar';
import { labelWhatsAppLinks, source } from './visit';

labelWhatsAppLinks();
watchTaps();
setUpMenus();
setUpCallbackForm();
setUpStickyBar();
setUpMap();

// In a build without tracking this block, and the file it loads, do not exist.
// A visit that came through a page with its own code is not tracked on the other pages either.
if (__TRACKING__) {
  const ids = document.getElementById('tracking')?.textContent;
  if (ids && source.startsWith(DEFAULT_SOURCE)) void import('./tracking').then(({ startTracking }) => startTracking(JSON.parse(ids)));
}
