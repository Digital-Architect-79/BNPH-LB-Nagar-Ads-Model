/** Links the pages are built with. Nothing here reaches the visitor's browser as code. */
import { mapsQuery, settings } from '../config/settings.ts';
import { leadOf, type PageInfo } from '../data/pages.ts';
import { enquiryMessage, whatsappUrl } from './lead.ts';
import { spaced, withCountryCode } from './phone.ts';

/** "95050 58886" */
export const phoneShort = spaced(settings.phone.slice(-10));
/** "+91 95050 58886" */
export const phoneFull = withCountryCode(settings.phone);
export const callHref = `tel:${settings.phone}`;
/** Without a number there is no WhatsApp button anywhere, and the texts beside them don't mention it (question 1). */
export const hasWhatsApp = Boolean(settings.whatsapp);

/** What makes a link a WhatsApp button: the page's own code and message and, for a doctor, the doctor's name. */
export const whatsappLink = (page: PageInfo, doctor = page.doctor) => ({
  href: whatsappUrl(settings.whatsapp, enquiryMessage({ ...leadOf(page), doctor })),
  target: '_blank',
  rel: 'noopener',
  'data-action': 'whatsapp',
  'data-doctor': doctor,
});

export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`;
export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(mapsQuery)}&output=embed`;
