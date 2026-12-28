import assert from 'node:assert/strict';
import { test } from 'node:test';
import { checkFile } from '../../scripts/check-wording.mjs';

const rulesFor = (file, text) => [...new Set(checkFile(file, `<!doctype html><title>x</title><p>${text}</p>`).map((problem) => problem.rule))];
const PAGE = 'about/index.html';
const HOME = 'index.html';

test('words that are never allowed are found on every page', () => {
  const bad = {
    cure: ['We cure depression', 'a curable illness', 'Cured in weeks'],
    guaranteed: ['Results guaranteed', 'our guarantee'],
    '100%': ['100% safe', '100 % safe', '100<b>%</b> safe', '100 percent', 'one hundred per cent'],
    best: ['The best doctors', 'BEST care'],
    'No.1': ['No.1 hospital', 'No. 1 in Hyderabad', 'the number one choice', 'Number 1 hospital', '#1 clinic'],
    'success rate': ['a high success rate', 'success\nrates', '95% success', '90 percent recovery'],
    'before and after': ['before and after photos', 'before &amp; after', 'before-and-after'],
    testimonials: ['Testimonials', 'success stories', '100 Stories of Healing', 'patient stories', 'What our patients say'],
    ratings: ['Ratings', '4.9 stars', '★★★★★', 'top-rated', 'five star care', 'Rated 4.9 on Google', '4.8 out of 5', 'Google reviews'],
    'patient counts': ['10,000+ patients', '5000 happy families', 'thousands of patients', '2 lakh people', 'Patients treated: 10,000+', '2400+ minds healed'],
    'fee amounts': ['₹500', 'Rs. 500', 'Rs 1,000', 'INR 500', '500 rupees', '500/-', 'Fee 500 Rs', 'Fees from 500'],
    discounts: ['Discount', '20% off', 'free consultation', 'First consultation free', '50 percent off', 'Special offer'],
    'medicine names': ['Lithium', 'escitalopram', 'Xanax', 'Nexito', 'sodium valproate'],
    'sexual or marital therapy': ['sexual health', 'marital therapy', 'marriage counselling', 'Marriage counsellor', 'Sexologists'],
    'government bodies': ['ICMR approved', 'NMC', 'National Medical Commission'],
    'clinical psychologist': ['Clinical psychologist', 'clinical psychology'],
    '"Dr." before a psychologist': ['Dr. Ballepu Yamini', 'Dr Prathima', 'Doctor Gayathri', 'Dr. B. Yamini'],
    'agency, vendor or developer names': ['Designed by X', 'Powered by Vercel', 'Digital Architects'],
    'vendor name Wanexa': ['Wanexa'],
    'betting and gaming': ['Betting app help', 'online gaming', 'Gambling disorder'],
    'missing fact in [brackets]': ['[Years to confirm]', 'open [bracket'],
    'placeholder text': ['Details to confirm', 'Real photo needed', 'undefined', 'Reg. No. XXXX', 'OPD days: TBA'],
  };
  for (const [rule, samples] of Object.entries(bad)) {
    for (const sample of samples) {
      for (const file of [PAGE, HOME, 'privacy/index.html']) assert.ok(rulesFor(file, sample).includes(rule), `"${sample}" should break "${rule}" on ${file}`);
    }
  }
});

test('recognition is allowed on Home only', () => {
  for (const text of ['NABH Entry Level Pre-Accredited', 'Times of India health award 2026']) {
    assert.deepEqual(rulesFor(HOME, text), []);
    assert.deepEqual(rulesFor(PAGE, text), ['recognition outside Home']);
  }
});

test('subjects that Google Ads restricts, and what is left of the Meta campaign, never reach a page', () => {
  const bad = {
    alcohol: ['alcohol', 'Alcoholism', 'drinking'],
    drugs: ['drug', 'Drugs', 'opioids', 'Cannabis', 'tobacco', 'smoking', 'substance use'],
    addiction: ['de-addiction', 'De-Addiction', 'deaddiction', 'de addiction', 'de‑addiction', 'De—addiction', 'de - addiction', 'Addiction psychiatry', 'addicted'],
    detox: ['detox', 'Detoxification', 'supervised withdrawal'],
    rehab: ['rehab', 'Rehabilitation'],
    '100-Day': ['100-Day', '100 days', '100day', '100 - Day', 'hundred-day'],
    'Meta campaign': ['/care/drugs/', 'BLN-ALC-M', 'BLN-WEB-M', 'our Facebook page', 'Meta pixel'],
  };
  for (const [rule, samples] of Object.entries(bad)) {
    for (const sample of samples) {
      assert.ok(rulesFor(PAGE, sample).includes(rule), `"${sample}" should break "${rule}"`);
    }
  }
});

test('ordinary sentences pass', () => {
  const fine = [
    'Trying to stop, and going back to it',
    'The date at the top of the page',
    'We keep the website secure',
    'What we offer',
    'Plot No. 144, Mythripuram, Road No. 14, TSMC Reg. No. 12065',
    'Call +91 95050 58886 or 112',
    'Your consent, and withdrawing it',
    'Follow-ups, day care and inpatient care',
    'Someone who cannot be safely cared for at home',
    'Daily psychiatrist review',
    'Medicine planning and regular review',
    'NIMHANS Publication No. 257, 2024',
    '41 research articles in journals',
    'Fees are paid at the hospital',
    'Care in English, Telugu and Hindi. Open 24x7. 6+ years of experience',
  ];
  for (const text of fine) assert.deepEqual(rulesFor(PAGE, text), [], text);
});

test('hidden places are read too', () => {
  const rules = (file, content) => checkFile(file, content).map((problem) => problem.rule);
  assert.deepEqual(rules(PAGE, '<img src="/a.webp" alt="Rehab room">'), ['rehab']);
  assert.deepEqual(rules(PAGE, '<meta name="description" content="Drug care">'), ['drugs']);
  assert.deepEqual(rules(PAGE, '<meta property="og:title" content="The best care">'), ['best']);
  assert.deepEqual(rules(PAGE, '<script type="application/ld+json">{"name":"Detox"}</script>'), ['detox']);
  assert.deepEqual(rules(PAGE, '<!-- alcohol -->'), ['alcohol']);
  assert.deepEqual(rules(PAGE, '<a href="https://wa.me/?text=Drug%20care">x</a>'), ['drugs']);
  assert.deepEqual(rules('assets/detox-room.Ab12Cd34.webp', ''), ['detox']);
  assert.deepEqual(rules('assets/site.Ab12Cd34.js', 'const a="BLN-DRG-M"'), ['Meta campaign']);
  assert.deepEqual(rules('assets/picture.Ab12Cd34.svg', '<svg><title>Rehab</title></svg>'), ['rehab']);
  assert.deepEqual(rules('sitemap.xml', '<loc>/care/drugs/</loc>'), ['drugs', 'Meta campaign']);
  assert.deepEqual(rules('assets/rehab2.Ab12Cd34.webp', ''), ['rehab']);
  assert.deepEqual(rules('assets/picture.Ab12Cd34.svg', '<svg><g inkscape:label="Alcohol"/></svg>'), ['alcohol']);
  assert.deepEqual(rules('assets/site.Ab12Cd34.js', 'a.textContent="The Rs 500 visit"'), ['fee amounts']);
  assert.deepEqual(rules('assets/site.Ab12Cd34.css', 'a::after{content:"5 stars"}'), ['ratings']);
  assert.deepEqual(rules('assets/site.Ab12Cd34.css', '/*! tailwindcss | MIT */ a{width:100%}'), []);
});
