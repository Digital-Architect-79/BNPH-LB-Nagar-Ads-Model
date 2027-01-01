# CLAUDE.md: Bharosa Neuro Psychiatry Hospital, LB Nagar ad site

Read this whole file before writing code. If a request conflicts with a rule here, stop and ask.

## 0. The job

Build the LB Nagar ad site from the finished Figma designs: static, mobile first, 23 pages.

**Google Ads only (Arjun, 28 Dec 2026).** Every page is a landing page for Google Ads. The Meta-only pages, the Meta pixel and the Meta lead codes are gone, and the strictest wording rules hold on every page.

- **Sources:** Sanjay's brief "Bharosa Hospital LB Nagar landing pages" (27 Dec 2026) for facts and rules. Figma for layout and wording.
- **Work on a branch and a preview.** Never push or merge to a branch that publishes a live site without a clear yes from Arjun.
- **Start from the Mind Center build** behind https://bharosa-mindcenter-pages.vercel.app/. The brief says to copy it, and the designs follow its homepage. Its repo was not found in either GitHub account or the Vercel team Claude can open (27 Dec 2026), so **ask Sanjay for it first**. If it can't be shared, use static Astro, the same stack as `Digital-Architect-79/Bharosa-Mind-Center-Website`, in a new repo.

## 1. Figma

File: https://www.figma.com/design/KRsPNEqaoBxmYBPx343tti, page **"26 Ads · LB Nagar hospital landing site"** (`431:38924`).

| Part | Node |
|---|---|
| Read me | `448:29139` |
| A · Google + Meta pages | `437:1518` |
| B · Meta-only pages (not built) | `439:19362` |
| Components | `435:45` |

- `D · …` frames are 1440 wide, `M · …` frames are 390 wide. There is no tablet frame: switch to the mobile layout below 1024 px, and use two-column card grids from 600 px.
- Open one section at a time by node id. Whole pages are too large.
- Closed FAQ answers are in the design as hidden text (the `Answer` property of each `LB/FAQItem`). Read them from there.
- The card above each page repeats its address, title, description and code.

### Pages

All pages are `noindex, follow`.

| Path | Code | D / M | Hero photo | Title |
|---|---|---|---|---|
| `/` | HOM | `437:3243` / `437:4789` | waiting-hall | Psychiatry Hospital in LB Nagar, Hyderabad \| Bharosa |
| `/psychiatry-services/` | PSY | `437:6037` / `437:7098` | waiting-hall | Psychiatrist in LB Nagar, Hyderabad \| Bharosa Hospital |
| `/consultation/` | OPD | `437:7904` / `437:8614` | consultation-room | Psychiatrist in LB Nagar: Book an Appointment \| Bharosa |
| `/emergency/` | EMG | `437:9482` / `437:10171` | waiting-hall | 24x7 Psychiatric Emergency in LB Nagar, Hyderabad \| Bharosa |
| `/inpatient-care/` | INP | `438:10545` / `438:11231` | ward | Psychiatric Hospital in LB Nagar, Hyderabad \| Bharosa |
| `/counselling/` | CNS | `438:12223` / `438:13127` | consultation-room | Psychologist and Counselling in LB Nagar \| Bharosa Hospital |
| `/day-care/` | DAY | `438:13988` / `438:14751` | waiting-hall | Psychiatric Day Care in LB Nagar, Hyderabad \| Bharosa |
| `/child-and-teen/` | CHD | `438:15617` / `438:16391` | consultation-room | Child and Teen Mental Health in LB Nagar \| Bharosa |
| `/older-adults/` | OLD | `438:17085` / `438:17586` | waiting-hall | Memory Care for Older Adults in LB Nagar \| Bharosa |
| `/rtms-treatment/` | OPD | no frame | consultation-room | rTMS Treatment in LB Nagar, Hyderabad \| Bharosa |
| `/ect-treatment/` | OPD | no frame | consultation-room | ECT Treatment in LB Nagar, Hyderabad \| Bharosa |
| `/doctors/` | DOC | `438:20083` / `438:20644` | waiting-hall | Psychiatrists and Psychologists in LB Nagar \| Bharosa |
| `/doctors/dr-b-nikitha-reddy/` | DOC | `439:20226` / `439:20884` | consultation-room | Dr. B. Nikitha Reddy, Psychiatrist in LB Nagar \| Bharosa |
| `/doctors/dr-a-uday-kiran/` | DOC | `439:21753` / `439:22411` | consultation-room | Dr. A. Uday Kiran, Psychiatrist in LB Nagar \| Bharosa |
| `/doctors/dr-rahul-patley/` | DOC | `439:23280` / `439:23938` | consultation-room | Dr. Rahul Patley, Psychiatrist in LB Nagar \| Bharosa |
| `/doctors/dr-priyanka/` | DOC | `439:24809` / `439:25469` | consultation-room | Dr. Priyanka, Psychiatrist in LB Nagar \| Bharosa |
| `/doctors/dr-madhu-vamsi-ganduri/` | DOC | `439:26340` / `439:27000` | consultation-room | Dr. Madhu Vamsi Ganduri, Psychiatrist in LB Nagar \| Bharosa |
| `/doctors/dr-rajkumar-garkipati/` | DOC | no frame | consultation-room | Dr. Rajkumar Garkipati, Psychiatrist in LB Nagar \| Bharosa |
| `/visit/` | VIS | `438:21044` / `438:21349` | waiting-hall | Address, Hours and Map \| Bharosa Hospital, LB Nagar |
| `/about/` | ABT | `439:27584` / `439:28067` | waiting-hall | About Bharosa Neuro Psychiatry Hospital, LB Nagar |
| `/privacy/` | none | `439:28278` / `439:28460` | none | Privacy Notice \| Bharosa Neuro Psychiatry Hospital |
| `/terms/` | none | `439:28657` / `439:28831` | none | Terms of Use \| Bharosa Neuro Psychiatry Hospital |
| 404 | 404 | `439:29037` / `439:29237` | none | Page Not Found \| Bharosa Neuro Psychiatry Hospital |

