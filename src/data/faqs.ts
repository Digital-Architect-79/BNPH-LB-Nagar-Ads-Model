import { missing } from '../config/facts.ts';

export interface Faq {
  q: string;
  a: string;
}

/* Answers used on more than one page. */
const referral: Faq = { q: 'Do I need a referral?', a: 'No. You can book directly or come to the OPD.' };
const opdHours: Faq = { q: 'When is the OPD open?', a: 'Monday to Saturday, 9 AM to 9 PM.' };
const night: Faq = { q: 'Is there help at night?', a: 'Yes. Psychiatric emergency care is open 24x7. Call +91 95050 58886.' };
const languages: Faq = { q: 'What languages do you speak?', a: 'English, Telugu and Hindi.' };
const whoStays: Faq = {
  q: 'Who needs a hospital stay?',
  a: 'Someone who cannot be safely cared for at home, as decided by a psychiatrist.',
};
const howLong: Faq = { q: 'How long is a stay?', a: 'It depends on the person. The team explains at admission.' };
const familyVisits: Faq = { q: 'Can family visit?', a: 'Yes, at set visiting times. The team explains them at admission.' };
const afterDischarge: Faq = { q: 'What happens after discharge?', a: 'Follow-ups with the same team, and day care if needed.' };
const familyComesToo: Faq = {
  q: 'Can my family come with me?',
  a: 'Yes. Family members are welcome, and they can join the consultation.',
};
const papers = 'Previous prescriptions and reports, a list of current medicines and ID proof.';
const stayNeeded: Faq = { q: 'Is a hospital stay always needed?', a: 'A psychiatrist decides after an assessment.' };
const familyTakesPart: Faq = { q: 'Can the family take part?', a: 'Yes. Family sessions are part of care.' };

export const faqs = {
  home: [
    referral,
    opdHours,
    night,
    whoStays,
    { ...familyVisits, q: 'Can family members visit during a stay?' },
    howLong,
    afterDischarge,
    {
      q: 'Where is the hospital?',
      a: 'Plot No. 114, Mythripuram, Karmanghat, opposite TKR College Kaman, Main Road, LB Nagar.',
    },
  ],
  psychiatry: [
    referral,
    ...(missing.firstVisitLength ? [{ q: 'How long is the first visit?', a: `${missing.firstVisitLength}.` }] : []),
    { ...familyComesToo, q: 'Can my family come?' },
    languages,
  ],
  consultation: [
    referral,
    opdHours,
    { q: 'Can I book for a family member?', a: 'Yes. Request a call back and tell the front desk who the visit is for.' },
    familyComesToo,
    languages,
  ],
  emergency: [
    {
      q: 'Can we come without calling first?',
      a: 'Yes. The psychiatric emergency is open 24x7. If you can, call +91 95050 58886 on the way.',
    },
    { q: 'What if there is immediate danger?', a: 'Call 112 first. Then call us on +91 95050 58886.' },
    {
      q: 'Will the person be admitted?',
      a: 'Not always. A psychiatrist decides after seeing the person, and the family is told the plan.',
    },
    {
      q: 'What should we bring?',
      a: 'Medical history, current medicines and ID proof, if they are at hand. Do not delay coming to look for them.',
    },
  ],
  inpatient: [
    whoStays,
    howLong,
    familyVisits,
    { q: 'Is there 24-hour help?', a: 'Yes. Nursing is round the clock, and psychiatric emergency care is open 24x7.' },
    afterDischarge,
  ],
  counselling: [
    { q: 'Do psychologists prescribe medicines?', a: 'No. If you need medicines, a psychiatrist sees you.' },
    { q: 'Can I come with my partner or family?', a: 'Yes. Sessions can be one to one, as a couple or as a family.' },
    {
      q: 'How many sessions will I need?',
      a: 'It depends on the person. Your psychologist explains the plan after the first session.',
    },
    referral,
    languages,
  ],
  dayCare: [
    { q: 'What are the timings?', a: 'Monday to Saturday, 10 AM to 4 PM.' },
    { q: 'Does the person go home every day?', a: 'Yes. They are home by evening.' },
    { q: 'Who decides if day care is right?', a: 'A psychiatrist sees the person first and explains the options.' },
    { q: 'What if things get worse?', a: 'Come to the psychiatric emergency, open 24x7, or call +91 95050 58886.' },
    languages,
  ],
  child: [
    { q: 'Who makes the request?', a: 'A parent or guardian must make the request.' },
    ...(missing.childAges ? [{ q: 'What ages do you see?', a: `${missing.childAges} years.` }] : []),
    {
      q: 'Are parents part of the sessions?',
      a: 'Yes. Parents are part of every step, and the team explains when the child is seen alone.',
    },
    {
      q: 'What should we bring?',
      a: 'Previous reports, a list of current medicines and ID proof. School reports help if you have them.',
    },
    languages,
  ],
  older: [
    {
      q: 'Is memory loss always dementia?',
      a: 'No. Low mood, poor sleep, other illnesses and some medicines can also affect memory. The assessment looks for the cause.',
    },
    { q: 'Can a family member come along?', a: 'Yes, please. The family often notices changes first.' },
    { q: 'What should we bring?', a: papers },
    night,
    languages,
  ],
  betting: [
    {
      q: 'Is this really an illness?',
      a: 'Gambling disorder and gaming disorder are recognised by the World Health Organization as health conditions.',
    },
    {
      q: 'What if the person refuses to come?',
      a: 'Call us. The team can talk through how to start the conversation.',
    },
    {
      q: 'Do you help with debts?',
      a: 'We do not give loans or financial advice. Family sessions cover handling money and stress together during treatment.',
    },
    referral,
    languages,
  ],
  doctors: [
    {
      q: 'Which doctor will I see?',
      a: 'The front desk books you with a psychiatrist who is in the OPD that day. You can ask for a doctor by name.',
    },
    {
      q: 'What is the difference between a psychiatrist and a psychologist?',
      a: 'A psychiatrist is a medical doctor who can diagnose and prescribe. A psychologist offers counselling and therapy, and does not prescribe medicines.',
    },
    {
      q: 'How can I check a doctor’s registration?',
      a: 'Each profile shows the medical council registration number. You can look it up on the council’s website.',
    },
    languages,
  ],
  profile: [referral, familyComesToo, { q: 'What should I bring?', a: papers }, night],
  visit: [opdHours, night, referral, languages],
  careAlcohol: [
    stayNeeded,
    {
      q: 'Is it safe to stop suddenly at home?',
      a: 'After heavy, regular drinking, stopping suddenly can be dangerous. Speak to a doctor first.',
    },
    familyTakesPart,
    afterDischarge,
    languages,
  ],
  careDrugs: [
    stayNeeded,
    familyTakesPart,
    {
      q: 'Who sees the person’s details?',
      a: 'Only the staff who need them for care. The Mental Healthcare Act, 2017 protects confidentiality.',
    },
    afterDischarge,
    languages,
  ],
  careProgramme: [
    { q: 'Who decides if the programme is right?', a: 'A psychiatrist, after an assessment.' },
    familyVisits,
    { q: 'What happens after the 100 days?', a: 'Follow-ups with the same team, and day care if needed.' },
    languages,
  ],
} as const satisfies Record<string, readonly Faq[]>;
