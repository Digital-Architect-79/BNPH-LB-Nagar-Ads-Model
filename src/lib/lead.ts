/**
 * What a WhatsApp message says and which code it starts with. No page names and no list of codes in here:
 * this file is part of the script that every page loads.
 */

/** Every code we use looks like BLN-WEB, BLN-WEB-G … */
const CODE = /^BLN-[A-Z]{3}(?:-[A-Z])?$/;

export const DEFAULT_SOURCE = 'BLN-WEB';

export interface Visit {
  /** The code a page sets for itself, if it has one. */
  own?: string | undefined;
  /** The query part of the address, e.g. "?gclid=…". */
  search: string;
  /** The code kept from an earlier page of the same visit. */
  stored?: string | null | undefined;
}

/** The code for this visit: the page's own, then the ad click in the address, then the one kept earlier. */
export function sourceFor({ own, search, stored }: Visit): string {
  if (own && CODE.test(own)) return own;
  const query = new URLSearchParams(search);
  if (query.get('gclid') || query.get('gbraid') || query.get('wbraid')) return `${DEFAULT_SOURCE}-G`;
  if (query.get('fbclid')) return `${DEFAULT_SOURCE}-M`;
  if (stored && CODE.test(stored)) return stored;
  return DEFAULT_SOURCE;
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

/** What the "Chat on WhatsApp" buttons type. The privacy notice and the terms have no page code. */
export function enquiryMessage(visit: { source: string; ref?: string | undefined }): string {
  return [`${visit.source}: Enquiry from the website`, ...(visit.ref ? [`Ref: ${visit.ref}`] : [])].join('\n');
}

/** Without a number, WhatsApp opens with the text typed and asks who to send it to. */
export function whatsappUrl(number: string, text: string): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