### Components

| Component | Node |
|---|---|
| Header D / M, services menu, mobile menu | `435:221` / `435:248`, `435:243`, `435:311` |
| Sticky bar (mobile) | `435:321` |
| Call-back form, D: default, error, sent | `435:79`, `435:111`, `435:124` |
| Call-back form, M: default, error, sent | `435:153`, `435:185`, `435:198` |
| Trust strip D / M | `435:335` / `435:350` |
| Buttons, section header, FAQ item, sign card | `445:32896`, `445:32929`, `445:32958`, `445:32963` |
| Doctors D / M, lead doctor D / M | `436:734` / `436:886`, `436:928` / `436:968` |
| Conditions, Why, Facilities D / M | `436:1037` / `436:1109`, `436:1251` / `436:1283`, `436:1335` / `436:1387` |
| Care phases, Emergency band D / M | `436:1654` / `436:1921`, `436:2014` / `436:2107` |
| Your visit, Footer D / M | `435:539` / `435:617`, `435:404` / `435:457` |

## 2. Look

**Colours**

| Use | Value | Use | Value |
|---|---|---|---|
| Bharosa Yellow | `#FFC933` | Soft yellow | `#FFF3CF` |
| Linen | `#FFFAF0` | Page grey | `#F5F3EE` |
| Blueberry (text, dark parts) | `#172A3F` | Raised on dark | `#1F3650` |
| Second text | `#5A6577` | Second text on dark | `#C4CDD8` |
| Border / strong | `#E3DED3` / `#C9C2B4` | Danger | `#C0392B` |

**Type:** Poppins for headings, buttons and labels. Inter for everything else. Self-host both.

| Text | Desktop | Mobile |
|---|---|---|
| H1 | Bold 52/57, -3% (44/50 when over 50 characters) | Bold 32/38, -2.5% |
| H2 | Bold 40/48, -2.5% | Bold 28/35, -2% |
| Card title | SemiBold 18/26, -1% | SemiBold 16/24 |
| Hero lead / body / small | 18/29, 16/26, 15/23 | 16/26, 16/26, 15/23 |
| Button | SemiBold 15/22 | same |
| Eyebrow | SemiBold 13/18, capitals, +8% | same |

