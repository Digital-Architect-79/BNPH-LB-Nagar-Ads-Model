import { pages } from './pages.ts';

/** The Services menu, in the design's order. */
export const services = [
  { label: 'Psychiatry services', href: pages.psychiatry.path },
  { label: 'Book a consultation', href: pages.consultation.path },
  { label: '24x7 psychiatric emergency', href: pages.emergency.path },
  { label: 'Inpatient care', href: pages.inpatient.path },
  { label: 'Counselling and therapy', href: pages.counselling.path },
  { label: 'Day care', href: pages.dayCare.path },
  { label: 'Children and teenagers', href: pages.child.path },
  { label: 'Older adults and memory', href: pages.older.path },
  { label: 'Betting app and gaming addiction', href: pages.betting.path },
] as const;

export const topLinks = [
  { label: 'Doctors', href: pages.doctors.path },
  { label: 'Your visit', href: pages.visit.path },
] as const;

export const footerLinks = [
  { label: 'Our doctors', href: pages.doctors.path },
  { label: 'Your visit', href: pages.visit.path },
  { label: 'About', href: pages.about.path },
  { label: 'Privacy notice', href: pages.privacy.path },
  { label: 'Terms', href: pages.terms.path },
] as const;
