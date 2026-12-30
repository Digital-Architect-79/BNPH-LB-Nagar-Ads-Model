/** The text of /rtms-treatment/ and /ect-treatment/, from "bharosa-rtms-and-ect-page-content-both-websites.pdf" (31 Dec 2026). */
import type { Faq } from './faqs.ts';
import { pages } from './pages.ts';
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
  /** A line that stands out under the text. */
  aboutNote?: string;
  advised: { title: string; items: readonly string[]; note: string };
  /** The second column. `dark`: the dark box. */
  aside: { title: string; items: readonly string[]; dark?: boolean };
  stepsTitle: string;
  steps: readonly { title: string; text: string }[];
  course: string;
  sideEffects: string;
  questions: readonly Faq[];
  action: { title: string; text: string };
  /** The page about the other treatment. */
  other: { text: string; href: string };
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
      { title: 'Consultation', text: 'A psychiatrist decides if rTMS is suitable and explains the other options.' },
      { title: 'Setting up', text: 'The team finds the right coil position and strength. This first visit takes longer.' },
      { title: 'The session', text: 'The person sits in a chair, awake, with ear protection. It can take up to about 40 minutes.' },
      { title: 'Afterwards', text: 'Most people go back to their usual day. The psychiatrist reviews progress.' },
    ],
    course: 'Commonly five days a week for four to six weeks. The psychiatrist sets the plan for each person.',
    sideEffects:
      'Some people have scalp discomfort, a headache or light twitching of the face during a session. These usually settle. Serious effects, such as a seizure, are rare, and the checks before treatment help to lower that risk.',
    questions: [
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
    action: {
      title: 'Ask if rTMS is suitable',
      text: 'The first step is an OPD consultation, Monday to Saturday, 9 AM to 9 PM. No referral is needed.',
    },
    other: { text: 'Read about ECT', href: pages.ect.path },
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
    aboutNote: 'This is called modified ECT. The law does not allow ECT without anaesthesia and a muscle relaxant.',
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
      dark: true,
    },
    stepsTitle: 'How an ECT session works',
    steps: [
      { title: 'Health checks', text: 'An anaesthetist checks that a short anaesthetic is suitable. The team says when to stop food and drink.' },
      { title: 'Going to sleep', text: 'The anaesthetic and muscle relaxant are given through a small drip in the arm.' },
      { title: 'The treatment', text: 'The current lasts a few seconds. The person is asleep throughout.' },
      { title: 'Waking up', text: 'Staff stay close until the person is fully awake and steady.' },
    ],
    course: 'Usually 6 to 12 sessions, two or three a week. The psychiatrist checks progress and memory along the way.',
    sideEffects:
      'Headache, aching muscles, nausea and confusion on waking are common and usually pass within hours. Memory problems are also common during a course. Most improve in the weeks after it, but some memories from around that time may not return. Serious problems are rare, and are mainly those of a general anaesthetic.',
    questions: [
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
    action: {
      title: 'Talk to a psychiatrist about ECT',
      text: 'Bring old prescriptions, reports and a list of current medicines to the OPD.',
    },
    other: { text: 'Read about rTMS', href: pages.rtms.path },
  },
} as const satisfies Record<string, Treatment>;