**Shape:** cards 20 px (16 on mobile), form 28, buttons 14 and 52 high (44 small), inputs 12 and 52 high, icon tiles 12.

**Grid:** 1200 px container. Sections have 96 px padding on desktop, 64 px on mobile with 20 px side gutters. Cards in one row are the same height.

### Hero (Arjun's request: the photo covers the whole hero)
- The photo fills the full width and height behind everything: `object-fit: cover`. The text, form and pills sit on top.
- **Desktop wash:** a flat linen layer at 12%, then a left-to-right linen gradient: 100% at 0, 96% at 34%, 62% at 58%, 6% at 100%. Doctor profiles use a 40% flat layer and 100 / 96 / 80 / 35%.
- **Mobile wash:** flat linen at 84%.
- Text left (640 px), form right (500 px). On mobile: text, form, buttons, pills.
- **`/emergency/` has no form in the hero.** It shows Call 24x7, Get directions and the "In a crisis" card.
- `/child-and-teen/` shows the "A parent or guardian must make the request" note inside the form.
- The hero photo is the largest thing on the page: preload it, serve AVIF or WebP at several widths, and don't lazy-load it.

### Pictures
- Photo originals: `src/assets/branches/lb-nagar/` in `Digital-Architect-79/Bharosa-Mind-Center-Website` (`waiting-hall`, `consultation-room`, `ward`, 1280 × 720). Figma holds small copies.
- **Do not use `entrance.webp` or `patient-bays.webp`** from that folder. Both are design renders, and the bays one shows a "Rehab" sign.
- Drawings: `src/assets/art/` in the same repo.
- Leave a facility card out until its real photo exists. Never show "Real photo needed".
- Every picture needs alt text. Alt text and file names follow the wording rules too.

## 3. Wording rules (build must fail on these)

1. **Never on any page:** cure, guaranteed, 100%, best, No.1, success rate, before and after, testimonials, ratings, patient counts, fee amounts, discounts, medicine names, sexual or marital therapy.
2. **Never on any page either, because Google Ads restricts it:** alcohol, drug, de-addiction, addiction, detox, rehab, 100-Day, or any link to de-addiction pages elsewhere. This covers menu, footer, text, alt text, file names, structured data, scripts and the sitemap.
3. **No logos** of ICMR, NIE, NMC or any government body. No insurer logos until each tie-up is confirmed.
4. **Recognition is on Home only:** NABH Entry Level Pre-Accredited and the Times of India health award 2026.
5. **Psychologists** are "psychologist" or "counsellor". Never "Dr." or "clinical psychologist".
6. **No agency, vendor or developer name** on the site.
7. **Anything in [square brackets] is a missing fact.** The build fails if a visible "[" reaches a page.
8. Pages stay factual. No line may suggest the reader has a condition.

The words "stop" and "top of the page" are fine; match whole words.

## 4. Call-back form

- **Fields:** Your name, Mobile number, an **unticked** consent box, a hidden spam trap. Nothing else.
- **Mobile:** accept spaces, `+91` and a leading `0`, then require 10 digits starting 6 to 9.
- **Errors:** as in the error design, next to each field, linked for screen readers. Move focus to the first one.
- **On a valid submit,** inside the same tap, open WhatsApp with:

  ```
  <WhatsApp code>: Call-back request from the website
  Name: <name>
  Mobile: <98765 43210>
  Please call me back.
  Ref: <page code>
  ```
- Then show the sent state: "Almost done: tap Send in WhatsApp", with "Open WhatsApp again". That button must not count a second lead.
- If the pop-up is blocked, open WhatsApp in the same tab.
- Spam trap filled: show the sent state, open nothing, count nothing.
- **Never put the name or number** in an address on this site, an analytics event or a console message.

### WhatsApp codes

From "bharosa-lb-nagar-ads-and-whatsapp-codes.pdf" (28 Dec 2026). They live in `src/config/leads.ts`. A WhatsApp button types the code, then the message, word for word. The code is always the very first thing.

