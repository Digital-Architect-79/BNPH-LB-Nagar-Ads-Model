/**
 * The content security policy of a page: what the browser may load on it.
 * Pages under /care/ get no exceptions, so even a script added by mistake could not reach Google or Meta from there.
 */
import { settings } from '../config/settings.ts';
import type { PageInfo } from '../data/pages.ts';

const googleHosts = [
  'https://www.googletagmanager.com',
  'https://*.google-analytics.com',
  'https://*.analytics.google.com',
  'https://www.google.com',
  'https://www.google.co.in',
  'https://googleads.g.doubleclick.net',
  'https://www.googleadservices.com',
  'https://pagead2.googlesyndication.com',
];

export interface Trackers {
  google: boolean;
  meta: boolean;
}

/** Which trackers a page carries. None in a build without TRACKING=on, and never under /care/. */
export function trackersOn(page: PageInfo, trackingBuild: boolean): Trackers {
  const allowed = trackingBuild && page.area !== 'care';
  return {
    google: allowed && Boolean(settings.googleAds.id || settings.ga4Id),
    meta: allowed && Boolean(settings.metaPixelId),
  };
}

export function contentPolicy({ trackers, googleMap }: { trackers: Trackers; googleMap: boolean }): string {
  const google = trackers.google ? googleHosts : [];
  const meta = trackers.meta ? ['https://www.facebook.com'] : [];
  const rules: Record<string, string[]> = {
    'default-src': ["'self'"],
    'script-src': ["'self'", ...google],
    'style-src': ["'self'"],
    'img-src': ["'self'", ...google, ...meta],
    'font-src': ["'self'"],
    'connect-src': ["'self'", ...google, ...meta],
    'frame-src': googleMap ? ['https://www.google.com'] : ["'none'"],
    // Without JavaScript the form goes to wa.me, which passes it on to api.whatsapp.com.
    'form-action': ["'self'", 'https://wa.me', 'https://api.whatsapp.com'],
    'object-src': ["'none'"],
    'base-uri': ["'none'"],
  };
  return Object.entries(rules)
    .map(([name, values]) => `${name} ${values.join(' ')}`)
    .join('; ');
}
