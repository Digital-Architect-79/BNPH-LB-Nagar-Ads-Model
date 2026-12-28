/**
 * The Google tag: Google Ads conversions and Analytics. Only a build made with TRACKING=on contains this file.
 * Google never gets a name, a number or form text: this file knows only which of the three actions happened.
 */
import { onAction, type ActionKind } from './actions';

export interface TrackingIds {
  /** Google Ads: AW-… and its conversion labels. */
  ads?: string;
  labels?: Record<ActionKind, string>;
  /** Google Analytics: G-… */
  ga4?: string;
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

export function startTracking({ ads, labels, ga4 }: TrackingIds): void {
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
