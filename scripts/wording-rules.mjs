/**
 * The wording rules of CLAUDE.md, section 3, as patterns. `check-wording.mjs` runs them on the built files, so a page
 * that breaks one can't be built. Whole words only: "stop", "top of the page" and "secure" are fine.
 */

/** A pattern for whole words. " " also matches a line break or a hard space, " ?" an optional one, "-" any kind of dash. */
const words = (pattern) => {
  const source = pattern.replaceAll(' ?', '\\s*').replaceAll(' ', '\\s+').replaceAll('-', '[-‐‑–—−]');
  return new RegExp(`(?<![\\p{L}\\p{N}])(?:${source})(?![\\p{L}\\p{N}])`, 'giu');
};

const medicines = [
  // Generic names
  'acamprosate|agomelatine|alprazolam|amisulpride|amitriptyline|aripiprazole|asenapine|atomoxetine|baclofen|blonanserin',
  'brexpiprazole|buprenorphine|bupropion|buspirone|carbamazepine|cariprazine|chlordiazepoxide|chlorpromazine|citalopram',
  'clobazam|clomipramine|clonazepam|clonidine|clozapine|desvenlafaxine|diazepam|disulfiram|divalproex|donepezil',
  'dosulepin|doxepin|duloxetine|escitalopram|esketamine|etizolam|fluoxetine|flupentixol|fluphenazine|fluvoxamine',
  'gabapentin|galantamine|guanfacine|haloperidol|iloperidone|imipramine|ketamine|lamotrigine|levosulpiride|lithium',
  'lorazepam|lurasidone|melatonin|memantine|methadone|methylphenidate|mianserin|milnacipran|mirtazapine|modafinil',
  'naloxone|naltrexone|nitrazepam|nortriptyline|olanzapine|oxazepam|oxcarbazepine|paliperidone|paroxetine|penfluridol',
  'pregabalin|propranolol|quetiapine|risperidone|rivastigmine|sertraline|thiamine|topiramate|tianeptine|trazodone',
  'trifluoperazine|trihexyphenidyl|valproate|valproic acid|varenicline|venlafaxine|vilazodone|vortioxetine|ziprasidone',
  'zolpidem|zopiclone|zuclopenthixol|nicotine (?:gum|patch|patches|lozenges?)',
  // Brand names
  'abilify|antabuse|ativan|campral|librium|prozac|risperdal|ritalin|rivotril|seroquel|suboxone|valium|xanax|zoloft|zyprexa',
  'admenta|alprax|clonotril|daxid|donep|encorate|etilaam|flunil|fludac|licab|lithosun|lonazep|mirtaz|nexito|oleanz|oxetol|paxidep',
  'petril|qutan|restyl|sizodon|stalopam|tegrital|tegretol|veniz|zapiz|zolfresh',
].join('|');

/**
 * `where` limits a rule: 'text' is what people see or hear (text, alt text, labels, titles, descriptions).
 * Without it, a rule also covers file names, addresses, scripts and hidden data.
 * `allow` lists the pages where the rule does not apply.
 */
