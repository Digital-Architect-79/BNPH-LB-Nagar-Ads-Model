# Bharosa LB Nagar ad site

24 static pages for the Google and Meta ads of Bharosa Neuro Psychiatry Hospital, LB Nagar. Built with Astro and Tailwind from the Figma page "26 Ads · LB Nagar hospital landing site". The rules for wording, tracking and launch are in [CLAUDE.md](CLAUDE.md).

**Status: preview. The site may not go live yet.** `pnpm check:launch` lists what is still open.

## Commands

Needs Node 22.18 or newer and pnpm.

| Command | What it does |
|---|---|
| `pnpm install` | Installs everything |
| `pnpm dev` | Site on your computer, updates while you edit |
| `pnpm build` | Preview build in `dist/`, tracking off, then the wording and site checks. A broken rule stops it |
| `pnpm preview` | Shows `dist/` the way the host serves it, on http://127.0.0.1:4321 |
| `pnpm check` | Type check and unit tests |
| `pnpm test:browser` | Browser tests: Chrome on Android, Safari on iPhone, Chrome on a desktop. Run `pnpm build` first. The first time: `pnpm exec playwright install chromium webkit` |
| `pnpm check:launch` | Open questions, missing facts, unconfirmed claims, wording to approve |
| `pnpm build:live` | Live build with tracking on. Refuses to start while `check:launch` finds anything |
| `pnpm shots` | Screenshots of the four pages Arjun reviews, in `shots/` |

## Where things are

| Change | File |
|---|---|
| Phone, WhatsApp number, domain, Google and Meta IDs | `src/config/settings.ts` |
| Missing facts, claims to confirm, approvals, open questions | `src/config/facts.ts` |
| Doctors and psychologists | `src/config/doctors.ts` |
| Addresses, page codes, titles, descriptions, hero photos | `src/data/pages.ts` |
| Questions and answers | `src/data/faqs.ts` |
| Text of a page | `src/pages/` |
| Wording rules | `scripts/wording-rules.mjs` |
| Colours, type, spacing | `src/styles/global.css` |

**A missing fact is an empty text (`''`).** Its line stays off the page and shows up in `pnpm check:launch`. Never write a placeholder in [brackets]: the build stops on it.

## Rules the code enforces

- **Wording.** `scripts/check-wording.mjs` reads every built file: text, alt text, titles, hidden data, scripts and file names. Everything outside `/care/` gets the stricter Google rules.
- **`/care/` stays apart.** No link, sitemap entry, script or `robots.txt` line outside `/care/` mentions it.
- **No accidental launch.** A production build on Vercel always runs the launch check first, and `vercel.json` switches off deployments of `main`.
- **Names and numbers** from the form go to WhatsApp only. The fields have no `name`, so they can't end up in an address.

## Tracking

Off, unless the build runs with `TRACKING=on` (only `pnpm build:live` does that). Never on `/care/` pages, and not on other pages of a visit that came through one, so that a `/care/` lead code can't reach Google.

- **Google:** conversions for a WhatsApp tap, a call tap and a valid form. Ad personalisation, Google signals and enhanced conversions are off.
- **Meta:** `Lead` for the form, `Contact` for a call or WhatsApp tap. The site sends one small request per event instead of loading Meta's script, because that script also sends every page's address and title.
- **In the accounts, before launch:** switch off automatic enhanced conversions in Google Ads and "Enhanced measurement" in GA4, because it records link addresses. Don't import the GA4 events into Google Ads as well, or each lead counts twice.

## Going live

1. Fill in and confirm everything `pnpm check:launch` lists.
2. Get a clear yes from Arjun.
3. Add the domain in Vercel, and set `git.deploymentEnabled.main` in `vercel.json` to `true`.
4. After the launch: send one test lead from a Google ad address (`?gclid=test`), one from a Meta address (`?fbclid=test`) and one from each `/care/` page, and check the code that arrives.

## Where the site differs from the design on purpose

- Facts that are still missing are hidden instead of shown in brackets. Dr. Priyanka and Dr. Madhu Vamsi Ganduri have pages, but nothing links to them.
- Phone numbers and the email address inside sentences are links, underlined.
- On phones, footer links are 44 px apart instead of 34, so they are easy to tap.
- The founder's portrait is cropped above the book he holds. Its title, "100 Stories of Healing", reads as patient stories, which rule 1 does not allow.
- On `/visit/`, the drawn map says "Show the map here" and loads Google's map after a tap.
- The privacy notice has three short sentences more than the design, about cookies and about pages without tags.
- Each FAQ, the menus and the form also work without JavaScript. The form then opens WhatsApp without the name and number.
