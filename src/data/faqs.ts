import { listedDoctors } from '../config/doctors.ts';
import { missing } from '../config/facts.ts';
import { phoneFull } from '../lib/links.ts';

export interface Faq {
  q: string;
  a: string;
}

/* Answers used on more than one page. */
const referral: Faq = { q: 'Do I need a referral?', a: 'No. You can book directly or come to the OPD.' };
const opdHours: Faq = { q: 'When is the OPD open?', a: 'Monday to Saturday, 9 AM to 9 PM.' };
const night: Faq = { q: 'Is there help at night?', a: `Yes. Psychiatric emergency care is open 24x7. Call ${phoneFull}.` };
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
const bothHelp: Faq = {
  q: 'Do I need a psychiatrist or a psychologist?',
  a: 'A psychiatrist is a medical doctor who can diagnose and prescribe. A psychologist offers counselling and therapy, and does not prescribe medicines. Both work on one campus here, so the front desk can guide you.',
};
const medicines: Faq = {
  q: 'Will I have to take medicines?',
  a: 'Not always. If the psychiatrist thinks a medicine can help, they explain why and what to watch for. Therapy may be suggested instead, or along with it.',
};
const confidential: Faq = {
  q: 'Is it confidential?',
  a: 'Yes. What you say stays with you and the team treating you. The Mental Healthcare Act, 2017 gives every patient a right to confidentiality.',
};
const insurance: Faq = { q: 'Is the stay covered by insurance?', a: 'It depends on your policy. Our front desk checks what it covers before admission.' };
const papers = 'Previous prescriptions and reports, a list of current medicines and ID proof.';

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
      a: 'Plot No. 144, Mythripuram, Karmanghat, opposite TKR College Kaman, Main Road, LB Nagar.',
    },
  ],
  psychiatry: [
    referral,
    bothHelp,
    ...(missing.firstVisitLength ? [{ q: 'How long is the first visit?', a: `${missing.firstVisitLength}.` }] : []),
    { q: 'Do you see people for insomnia and other sleep problems?', a: 'Yes. The psychiatrist looks for what is behind the poor sleep, such as worry, low mood, habits or another illness, and plans the treatment from there.' },
    {
      q: 'Can you check memory or focus problems?',
      a: 'Yes. A psychiatrist asks about memory, attention, sleep and mood, looks at current medicines, and suggests tests if they are needed.',
    },
    medicines,
    { ...familyComesToo, q: 'Can my family come?' },
    confidential,
    languages,
  ],
  consultation: [
    {
      q: 'How do I book a psychiatrist appointment?',
      a: `Use the form on this page, send a WhatsApp message or call ${phoneFull}. The front desk fixes a time with you. You can also walk in during OPD hours.`,
    },
    referral,
    opdHours,
    bothHelp,
    { q: 'Can I ask for a doctor by name?', a: 'Yes. Tell the front desk, and they check when that psychiatrist is in the OPD.' },
    medicines,
    { q: 'Can I book for a family member?', a: 'Yes. Request a call back and tell the front desk who the visit is for.' },
    familyComesToo,
    confidential,
    languages,
  ],
  emergency: [
    {
      q: 'Can we come without calling first?',
      a: `Yes. The psychiatric emergency is open 24x7. If you can, call ${phoneFull} on the way.`,
    },
    { q: 'What if there is immediate danger?', a: `Call 112 first. Then call us on ${phoneFull}.` },
    {
      q: 'Will the person be admitted?',
      a: 'Not always. A psychiatrist decides after seeing the person, and the family is told the plan.',
    },
    {
      q: 'What should we bring?',
      a: 'Medical history, current medicines and ID proof, if they are at hand. Do not delay coming to look for them.',
    },
    { q: 'Can the family stay informed?', a: 'Yes. The team tells the family what happens next and why, and answers questions.' },
    { ...insurance, q: 'Does insurance cover a hospital stay?' },
  ],
  inpatient: [
    whoStays,
    howLong,
    familyVisits,
    insurance,
    { q: 'What should we bring for admission?', a: 'Clothes, toiletries, medical history, current medicines and ID proof.' },
    { q: 'Is there 24-hour help?', a: 'Yes. Nursing is round the clock, and psychiatric emergency care is open 24x7.' },
    afterDischarge,
  ],
  counselling: [
    {
      q: 'What happens in the first session?',
      a: 'You talk about what brings you, at your own pace. The psychologist asks a few questions, and at the end you agree on a plan together.',
    },
    { q: 'Do psychologists prescribe medicines?', a: 'No. If you need medicines, a psychiatrist sees you.' },
    { q: 'Do you offer couples therapy and family counselling?', a: 'Yes. Sessions can be one to one, as a couple or as a family.' },
    {
      q: 'How many sessions will I need?',
      a: 'It depends on the person. Your psychologist explains the plan after the first session.',
    },
    { q: 'Do you offer counselling for children and teenagers?', a: 'Yes. A parent or guardian makes the request, and parents are part of every step.' },
    confidential,
    referral,
    languages,
  ],
  dayCare: [
    { q: 'What are the timings?', a: 'Monday to Saturday, 10 AM to 4 PM.' },
    { q: 'Does the person go home every day?', a: 'Yes. They are home by evening.' },
    { q: 'Who decides if day care is right?', a: 'A psychiatrist sees the person first and explains the options.' },
    { q: 'What if things get worse?', a: `Come to the psychiatric emergency, open 24x7, or call ${phoneFull}.` },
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
  rtms: [
    {
      q: 'Is rTMS the same as ECT?',
      a: 'No. During rTMS the person is awake, and the treatment is not meant to cause a seizure. ECT is given under general anaesthesia and is used for more severe illness.',
    },
    {
      q: 'What does it feel like?',
      a: 'Most people feel tapping on the scalp and hear loud clicks. Some find it uncomfortable at first. The team can pause or adjust the session.',
    },
    {
      q: 'Can medicines continue during rTMS?',
      a: 'Often, yes. The psychiatrist reviews them before the course starts. Please don’t stop or change a medicine without asking.',
    },
  ],
  ect: [
    {
      q: 'Can the family be involved?',
      a: 'Yes, if the person agrees. Family members can meet the psychiatrist and ask questions before consent is given.',
    },
    {
      q: 'What about driving and work?',
      a: 'No driving during the course unless the psychiatrist says it is fine. An adult should stay with the person for 24 hours after each session. Many people take time off work or study.',
    },
    {
      q: 'What happens after the course?',
      a: 'Follow-up continues with medicines, therapy or both, to lower the chance of the illness coming back.',
    },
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
    ...(listedDoctors.every((d) => d.registration)
      ? [{ q: 'How can I check a doctor’s registration?', a: 'Each profile shows the medical council registration number. You can look it up on the council’s website.' }]
      : []),
    languages,
  ],
  profile: [referral, familyComesToo, { q: 'What should I bring?', a: papers }, night],
  visit: [opdHours, night, referral, languages],
} as const satisfies Record<string, readonly Faq[]>;
