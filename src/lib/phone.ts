/** Phone helpers shared by the pages, the form script and the tests. */

/**
 * An Indian mobile number as ten digits, or null.
 * Accepts spaces, hyphens, +91 (also 91 or 0091) and a leading 0; the ten digits must start with 6, 7, 8 or 9.
 */
export function normaliseMobile(input: string): string | null {
  // \p{Cf}: the invisible marks that come along when a number is copied from a contact list.
  const bare = input.replace(/[\s\p{Cf}().-]/gu, '');
  const match = /^(?:(?:\+|00)?91)?0?([6-9]\d{9})$/.exec(bare);
  return match?.[1] ?? null;
}

/** 9876543210 → "98765 43210". */
export function spaced(tenDigits: string): string {
  return `${tenDigits.slice(0, 5)} ${tenDigits.slice(5)}`;
}

/** "+919505058886" → "+91 95050 58886". */
export function withCountryCode(phone: string): string {
  return `+91 ${spaced(phone.replace(/^\+?91/, ''))}`;
}
