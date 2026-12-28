/**
 * Every number, address, ID and switch on the site lives in this file.
 *
 * '' means "not decided yet". The page leaves that part out, and `pnpm check:launch` fails until it is filled in.
 * Facts about the hospital that still need a yes are in `facts.ts`.
 */
export const settings = {
  /** Final web address, with https:// and no slash at the end (question 2). Empty: preview only. */
  siteUrl: '',

  /** The number people call. */
  phone: '+919505058886',
  /**
   * The WhatsApp number that gets the leads: country code first, no plus sign (question 1).
   * The two candidates are '919505058886' and '916304939820'.
   * While it is empty, WhatsApp opens with the message typed but without a contact, so previews can still be tested.
   */
  whatsapp: '',

  /** Google tag: pages outside /care/ only, and only in a build made with TRACKING=on. */
  googleAds: {
    /** AW-… */
    id: '',
    /** Conversion labels, the part after the slash in "AW-123/AbC". */
    labels: { whatsapp: '', call: '', form: '' },
  },
  /** G-… */
  ga4Id: '',

  /** Meta pixel: pages outside /care/ only (question 5), and only in a build made with TRACKING=on. */
  metaPixelId: '726965446828601',
  /** Will Meta show ads to people who visited this site (question 8)? Decides the wording of privacy section 6. */
  metaRetargeting: false,

  /** Dr. Priyanka and Dr. Madhu Vamsi Ganduri (question 4). false: their pages exist, but nothing links to them. */
  listUnconfirmedDoctors: false,
} as const;

/** The Google Maps search that every "Get directions" and map link opens. */
export const mapsQuery = 'Bharosa Neuro Psychiatry Hospital, Karmanghat, LB Nagar, Hyderabad 500079';
