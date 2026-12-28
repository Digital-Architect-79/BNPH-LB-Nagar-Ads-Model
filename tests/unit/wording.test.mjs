import assert from 'node:assert/strict';
import { test } from 'node:test';
import { checkFile } from '../../scripts/check-wording.mjs';

const rulesFor = (file, text) => [...new Set(checkFile(file, `<!doctype html><title>x</title><p>${text}</p>`).map((problem) => problem.rule))];
const GOOGLE = 'about/index.html';
const CARE = 'care/alcohol/index.html';
const HOME = 'index.html';

test('words that are never allowed are found on every page', () => {
  const bad = {
    cure: ['We cure depression', 'a curable illness', 'Cured in weeks'],
    guaranteed: ['Results guaranteed', 'our guarantee'],
    '100%': ['100% safe', '100 % safe', '100<b>%</b> safe', '100 percent', 'one hundred per cent'],
    best: ['The best doctors', 'BEST care'],
    'No.1': ['No.1 hospital', 'No. 1 in Hyderabad', 'the number one choice', '#1 clinic'],
    'success rate': ['a high success rate', 'success\nrates'],
    'before and after': ['before and after photos', 'before &amp; after'],
    testimonials: ['Testimonials', 'success stories', '100 Stories of Healing', 'patient stories'],
    ratings: ['Ratings', '4.9 stars', '★★★★★', 'top-rated', 'five star care'],
    'patient counts': ['10,000+ patients', '5000 happy families', 'thousands of patients', '2 lakh people'],
    'fee amounts': ['₹500', 'Rs. 500', 'Rs 1,000', 'INR 500', '500 rupees', '500/-'],
    discounts: ['Discount', '20% off', 'free consultation', 'Special offer'],
    'medicine names': ['Lithium', 'escitalopram', 'Xanax', 'sodium valproate'],
    'sexual or marital therapy': ['sexual health', 'marital therapy', 'marriage counselling'],
    'government bodies': ['ICMR approved', 'NMC', 'National Medical Commission'],
    'clinical psychologist': ['Clinical psychologist', 'clinical psychology'],
    '"Dr." before a psychologist': ['Dr. Ballepu Yamini', 'Dr Prathima', 'Doctor Gayathri'],
    'agency, vendor or developer names': ['Designed by X', 'Powered by Vercel', 'Digital Architects'],
    'vendor name Wanexa': ['Wanexa'],
    'betting and gaming': ['Betting app help', 'online gaming', 'Gambling disorder'],
    'missing fact in [brackets]': ['[Years to confirm]', 'open [bracket'],
    'placeholder text': ['Details to confirm', 'Real photo needed', 'undefined'],
  };
  for (const [rule, samples] of Object.entries(bad)) {
    for (const sample of samples) {
      assert.ok(rulesFor(GOOGLE, sample).includes(rule), `"${sample}" should break "${rule}" on a Google page`);
      assert.ok(rulesFor(CARE, sample).includes(rule), `"${sample}" should break "${rule}" on a Meta page`);
    }
  }
});

test('recognition is allowed on Home only', () => {
  for (const text of ['NABH Entry Level Pre-Accredited', 'Times of India health award 2026']) {
    assert.deepEqual(rulesFor(HOME, text), []);
    assert.deepEqual(rulesFor(GOOGLE, text), ['recognition outside Home']);
    assert.deepEqual(rulesFor(CARE, text), ['recognition outside Home']);
  }
  assert.deepEqual(rulesFor('privacy/index.html', 'WhatsApp and Wanexa'), []);
});

test('Meta-only subjects never reach a Google page', () => {
  const bad = {
    alcohol: ['alcohol', 'Alcoholism', 'drinking'],
    drugs: ['drug', 'Drugs', 'opioids', 'Cannabis', 'tobacco', 'smoking', 'substance use'],
    addiction: ['de-addiction', 'De-Addiction', 'deaddiction', 'de addiction', 'de‑addiction', 'Addiction psychiatry', 'addicted'],
    detox: ['detox', 'Detoxification', 'supervised withdrawal'],
    rehab: ['rehab', 'Rehabilitation'],
    '100-Day': ['100-Day', '100 days', '100day', 'hundred-day'],
    'a /care/ address or code': ['/care/drugs/', 'BLN-ALC-M'],
  };
  for (const [rule, samples] of Object.entries(bad)) {
    for (const sample of samples) {
      assert.ok(rulesFor(GOOGLE, sample).includes(rule), `"${sample}" should break "${rule}"`);
      assert.ok(!rulesFor(CARE, sample).includes(rule), `"${sample}" is allowed under /care/`);
    }
  }
});

test('Meta pages never talk about the reader', () => {
  for (const text of ['Stop your drinking', 'Are you addicted?', 'If you drink every day', 'You are not alone', 'Your recovery', 'addicts', 'Do you need help?']) {
    assert.ok(rulesFor(CARE, text).length > 0, `"${text}" should not pass`);
  }
});

test('ordinary sentences pass', () => {
  const fine = [
    'Trying to stop, and going back to it',
    'The date at the top of the page',
    'We keep the website secure',
    'What we offer',
    'Plot No. 114, Mythripuram, Road No. 14, TSMC Reg. No. 12065',
    'Call +91 95050 58886 or 112',
    'Your consent, and withdrawing it',
    'Follow-ups, day care and inpatient care',
    'Someone who cannot be safely cared for at home',
    'Daily psychiatrist review',
    'Fees are paid at the hospital',
    'Care in English, Telugu and Hindi. Open 24x7. 6+ years of experience',
  ];
  for (const text of fine) assert.deepEqual(rulesFor(GOOGLE, text), [], text);
});

test('hidden places are read too', () => {
  const rules = (file, content) => checkFile(file, content).map((problem) => problem.rule);
  assert.deepEqual(rules(GOOGLE, '<img src="/a.webp" alt="Rehab room">'), ['rehab']);
  assert.deepEqual(rules(GOOGLE, '<meta name="description" content="Drug care">'), ['drugs']);
  assert.deepEqual(rules(GOOGLE, '<meta property="og:title" content="The best care">'), ['best']);
  assert.deepEqual(rules(GOOGLE, '<script type="application/ld+json">{"name":"Detox"}</script>'), ['detox']);
  assert.deepEqual(rules(GOOGLE, '<!-- alcohol -->'), ['alcohol']);
  assert.deepEqual(rules(GOOGLE, '<a href="https://wa.me/?text=Drug%20care">x</a>'), ['drugs']);
  assert.deepEqual(rules('assets/detox-room.Ab12Cd34.webp', ''), ['detox']);
  assert.deepEqual(rules('assets/site.Ab12Cd34.js', 'const a="BLN-DRG-M"'), ['a /care/ address or code']);
  assert.deepEqual(rules('assets/picture.Ab12Cd34.svg', '<svg><title>Rehab</title></svg>'), ['rehab']);
  assert.deepEqual(rules('sitemap.xml', '<loc>/care/drugs/</loc>'), ['drugs', 'a /care/ address or code']);
  assert.deepEqual(rules('assets/site.Ab12Cd34.css', '/*! tailwindcss | MIT */ a{width:100%}'), []);
});
