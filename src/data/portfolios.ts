/**
 * What a doctor's profile says beyond the facts in src/config/doctors.ts. It follows the doctors' own websites, without
 * the parts this site may not show: awards, talks on addiction, and treatments the hospital has not confirmed here.
 * Everything in this file is on the lists in src/config/facts.ts until the doctor says yes.
 */
import { settings } from '../config/settings.ts';
import type { ArtName } from './art.ts';
import type { TrustItem } from './trust.ts';

interface Entry {
  title: string;
  text: string;
}
export interface Portfolio {
  /** One or two sentences under the name. */
  intro: string;
  /** Four figures under the hero. Years of experience and languages come from doctors.ts. */
  figures: readonly TrustItem[];
  treats: { lead: string; items: readonly (Entry & { art: ArtName })[] };
  services: { title: string; text: string; list: readonly string[] };
  about: { title: string; quote?: string; text: string };
  journey: readonly (Entry & { when: string })[];
  research?: { title: string; text: string; list: readonly (Entry & { kind: 'book' | 'paper' })[] };
}

const emergency: TrustItem = { figure: '24x7', label: 'Psychiatric emergency at LB Nagar' };
const now = (role: string) => ({ when: 'Now', title: role, text: 'Bharosa Neuro Psychiatry Hospital, LB Nagar, Hyderabad' });

/** Card texts used by more than one doctor. */
const mood = 'Low mood, loss of interest and energy lasting weeks.';
const highsAndLows = 'Highs and lows in mood, and care to help prevent relapse.';
const psychosis = 'Hearing voices, unusual beliefs and long-term recovery.';
const worry = 'Constant worry, panic attacks and physical anxiety.';

/**
 * Dr. Patley's posts, courses and publications (question 15). They come from his own website, whose notes name his CV of
 * 2026 as the source of the counts. They stay off the page until he confirms them: settings.showPatleyHistory.
 */
const patleyHistory: Pick<Portfolio, 'intro' | 'figures' | 'about' | 'journey' | 'research'> = {
  intro: 'Dr. Patley trained in psychiatry at NIMHANS, Bengaluru, and has worked in India and Australia. He sees adults, children and older adults.',
  figures: [
    { figure: '41', label: 'Research articles in journals' },
    { figure: '35', label: 'Chapters in books and manuals' },
    { figure: '2', label: 'Books edited for doctors and counsellors' },
  ],
  about: {
    title: 'Training at NIMHANS, work in India and Australia',
    text: 'After his MBBS in Hyderabad, Dr. Rahul Patley completed his MD in Psychiatry and a post-doctoral fellowship at NIMHANS, Bengaluru. He has worked as a psychiatrist with Monash Health in Melbourne and as Assistant Professor of Psychiatry at NIMHANS.',
  },
  journey: [
    { when: 'MBBS', title: 'Osmania Medical College', text: 'Hyderabad' },
    { when: 'MD', title: 'MD (Psychiatry), NIMHANS', text: 'National Institute of Mental Health and Neurosciences, Bengaluru' },
    { when: 'Fellowship', title: 'Post-doctoral Fellowship, Community Mental Health', text: 'NIMHANS, Bengaluru' },
    { when: 'Australia', title: 'Psychiatrist, Mental Health Unit', text: 'Monash Health, Melbourne' },
    { when: 'Faculty', title: 'Assistant Professor of Psychiatry', text: 'NIMHANS, Bengaluru' },
    { when: 'Course', title: 'Leadership Management Course for Psychiatrists', text: 'Royal Australian and New Zealand College of Psychiatrists' },
    { when: 'Now', title: 'Chief Consultant Psychiatrist', text: 'All Bharosa branches' },
  ],
  research: {
    title: 'Books and selected papers',
    text: 'Community psychiatry and care at a distance, published with colleagues at NIMHANS.',
    list: [
      { kind: 'book', title: 'Primary Care Psychiatry: A Clinician’s Companion', text: 'Editor. NIMHANS Publication No. 257, 2024' },
      { kind: 'book', title: 'Handbook for Lay Counsellors', text: 'Editor. NIMHANS Publication No. 243, 2023' },
      { kind: 'paper', title: 'Technology-driven innovative model for integrating mental healthcare into primary care: example from Chhattisgarh', text: 'Psychiatry Research, 2025' },
      { kind: 'paper', title: 'Nationally representative epidemiological study of social anxiety disorder from India', text: 'Indian Journal of Psychiatry, 2023' },
      { kind: 'paper', title: 'Telephonic follow-up during COVID-19 to maintain continuity of care for persons with psychiatric disorders', text: 'Asian Journal of Psychiatry, 2021' },
    ],
  },
};