| Page | Code | Message |
|---|---|---|
| `/consultation/` | `BLN-CONS-G` | Hi, I'd like to book a consultation at Bharosa Hospital, LB Nagar. |
| `/rtms-treatment/`, `/ect-treatment/` | `BLN-CONS-G` | The message of `/consultation/` |
| `/psychiatry-services/` | `BLN-PSY-G` | Hi, I'd like to ask about psychiatry care at Bharosa Hospital, LB Nagar. |
| `/child-and-teen/` | `BLN-CHILD-G` | Hi, I'd like to book a visit for my child at Bharosa Hospital, LB Nagar. |
| `/older-adults/` | `BLN-ELDER-G` | Hi, I'd like to book a visit for an older family member at Bharosa Hospital, LB Nagar. |
| `/inpatient-care/` | `BLN-IPD-G` | Hi, I'd like to ask about inpatient care at Bharosa Hospital, LB Nagar. |
| `/emergency/` | `BLN-EMR-G` | Hi, I need urgent help from Bharosa Hospital, LB Nagar. |
| `/counselling/` | `BLN-COUN-G` | Hi, I'd like to book counselling at Bharosa Hospital, LB Nagar. |
| `/day-care/` | `BLN-DAY-G` | Hi, I'd like to ask about day care at Bharosa Hospital, LB Nagar. |
| Every other page | `BLN-WEB-G` | Hi, I'd like to know more about Bharosa Hospital, LB Nagar. |

- A page keeps its own code, even when the visitor came through another ad. Nothing is kept in the browser.
- `BLN-ACUTE-G` is kept for later, because its ad opens `/inpatient-care/` too.
- Not in the PDF: on a doctor's card or profile a second line says `Doctor: <name>`, and the call-back form starts with the page's code.

**Numbers live in one settings file:** Call `+91 95050 58886`, WhatsApp `63049 39820` (written `916304939820` in links, connected to Wanexa). 95050 58887 is not on the site yet. If the WhatsApp number is ever emptied, the launch check fails, every WhatsApp button is hidden and "Book" on a doctor's card makes a call.

## 5. Tracking

- **Google Ads tag and GA4** on every page, set up as in "bharosa-lb-nagar-tracking-setup.pdf" (28 Dec 2026): `AW-18624322144` and `G-WHCMJQLGF2`. The labels are in `src/config/settings.ts`. Don't use Mind Center labels, another Google tag or Google Tag Manager.
- **The tag runs only on `www.bharosahospitals.info`.** `public/.htaccess` sends the address without www there. Conversions: WhatsApp tap, call tap (one label for each number), valid form. 112, the map, menu links, the spam trap and "Open WhatsApp again" count nothing.
- Google gets no name, number or form text. No remarketing, no ad personalisation, no enhanced conversions. Keep the page-wide `gtag('set', …)` in `src/scripts/tracking.ts`, before every other call: the PDF doesn't have it, but without it Google still gets a remarketing request.
- **No other tracker.** No Meta pixel, not even in a live build.
- Add an "all tracking off" build option (`pnpm build:preview`) and use it for every preview.
- The privacy notice must describe exactly what runs.

## 6. Questions before launch

Build with the default. Don't launch until each has an answer. Questions 5 to 9 were about Meta and fell away on 28 Dec 2026.

