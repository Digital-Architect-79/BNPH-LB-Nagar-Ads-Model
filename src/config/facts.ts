/**
 * Facts the hospital has to give or confirm.
 *
 * `missing`: the design shows these in [brackets]. '' keeps the line off the page and blocks the launch.
 * `unconfirmed`: these are on the page now, in the brief's words. Each needs a yes: set `confirmed: true` when it comes.
 * `approvals`: wording that was drafted, and who has to approve it.
 * `questions` and `chores`: the open questions of CLAUDE.md section 6, and what has to be done outside this code.
 *
 * `pnpm check:launch` prints everything that is still open.
 */
export const missing = {
  /** Registered address, exactly as in the Google verification (question 3). */
  registeredAddress: '',
  /** Clinical Establishment registration number (question 3). */
  clinicalRegNo: '',
  /** GSTIN (question 3). */
  gstin: '',
  /** NABH certificate number (question 12). */
  nabhCertificate: '',
  /** Full name of the Times of India health award 2026. */
  timesAwardName: '',
  /** Grievance Officer named in the privacy notice. */
  grievanceOfficerName: '',
  grievanceOfficerEmail: '',
  /** Date shown as "Last updated" on the privacy notice and the terms, e.g. "15 January 2027". */
  legalUpdated: '',
  /** Privacy section 11: how many days after closing a call-back request is deleted. The design suggests 90. */
  callbackRetentionDays: '',
  /** Ages seen on /child-and-teen/. The design suggests "5 to 17". */
  childAges: '',
  /** Length of a first visit on /psychiatry-services/. The design suggests "About 45 minutes". */
  firstVisitLength: '',
  /** Parking and family visiting hours on /visit/. */
  parking: '',
  visitingHours: '',
} as const satisfies Record<string, string>;

/** Missing facts that the site can go live without: their line simply stays off the page. */
export const optional: readonly (keyof typeof missing)[] = [
  'nabhCertificate',
  'timesAwardName',
  'childAges',
  'firstVisitLength',
  'parking',
  'visitingHours',
];

export interface Claim {
  /** What the site says. */
  claim: string;
  /** Where it shows. */
  where: string;
  confirmed: boolean;
}

export const unconfirmed: readonly Claim[] = [
  { claim: 'In LB Nagar since 2018', where: 'Home, About', confirmed: false },
  { claim: 'NABH Entry Level Pre-Accredited (question 12)', where: 'Home', confirmed: false },
  { claim: 'Times of India health award 2026', where: 'Home', confirmed: false },
  { claim: 'OPD 9 AM to 9 PM, Monday to Saturday', where: 'Every page', confirmed: false },
  { claim: 'Day care 10 AM to 4 PM, Monday to Saturday', where: 'Every page', confirmed: false },
  { claim: 'Call back "usually within 2 hours"', where: 'Form, /consultation/', confirmed: false },
  { claim: 'Dr. B. Nikitha Reddy: 6+ years, MD from IMH Visakhapatnam, portrait (question 11)', where: 'Home, /doctors/, profile', confirmed: false },
  { claim: 'Dr. A. Uday Kiran: 10+ years', where: 'Home, /doctors/, profile, About', confirmed: false },
  { claim: 'English, Telugu and Hindi at LB Nagar', where: 'Most pages', confirmed: false },
  { claim: 'A team on site day and night', where: 'Home, /psychiatry-services/, /emergency/', confirmed: false },
  { claim: 'Which therapies run at LB Nagar', where: '/counselling/, /child-and-teen/, /day-care/', confirmed: false },
  { claim: 'Email contact@bharosahospitals.com', where: 'Footer, /visit/, privacy, terms', confirmed: false },
];

export interface Approval {
  wording: string;
  who: string;
  approved: boolean;
}

