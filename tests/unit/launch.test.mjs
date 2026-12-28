import assert from 'node:assert/strict';
import { test } from 'node:test';
import { review } from '../../scripts/check-launch.mjs';
import { contentPolicy, hasGoogleTag } from '../../src/lib/security.ts';

const settings = {
  siteUrl: 'https://lbnagar.example.com',
  phone: '+919505058886',
  whatsapp: '919505058886',
  googleAds: { id: 'AW-123456789', labels: { whatsapp: 'a', form: 'b', call_58886: 'c' } },
  ga4Id: 'G-AB12CD34EF',
};
const facts = { missing: { gstin: '36ABCDE1234F1Z5', grievanceOfficerEmail: 'officer@example.com', parking: '' }, optional: ['parking'], questions: [], unconfirmed: [], approvals: [], chores: [] };
const doctors = { listedDoctors: [{ name: 'Dr. A', registration: '1', opdDays: 'Monday', years: '', languages: 'English' }], psychologists: [] };
const open = (change = {}) => review({ settings, facts, doctors, ...change }).open;

test('ready when everything is filled in and answered; hidden lines do not block', () => {
  assert.deepEqual(open(), {});
  assert.deepEqual(review({ settings, facts, doctors }).hidden, ['parking', 'Dr. A: years']);
});

test('an empty or wrong WhatsApp number blocks the launch', () => {
  for (const whatsapp of ['', '+919505058886', '9505058886', '91 95050 58886']) {
    assert.ok(open({ settings: { ...settings, whatsapp } })['Empty in src/config/settings.ts'], JSON.stringify(whatsapp));
  }
});

test('a vercel.app address or a slash at the end blocks the launch', () => {
  for (const siteUrl of ['', 'https://bln.vercel.app', 'https://lbnagar.example.com/', 'lbnagar.example.com']) {
    assert.ok(open({ settings: { ...settings, siteUrl } })['Empty in src/config/settings.ts'], siteUrl);
  }
});

test('open questions, facts, claims, approvals, chores and missing registration numbers block the launch', () => {
  const blocked = [
    { facts: { ...facts, missing: { ...facts.missing, gstin: '' } } },
    { facts: { ...facts, questions: [{ id: 1, question: 'x', now: 'y', answered: false }] } },
    { facts: { ...facts, unconfirmed: [{ claim: 'x', where: 'y', confirmed: false }] } },
    { facts: { ...facts, approvals: [{ wording: 'x', who: 'y', approved: false }] } },
    { facts: { ...facts, chores: [{ chore: 'x', done: false }] } },
    { doctors: { ...doctors, listedDoctors: [{ ...doctors.listedDoctors[0], registration: '' }] } },
    { doctors: { ...doctors, listedDoctors: [{ ...doctors.listedDoctors[0], opdDays: '' }] } },
    { doctors: { ...doctors, listedDoctors: [{ ...doctors.listedDoctors[0], languages: '' }] } },
  ];
  for (const change of blocked) assert.equal(Object.keys(open(change)).length, 1, JSON.stringify(change));
});

test('IDs, labels and numbers in the wrong form block the launch', () => {
  const blocked = [
    { settings: { ...settings, googleAds: { ...settings.googleAds, id: '123456789' } } },
    { settings: { ...settings, googleAds: { ...settings.googleAds, labels: { whatsapp: 'a', form: 'a', call_58886: 'c' } } } },
    { settings: { ...settings, googleAds: { ...settings.googleAds, labels: { whatsapp: 'a', form: 'b', call_58887: 'c' } } } },
    { settings: { ...settings, ga4Id: 'UA-1234' } },
    { facts: { ...facts, missing: { ...facts.missing, gstin: '12345' } } },
    { facts: { ...facts, missing: { ...facts.missing, grievanceOfficerEmail: 'officer' } } },
  ];
  for (const change of blocked) assert.equal(Object.keys(open(change)).length, 1, JSON.stringify(change));
});

test('no Google tag in a preview', () => {
  assert.equal(hasGoogleTag(false), false);
});

test('the security policy opens only what a page needs', () => {
  const closed = contentPolicy({ googleTag: false, googleMap: false });
  assert.doesNotMatch(closed, /google|unsafe/);
  assert.match(closed, /frame-src 'none'/);
  assert.match(contentPolicy({ googleTag: false, googleMap: true }), /frame-src https:\/\/www\.google\.com(;|$)/);
  const open = contentPolicy({ googleTag: true, googleMap: true });
  assert.match(open, /script-src 'self' https:\/\/www\.googletagmanager\.com/);
  assert.match(open, /frame-src https:\/\/www\.googletagmanager\.com https:\/\/www\.google\.com(;|$)/);
  assert.doesNotMatch(open, /unsafe|facebook/);
});