| # | Question | Default while building |
|---|---|---|
| 1 | WhatsApp number? **Answered**, 28 Dec 2026 | 63049 39820 |
| 2 | Domain? **Answered** by the review of 28 Dec 2026 | `https://www.bharosahospitals.info` |
| 3 | Registered address, Clinical Establishment Reg. No. and GSTIN, exactly as in the Google verification? | Launch blocked |
| 4 | Dr. Priyanka and Dr. Madhu Vamsi Ganduri: the brief includes them, but the Mind Center site notes say the owner removed them on 14 Dec 2026. Dr. Rajkumar Garkipati is the reverse. **Answered for him**, 28 Dec 2026: he is on the site | The other two pages built, not linked |
| 10 | ECT line on `/inpatient-care/`? | Hidden |
| 11 | Dr. B. Nikitha Reddy: 6+ years (brief) or 5 (her own site design)? MD from IMH Visakhapatnam or Andhra Medical College? Is there a real portrait? The site notes say the current one looks AI-made | Brief's facts |
| 12 | NABH: "Entry Level Pre-Accredited" (brief) or "NABH-accredited" (live site)? Certificate number? | Brief's wording |
| 13 | Is there a real video of the building? | Section hidden |
| 14 | Plot No. 114 (the design) or 144 (the hospital's Google listing and GST certificate)? **Answered**, 28 Dec 2026 | 144 |
| 15 | Dr. Rahul Patley: does he confirm Kannada, 41 articles, 35 chapters, 2 books, the NIMHANS fellowship and post, Monash Health and the RANZCP course? | Hidden; his profile shows his degrees only (`settings.showPatleyHistory`) |
| 16 | Dr. A. Uday Kiran is Chief Psychiatrist now. Does Dr. B. Nikitha Reddy stay "Chief Psychiatrist, LB Nagar"? **Answered**, 28 Dec 2026: yes | Both keep their titles |

### Shown without brackets, but still unconfirmed
The "[" check won't catch these. Get a yes for each:
- In LB Nagar since 2018
- NABH Entry Level Pre-Accredited
- OPD 9 AM to 9 PM and day care 10 AM to 4 PM, Monday to Saturday
- 6+ and 10+ years of experience
- English, Telugu and Hindi at LB Nagar
- A team on site day and night
- Which therapies run at LB Nagar
- Email `contact@bharosahospitals.com`

### Wording that needs approval
The brief gave questions without answers, and section names without text. These were drafted for the design:
- **Dr. A. Uday Kiran:** FAQ answers on the service pages, the signs lists, therapy descriptions, "What the first visit covers" and "Support for carers".
- **Each doctor:** the text of their own profile. It comes from their own website.
- **Bharosa and legal:** the whole privacy notice and terms.

## 7. Differences from the brief

- **Google Ads only, Arjun, 28 Dec 2026:** no `/care/alcohol/`, `/care/drugs/` and `/care/100-day-programme/`, no Meta pixel, no Meta lead codes. The build fails if they come back. The three pages are still in git, in commit `6528013`.
- **Doctors' profiles follow the doctors' own websites, Arjun, 28 Dec 2026:** what they treat, services, training and research, in the hospital's look. They go beyond the Figma frames. Left out: addiction topics, awards, and links to the doctors' sites, because those sites have de-addiction content (rule 2).
- **Doctors, Dr. A. Uday Kiran's request through Sanjay, 28 Dec 2026:** Dr. A. Uday Kiran is "Founder and Chief Psychiatrist", Dr. Rajkumar Garkipati is listed, and the home hero shows a small card for each listed psychiatrist instead of only one.
- **WhatsApp codes, 28 Dec 2026:** one code for each page instead of one for each ad click, and the messages of the PDF instead of "Enquiry from the website" and `Ref:`.
- **Plot No. 144, Arjun, 28 Dec 2026:** the brief and the design say 114. The ads PDF says the Google listing and the GST certificate have 144, and Arjun said to follow the PDF.
- **Photos, Arjun, 28 Dec 2026:** the hospital photos stay as they are.
- **Review of 28 Dec 2026:** the line "Real photos only. No patients in any photo." is off the site, because it was a note for the builders. The time "usually within 2 hours" stays off until the front desk confirms it (`missing.callbackTime`).
- **Removed by Arjun, 28 Dec 2026:** the betting app and gaming addiction page (`/betting-gaming-addiction/`, code BET, frames `438:18597` / `438:19434`) and everything that mentions the topic. The build fails if it comes back.
- **`/rtms-treatment/` and `/ect-treatment/`, Sanjay, 31 Dec 2026:** two pages that are not in Figma, for ads only: no menu links to them. The text is in `src/data/treatments.ts`, from "bharosa-rtms-and-ect-page-content-both-websites.pdf".
- The title for Older adults is shortened to fit 60 characters.
- Day care is called a step down after a stay without "at Banjara Hills", because LB Nagar has day care too.
- Home has an emergency section. The brief's overview lists it; its numbered list doesn't.
- The footer names Bharosa Mind Center without "(consultations and day care)", because it is a full hospital.
- The map is a drawn card that opens Google Maps. The brief asks for a map embed on `/visit/`: load Google's map there only after a tap.

## 8. Done means

- [ ] Every page compared with its D and M frame at 1440 and 390.
- [ ] No sideways scroll at 360, 390, 768, 1024 and 1440.
- [ ] The wording check runs on the built files and passes on every page.
- [ ] No visible "[" anywhere, and nothing from the unconfirmed list without a yes.
- [ ] Call and WhatsApp are reachable on every page, and on mobile the bottom bar never covers the form button or the footer.
- [ ] The form opens WhatsApp with the right text on Android Chrome and iPhone Safari, including with pop-ups blocked.
- [ ] Each tap sends one event. No name or number appears in any request to Google.
- [ ] Keyboard use, visible focus, labelled fields, tap targets of 44 px or more, reduced motion.
- [ ] Mobile load under 3 seconds on 4G. No layout jumps.
- [ ] An unknown address shows the branded 404 page.
- [ ] Screenshots of Home, `/emergency/`, `/inpatient-care/` and `/doctors/dr-b-nikitha-reddy/` at both widths go to Arjun. **Stop there and wait for a yes.**

## 9. Descriptions

| Path | Description |
|---|---|
| `/` | Psychiatrists, inpatient care and 24x7 psychiatric emergency at Bharosa Neuro Psychiatry Hospital, Karmanghat, LB Nagar. Request a call back. |
| `/psychiatry-services/` | See a psychiatrist at Bharosa Neuro Psychiatry Hospital, Karmanghat. OPD Monday to Saturday, emergency care 24x7. |
| `/consultation/` | Request a call back or call +91 95050 58886 for an appointment with a psychiatrist in LB Nagar, Hyderabad. OPD Monday to Saturday, 9 AM to 9 PM. |
| `/emergency/` | In a mental health crisis, call +91 95050 58886 any time. Psychiatric emergency care in Karmanghat, LB Nagar, open day and night. |
| `/inpatient-care/` | Psychiatric hospital in Karmanghat for a family member who cannot be looked after at home: daily psychiatrist review, therapy, nursing day and night. |
| `/counselling/` | Psychologists in Karmanghat, LB Nagar: counselling one to one, as a couple or as a family. Book an appointment or request a call back. |
| `/day-care/` | A structured day of therapy and activities in LB Nagar, Monday to Saturday, 10 AM to 4 PM. Home by evening. |
| `/child-and-teen/` | Help for school stress, attention, behaviour, mood and development in Karmanghat, LB Nagar, with parents part of every step. |
| `/older-adults/` | Help for memory problems, low mood, sleep and confusion in older family members. OPD Monday to Saturday in Karmanghat, LB Nagar. |
| `/rtms-treatment/` | How rTMS (TMS therapy) works, when a psychiatrist may advise it and its side effects. OPD at Bharosa, LB Nagar, Monday to Saturday, 9 AM to 9 PM. |
| `/ect-treatment/` | How ECT is given under anaesthesia, when a psychiatrist may advise it, side effects and consent. OPD at Bharosa, LB Nagar, Monday to Saturday. |
| `/doctors/` | Meet the psychiatrists and psychologists at Bharosa Neuro Psychiatry Hospital, LB Nagar: degrees, registration numbers and OPD days. |
| Doctor profiles | [Name], [role]: degrees, registration, languages and OPD days at Bharosa Neuro Psychiatry Hospital, Karmanghat. |
| `/visit/` | Plot No. 144, Mythripuram, Karmanghat, opposite TKR College Kaman, LB Nagar. OPD Monday to Saturday, 9 AM to 9 PM. Emergency 24x7. |
| `/about/` | Who runs Bharosa Neuro Psychiatry Hospital in Karmanghat, LB Nagar, since when, and who founded it. |
| `/privacy/` | What this website collects, why, who sees it and how to withdraw consent. Bharosa Neuro Psychiatry Hospital, LB Nagar. |
| `/terms/` | How you may use this website, what a call-back request means, and what to do in an emergency. |
