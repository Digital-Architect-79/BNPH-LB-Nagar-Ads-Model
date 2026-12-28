import { profilePath, psychiatrists, type Doctor } from '../config/doctors.ts';

/**
 * Every page: its address, code, title and description. The layout, the menus, the sitemap and the build checks read it.
 *
 * `area` decides the rules a page follows:
 *  - 'google': Google and Meta ads. The stricter wording rules, and tracking on the live site.
 *  - 'care':   Meta ads only, under /care/. No Google page links here, no tracking, not in the sitemap.
 */
export type Area = 'google' | 'care';
export type Photo = 'waiting-hall' | 'consultation-room' | 'ward';

export interface PageInfo {
  path: string;
  /** Page code, the "Ref:" line in WhatsApp. '' for the privacy notice and the terms. */
  code: string;
  area: Area;
  title: string;
  /** '' on the 404 page, which needs none. */
  description: string;
  photo?: Photo;
  /** Lead source code of a /care/ page. */
  source?: string;
}

const page = (p: Omit<PageInfo, 'area'> & { area?: Area }): PageInfo => ({ area: 'google', ...p });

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
    photo: 'waiting-hall',
    title: 'Psychiatrist in LB Nagar, Hyderabad | Bharosa Hospital',
    description: 'See a psychiatrist at Bharosa Neuro Psychiatry Hospital, Karmanghat. OPD Monday to Saturday, emergency care 24x7.',
  }),
  consultation: page({
    path: '/consultation/',
    code: 'OPD',
    photo: 'consultation-room',
    title: 'Book a Psychiatrist Consultation in LB Nagar | Bharosa',
    description:
      'Request a call back or call +91 95050 58886 to see a psychiatrist in Karmanghat, LB Nagar. OPD Monday to Saturday, 9 AM to 9 PM.',
  }),
  emergency: page({
    path: '/emergency/',
    code: 'EMG',
    photo: 'waiting-hall',
    title: '24x7 Psychiatric Emergency in LB Nagar, Hyderabad | Bharosa',
    description:
      'In a mental health crisis, call +91 95050 58886 any time. Psychiatric emergency care in Karmanghat, LB Nagar, open day and night.',
  }),
  inpatient: page({
    path: '/inpatient-care/',
    code: 'INP',
    photo: 'ward',
    title: 'Inpatient Psychiatric Care in LB Nagar, Hyderabad | Bharosa',
    description:
      'Hospital care for a family member who cannot be looked after at home: daily psychiatrist review, therapy and nursing round the clock.',
  }),
  counselling: page({
    path: '/counselling/',
    code: 'CNS',
    photo: 'consultation-room',
    title: 'Counselling and Therapy in LB Nagar, Hyderabad | Bharosa',
    description: 'Counselling with psychologists in Karmanghat, LB Nagar: one to one, as a couple or as a family. Request a call back.',
  }),
  dayCare: page({
    path: '/day-care/',
    code: 'DAY',
    photo: 'waiting-hall',
    title: 'Psychiatric Day Care in LB Nagar, Hyderabad | Bharosa',
    description: 'A structured day of therapy and activities in LB Nagar, Monday to Saturday, 10 AM to 4 PM. Home by evening.',
  }),
  child: page({
    path: '/child-and-teen/',
    code: 'CHD',
    photo: 'consultation-room',
    title: 'Child and Teen Mental Health in LB Nagar | Bharosa',
    description:
      'Help for school stress, attention, behaviour, mood and development in Karmanghat, LB Nagar, with parents part of every step.',
  }),
  older: page({
    path: '/older-adults/',
    code: 'OLD',
    photo: 'waiting-hall',
    title: 'Memory Care for Older Adults in LB Nagar | Bharosa',
    description:
      'Help for memory problems, low mood, sleep and confusion in older family members. OPD Monday to Saturday in Karmanghat, LB Nagar.',
  }),
  betting: page({
    path: '/betting-gaming-addiction/',
    code: 'BET',
    photo: 'consultation-room',
    title: 'Betting App and Gaming Addiction Help, Hyderabad | Bharosa',
    description:
      'When betting apps or games take over money, sleep or family life, talk to a psychiatrist and a counsellor in LB Nagar.',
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
      'Plot No. 114, Mythripuram, Karmanghat, opposite TKR College Kaman, LB Nagar. OPD Monday to Saturday, 9 AM to 9 PM. Emergency 24x7.',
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
  careAlcohol: page({
    path: '/care/alcohol/',
    code: 'ALC',
    area: 'care',
    source: 'BLN-ALC-M',
    photo: 'ward',
    title: 'Alcohol De-addiction Care in LB Nagar, Hyderabad | Bharosa',
    description:
      'Medical care for alcohol dependence in Karmanghat, LB Nagar: supervised withdrawal care, therapy, family sessions and follow-ups.',
  }),
  careDrugs: page({
    path: '/care/drugs/',
    code: 'DRG',
    area: 'care',
    source: 'BLN-DRG-M',
    photo: 'ward',
    title: 'Drug De-addiction Care in LB Nagar, Hyderabad | Bharosa',
    description:
      'Medical care for dependence on cannabis, opioids, other drugs and tobacco in Karmanghat, LB Nagar, with family support.',
  }),
  careProgramme: page({
    path: '/care/100-day-programme/',
    code: 'HDP',
    area: 'care',
    source: 'BLN-HDP-M',
    photo: 'waiting-hall',
    title: '100-Day Treatment Programme in LB Nagar | Bharosa',
    description:
      'A longer programme of hospital care, therapy and follow-ups in Karmanghat, LB Nagar, for people at risk of relapse.',
  }),
} as const satisfies Record<string, PageInfo>;

export function profilePage(d: Doctor): PageInfo {
  return {
    path: profilePath(d),
    code: 'DOC',
    area: 'google',
    photo: 'consultation-room',
    title: `${d.name}, Psychiatrist in LB Nagar | Bharosa`,
    description: `${d.name}, ${d.role}: degrees, registration, languages and OPD days at Bharosa Neuro Psychiatry Hospital, Karmanghat.`,
  };
}

export const allPages: readonly PageInfo[] = [...Object.values(pages), ...psychiatrists.map(profilePage)];

/** Addresses the sitemap lists: the Google pages, without the 404 page and without profiles that nothing links to. */
export const sitemapPaths: readonly string[] = allPages
  .filter((p) => p.area === 'google' && p.code !== '404')
  .map((p) => p.path)
  .filter((path) => !psychiatrists.some((d) => !d.listed && profilePath(d) === path));

/** The entry for the page being built. */
export function pageAt(pathname: string): PageInfo {
  const clean = pathname.replace(/\.html$/, '').replace(/\/+$/, '');
  const found = allPages.find((p) => p.path.replace(/\/+$/, '') === clean);
  if (!found) throw new Error(`No entry for ${pathname} in src/data/pages.ts`);
  return found;
}
