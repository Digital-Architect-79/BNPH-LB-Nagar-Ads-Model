import { profilePath, psychiatrists, type Doctor } from '../config/doctors.ts';
import { leads, type Lead } from '../config/leads.ts';
import { settings } from '../config/settings.ts';
import { withCountryCode } from '../lib/phone.ts';

const phone = withCountryCode(settings.phone);

/** Every page: its address, code, title and description. The layout, the menus, the sitemap and the build checks read it. */
export type Photo = 'waiting-hall' | 'consultation-room' | 'ward';

export interface PageInfo {
  path: string;
  /** Page code, the "Ref:" line of a call-back request. '' for the privacy notice and the terms. */
  code: string;
  /** The WhatsApp code and message of this page. Without one it uses the general one. */
  lead?: Lead;
  title: string;
  /** '' on the 404 page, which needs none. */
  description: string;
  photo?: Photo;
  /** On a doctor's profile: the name that its WhatsApp buttons type. */
  doctor?: string;
}

const page = (p: PageInfo): PageInfo => p;

export const pages = {
  home: page({
    path: '/',
    code: 'HOM',
    photo: 'waiting-hall',
    title: 'Psychiatry Hospital in LB Nagar, Hyderabad | Bharosa',
    description:
      'Psychiatrists, inpatient care and 24x7 psychiatric emergency at Bharosa Neuro Psychiatry Hospital, Karmanghat, LB Nagar. Request a call back.',
  }),
  psychiatry: page({
    path: '/psychiatry-services/',
    code: 'PSY',
    lead: leads.psychiatry,
    photo: 'waiting-hall',
    title: 'Psychiatrist in LB Nagar, Hyderabad | Bharosa Hospital',
    description: 'See a psychiatrist at Bharosa Neuro Psychiatry Hospital, Karmanghat. OPD Monday to Saturday, emergency care 24x7.',
  }),
  consultation: page({
    path: '/consultation/',
    code: 'OPD',
    lead: leads.consultation,
    photo: 'consultation-room',
    title: 'Psychiatrist in LB Nagar: Book an Appointment | Bharosa',
    description:
      `Request a call back or call ${phone} for an appointment with a psychiatrist in LB Nagar, Hyderabad. OPD Monday to Saturday, 9 AM to 9 PM.`,
  }),
  emergency: page({
    path: '/emergency/',
    code: 'EMG',
    lead: leads.emergency,
    photo: 'waiting-hall',
    title: '24x7 Psychiatric Emergency in LB Nagar, Hyderabad | Bharosa',
    description:
      `In a mental health crisis, call ${phone} any time. Psychiatric emergency care in Karmanghat, LB Nagar, open day and night.`,
  }),
  inpatient: page({
    path: '/inpatient-care/',
    code: 'INP',
    lead: leads.inpatient,
    photo: 'ward',
    title: 'Psychiatric Hospital in LB Nagar, Hyderabad | Bharosa',
    description:
      'Psychiatric hospital in Karmanghat for a family member who cannot be looked after at home: daily psychiatrist review, therapy, nursing day and night.',
  }),
  counselling: page({
    path: '/counselling/',
    code: 'CNS',
    lead: leads.counselling,
    photo: 'consultation-room',
    title: 'Psychologist and Counselling in LB Nagar | Bharosa Hospital',
    description: 'Psychologists in Karmanghat, LB Nagar: counselling one to one, as a couple or as a family. Book an appointment or request a call back.',
  }),
  dayCare: page({
    path: '/day-care/',
    code: 'DAY',
    lead: leads.dayCare,
    photo: 'waiting-hall',
    title: 'Psychiatric Day Care in LB Nagar, Hyderabad | Bharosa',
    description: 'A structured day of therapy and activities in LB Nagar, Monday to Saturday, 10 AM to 4 PM. Home by evening.',
  }),
  child: page({
    path: '/child-and-teen/',
    code: 'CHD',
    lead: leads.child,
    photo: 'consultation-room',
    title: 'Child and Teen Mental Health in LB Nagar | Bharosa',
    description:
      'Help for school stress, attention, behaviour, mood and development in Karmanghat, LB Nagar, with parents part of every step.',
  }),
  older: page({
    path: '/older-adults/',
    code: 'OLD',
    lead: leads.older,
    photo: 'waiting-hall',
    title: 'Memory Care for Older Adults in LB Nagar | Bharosa',
    description:
      'Help for memory problems, low mood, sleep and confusion in older family members. OPD Monday to Saturday in Karmanghat, LB Nagar.',
  }),
  rtms: page({
    path: '/rtms-treatment/',
    code: 'OPD',
    lead: leads.consultation,
    photo: 'consultation-room',
    title: 'rTMS Treatment in LB Nagar, Hyderabad | Bharosa',
    description:
      'How rTMS (TMS therapy) works, when a psychiatrist may advise it and its side effects. OPD at Bharosa, LB Nagar, Monday to Saturday, 9 AM to 9 PM.',
  }),
  ect: page({
    path: '/ect-treatment/',
    code: 'OPD',
    lead: leads.consultation,
    photo: 'consultation-room',
    title: 'ECT Treatment in LB Nagar, Hyderabad | Bharosa',
    description:
      'How ECT is given under anaesthesia, when a psychiatrist may advise it, side effects and consent. OPD at Bharosa, LB Nagar, Monday to Saturday.',
  }),
  doctors: page({
    path: '/doctors/',
    code: 'DOC',
    photo: 'waiting-hall',
    title: 'Psychiatrists and Psychologists in LB Nagar | Bharosa',
    description:
      'Meet the psychiatrists and psychologists at Bharosa Neuro Psychiatry Hospital, LB Nagar: degrees, registration numbers and OPD days.',
  }),
  visit: page({
    path: '/visit/',
    code: 'VIS',
    photo: 'waiting-hall',
    title: 'Address, Hours and Map | Bharosa Hospital, LB Nagar',
    description:
      'Plot No. 144, Mythripuram, Karmanghat, opposite TKR College Kaman, LB Nagar. OPD Monday to Saturday, 9 AM to 9 PM. Emergency 24x7.',
  }),
  about: page({
    path: '/about/',
    code: 'ABT',
    photo: 'waiting-hall',
    title: 'About Bharosa Neuro Psychiatry Hospital, LB Nagar',
    description: 'Who runs Bharosa Neuro Psychiatry Hospital in Karmanghat, LB Nagar, since when, and who founded it.',
  }),
  privacy: page({
    path: '/privacy/',
    code: '',
    title: 'Privacy Notice | Bharosa Neuro Psychiatry Hospital',
    description:
      'What this website collects, why, who sees it and how to withdraw consent. Bharosa Neuro Psychiatry Hospital, LB Nagar.',
  }),
  terms: page({
    path: '/terms/',
    code: '',
    title: 'Terms of Use | Bharosa Neuro Psychiatry Hospital',
    description: 'How you may use this website, what a call-back request means, and what to do in an emergency.',
  }),
  notFound: page({
    path: '/404',
    code: '404',
    title: 'Page Not Found | Bharosa Neuro Psychiatry Hospital',
    description: '',
  }),
} as const satisfies Record<string, PageInfo>;

