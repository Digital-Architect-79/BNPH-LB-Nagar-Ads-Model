import assert from 'node:assert/strict';
import { test } from 'node:test';
import { callbackMessage, cleanName, enquiryMessage, sourceFor, whatsappUrl } from '../../src/lib/lead.ts';
import { normaliseMobile, spaced, withCountryCode } from '../../src/lib/phone.ts';

test('a mobile number may have spaces, +91 or a leading 0', () => {
  for (const input of ['9876543210', '98765 43210', ' 98765-43210 ', '+91 98765 43210', '+919876543210', '919876543210', '0091 98765 43210', '09876543210', '+91 09876543210', '(98765) 43210', '98765\u00a043210', '\u202a+91 98765 43210\u202c']) {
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

test('the source code: the page itself, then the ad click, then the code kept from before', () => {
  assert.equal(sourceFor({ search: '' }), 'BLN-WEB');
  for (const key of ['gclid', 'gbraid', 'wbraid']) assert.equal(sourceFor({ search: `?${key}=abc` }), 'BLN-WEB-G');
  assert.equal(sourceFor({ search: '?fbclid=abc' }), 'BLN-WEB-M');
  assert.equal(sourceFor({ search: '?gclid=a&fbclid=b' }), 'BLN-WEB-G');
  assert.equal(sourceFor({ own: 'BLN-ALC-M', search: '?gclid=abc', stored: 'BLN-WEB-G' }), 'BLN-ALC-M');
  assert.equal(sourceFor({ search: '', stored: 'BLN-WEB-M' }), 'BLN-WEB-M');
  assert.equal(sourceFor({ search: '?gclid=abc', stored: 'BLN-WEB-M' }), 'BLN-WEB-G');
});

test('a code from storage is used only when it looks like one of ours', () => {
  for (const stored of ['', 'x', 'BLN-WEB-G: hello', '<b>', 'BLN-WEB-GG', null, undefined]) assert.equal(sourceFor({ search: '', stored }), 'BLN-WEB');
  assert.equal(sourceFor({ search: '?gclid=' }), 'BLN-WEB');
});

test('the call-back message is exactly the one in CLAUDE.md', () => {
  assert.equal(
    callbackMessage({ source: 'BLN-WEB-G', name: 'Ravi Kumar', mobile: '98765 43210', ref: 'HOM' }),
    'BLN-WEB-G: Call-back request from the website\nName: Ravi Kumar\nMobile: 98765 43210\nPlease call me back.\nRef: HOM',
  );
});

test('the message of a WhatsApp button', () => {
  assert.equal(enquiryMessage({ source: 'BLN-WEB', ref: 'OPD' }), 'BLN-WEB: Enquiry from the website\nRef: OPD');
  assert.equal(enquiryMessage({ source: 'BLN-WEB', ref: '' }), 'BLN-WEB: Enquiry from the website');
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
