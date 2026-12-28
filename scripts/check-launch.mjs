/**
 * Lists everything that is still open before the site may go live, and fails while there is anything on the list.
 * The answers go into src/config/: settings.ts (numbers, IDs, domain), facts.ts and doctors.ts.
 */
import * as doctors from '../src/config/doctors.ts';
import * as facts from '../src/config/facts.ts';
import { settings } from '../src/config/settings.ts';

/** @returns {{ open: Record<string, string[]>, hidden: string[] }} what blocks the launch, and what the site can do without */
export function review({ settings, facts, doctors }) {
  const blank = (value) => !String(value).trim();
  const required = Object.keys(facts.missing).filter((key) => blank(facts.missing[key]) && !facts.optional.includes(key));
  const numbers = [
    [settings.whatsapp, 'whatsapp: the WhatsApp number (question 1)'],
    [settings.siteUrl, 'siteUrl: the domain (question 2)'],
    [settings.googleAds.id, 'googleAds.id: the Google Ads account, AW-…'],
    [settings.googleAds.labels.whatsapp, 'googleAds.labels.whatsapp: conversion label'],
    [settings.googleAds.labels.call, 'googleAds.labels.call: conversion label'],
    [settings.googleAds.labels.form, 'googleAds.labels.form: conversion label'],
    [settings.ga4Id, 'ga4Id: the Analytics property, G-…'],
  ];
  const wrong = [
    [settings.whatsapp && !/^91[6-9]\d{9}$/.test(settings.whatsapp), 'whatsapp must be 91 and ten digits, without a plus sign'],
    [settings.siteUrl && !/^https:\/\/[a-z\d.-]+$/.test(settings.siteUrl), 'siteUrl must start with https:// and have no slash at the end'],
    [/\.vercel\.app$/.test(settings.siteUrl), 'siteUrl must be the hospital’s own domain, not vercel.app'],
  ];
  const profiles = doctors.listedDoctors.flatMap((doctor) => [
    ...(blank(doctor.registration) ? [`${doctor.name}: registration number (the /doctors/ page promises it)`] : []),
    ...(blank(doctor.opdDays) ? [`${doctor.name}: OPD days (the /doctors/ page promises them)`] : []),
  ]);
  const open = {
    'Open questions (CLAUDE.md, section 6)': facts.questions.filter((q) => !q.answered).map((q) => `${q.id}. ${q.question} Now: ${q.now}.`),
    'Empty in src/config/settings.ts': [...numbers.filter(([value]) => blank(value)), ...wrong.filter(([is]) => is)].map(([, text]) => text),
    'Empty in src/config/facts.ts': required,
    'Empty in src/config/doctors.ts': profiles,
    'On the site, but not confirmed': facts.unconfirmed.filter((c) => !c.confirmed).map((c) => `${c.claim} (${c.where})`),
    'Wording to approve': facts.approvals.filter((a) => !a.approved).map((a) => `${a.wording}. By: ${a.who}`),
    'To do outside this code': facts.chores.filter((c) => !c.done).map((c) => c.chore),
  };
  const hidden = [
    ...facts.optional.filter((key) => blank(facts.missing[key])),
    ...doctors.listedDoctors.flatMap((d) => ['years', 'colleges', 'languages'].filter((key) => blank(d[key])).map((key) => `${d.name}: ${key}`)),
    ...doctors.psychologists.filter((p) => blank(p.degrees)).map((p) => `${p.name}: degrees`),
  ];
  return { open: Object.fromEntries(Object.entries(open).filter(([, items]) => items.length)), hidden };
}

if (import.meta.main) {
  const { open, hidden } = review({ settings, facts, doctors });
  const count = Object.values(open).flat().length;
  for (const [title, items] of Object.entries(open)) console.log(`\n${title}\n${items.map((item) => `  - ${item}`).join('\n')}`);
  if (hidden.length) console.log(`\nHidden until known, the site can go live without them\n${hidden.map((item) => `  - ${item}`).join('\n')}`);
  console.log(count ? `\nNOT ready to go live: ${count} open items.` : '\nReady to go live.');
  if (count) process.exit(1);
}
