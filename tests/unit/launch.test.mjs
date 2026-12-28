import assert from 'node:assert/strict';
import { test } from 'node:test';
import { review } from '../../scripts/check-launch.mjs';
import { contentPolicy, trackersOn } from '../../src/lib/security.ts';
import { pages } from '../../src/data/pages.ts';

const settings = {
  siteUrl: 'https://lbnagar.example.com',
  whatsapp: '919505058886',
  googleAds: { id: 'AW-1', labels: { whatsapp: 'a', call: 'b', form: 'c' } },
  ga4Id: 'G-1',
};
const facts = { missing: { gstin: 'x', parking: '' }, optional: ['parking'], questions: [], unconfirmed: [], approvals: [], chores: [] };
const doctors = { listedDoctors: [{ name: 'Dr. A', registration: '1', opdDays: 'Monday', years: '6+', colleges: 'x', languages: '' }], psychologists: [] };
const open = (change = {}) => review({ settings, facts, doctors, ...change }).open;

test('ready when everything is filled in and answered; hidden lines do not block', () => {
  assert.deepEqual(open(), {});
  assert.deepEqual(review({ settings, facts, doctors }).hidden, ['parking', 'Dr. A: languages']);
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
  ];
  for (const change of blocked) assert.equal(Object.keys(open(change)).length, 1, JSON.stringify(change));
});

test('no trackers in a preview, and none under /care/ even in a live build', () => {
  assert.deepEqual(trackersOn(pages.home, false), { google: false, meta: false });
  assert.equal(trackersOn(pages.home, true).meta, true);
  for (const page of [pages.careAlcohol, pages.careDrugs, pages.careProgramme]) assert.deepEqual(trackersOn(page, true), { google: false, meta: false });
});

test('the security policy opens only what a page needs', () => {
  const closed = contentPolicy({ trackers: { google: false, meta: false }, googleMap: false });
  assert.doesNotMatch(closed, /google|facebook|unsafe/);
  assert.match(closed, /frame-src 'none'/);
  assert.match(contentPolicy({ trackers: { google: false, meta: false }, googleMap: true }), /frame-src https:\/\/www\.google\.com(;|$)/);
  assert.match(contentPolicy({ trackers: { google: true, meta: true }, googleMap: false }), /script-src 'self' https:\/\/www\.googletagmanager\.com/);
  assert.doesNotMatch(contentPolicy({ trackers: { google: true, meta: true }, googleMap: true }), /unsafe/);
});