export const rules = [
  { rule: 'cure', pattern: words('(?:in)?curable|curative|cur(?:e|es|ed|ing)') },
  { rule: 'guaranteed', pattern: words('guarantee(?:s|d|ing)?') },
  { rule: '100%', where: 'text', pattern: /(?<![\d.,])100\s*(?:%|％|per\s?cent(?!\p{L}))|hundred\s+per\s?cent(?!\p{L})/giu },
  { rule: 'best', pattern: words('best') },
  { rule: 'No.1', where: 'text', pattern: /(?<![\p{L}\p{N}])(?:no\.?\s*1|number\s+(?:one|1)|#\s*1)(?![\p{N}.,]*\d)(?!\p{L})/giu },
  { rule: 'success rate', pattern: words('success(?:ful)? (?:rates?|ratios?|percentages?)|recovery rates?|\\d+ ?(?:%|per ?cent) (?:success\\p{L}*|recover\\p{L}*|satisf\\p{L}*)') },
  { rule: 'before and after', pattern: words('before(?: |-)(?:and|&|/)(?: |-)after|before ?(?:-|/) ?after') },
  { rule: 'testimonials', pattern: words('testimonials?|success stor(?:y|ies)|stor(?:y|ies) of (?:healing|recovery|hope)|patients? stor(?:y|ies)|what (?:our )?(?:patients|families|people|clients) say') },
  { rule: 'ratings', where: 'text', pattern: /★|⭐|(?<![\p{L}\p{N}])(?:ratings?|(?:top|highly|best)[-\s]rated|(?:\d(?:\.\d)?|five|four)[-\s]?stars?|rated\s+\d(?:\.\d)?|\d(?:\.\d)?\s*(?:out\s+of|\/)\s*(?:5|10|five|ten)|(?:google|patients?|customer|online)\s+reviews?)(?![\p{L}\p{N}])/giu },
  {
    rule: 'patient counts',
    where: 'text',
    pattern: words(
      '(?:\\d[\\d,.]*\\+?|hundreds of|thousands of|(?:\\d+ )?(?:lakhs?|crores?)(?: of)?) (?:\\p{L}+ )?(?:patients|families|people|persons|lives|minds|clients|recoveries)|(?:patients|families|people|lives|minds) (?:treated|helped|served|healed|touched)',
    ),
  },
  { rule: 'fee amounts', where: 'text', pattern: /₹|(?<!\p{L})(?:rs\.?|inr)\s*\d|(?<!\p{L})rupees?(?!\p{L})|\d\s*(?:rs|inr)(?!\p{L})|\d\s*\/-|(?<!\p{L})(?:fees?|charges?|price)\s*(?:is|are|from|of|:)?\s*\d/giu },
  { rule: 'discounts', pattern: words('discount(?:s|ed)?|cash-?back|(?:special|limited|festival) offers?|\\d+ ?(?:%|per ?cent) off|free (?:consultation|session|visit|check-?up|assessment)s?|(?:consultation|session|visit|check-?up|assessment)s? (?:is |are )?free') },
  { rule: 'medicine names', pattern: words(medicines) },
  { rule: 'sexual or marital therapy', pattern: words('sex|sexual(?:ity)?|sexolog(?:y|ists?)|marital|marriage (?:counsel\\p{L}*|therap\\p{L}*)|erectile') },
  { rule: 'government bodies', where: 'text', pattern: /(?<![\p{L}\p{N}])(?:ICMR|NIE|NMC|MCI)(?![\p{L}\p{N}])|Indian Council of Medical Research|National Medical Commission|National Institute of Epidemiology/gu },
  { rule: 'government or insurer logos', where: 'files', pattern: words('icmr|nie|nmc|nabh|ayushman|aarogyasri|cghs|echs|star-health|hdfc|icici|bajaj|niva|bupa|insurers?|tpa') },
  { rule: 'insurer names', where: 'text', pattern: words('star health|hdfc ergo|icici lombard|bajaj allianz|niva bupa|care health|aditya birla|manipal ?cigna|new india assurance|aarogyasri|ayushman|cghs|echs') },
  { rule: 'recognition outside Home', pattern: words('nabh|(?:pre-)?accredit(?:ed|ation)|times of india|award(?:s|ed|-winning)?|certified'), allow: ['/'] },
  { rule: 'clinical psychologist', pattern: words('clinical psycholog(?:ist|ists|y)') },
  { rule: '"Dr." before a psychologist', pattern: words('(?:dr\\.?|doctor)(?: |-)*(?:\\p{L}\\.?(?: |-)*)?(?:ballepu|yamini|rapulu|gayathri|prathima)') },
  { rule: 'agency, vendor or developer names', pattern: words('digital-? ?architects?|digitalarchitect\\p{L}*|(?:designed|developed|powered|built|made|created) (?:by|with)|website by|vercel|netlify|astro|figma|tailwind(?:css)?|react|next\\.?js|wordpress') },
  { rule: 'vendor name Wanexa', pattern: words('wanexa') },
  // Arjun took this subject off the site on 28 Dec 2026.
  { rule: 'betting and gaming', pattern: words('betting|gambl\\p{L}*|gaming') },
  // Google Ads: this site is only for Google traffic, so none of these subjects may appear on it.
  { rule: 'alcohol', pattern: words('alcohol\\p{L}*|liquor|drinking|drunk\\p{L}*|sobriety|sober') },
  { rule: 'drugs', pattern: words('drugs?|narcotics?|opioids?|opiates?|cannabis|ganja|marijuana|weed|heroin|cocaine|brown sugar|smack|tobacco|gutk?ha|nicotine|cigarettes?|smok(?:e|er|ers|ing)|substances?(?: (?:use|abuse|misuse|dependence))?') },
  { rule: 'addiction', pattern: words('(?:de-? ?)?addict\\p{L}*') },
  { rule: 'detox', pattern: words('detox\\p{L}*|withdrawal (?:care|symptoms?|management)|supervised withdrawal|severe withdrawal') },
  { rule: 'rehab', pattern: words('rehab\\p{L}*') },
  { rule: '100-Day', pattern: words('(?:100|hundred) ?-? ?days?(?:-? ?programme)?') },
  // Pages, codes and trackers of the Meta campaign, which this site no longer has.
  { rule: 'Meta campaign', pattern: /(?<![\p{L}\p{N}-])\/?care\/|BLN-(?:ALC|DRG|HDP|WEB-M)(?![\p{L}\p{N}])|(?<![\p{L}\p{N}])(?:ALC|DRG|HDP)(?![\p{L}\p{N}])|fbclid|fbq|fbevents|[Ff]acebook|[Ii]nstagram|[Mm]eta pixel/gu },
  { rule: 'missing fact in [brackets]', where: 'text', pattern: /\[[^\]]*\]?|\](?!\S)/gu },
  { rule: 'placeholder text', where: 'text', pattern: words('to confirm|tba|tbd|tbc|to be (?:confirmed|announced)|pending|x{3,}|lorem ipsum|real photo needed|coming soon|undefined|null|NaN') },
];

/**
 * What a rule finds.
 * @param {{ rule: string, pattern: RegExp }} item
 * @param {string} text
 * @returns {string[]} each hit with the words around it
 */
export function hits({ pattern }, text) {
  return [...text.matchAll(pattern)].map((match) => {
    const from = Math.max(0, match.index - 30);
    return text.slice(from, match.index + match[0].length + 30).replace(/\s+/g, ' ').trim();
  });
}
