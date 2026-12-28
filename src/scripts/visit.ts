/** Works out the lead source code of this visit and puts it into every WhatsApp link. */
import { DEFAULT_SOURCE, enquiryMessage, sourceFor, whatsappUrl } from '../lib/lead';

const KEY = 'bln-source';
const page = document.body.dataset;

/** Private windows and blocked cookies can make storage throw. The site works without it. */
function stored(): string | null {
  try {
    return sessionStorage.getItem(KEY);
  } catch {
    return null;
  }
}
function store(code: string): void {
  try {
    sessionStorage.setItem(KEY, code);
  } catch {
    /* The code then lasts for this page only. */
  }
}

export const source = sourceFor({ own: page.source, search: location.search, stored: stored() });
export const pageCode = page.ref ?? '';
export const whatsappNumber = page.whatsapp ?? '';

export function labelWhatsAppLinks(): void {
  if (source !== DEFAULT_SOURCE) store(source);
  const url = whatsappUrl(whatsappNumber, enquiryMessage({ source, ref: pageCode }));
  for (const link of document.querySelectorAll<HTMLAnchorElement>('a[data-action="whatsapp"]')) link.href = url;
}
