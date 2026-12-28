/**
 * Every number, address, ID and switch on the site lives in this file.
 *
 * '' means "not decided yet". The page leaves that part out, and `pnpm check:launch` fails until it is filled in.
 * Facts about the hospital that still need a yes are in `facts.ts`.
 */
export const settings = {
  /** Final web address, with https:// and no slash at the end (question 2). */
  siteUrl: 'https://www.bharosahospitals.info',

  /** The number people call. */
  phone: '+916301047730',
  /**
   * The WhatsApp number that gets the leads: country code first, no plus sign (question 1).
   * 93918 51459 takes WhatsApp and 63010 47730 takes calls (Sanjay, 28 Dec 2026). The codes and messages are in `leads.ts`.
   * While it is empty, every WhatsApp button stays off the site and only Call is left. The form still opens WhatsApp,
   * which then asks who to send the request to.
   * TEST_WHATSAPP is only for the browser tests, so that they never use the real number.
   */
  whatsapp: process.env.TEST_WHATSAPP ?? '919391851459',

  /**
   * The Google tag, from "bharosa-lb-nagar-tracking-setup.pdf" (28 Dec 2026). It runs on the address in `siteUrl` only,
   * so not on this computer and not on a preview. No labels of Bharosa Mind Center here, and no Google Tag Manager.
   */
  googleAds: {
    /** The account, shared with Bharosa Mind Center. */
    id: 'AW-18624322144',
    /** Conversion labels, the part after the slash in "AW-123/AbC". Calls: one label for each number, by its last five digits. */
    labels: {
      whatsapp: 'OOSPCLKN29YdEOC04rBF',
      form: 'MJFsCLWN29YdEOC04rBF',
      call_58886: 'rl_PCMeQs9YdEOC04rBF',
      /** 63010 47730: no label yet, so a call tap is not counted. */
      call_47730: '',
      /** 95050 58887 is not on the site yet. Its label is ready. */
      call_58887: 'fOMQCMqQs9YdEOC04rBF',
    },
  },
  /** Google Analytics, for this site only. */
  ga4Id: 'G-WHCMJQLGF2',

  /** Doctors whose place on this site is not confirmed (question 4). false: the page exists, but nothing links to it. */
  listDoctor: { priyanka: false, madhuVamsi: false, rajkumar: true },

  /**
   * Dr. Rahul Patley: Kannada, the publication counts, his posts, the fellowship, the course and the list of papers
   * (question 15). false: his profile shows his degrees only.
   */
  showPatleyHistory: false as boolean,
} as const;

/** The Google Maps search that every "Get directions" and map link opens. */
export const mapsQuery = 'Bharosa Neuro Psychiatry Hospital, Karmanghat, LB Nagar, Hyderabad 500079';