export const approvals: readonly Approval[] = [
  { wording: 'FAQ answers on the service pages', who: 'Dr. A. Uday Kiran', approved: false },
  { wording: 'The lists of signs and the therapy descriptions', who: 'Dr. A. Uday Kiran', approved: false },
  { wording: '"What the first visit covers" and "Support for carers" on /older-adults/', who: 'Dr. A. Uday Kiran', approved: false },
  { wording: 'All text on the /care/ pages', who: 'Dr. A. Uday Kiran', approved: false },
  { wording: 'The privacy notice as designed, and that it may name Wanexa (section 7)', who: 'Bharosa and legal', approved: false },
  {
    wording:
      'Added to the privacy notice while building: "Some pages do not use this tag." (sections 3 to 5), "and keeps a cookie that remembers the ad you came from" (3), "It uses cookies to tell one visit from another." (4)',
    who: 'Bharosa and legal',
    approved: false,
  },
  { wording: 'The terms of use, sections 6 and 9 above all', who: 'Bharosa and legal', approved: false },
  { wording: 'Added while building: WhatsApp buttons type "<code>: Enquiry from the website"', who: 'Arjun', approved: false },
  { wording: 'Added while building: "Show the map here" on the map of /visit/', who: 'Arjun', approved: false },
  { wording: 'The lead source codes (BLN-…)', who: 'Whoever sorts leads in Wanexa', approved: false },
];

export interface Question {
  /** Number in CLAUDE.md, section 6. */
  id: number;
  question: string;
  /** What the site does until there is an answer. */
  now: string;
  answered: boolean;
}

export const questions: readonly Question[] = [
  { id: 1, question: 'Which WhatsApp number gets the leads: 95050 58886 or 63049 39820?', now: 'WhatsApp opens without a contact', answered: false },
  { id: 2, question: 'Which domain?', now: 'Preview address only', answered: false },
  { id: 3, question: 'Registered address, Clinical Establishment Reg. No. and GSTIN, exactly as in the Google verification?', now: 'Hidden', answered: false },
  { id: 4, question: 'Dr. Priyanka and Dr. Madhu Vamsi Ganduri: on the site or not? And Dr. Raj Kumar?', now: 'Two pages that nothing links to, no Dr. Raj Kumar', answered: false },
  { id: 5, question: 'Meta pixel on /care/: strip the address, use neutral addresses, or leave it off?', now: 'Off', answered: false },
  { id: 6, question: 'Should /care/ have the Google Ads tag, when it gets no Google traffic?', now: 'Off', answered: false },
  { id: 7, question: 'Should /care/ move to its own subdomain, so that Google never meets it?', now: 'Same site', answered: false },
  { id: 8, question: 'Will Meta retarget these visitors?', now: 'The privacy notice says no', answered: false },
  { id: 9, question: '"Severe alcohol withdrawal" as a reason to come: on which pages?', now: 'On /care/alcohol/ only', answered: false },
  { id: 10, question: 'A line about ECT on /inpatient-care/?', now: 'Hidden', answered: false },
  { id: 11, question: 'Dr. B. Nikitha Reddy: years of experience, college, and is the portrait a real photo?', now: "The brief's facts and the current portrait", answered: false },
  { id: 12, question: 'NABH: "Entry Level Pre-Accredited" or "accredited"? Certificate number?', now: "The brief's wording, no number", answered: false },
  { id: 13, question: 'Is there a real video of the building?', now: 'Section hidden', answered: false },
];

export interface Chore {
  chore: string;
  done: boolean;
}

/** Things no check can see. */
export const chores: readonly Chore[] = [
  { chore: 'Test the form on a real Android phone (Chrome) and a real iPhone (Safari), also with pop-ups blocked', done: false },
  { chore: 'Google Ads account: automatic enhanced conversions off, and no GA4 events imported as a second set of conversions', done: false },
  { chore: 'GA4 property: "Enhanced measurement" and Google signals off, because it records the addresses of links', done: false },
  { chore: 'Hosting: security logs kept for at least one year, or privacy section 11 changed', done: false },
  { chore: 'Production deployments switched on in vercel.json, after a clear yes from Arjun', done: false },
];

/** Shown on many pages, so written once. */
export const hospital = {
  name: 'Bharosa Neuro Psychiatry Hospital',
  legalName: 'BHAROSA NEURO PSYCHIATRY HOSPITAL',
  email: 'contact@bharosahospitals.com',
  address: 'Plot No. 114, Mythripuram, Karmanghat, opposite TKR College Kaman, Main Road, LB Nagar, Hyderabad 500079, Telangana',
  addressShort: 'Plot No. 114, Mythripuram, Karmanghat, LB Nagar, Hyderabad 500079',
} as const;
