import { settings } from './settings.ts';

/**
 * '' means the hospital has not given that fact yet: the line stays off the page,
 * and `pnpm check:launch` lists it.
 */
export interface Doctor {
  /** Also the last part of the profile's address. */
  slug: string;
  name: string;
  /** "Dr. Reddy": in headings and on buttons. */
  shortName: string;
  /** For the round placeholder while there is no photo. */
  initials: string;
  role: string;
  /** Shorter role for the cards, where the design uses one. */
  cardRole?: string;
  /** Degrees as the cards show them, and as the profile shows them. */
  cardDegrees: string;
  degrees: string;
  /** TSMC registration number, e.g. "12065". */
  registration: string;
  /** Years of experience, e.g. "6+". */
  years: string;
  languages: string;
  opdDays: string;
  /** Portrait in src/assets/people/ (without .png). '' shows the initials. */
  photo: string;
  /** false: the page exists, but nothing links to it and the sitemap leaves it out (question 4). */
  listed: boolean;
}

export const psychiatrists = [
  {
    slug: 'dr-b-nikitha-reddy',
    name: 'Dr. B. Nikitha Reddy',
    shortName: 'Dr. Reddy',
    initials: 'NR',
    role: 'Chief Psychiatrist, LB Nagar',
    cardDegrees: 'MBBS, MD (Psychiatry), IMH Visakhapatnam',
    degrees: 'MBBS, MD (Psychiatry)',
    registration: '12065',
    years: '6+',
    languages: 'English, Telugu and Hindi',
    opdDays: '',
    photo: 'dr-b-nikitha-reddy',
    listed: true,
  },
  {
    slug: 'dr-a-uday-kiran',
    name: 'Dr. A. Uday Kiran',
    shortName: 'Dr. Uday Kiran',
    initials: 'UK',
    role: 'Founder and Consultant Psychiatrist',
    cardDegrees: 'MBBS, MD (Psychiatry), Osmania',
    degrees: 'MBBS, MD (Psychiatry)',
    registration: 'TSMC/FMR/35492',
    years: '10+',
    languages: 'English, Telugu and Hindi',
    opdDays: '',
    photo: 'dr-a-uday-kiran',
    listed: true,
  },
  {
    slug: 'dr-rahul-patley',
    name: 'Dr. Rahul Patley',
    shortName: 'Dr. Patley',
    initials: 'RP',
    role: 'Chief Consultant Psychiatrist, all Bharosa branches',
    cardRole: 'Chief Consultant Psychiatrist, all branches',
    cardDegrees: 'MBBS (Osmania), MD (NIMHANS)',
    degrees: 'MBBS, MD (Psychiatry)',
    registration: '',
    years: '',
    languages: settings.showPatleyHistory ? 'English, Hindi, Telugu and Kannada' : 'English, Hindi and Telugu',
    opdDays: '',
    photo: 'dr-rahul-patley',
    listed: true,
  },
  {
    slug: 'dr-priyanka',
    name: 'Dr. Priyanka',
    shortName: 'Dr. Priyanka',
    initials: 'P',
    role: 'Consultant Psychiatrist',
    cardDegrees: 'MBBS, MD (Psychiatry)',
    degrees: 'MBBS, MD (Psychiatry)',
    registration: '',
    years: '',
    languages: '',
    opdDays: '',
    photo: '',
    listed: settings.listDoctor.priyanka,
  },
  {
    slug: 'dr-madhu-vamsi-ganduri',
    name: 'Dr. Madhu Vamsi Ganduri',
    shortName: 'Dr. Ganduri',
    initials: 'MG',
    role: 'Consultant Psychiatrist',
    cardDegrees: 'MBBS, MD, DNB (Psychiatry), PGCAMH',
    degrees: 'MBBS, MD, DNB (Psychiatry), PGCAMH',
    registration: '',
    years: '',
    languages: '',
    opdDays: '',
    photo: '',
    listed: settings.listDoctor.madhuVamsi,
  },
  {
    slug: 'dr-rajkumar-garkipati',
    name: 'Dr. Rajkumar Garkipati',
    shortName: 'Dr. Rajkumar',
    initials: 'RG',
    role: 'Psychiatrist',
    cardDegrees: 'MBBS, MD (Psychiatry)',
    degrees: 'MBBS, MD (Psychiatry)',
    registration: 'TSMC/FMR/15622',
    years: '',
    languages: 'Telugu, English and Hindi',
    opdDays: '',
    photo: 'dr-rajkumar-garkipati',
    listed: settings.listDoctor.rajkumar,
  },
] as const satisfies readonly Doctor[];

/** The psychiatrist on the home page and in "Meet the lead psychiatrist". */
export const leadDoctor: Doctor = psychiatrists[0];
export const founder: Doctor = psychiatrists[1];
export const listedDoctors: readonly Doctor[] = psychiatrists.filter((d) => d.listed);

export interface Psychologist {
  name: string;
  /** "Psychologist" or "Counsellor" only, never "Dr." or "clinical psychologist". */
  role: 'Psychologist' | 'Counsellor';
  degrees: string;
  photo: string;
}

export const psychologists: readonly Psychologist[] = [
  { name: 'Ballepu Yamini', role: 'Psychologist', degrees: 'M.A. Psychology', photo: 'ballepu-yamini' },
  { name: 'Rapulu Gayathri', role: 'Psychologist', degrees: 'M.A. Psychology', photo: 'rapulu-gayathri' },
  { name: 'Prathima', role: 'Psychologist', degrees: '', photo: 'prathima' },
];

export const profilePath = (d: Doctor): string => `/doctors/${d.slug}/`;
export const registrationLine = (d: Doctor): string => (d.registration ? `TSMC Reg. No. ${d.registration}` : '');
export const yearsOnCard = (d: Doctor): string => (d.years ? `${d.years} years experience` : '');
export const yearsOnProfile = (d: Doctor): string => (d.years ? `${d.years} years of experience` : '');
