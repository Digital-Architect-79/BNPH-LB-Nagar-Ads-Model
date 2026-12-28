import { missing } from '../config/facts.ts';

export interface TrustItem {
  figure: string;
  label: string;
}

/** Facts that the strip under the hero repeats on several pages. */
export const trust = {
  emergency: { figure: '24x7', label: 'Psychiatric emergency' },
  opd: { figure: 'Mon to Sat', label: 'OPD, 9 AM to 9 PM' },
  campus: { figure: 'One campus', label: 'Psychiatrists and psychologists' },
  languages: { figure: '3 languages', label: 'English, Telugu and Hindi' },
  familySessions: { figure: 'Family', label: 'Sessions as part of care' },
  familyWelcome: { figure: 'Family', label: 'Welcome in the consultation' },
  followUps: { figure: 'Follow-ups', label: 'With the same team' },
} as const satisfies Record<string, TrustItem>;

/** /child-and-teen/: the ages seen. Stays out until the hospital confirms them. */
export const childAges: readonly TrustItem[] = missing.childAges ? [{ figure: missing.childAges, label: 'Age in years' }] : [];
