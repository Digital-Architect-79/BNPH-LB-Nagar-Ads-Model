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
  /** How soon the front desk calls back, on /consultation/ and after the form. The brief suggests "usually within 2 hours". */
  callbackTime: '',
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
  'callbackTime',
  'parking',
  'visitingHours',
];

/** ", usually within 2 hours" at the end of a sentence, or nothing. */
export const callbackTime = missing.callbackTime && `, ${missing.callbackTime}`;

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
  { claim: 'Day care 10 AM to 4 PM, Monday to Saturday, at LB Nagar (the brief also speaks of day care at Banjara Hills)', where: 'Every page', confirmed: false },
  { claim: 'English, Telugu and Hindi at LB Nagar', where: 'Most pages', confirmed: false },
  { claim: 'A team on site day and night', where: 'Home, /psychiatry-services/, /emergency/', confirmed: false },
  { claim: 'Which therapies run at LB Nagar', where: '/counselling/, /child-and-teen/, /day-care/', confirmed: false },
  { claim: 'rTMS and ECT are both given at LB Nagar, with these session lengths and courses, and an anaesthetist checks the person before ECT', where: '/rtms-treatment/, /ect-treatment/', confirmed: false },
  { claim: 'Email contact@bharosahospitals.com', where: 'Footer, /visit/, privacy, terms', confirmed: false },
  // From the doctors' own websites. Their texts are in src/data/portfolios.ts.
  { claim: 'Dr. B. Nikitha Reddy: 6+ years, MD from IMH Visakhapatnam, portrait (question 11). Conditions, services, quote and training from the doctor’s own site', where: 'Home, /doctors/, profile', confirmed: false },
  { claim: 'Dr. A. Uday Kiran: Founder and Chief Psychiatrist (asked for on 28 Dec 2026), 10+ years, languages, training dates, book "Peace of Mind Formula"', where: 'Home, /doctors/, profile, About', confirmed: false },
  { claim: 'Dr. Rahul Patley: Chief Consultant Psychiatrist at all Bharosa branches, and what he treats, from his own site', where: 'Home, /doctors/, profile', confirmed: false },
  { claim: 'Dr. Rajkumar Garkipati: role "Psychiatrist", registration number, training, research', where: 'Home, /doctors/, profile', confirmed: false },
];

export interface Approval {
  wording: string;
  who: string;
  approved: boolean;
}

export const approvals: readonly Approval[] = [
  { wording: 'FAQ answers on the service pages', who: 'Dr. A. Uday Kiran', approved: false },
  { wording: 'The lists of signs and the therapy descriptions', who: 'Dr. A. Uday Kiran', approved: false },
  { wording: '/rtms-treatment/ and /ect-treatment/', who: 'A Bharosa psychiatrist', approved: false },
  { wording: '"What the first visit covers" and "Support for carers" on /older-adults/', who: 'Dr. A. Uday Kiran', approved: false },
  { wording: 'Each doctor’s profile: what they treat, their services, quote and training', who: 'The doctor it is about', approved: false },
  { wording: 'The privacy notice', who: 'Bharosa and legal', approved: false },
  {
    wording:
      'Changed in the privacy notice while building: cookies of the Google tag (sections 3 and 4), the code for ads and pages (2), Google’s map (section "Google Maps"), when WhatsApp gets the name and number, and "our messaging provider" instead of its name',
    who: 'Bharosa and legal',
    approved: false,
  },
  { wording: 'The terms of use, sections 6 and 9 above all', who: 'Bharosa and legal', approved: false },
  { wording: 'Added while building: "Doctor: <name>" under the WhatsApp message on a doctor’s card or profile, and the page’s WhatsApp code at the start of a call-back request', who: 'Arjun', approved: false },
  { wording: 'Added while building: "Show the map here" on the map of /visit/', who: 'Arjun', approved: false },
  { wording: 'Added while building: "Come any time, or call us on the way" and "Still unsure? Call us, day or night" on /emergency/', who: 'Arjun', approved: false },
];

export interface Question {
  /** Number in CLAUDE.md, section 6. Questions 5 to 9 were about Meta, which this site no longer serves. */
  id: number;
  question: string;
  /** What the site does until there is an answer. */
  now: string;
  answered: boolean;
}

export const questions: readonly Question[] = [
  { id: 1, question: 'Which WhatsApp number gets the leads: 95050 58886 or 63049 39820?', now: '63049 39820, from the WhatsApp codes PDF of 28 Dec 2026. Calls stay on 95050 58886', answered: true },
  { id: 2, question: 'Which domain?', now: 'www.bharosahospitals.info, from the review of 28 Dec 2026', answered: true },
  { id: 3, question: 'Registered address, Clinical Establishment Reg. No. and GSTIN, exactly as in the Google verification?', now: 'Hidden', answered: false },
  { id: 4, question: 'Dr. Priyanka and Dr. Madhu Vamsi Ganduri: list them (settings.listDoctor) or delete their pages?', now: 'Two pages that nothing links to', answered: false },
  { id: 10, question: 'A line about ECT on /inpatient-care/?', now: 'Hidden', answered: false },
  { id: 11, question: 'Dr. B. Nikitha Reddy: years of experience, college, and is the portrait a real photo?', now: "The brief's facts and the current portrait", answered: false },
  { id: 12, question: 'NABH: "Entry Level Pre-Accredited" or "accredited"? Certificate number?', now: "The brief's wording, no number", answered: false },
  { id: 13, question: 'Is there a real video of the building?', now: 'Section hidden', answered: false },
  { id: 14, question: 'Plot No. 114, as in the design, or 144, as on the hospital’s Google listing and GST certificate?', now: 'Plot No. 144, from the PDF of 28 Dec 2026', answered: true },
  {
    id: 15,
    question:
      'Dr. Rahul Patley: does he confirm Kannada, 41 articles, 35 chapters, 2 books, the NIMHANS fellowship and post, Monash Health and the RANZCP course?',
    now: 'Hidden (settings.showPatleyHistory), his profile shows his degrees only',
    answered: false,
  },
  { id: 16, question: 'Dr. A. Uday Kiran is Chief Psychiatrist now. Does Dr. B. Nikitha Reddy stay "Chief Psychiatrist, LB Nagar"?', now: 'Yes, both keep their titles (Arjun, 28 Dec 2026)', answered: true },
];

export interface Chore {
  chore: string;
  done: boolean;
}

/** Things no check can see. */
export const chores: readonly Chore[] = [
  { chore: 'Test the form on a real Android phone (Chrome) and a real iPhone (Safari), also with pop-ups blocked', done: false },
  { chore: 'Run "pnpm check" and "pnpm test:browser" on the version that goes live', done: false },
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
  address: 'Plot No. 144, Mythripuram, Karmanghat, opposite TKR College Kaman, Main Road, LB Nagar, Hyderabad 500079, Telangana',
  addressShort: 'Plot No. 144, Mythripuram, Karmanghat, LB Nagar, Hyderabad 500079',
} as const;
