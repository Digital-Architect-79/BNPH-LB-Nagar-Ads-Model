/** What a WhatsApp message says and which code it starts with. This file is part of the script that every page loads. */

export const DEFAULT_SOURCE = 'BLN-WEB';
/** For a visit that came from a Google ad. */
export const GOOGLE_SOURCE = 'BLN-WEB-G';

/**
 * The code for this visit.
 * @param search the query part of the address, e.g. "?gclid=…"
 * @param stored the code kept from an earlier page of the same visit
 */
export function sourceFor(search: string, stored?: string | null): string {
  const query = new URLSearchParams(search);
  const adClick = query.get('gclid') || query.get('gbraid') || query.get('wbraid');
  return adClick || stored === GOOGLE_SOURCE ? GOOGLE_SOURCE : DEFAULT_SOURCE;
}

/**
 * One line of text: no line breaks, no text-direction marks, single spaces, 80 characters at most.
 * The joiners that Telugu and Hindi names use (U+200C and U+200D) stay.
 */
export function cleanName(input: string): string {
  const line = input
    .replace(/[\u200b\u200e\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]/g, '')
    .replace(/[\p{Cc}\s]+/gu, ' ')
    .trim();
  return [...line].slice(0, 80).join('').trim();
}

export function callbackMessage(lead: { source: string; name: string; mobile: string; ref: string }): string {
  return [
    `${lead.source}: Call-back request from the website`,
    `Name: ${lead.name}`,
    `Mobile: ${lead.mobile}`,
    'Please call me back.',
    `Ref: ${lead.ref}`,
  ].join('\n');
}

/**
 * What the WhatsApp buttons type. The privacy notice and the terms have no page code.
 * On a doctor's card and profile the message also names the doctor.
 */
export function enquiryMessage(visit: { source: string; ref?: string | undefined; doctor?: string | undefined }): string {
  return [
    `${visit.source}: Enquiry from the website`,
    ...(visit.doctor ? [`Doctor: ${visit.doctor}`] : []),
    ...(visit.ref ? [`Ref: ${visit.ref}`] : []),
  ].join('\n');
}

/** Without a number, WhatsApp opens with the text typed and asks who to send it to. */
export function whatsappUrl(number: string, text: string): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
