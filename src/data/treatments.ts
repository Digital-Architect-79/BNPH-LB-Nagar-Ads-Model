/** The text of /rtms-treatment/ and /ect-treatment/, from "bharosa-rtms-and-ect-page-content-both-websites.pdf" (31 Dec 2026). */
import type { PanelRow } from '../components/sections/PanelRows.astro';
import type { ArtName } from './art.ts';
import type { faqs } from './faqs.ts';
import { trust, type TrustItem } from './trust.ts';

export interface Treatment {
  /** Short name, above the headings. */
  name: string;
  /** Main heading of the page. */
  title: string;
  /** Under the main heading. */
  summary: string;
  /** The strip under the hero: what people ask first. */
  facts: readonly TrustItem[];
  what: string;
  about: string;
  /** The light box, and the note under both boxes. */
  advised: { title: string; items: readonly string[]; note: string };
  /** The dark box. */
  aside: { title: string; items: readonly string[] };
  stepsTitle: string;
  steps: readonly { art: ArtName; title: string; text: string }[];
  /** Drawing beside the panel "Course and side effects". */
  art: ArtName;
  goodToKnow: readonly PanelRow[];
  questions: keyof typeof faqs;
}

export const treatments = {
  rtms: {
    name: 'rTMS',
    title: 'rTMS treatment in LB Nagar, Hyderabad',
    summary: 'Magnetic pulses over the scalp, given while the person is awake. The first step is a consultation with a psychiatrist.',
    facts: [
      { figure: 'Awake', label: 'No surgery, no anaesthesia' },
      { figure: '4 to 6 weeks', label: 'Commonly, five days a week' },
      { figure: 'No referral', label: 'Book directly or come to the OPD' },
      trust.opd,
    ],
    what: 'What is rTMS?',
    about: 'rTMS is short for repetitive transcranial magnetic stimulation. Many people call it TMS therapy. A coil held against the scalp sends short magnetic pulses to one part of the brain. There is no surgery and no anaesthesia.',
    advised: {
      title: 'When a psychiatrist may advise it',
      items: [
        'Depression that has not improved enough with medicines',
        'Side effects that make medicines hard to continue',
      ],
      note: 'The psychiatrist first looks at the diagnosis, past treatment and general health. rTMS does not suit everyone, and results differ from person to person.',
    },
    aside: {
      title: 'Tell the psychiatrist about',
      items: [
        'Metal in or near the head, other than dental fillings',
        'A pacemaker, cochlear implant or other implanted device',
        'Epilepsy, a past seizure or a serious head injury',
        'Pregnancy, and every medicine being taken',
      ],
    },
    stepsTitle: 'How rTMS works, step by step',
    steps: [
      { art: 'psychiatry-consultation', title: 'Consultation', text: 'A psychiatrist decides if rTMS is suitable and explains the other options.' },
      { art: 'step-plan', title: 'Setting up', text: 'The team finds the right coil position and strength. This first visit takes longer.' },
      { art: 'care-breathing', title: 'The session', text: 'The person sits in a chair, awake, with ear protection. It can take up to about 40 minutes.' },
      { art: 'day-care', title: 'Afterwards', text: 'Most people go back to their usual day. The psychiatrist reviews progress.' },
    ],
    art: 'evidence',
    goodToKnow: [
      { icon: 'calendar', title: 'How long is a course?', text: 'Commonly five days a week for four to six weeks. The psychiatrist sets the plan for each person.' },
      { icon: 'info', title: 'Common side effects', text: 'Some people have scalp discomfort, a headache or light twitching of the face during a session. These usually settle.' },
      { icon: 'activity', title: 'Rare side effects', text: 'Serious effects, such as a seizure, are rare, and the checks before treatment help to lower that risk.' },
      { icon: 'phone', title: 'Ask if rTMS is suitable', text: 'The first step is an OPD consultation, Monday to Saturday, 9 AM to 9 PM. No referral is needed.' },
    ],
    questions: 'rtms',
  },
  ect: {
    name: 'ECT',
    title: 'ECT treatment in Hyderabad, given under anaesthesia',
    summary: 'A treatment under general anaesthesia, planned with written consent. The first step is a consultation with a psychiatrist.',
    facts: [
      { figure: 'Asleep', label: 'Under a short general anaesthetic' },
      { figure: '6 to 12 sessions', label: 'Usually, two or three a week' },
      { figure: 'In writing', label: 'Consent, before the course starts' },
      trust.opd,
    ],
    what: 'What is ECT?',
    about: 'Electroconvulsive therapy, or ECT, is used for some severe mental illnesses. The person is asleep under a short general anaesthetic and has a muscle relaxant. A small, controlled electric current then causes a brief seizure in the brain, while the team watches the heartbeat, breathing and oxygen.',
    advised: {
      title: 'When a psychiatrist may advise it',
      items: [
        // The PDF says "eating or drinking". The wording check reads "drinking" as alcohol, and so might Google.
        'Severe depression, when other treatment has not worked or the person has stopped taking food or water',
        'Catatonia, when a person may stop moving, speaking or responding',
        'Severe mania or psychosis that has not settled with medicines',
      ],
      note: 'The psychiatrist explains why ECT is being considered and what the other choices are.',
    },
    aside: {
      title: 'Consent comes first',
      items: [
        'The benefits, risks and other options are explained before anyone signs.',
        'Consent is taken in writing. It can be withdrawn at any time, even during the course.',
        'For anyone under 18, the law asks for the guardian’s informed consent and prior permission from the Mental Health Review Board.',
        'ECT is always planned. It is not given as emergency treatment.',
      ],
    },
    stepsTitle: 'How an ECT session works',
    steps: [
      { art: 'psychiatry-consultation', title: 'Health checks', text: 'An anaesthetist checks that a short anaesthetic is suitable. The team says when to stop food and drink.' },
      { art: 'sleep', title: 'Going to sleep', text: 'The anaesthetic and muscle relaxant are given through a small drip in the arm.' },
      { art: 'acute-care', title: 'The treatment', text: 'The current lasts a few seconds. The person is asleep throughout.' },
      { art: 'families', title: 'Waking up', text: 'Staff stay close until the person is fully awake and steady.' },
    ],
    art: 'terms',
    goodToKnow: [
      { icon: 'shield-check', title: 'Always under anaesthesia', text: 'This is called modified ECT. The law does not allow ECT without anaesthesia and a muscle relaxant.' },
      { icon: 'calendar', title: 'How long is a course?', text: 'Usually 6 to 12 sessions, two or three a week. The psychiatrist checks progress and memory along the way.' },
      { icon: 'info', title: 'Common side effects', text: 'Headache, aching muscles, nausea and confusion on waking usually pass within hours. Memory problems are also common during a course. Most improve in the weeks after it, but some memories from around that time may not return.' },
      { icon: 'activity', title: 'Rare side effects', text: 'Serious problems are rare, and are mainly those of a general anaesthetic.' },
      { icon: 'phone', title: 'Talk to a psychiatrist about ECT', text: 'Bring old prescriptions, reports and a list of current medicines to the OPD.' },
    ],
    questions: 'ect',
  },
} as const satisfies Record<string, Treatment>;
