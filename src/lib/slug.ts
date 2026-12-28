/** "Find us in LB Nagar" → "find-us-in-lb-nagar", for heading ids. */
export const slug = (text: string): string =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