export function profilePage(d: Doctor): PageInfo {
  return {
    path: profilePath(d),
    code: 'DOC',
    photo: 'consultation-room',
    doctor: d.name,
    title: `${d.name}, Psychiatrist in LB Nagar | Bharosa`,
    description: `${d.name}, ${d.role}: degrees, registration, languages and OPD days at Bharosa Neuro Psychiatry Hospital, Karmanghat.`,
  };
}

export const allPages: readonly PageInfo[] = [...Object.values(pages), ...psychiatrists.map(profilePage)];

/** Addresses the sitemap lists: every page except the 404 page and profiles that nothing links to. */
export const sitemapPaths: readonly string[] = allPages
  .filter((p) => p.code !== '404')
  .map((p) => p.path)
  .filter((path) => !psychiatrists.some((d) => !d.listed && profilePath(d) === path));

export const leadOf = (page: PageInfo): Lead => page.lead ?? leads.general;

/** The entry for the page being built. */
export function pageAt(pathname: string): PageInfo {
  const clean = pathname.replace(/\.html$/, '').replace(/\/+$/, '');
  const found = allPages.find((p) => p.path.replace(/\/+$/, '') === clean);
  if (!found) throw new Error(`No entry for ${pathname} in src/data/pages.ts`);
  return found;
}
