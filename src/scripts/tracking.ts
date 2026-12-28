/**
 * Google tag and Meta pixel. Only a build made with TRACKING=on contains this file, and pages under /care/ never load it.
 * Neither ever gets a name, a number or form text: this file knows only which of the three actions happened.
 */
import { onAction, type ActionKind } from './actions';

export interface TrackingIds {
  /** Google Ads: AW-… and its conversion labels. */
  ads?: string;
  labels?: Record<ActionKind, string>;
  /** Google Analytics: G-… */
  ga4?: string;
  /** Meta pixel. */
  pixel?: string;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

/** Google's tag reads the `arguments` object itself, so this can't pass on an array. */
function gtag(..._: unknown[]): void {
  (window.dataLayer ??= []).push(arguments);
}

function startGoogle({ ads, labels, ga4 }: TrackingIds): void {
  // No remarketing, no ad personalisation, no enhanced conversions.
  gtag('consent', 'default', { ad_personalization: 'denied' });
  gtag('js', new Date());
  gtag('set', { allow_google_signals: false, allow_ad_personalization_signals: false });
  if (ads) gtag('config', ads, { allow_enhanced_conversions: false });
  if (ga4) gtag('config', ga4);

  onAction((kind) => {
    const label = labels?.[kind];
    if (ads && label) gtag('event', 'conversion', { send_to: `${ads}/${label}`, transport_type: 'beacon' });
    if (ga4) gtag('event', { call: 'call_tap', whatsapp: 'whatsapp_tap', form: 'call_back_form' }[kind], { send_to: ga4, transport_type: 'beacon' });
  });

  // Google's script is large. It waits until the page has loaded and the browser has nothing better to do.
  const load = () => {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${ads || ga4}`;
    document.head.append(script);
  };
  const whenIdle = () => ('requestIdleCallback' in window ? requestIdleCallback(load, { timeout: 3000 }) : setTimeout(load, 1000));
  if (document.readyState === 'complete') whenIdle();
  else addEventListener('load', whenIdle, { once: true });
}

/** The ad click that brought this visit, in the form Meta's own script keeps it. Lets Meta match the event to the ad. */
function metaClick(): string {
  const KEY = 'bln-fbc';
  const clicked = new URLSearchParams(location.search).get('fbclid');
  try {
    if (clicked) sessionStorage.setItem(KEY, `fb.1.${Date.now()}.${clicked}`);
    return sessionStorage.getItem(KEY) ?? '';
  } catch {
    return clicked ? `fb.1.${Date.now()}.${clicked}` : '';
  }
}

/**
 * Meta's own script would also send every page's address, title and button texts. A single request per event does not:
 * it carries the pixel, the event name, this site's domain and the ad click, and no page address.
 */
function startMeta(pixel: string): void {
  const fbc = metaClick();
  onAction((kind) => {
    const query = new URLSearchParams({ id: pixel, ev: kind === 'form' ? 'Lead' : 'Contact', dl: `${location.origin}/`, noscript: '1' });
    if (fbc) query.set('fbc', fbc);
    void fetch(`https://www.facebook.com/tr?${query}`, {
      mode: 'no-cors',
      credentials: 'include',
      keepalive: true,
      referrerPolicy: 'no-referrer',
    }).catch(() => {
      /* Blocked by the browser or offline: the visitor's call or message matters more. */
    });
  });
}

export function startTracking(ids: TrackingIds): void {
  if (ids.ads || ids.ga4) startGoogle(ids);
  if (ids.pixel) startMeta(ids.pixel);
}
