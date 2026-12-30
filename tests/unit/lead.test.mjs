import assert from 'node:assert/strict';
import { test } from 'node:test';
import { settings } from '../../src/config/settings.ts';
import { allPages, leadOf } from '../../src/data/pages.ts';
import { callbackMessage, cleanName, enquiryMessage, whatsappUrl } from '../../src/lib/lead.ts';
import { normaliseMobile, spaced, withCountryCode } from '../../src/lib/phone.ts';

test('a mobile number may have spaces, +91 or a leading 0', () => {
  for (const input of ['9876543210', '98765 43210', ' 98765-43210 ', '+91 98765 43210', '+919876543210', '919876543210', '0091 98765 43210', '09876543210', '+91 09876543210', '(98765) 43210', '98765\u00a043210', '\u202a+91 98765 43210\u202c', '98765–43210', '98765 — 43210', '९८७६५ ४३२१०', '౯౮౭౬౫ ౪౩౨౧౦']) {
    assert.equal(normaliseMobile(input), '9876543210', JSON.stringify(input));
  }
  for (const first of ['6', '7', '8', '9']) assert.equal(normaliseMobile(`${first}123456789`), `${first}123456789`);
});

test('anything else is not a mobile number', () => {
  for (const input of ['', '12345', '987654321', '98765432101', '5876543210', '0123456789', '+1 9876543210', '98765 4321O', 'abc', '+91', '98765432100', '+9198765432101', '++919876543210']) {
    assert.equal(normaliseMobile(input), null, JSON.stringify(input));
  }
});

test('numbers are written in groups of five', () => {
  assert.equal(spaced('9876543210'), '98765 43210');
  assert.equal(withCountryCode('+919505058886'), '+91 95050 58886');
});

test('every page types the message of the WhatsApp codes PDF', () => {
  // Copied from the PDF, not from src/config/leads.ts, so a slip there shows up here.
  const typed = {
    '/consultation/': "BLN-CONS-G: Hi, I'd like to book a consultation at Bharosa Hospital, LB Nagar.",
    // Not in the PDF: both use the consultation code (31 Dec 2026).
    '/rtms-treatment/': "BLN-CONS-G: Hi, I'd like to book a consultation at Bharosa Hospital, LB Nagar.",
    '/ect-treatment/': "BLN-CONS-G: Hi, I'd like to book a consultation at Bharosa Hospital, LB Nagar.",
    '/psychiatry-services/': "BLN-PSY-G: Hi, I'd like to ask about psychiatry care at Bharosa Hospital, LB Nagar.",
    '/child-and-teen/': "BLN-CHILD-G: Hi, I'd like to book a visit for my child at Bharosa Hospital, LB Nagar.",
    '/older-adults/': "BLN-ELDER-G: Hi, I'd like to book a visit for an older family member at Bharosa Hospital, LB Nagar.",
    '/inpatient-care/': "BLN-IPD-G: Hi, I'd like to ask about inpatient care at Bharosa Hospital, LB Nagar.",
    '/emergency/': 'BLN-EMR-G: Hi, I need urgent help from Bharosa Hospital, LB Nagar.',
    '/counselling/': "BLN-COUN-G: Hi, I'd like to book counselling at Bharosa Hospital, LB Nagar.",
    '/day-care/': "BLN-DAY-G: Hi, I'd like to ask about day care at Bharosa Hospital, LB Nagar.",
  };
  const general = "BLN-WEB-G: Hi, I'd like to know more about Bharosa Hospital, LB Nagar.";
  for (const page of allPages) assert.equal(enquiryMessage(leadOf(page)), typed[page.path] ?? general, page.path);
  for (const path of Object.keys(typed)) assert.ok(allPages.some((page) => page.path === path), path);
  assert.equal(settings.whatsapp, '916304939820');
  assert.equal(settings.phone, '+919505058886');
});

test('the call-back message is exactly the one in CLAUDE.md', () => {
  assert.equal(
    callbackMessage({ code: 'BLN-WEB-G', name: 'Ravi Kumar', mobile: '98765 43210', ref: 'HOM' }),
    'BLN-WEB-G: Call-back request from the website\nName: Ravi Kumar\nMobile: 98765 43210\nPlease call me back.\nRef: HOM',
  );
});

test('on a doctor’s card the message names the doctor', () => {
  assert.equal(enquiryMessage({ code: 'BLN-WEB-G', text: 'Hi.' }), 'BLN-WEB-G: Hi.');
  assert.equal(enquiryMessage({ code: 'BLN-WEB-G', text: 'Hi.', doctor: 'Dr. A' }), 'BLN-WEB-G: Hi.\nDoctor: Dr. A');
});

test('a name stays one line of ordinary text, in any script', () => {
  assert.equal(cleanName('  Ravi \n Kumar\t'), 'Ravi Kumar');
  assert.equal(cleanName('Ravi\u202eKumar\u200b'), 'RaviKumar');
  assert.equal(cleanName('రవి కుమార్'), 'రవి కుమార్');
  assert.equal(cleanName('क्\u200dष'), 'क्\u200dष');
  assert.equal([...cleanName('🙂'.repeat(100))].length, 80);
});

test('WhatsApp gets the text in full, whatever is in it', () => {
  const url = new URL(whatsappUrl('919505058886', 'A & B: #1?\n100+ రవి'));
  assert.equal(url.origin + url.pathname, 'https://wa.me/919505058886');
  assert.equal(url.searchParams.get('text'), 'A & B: #1?\n100+ రవి');
  assert.equal(new URL(whatsappUrl('', 'x')).pathname, '/');
});
