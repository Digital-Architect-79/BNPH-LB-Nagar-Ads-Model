/**
 * WhatsApp codes, word for word from "bharosa-lb-nagar-ads-and-whatsapp-codes.pdf" (28 Dec 2026).
 * The code opens every message, so the front desk sees the branch (BLN) and the service it is about.
 * A page always uses its own code, even for a visitor who came through another ad. src/data/pages.ts says which one.
 */
export interface Lead {
  code: string;
  /** What the person finds typed after the code. */
  text: string;
}

export const leads = {
  consultation: { code: 'BLN-CONS-G', text: "Hi, I'd like to book a consultation at Bharosa Hospital, LB Nagar." },
  psychiatry: { code: 'BLN-PSY-G', text: "Hi, I'd like to ask about psychiatry care at Bharosa Hospital, LB Nagar." },
  child: { code: 'BLN-CHILD-G', text: "Hi, I'd like to book a visit for my child at Bharosa Hospital, LB Nagar." },
  older: { code: 'BLN-ELDER-G', text: "Hi, I'd like to book a visit for an older family member at Bharosa Hospital, LB Nagar." },
  // BLN-ACUTE-G is kept for later: its ad opens /inpatient-care/ too, and a page has one code.
  inpatient: { code: 'BLN-IPD-G', text: "Hi, I'd like to ask about inpatient care at Bharosa Hospital, LB Nagar." },
  emergency: { code: 'BLN-EMR-G', text: 'Hi, I need urgent help from Bharosa Hospital, LB Nagar.' },
  counselling: { code: 'BLN-COUN-G', text: "Hi, I'd like to book counselling at Bharosa Hospital, LB Nagar." },
  dayCare: { code: 'BLN-DAY-G', text: "Hi, I'd like to ask about day care at Bharosa Hospital, LB Nagar." },
  /** Home, /doctors/ and /visit/, and every page the PDF does not name. */
  general: { code: 'BLN-WEB-G', text: "Hi, I'd like to know more about Bharosa Hospital, LB Nagar." },
} as const satisfies Record<string, Lead>;
