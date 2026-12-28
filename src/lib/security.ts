/** The content security policy of a page: what the browser may load on it. Without tracking, nothing from another site. */
import { settings } from '../config/settings.ts';

/** From developers.google.com/tag-platform/security/guides/csp: the parts for Analytics and for Google Ads. */
const tagManager = 'https://www.googletagmanager.com';
const googleScripts = [tagManager, 'https://www.googleadservices.com', 'https://www.google.com'];
const googleHits = [
  tagManager,
  'https://*.google-analytics.com',
  'https://*.google.com',
  'https://www.google.co.in',
  'https://*.g.doubleclick.net',
  'https://ad.doubleclick.net',
  'https://www.googleadservices.com',
  'https://pagead2.googlesyndication.com',
];

/** Does this build carry the Google tag? Only when it was made with TRACKING=on and the IDs are set. */
export const hasGoogleTag = (trackingBuild: boolean): boolean => trackingBuild && Boolean(settings.googleAds.id && settings.ga4Id);

export function contentPolicy({ googleTag, googleMap }: { googleTag: boolean; googleMap: boolean }): string {
  const hits = googleTag ? googleHits : [];
  const frames = [...(googleTag ? [tagManager] : []), ...(googleMap ? ['https://www.google.com'] : [])];
  const rules: Record<string, string[]> = {
    'default-src': ["'self'"],
    'script-src': ["'self'", ...(googleTag ? googleScripts : [])],
    'style-src': ["'self'"],
    'img-src': ["'self'", ...hits],
    'font-src': ["'self'"],
    'connect-src': ["'self'", ...hits],
    'frame-src': frames.length ? frames : ["'none'"],
    // Without JavaScript the form goes to wa.me, which passes it on to api.whatsapp.com.
    'form-action': ["'self'", 'https://wa.me', 'https://api.whatsapp.com'],
    'object-src': ["'none'"],
    'base-uri': ["'none'"],
  };
  return Object.entries(rules)
    .map(([name, values]) => `${name} ${values.join(' ')}`)
    .join('; ');
}
