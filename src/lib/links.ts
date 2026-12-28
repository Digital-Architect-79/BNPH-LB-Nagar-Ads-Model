/** Links the pages are built with. Nothing here reaches the visitor's browser as code. */
import { mapsQuery, settings } from '../config/settings.ts';
import type { PageInfo } from '../data/pages.ts';
import { DEFAULT_SOURCE, enquiryMessage, whatsappUrl } from './lead.ts';
import { spaced, withCountryCode } from './phone.ts';

/** "95050 58886" */
export const phoneShort = spaced(settings.phone.slice(-10));
/** "+91 95050 58886" */
export const phoneFull = withCountryCode(settings.phone);
export const callHref = `tel:${settings.phone}`;

/** WhatsApp link with the page's code typed in. The page script swaps in the ad's own source code if there is one. */
export const whatsappHref = (page: PageInfo): string =>
  whatsappUrl(settings.whatsapp, enquiryMessage({ source: page.source ?? DEFAULT_SOURCE, ref: page.code }));

export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`;
export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(mapsQuery)}&output=embed`;
