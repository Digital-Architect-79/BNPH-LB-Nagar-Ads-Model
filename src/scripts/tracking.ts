/**
 * The Google tag: Google Ads conversions and Analytics, as in "bharosa-lb-nagar-tracking-setup.pdf" (28 Dec 2026).
 * src/scripts/site.ts loads this file only on the hospital's own address.
 * Google never gets a name, a number or form text: this file knows only which action happened.
 */
import { onAction, type ActionKind } from './actions';

export interface TrackingIds {
  /** The only address the tag runs on. */
  host: string;
  /** Google Ads: AW-… and its conversion labels. */
  ads: string;
  labels: Partial<Record<ActionKind, string>>;
  /** Google Analytics: G-… */
  ga4: string;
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

/** Names of the events in Analytics: whatsapp_click, callback_form, call_click_58886. */
const eventName = (kind: ActionKind) => (kind === 'form' ? 'callback_form' : kind === 'whatsapp' ? 'whatsapp_click' : kind.replace('call_', 'call_click_'));

export function startTracking({ ads, labels, ga4 }: TrackingIds): void {
  // Not later: the tag has to see the ad's code in the address before the visitor moves on to another page.
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${ads}`;
  document.head.append(script);

  // No remarketing, no ad personalisation, no enhanced conversions. The setup document has these switches on the two
  // accounts only. Measured on 28 Dec 2026: unless "set" comes first of all, Google still gets a remarketing request.
  gtag('set', { allow_google_signals: false, allow_ad_personalization_signals: false });
  gtag('js', new Date());
  gtag('config', ads, { allow_enhanced_conversions: false, allow_ad_personalization_signals: false });
  gtag('config', ga4, { allow_google_signals: false, allow_ad_personalization_signals: false });

  onAction((kind) => {
    const label = labels[kind];
    if (!label) return;
    gtag('event', 'conversion', { send_to: `${ads}/${label}` });
    gtag('event', eventName(kind), { send_to: ga4 });
  });
}
