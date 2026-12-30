# Bharosa LB Nagar ad site

23 static landing pages for the Google Ads of Bharosa Neuro Psychiatry Hospital, LB Nagar. Built with Astro and Tailwind from the Figma page "26 Ads · LB Nagar hospital landing site". The rules for wording, tracking and launch are in [CLAUDE.md](CLAUDE.md).

**Status: live on https://www.bharosahospitals.info since 28 Dec 2026.** A push to `build/lb-nagar-site` publishes it, so work on another branch and ask Arjun before merging. `pnpm check:launch` lists what is still open before ads run.

## Commands

Needs Node 22.18 or newer (not 23 or 24.0 and 24.1) and pnpm.

| Command | What it does |
|---|---|
| `pnpm install` | Installs everything |
| `pnpm dev` | Site on your computer, updates while you edit |
| `pnpm build` | The site as the host publishes it, in `dist/`, then the wording and site checks. A broken rule stops it. The Google tag is in it, and runs on www.bharosahospitals.info only |
| `pnpm build:preview` | The same with all tracking off: no Google tag in the files |
| `pnpm preview` | Shows `dist/` the way the host serves it, on http://127.0.0.1:4321 |
| `pnpm check` | Type check and unit tests |
| `pnpm test:browser` | Browser tests: Chrome on Android, Safari on iPhone, Chrome on a desktop. Run `pnpm build` first. The first time: `pnpm exec playwright install chromium webkit` |
| `pnpm check:launch` | Open questions, missing facts, unconfirmed claims, wording to approve |
| `pnpm build:live` | Like `pnpm build`, but refuses to start while `check:launch` finds anything |
| `pnpm shots` | Screenshots of the four pages Arjun reviews, in `shots/`. Run `pnpm build` first |

## Where things are

| Change | File |
|---|---|
| Phone, WhatsApp number, domain, Google IDs, which doctors are listed, Dr. Patley's posts and publications | `src/config/settings.ts` |
| WhatsApp codes and messages (which page uses which is in `src/data/pages.ts`) | `src/config/leads.ts` |
| Missing facts, claims to confirm, approvals, open questions | `src/config/facts.ts` |
| Doctors and psychologists | `src/config/doctors.ts` |
| What a doctor treats, services, training, research | `src/data/portfolios.ts` |
| Addresses, page codes, titles, descriptions, hero photos | `src/data/pages.ts` |
| Questions and answers | `src/data/faqs.ts` |
| Text of `/rtms-treatment/` and `/ect-treatment/` | `src/data/treatments.ts` |
| Text of a page | `src/pages/` |
| Wording rules | `scripts/wording-rules.mjs` |
| Colours, type, spacing | `src/styles/global.css` |

**WhatsApp goes to 63049 39820**, which is connected to Wanexa. Calls go to 95050 58886. Each page types its own code and message, from "bharosa-lb-nagar-ads-and-whatsapp-codes.pdf" of 28 Dec 2026. If the number in `settings.ts` is emptied, every WhatsApp button leaves the site and only Call shows.

**A missing fact is an empty text (`''`).** Its line stays off the page and shows up in `pnpm check:launch`. Never write a placeholder in [brackets]: the build stops on it.

## Rules the code enforces

- **Wording.** `scripts/check-wording.mjs` reads every built file: text, alt text, titles, hidden data, scripts and file names. The same strict rules hold on every page, because every page is a landing page for Google Ads.
- **Subjects that stay off the site:** alcohol, drugs, addiction, rehab, betting and gaming, and everything that belonged to the Meta campaign. The old Meta pages are in git, in commit `6528013`.
- **No accidental launch.** Every build on Vercel that is not a preview runs the launch check first, and `vercel.json` switches off deployments of `main`.
- **Names and numbers** from the form go to WhatsApp only. The fields have no `name`, so they can't end up in an address.

## Tracking

Set up as in "bharosa-lb-nagar-tracking-setup.pdf" of 28 Dec 2026. The Google tag runs on `www.bharosahospitals.info` only: not on a preview and not on this computer. The address without www sends visitors to the www address (`public/.htaccess`). The browser tests send nothing to Google.

- **IDs and labels** are in `src/config/settings.ts`. Each phone number has its own call label, by its last five digits. 95050 58887 is ready, but not on the site.
- **Counted once each:** a WhatsApp tap, a tap on our phone number and a valid form. Each sends one Google Ads conversion and one Analytics event (`whatsapp_click`, `call_click_58886`, `callback_form`). 112, the map, the menu and "Open WhatsApp again" count nothing.
- **One line more than the PDF:** `gtag('set', …)` in `src/scripts/tracking.ts` switches ad personalisation and Google signals off for the whole page. It has to be the first call. With the PDF's code alone, Google still got a remarketing request.
- **Off:** ad personalisation, Google signals, enhanced conversions. There is no other tracker.
- **In the accounts, before launch:** switch off automatic enhanced conversions in Google Ads and "Enhanced measurement" in GA4, because it records link addresses. Don't import the GA4 events into Google Ads as well, or each lead counts twice.

## Going live

1. Fill in and confirm everything `pnpm check:launch` lists.
2. Get a clear yes from Arjun.
3. Merge into `build/lb-nagar-site`. The host of `www.bharosahospitals.info` runs `pnpm build` by itself and reads `public/.htaccess` (404 page and headers). It doesn't run the launch check. On Vercel instead: add the domain and set `git.deploymentEnabled.main` in `vercel.json` to `true`.
4. With Google's Tag Assistant on the live site: both IDs are found once, a tap on 95050 58886 and a valid form each count one conversion, and 112 counts nothing.
5. Send one test message from `/consultation/` and one call-back request from the home page, and check that `BLN-CONS-G` and `BLN-WEB-G` arrive in Wanexa.

## Where the site differs from the design on purpose

- Facts that are still missing are hidden instead of shown in brackets. Dr. Priyanka and Dr. Madhu Vamsi Ganduri have pages, but nothing links to them (`listDoctor` in the settings).
- The home hero shows a small card for each psychiatrist, not only for the chief psychiatrist.
- The doctors' profiles follow the doctors' own websites instead of the Figma frame: what they treat, services, training, research.
- Phone numbers and the email address inside sentences are links, underlined.
- On phones, footer links are 44 px apart instead of 34, so they are easy to tap.
- The founder's portrait is cropped above the book he holds. Its title, "100 Stories of Healing", reads as patient stories, which rule 1 does not allow.
- On `/visit/`, the drawn map says "Show the map here" and loads Google's map after a tap.
- The privacy notice has more sentences than the design: about cookies, the code of the page, Google's map, and when WhatsApp gets the name and number.
- The ward photo is cropped on the right, where pen marks on the wall showed.
- Each FAQ, the menus and the form also work without JavaScript. The form then opens WhatsApp without the name and number.
