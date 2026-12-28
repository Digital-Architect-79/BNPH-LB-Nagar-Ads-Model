/** What a WhatsApp message says. This file is part of the script that every page loads. */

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

/** The call-back form. It starts with the page's WhatsApp code, like the buttons. */
export function callbackMessage(lead: { code: string; name: string; mobile: string; ref: string }): string {
  return [
    `${lead.code}: Call-back request from the website`,
    `Name: ${lead.name}`,
    `Mobile: ${lead.mobile}`,
    'Please call me back.',
    `Ref: ${lead.ref}`,
  ].join('\n');
}

/** What the WhatsApp buttons type. On a doctor's card and profile a second line names the doctor. */
export function enquiryMessage({ code, text, doctor }: { code: string; text: string; doctor?: string | undefined }): string {
  return `${code}: ${text}${doctor ? `\nDoctor: ${doctor}` : ''}`;
}

/** Without a number, WhatsApp opens with the text typed and asks who to send it to. */
export function whatsappUrl(number: string, text: string): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
