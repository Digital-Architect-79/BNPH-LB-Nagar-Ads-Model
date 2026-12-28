/** The content security policy of a page: what the browser may load on it. Without tracking, nothing from another site. */
import { settings } from '../config/settings.ts';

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

/** Does this build carry the Google tag? Only when it was made with TRACKING=on and an ID is set. */
export const hasGoogleTag = (trackingBuild: boolean): boolean => trackingBuild && Boolean(settings.googleAds.id || settings.ga4Id);

export function contentPolicy({ googleTag, googleMap }: { googleTag: boolean; googleMap: boolean }): string {
  const google = googleTag ? googleHosts : [];
  const rules: Record<string, string[]> = {
    'default-src': ["'self'"],
    'script-src': ["'self'", ...google],
    'style-src': ["'self'"],
    'img-src': ["'self'", ...google],
    'font-src': ["'self'"],
    'connect-src': ["'self'", ...google],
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