export const portfolios: Record<string, Portfolio> = {
  'dr-b-nikitha-reddy': {
    intro: 'Dr. Reddy sees adults and older adults for psychosis, depression, bipolar disorder, anxiety, OCD and memory problems.',
    figures: [{ figure: 'MD', label: 'Psychiatry, IMH Visakhapatnam' }, emergency],
    treats: {
      lead: 'Care for adults and older adults, from the first assessment to follow-ups. Not sure what fits? Ask us.',
      items: [
        { art: 'schizophrenia', title: 'Schizophrenia and psychosis', text: 'Hearing or seeing things others do not, or fixed unusual beliefs.' },
        { art: 'depression', title: 'Depression', text: 'Low mood, loss of interest, poor sleep and tiredness for two weeks or more.' },
        { art: 'bipolar', title: 'Bipolar disorder', text: 'Low periods that alternate with high energy, little sleep and racing thoughts.' },
        { art: 'anxiety', title: 'Anxiety disorders', text: 'Constant worry, panic attacks, or fear that gets in the way of daily life.' },
        { art: 'ocd', title: 'OCD', text: 'Unwanted, repeated thoughts and the urge to check, clean or repeat.' },
        { art: 'memory-clinic', title: 'Dementia and memory problems', text: 'Forgetfulness, confusion or changed behaviour in older adults.' },
        { art: 'assess-neurocognitive', title: 'Neuropsychiatric conditions', text: 'Symptoms linked to neurological illness, head injury or other medical conditions.' },
      ],
    },
    services: {
      title: 'Care for serious and long-term mental illness',
      text: 'Schizophrenia, bipolar disorder and severe depression often need care over months or years: careful medicine choices, regular review, support during relapse and, when needed, a hospital stay.',
      list: [
        'Full psychiatric assessment',
        'Medicine planning and regular review',
        'Dementia and cognitive assessment',
        'Suicide and behavioural risk assessment',
        'Treatment-resistant conditions',
        'Inpatient care',
      ],
    },
    about: {
      title: 'Accurate diagnosis first, then treatment that fits your life',
      quote: 'My approach emphasises accurate diagnosis, personalised treatment planning, collaborative decision-making and continuity of care.',
      text: 'Dr. B. Nikitha Reddy leads psychiatry at Bharosa LB Nagar. The diagnosis and the options are explained, and decisions are made together with you and your family.',
    },
    journey: [
      { when: '2014 to 2019', title: 'MBBS', text: 'Kamineni Academy of Medical Sciences and Research Centre, Hyderabad' },
      { when: '2022 to 2025', title: 'MD (Psychiatry)', text: 'IMH Visakhapatnam' },
      now('Chief Psychiatrist'),
      { when: 'Member', title: 'Indian Psychiatric Society', text: 'Professional membership' },
    ],
  },
  'dr-a-uday-kiran': {
    intro: 'Dr. Uday Kiran founded Bharosa Neuro Psychiatry Hospital in LB Nagar in 2018, and sees adults and families.',
    figures: [{ figure: '2018', label: 'Founded Bharosa in LB Nagar' }, { figure: 'MD', label: 'Psychiatry, Osmania Medical College' }],
    treats: {
      lead: 'Psychiatric care for adults, with the family part of the plan.',
      items: [
        { art: 'depression', title: 'Depression', text: mood },
        { art: 'anxiety', title: 'Anxiety and panic', text: worry },
        { art: 'bipolar', title: 'Bipolar disorder', text: highsAndLows },
        { art: 'schizophrenia', title: 'Schizophrenia', text: psychosis },
        { art: 'sleep', title: 'Sleep problems', text: 'Trouble falling asleep, waking at night or not feeling rested.' },
      ],
    },
    services: {
      title: 'Medicine, therapy and family support in one plan',
      text: 'The first visit looks at symptoms, sleep, physical health and life at home. The plan is written down, so everyone knows the next step.',
      list: ['Psychiatric assessment and diagnosis', 'Treatment plans with our psychologists', 'Family support as part of care', 'Follow-ups with the same doctor'],
    },
    about: {
      title: 'Good psychiatric care, close to home',
      quote: 'Mental health care is not a privilege, it is a basic human necessity.',
      text: 'Dr. A. Uday Kiran trained in general medicine before moving into psychiatry. He started Bharosa so families would not have to travel far, or wait long, for good psychiatric care.',
    },
    journey: [
      { when: '2008 to 2014', title: 'MBBS', text: 'Kamineni Medical College' },
      { when: '2014 to 2016', title: 'Junior Residency', text: 'General Medicine' },
      { when: '2016 to 2018', title: 'Clinical practice', text: 'Psychiatry' },
      { when: '2018', title: 'Founded Bharosa Neuro Psychiatry Hospital', text: 'LB Nagar, Hyderabad' },
      { when: '2022 to 2025', title: 'MD (Psychiatry)', text: 'Osmania Medical College' },
      now('Founder and Chief Psychiatrist'),
      { when: 'Author', title: 'Peace of Mind Formula', text: 'A practical guide to everyday mental health' },
    ],
  },
  'dr-rahul-patley': {
    intro: 'Dr. Patley trained in psychiatry at NIMHANS, Bengaluru. He sees adults, children and older adults.',
    figures: [{ figure: 'MD', label: 'Psychiatry, NIMHANS' }, { figure: 'MBBS', label: 'Osmania Medical College' }, emergency],
    treats: {
      lead: 'Psychiatric care for adults, children and older adults.',
      items: [
        { art: 'depression', title: 'Depression', text: mood },
        { art: 'anxiety', title: 'Anxiety and panic', text: worry },
        { art: 'bipolar', title: 'Bipolar disorder', text: highsAndLows },
        { art: 'schizophrenia', title: 'Psychosis', text: psychosis },
        { art: 'ocd', title: 'OCD', text: 'Intrusive thoughts and repeated checking or cleaning.' },
        { art: 'child-and-adolescent', title: 'Child and adolescent', text: 'Behaviour, attention, mood and school difficulties.' },
        { art: 'memory-clinic', title: 'Older adults', text: 'Memory problems, late-life depression and behaviour.' },
      ],
    },
    services: {
      title: 'A plan you understand',
      text: 'The first consultation covers the history, an examination and any tests needed, with family if you wish. The diagnosis is explained in plain words, with medicine, therapy or both.',
      list: ['Adult psychiatry', 'Child and adolescent psychiatry', 'Older adults and memory', 'Psychiatric emergencies', 'Mental health care alongside a physical illness'],
    },
    about: {
      title: 'Trained at Osmania and NIMHANS',
      text: 'Dr. Rahul Patley completed his MBBS at Osmania Medical College, Hyderabad, and his MD in Psychiatry at NIMHANS, Bengaluru.',
    },
    journey: [
      { when: 'MBBS', title: 'Osmania Medical College', text: 'Hyderabad' },
      { when: 'MD', title: 'MD (Psychiatry), NIMHANS', text: 'National Institute of Mental Health and Neurosciences, Bengaluru' },
      { when: 'Now', title: 'Chief Consultant Psychiatrist', text: 'All Bharosa branches' },
    ],
    ...(settings.showPatleyHistory ? patleyHistory : {}),
  },
  'dr-rajkumar-garkipati': {
    intro: 'Dr. Rajkumar sees adults for depression, anxiety, OCD, bipolar disorder and schizophrenia.',
    figures: [{ figure: 'MD', label: 'Psychiatry, Government Medical College, Anantapur' }, { figure: 'Adults', label: 'Outpatient and inpatient care' }, emergency],
    treats: {
      lead: 'Outpatient and inpatient psychiatric care for adults.',
      items: [
        { art: 'depression', title: 'Depression', text: mood },
        { art: 'anxiety', title: 'Anxiety and OCD', text: 'Constant worry, panic and intrusive thoughts.' },
        { art: 'bipolar', title: 'Bipolar disorder', text: highsAndLows },
        { art: 'schizophrenia', title: 'Schizophrenia', text: psychosis },
      ],
    },
    services: {
      title: 'Care that covers the whole picture',
      text: 'Every plan starts with a careful assessment. Treatment is reviewed at each follow-up and changed when it needs to be.',
      list: ['Psychiatric assessment and diagnosis', 'Medicine planning and regular review', 'Psychiatric emergency care', 'Inpatient care at Bharosa LB Nagar'],
    },
    about: {
      title: 'Evidence-based psychiatry',
      quote: 'I am committed to evidence-based, patient-centred psychiatric care.',
      text: 'In residency, Dr. Rajkumar Garkipati treated mood, psychotic and anxiety disorders and OCD, and managed psychiatric emergencies with teams from several specialties.',
    },
    journey: [
      { when: '2014 to 2020', title: 'MBBS', text: 'Jonelta Foundation School of Medicine, UPHSD, Manila' },
      { when: '2022 to 2025', title: 'MD (Psychiatry)', text: 'Government Medical College, Anantapur' },
      now('Psychiatrist'),
    ],
    research: {
      title: 'Medicines, memory and thinking',
      text: 'How the combined load of some medicines affects memory in severe mental illness.',
      list: [
        { kind: 'paper', title: 'The impact of anticholinergic burden on cognitive functioning in severe mental disorders', text: 'Journal of Cardiovascular Disease Research, 2024' },
        { kind: 'paper', title: 'Anticholinergic burden and cognition in schizophrenia, bipolar disorder and major depression', text: 'Paper presentation, IPSOCON, Guntur, 2023' },
      ],
    },
  },
};
