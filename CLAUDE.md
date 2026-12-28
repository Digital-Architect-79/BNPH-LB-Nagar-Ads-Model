# CLAUDE.md: Bharosa Neuro Psychiatry Hospital, LB Nagar ad site

Read this whole file before writing code. If a request conflicts with a rule here, stop and ask.

## 0. The job

Build the LB Nagar ad site from the finished Figma designs: 24 designed pages, static, mobile first.

- **Sources:** Sanjay's brief "Bharosa Hospital LB Nagar landing pages" (27 Dec 2026) for facts and rules. Figma for layout and wording.
- **Work on a branch and a preview.** Never push or merge to a branch that publishes a live site without a clear yes from Arjun.
- **Start from the Mind Center build** behind https://bharosa-mindcenter-pages.vercel.app/. The brief says to copy it, and the designs follow its homepage. Its repo was not found in either GitHub account or the Vercel team Claude can open (27 Dec 2026), so **ask Sanjay for it first**. If it can't be shared, use static Astro, the same stack as `Digital-Architect-79/Bharosa-Mind-Center-Website`, in a new repo.

## 1. Figma

File: https://www.figma.com/design/KRsPNEqaoBxmYBPx343tti, page **"26 Ads · LB Nagar hospital landing site"** (`431:38924`).

| Part | Node |
|---|---|
| Read me | `448:29139` |
| A · Google + Meta pages | `437:1518` |
| B · Meta-only pages | `439:19362` |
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
| `/consultation/` | OPD | `437:7904` / `437:8614` | consultation-room | Book a Psychiatrist Consultation in LB Nagar \| Bharosa |
| `/emergency/` | EMG | `437:9482` / `437:10171` | waiting-hall | 24x7 Psychiatric Emergency in LB Nagar, Hyderabad \| Bharosa |
| `/inpatient-care/` | INP | `438:10545` / `438:11231` | ward | Inpatient Psychiatric Care in LB Nagar, Hyderabad \| Bharosa |
| `/counselling/` | CNS | `438:12223` / `438:13127` | consultation-room | Counselling and Therapy in LB Nagar, Hyderabad \| Bharosa |
| `/day-care/` | DAY | `438:13988` / `438:14751` | waiting-hall | Psychiatric Day Care in LB Nagar, Hyderabad \| Bharosa |
| `/child-and-teen/` | CHD | `438:15617` / `438:16391` | consultation-room | Child and Teen Mental Health in LB Nagar \| Bharosa |
| `/older-adults/` | OLD | `438:17085` / `438:17586` | waiting-hall | Memory Care for Older Adults in LB Nagar \| Bharosa |
| `/betting-gaming-addiction/` | BET | `438:18597` / `438:19434` | consultation-room | Betting App and Gaming Addiction Help, Hyderabad \| Bharosa |
| `/doctors/` | DOC | `438:20083` / `438:20644` | waiting-hall | Psychiatrists and Psychologists in LB Nagar \| Bharosa |
| `/doctors/dr-b-nikitha-reddy/` | DOC | `439:20226` / `439:20884` | consultation-room | Dr. B. Nikitha Reddy, Psychiatrist in LB Nagar \| Bharosa |
| `/doctors/dr-a-uday-kiran/` | DOC | `439:21753` / `439:22411` | consultation-room | Dr. A. Uday Kiran, Psychiatrist in LB Nagar \| Bharosa |
| `/doctors/dr-rahul-patley/` | DOC | `439:23280` / `439:23938` | consultation-room | Dr. Rahul Patley, Psychiatrist in LB Nagar \| Bharosa |
| `/doctors/dr-priyanka/` | DOC | `439:24809` / `439:25469` | consultation-room | Dr. Priyanka, Psychiatrist in LB Nagar \| Bharosa |
| `/doctors/dr-madhu-vamsi-ganduri/` | DOC | `439:26340` / `439:27000` | consultation-room | Dr. Madhu Vamsi Ganduri, Psychiatrist in LB Nagar \| Bharosa |
| `/visit/` | VIS | `438:21044` / `438:21349` | waiting-hall | Address, Hours and Map \| Bharosa Hospital, LB Nagar |
| `/about/` | ABT | `439:27584` / `439:28067` | waiting-hall | About Bharosa Neuro Psychiatry Hospital, LB Nagar |
| `/privacy/` | none | `439:28278` / `439:28460` | none | Privacy Notice \| Bharosa Neuro Psychiatry Hospital |
| `/terms/` | none | `439:28657` / `439:28831` | none | Terms of Use \| Bharosa Neuro Psychiatry Hospital |
| 404 | 404 | `439:29037` / `439:29237` | none | Page Not Found \| Bharosa Neuro Psychiatry Hospital |
| **Meta only** `/care/alcohol/` | ALC | `439:30331` / `439:31330` | ward | Alcohol De-addiction Care in LB Nagar, Hyderabad \| Bharosa |
| **Meta only** `/care/drugs/` | DRG | `439:32463` / `439:33451` | ward | Drug De-addiction Care in LB Nagar, Hyderabad \| Bharosa |
| **Meta only** `/care/100-day-programme/` | HDP | `439:34341` / `439:35035` | waiting-hall | 100-Day Treatment Programme in LB Nagar \| Bharosa |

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
- Every picture needs alt text. On Google pages, alt text and file names follow the wording rules too.

## 3. Wording rules (build must fail on these)

1. **Never on any page:** cure, guaranteed, 100%, best, No.1, success rate, before and after, testimonials, ratings, patient counts, fee amounts, discounts, medicine names, sexual or marital therapy.
2. **Never on a Google page** (everything outside `/care/`): alcohol, drug, de-addiction, detox, rehab, 100-Day, or any link to `/care/` or to de-addiction pages elsewhere. This covers menu, footer, text, alt text, file names, structured data, scripts and the sitemap.
3. **No logos** of ICMR, NIE, NMC or any government body. No insurer logos until each tie-up is confirmed.
4. **Recognition is on Home only:** NABH Entry Level Pre-Accredited and the Times of India health award 2026.
5. **Psychologists** are "psychologist" or "counsellor". Never "Dr." or "clinical psychologist".
6. **No agency, vendor or developer name** on the site.
7. **Anything in [square brackets] is a missing fact.** The build fails if a visible "[" reaches a page.
8. Meta pages stay factual. No line may suggest the reader has a habit or a condition.

The words "stop" and "top of the page" are fine; match whole words.

## 4. Call-back form

- **Fields:** Your name, Mobile number, an **unticked** consent box, a hidden spam trap. Nothing else.
- **Mobile:** accept spaces, `+91` and a leading `0`, then require 10 digits starting 6 to 9.
- **Errors:** as in the error design, next to each field, linked for screen readers. Move focus to the first one.
- **On a valid submit,** inside the same tap, open WhatsApp with:

  ```
  <source code>: Call-back request from the website
  Name: <name>
  Mobile: <98765 43210>
  Please call me back.
  Ref: <page code>
  ```
- Then show the sent state: "Almost done: tap Send in WhatsApp", with "Open WhatsApp again". That button must not count a second lead.
- If the pop-up is blocked, open WhatsApp in the same tab.
- Spam trap filled: show the sent state, open nothing, count nothing.
- **Never put the name or number** in an address on this site, an analytics event or a console message.

**Source codes** (Sanjay's proposal, to confirm with whoever sorts leads in Wanexa)

| Visit | Code |
|---|---|
| Google (`gclid`, `gbraid` or `wbraid` in the address) | `BLN-WEB-G` |
| Meta (`fbclid` in the address) | `BLN-WEB-M` |
| `/care/` pages | `BLN-ALC-M`, `BLN-DRG-M`, `BLN-HDP-M` |
| Neither | `BLN-WEB` (not in the brief) |

Keep the code in `sessionStorage` so it survives a move between pages. Wrap storage in try/catch. WhatsApp buttons use the same code and page ref.

**Numbers live in one settings file:** Call `+91 95050 58886`. WhatsApp is **not decided** (95050 58886 or 63049 39820), so the launch check fails while it is empty.

## 5. Tracking

- **Google Ads tag and GA4** on the pages outside `/care/`. Conversions: WhatsApp tap, call tap, valid form. The account and labels are not decided.
- Google gets no name, number or form text. No remarketing, no ad personalisation, no enhanced conversions.
- **Meta pixel** `726965446828601`: only the standard `Lead` (form) and `Contact` (call or WhatsApp tap) events, with no condition or page name in the data.
- The pixel also sends the page address by itself, and `/care/alcohol/` names a condition. **Default while building: no Meta pixel and no Google tags on `/care/`** until questions 5 and 6 below are answered.
- Add an "all tracking off" build option and use it for every preview.
- The privacy notice must describe exactly what runs.

## 6. Questions before launch

Build with the default. Don't launch until each has an answer.

| # | Question | Default while building |
|---|---|---|
| 1 | WhatsApp number? | Empty; launch blocked |
| 2 | Domain? The brief suggests a subdomain of bharosahospitals.com, not vercel.app | Preview only |
| 3 | Registered address, Clinical Establishment Reg. No. and GSTIN, exactly as in the Google verification? | Launch blocked |
| 4 | Dr. Priyanka and Dr. Madhu Vamsi Ganduri: the brief includes them, but the Mind Center site notes say the owner removed them on 14 Dec 2026. Dr. Raj Kumar is the reverse | Both pages built, not linked |
| 5 | Meta pixel on `/care/`: strip the address, use neutral addresses, or leave it off? | Off |
| 6 | The brief puts the Google Ads tag on every page. Should `/care/` really have it, when it gets no Google traffic? | Off |
| 7 | Would `/care/` be safer on a separate subdomain, so Google never meets it while checking the ad domain? | Same site, as in the brief |
| 8 | Will Meta retarget these visitors? The privacy notice has both wordings | "No retargeting" wording |
| 9 | "Severe alcohol withdrawal" as a reason to come: the brief wants it on `/emergency/` for Meta only. One page can't show Google and Meta different text safely | Shown on `/care/alcohol/` only |
| 10 | ECT line on `/inpatient-care/`? | Hidden |
| 11 | Dr. B. Nikitha Reddy: 6+ years (brief) or 5 (her own site design)? MD from IMH Visakhapatnam or Andhra Medical College? Is there a real portrait? The site notes say the current one looks AI-made | Brief's facts |
| 12 | NABH: "Entry Level Pre-Accredited" (brief) or "NABH-accredited" (live site)? Certificate number? | Brief's wording |
| 13 | Is there a real video of the building? | Section hidden |

### Shown without brackets, but still unconfirmed
The "[" check won't catch these. Get a yes for each:
- In LB Nagar since 2018
- NABH Entry Level Pre-Accredited
- OPD 9 AM to 9 PM and day care 10 AM to 4 PM, Monday to Saturday
- Call back "usually within 2 hours"
- 6+ and 10+ years of experience
- English, Telugu and Hindi at LB Nagar
- A team on site day and night
- Which therapies run at LB Nagar
- Email `contact@bharosahospitals.com`

### Wording that needs approval
The brief gave questions without answers, and section names without text. These were drafted for the design:
- **Dr. A. Uday Kiran:** FAQ answers on the service pages, the signs lists, therapy descriptions, "What the first visit covers", "Support for carers", and all `/care/` text.
- **Bharosa and legal:** the whole privacy notice and terms.

## 7. Differences from the brief

- Titles for Older adults, Betting and gaming, and Alcohol are shortened to fit 60 characters.
- Home has an emergency section. The brief's overview lists it; its numbered list doesn't.
- The footer names Bharosa Mind Center without "(consultations and day care)", because it is a full hospital.
- The map is a drawn card that opens Google Maps. The brief asks for a map embed on `/visit/`: load Google's map there only after a tap.

## 8. Done means

- [ ] Every page compared with its D and M frame at 1440 and 390.
- [ ] No sideways scroll at 360, 390, 768, 1024 and 1440.
- [ ] The wording check runs on the built files and passes, with a separate stricter pass on everything outside `/care/`.
- [ ] No page outside `/care/` links to `/care/`, and the sitemap leaves it out.
- [ ] No visible "[" anywhere, and nothing from the unconfirmed list without a yes.
- [ ] Call and WhatsApp are reachable on every page, and on mobile the bottom bar never covers the form button or the footer.
- [ ] The form opens WhatsApp with the right text on Android Chrome and iPhone Safari, including with pop-ups blocked.
- [ ] Each tap sends one event. No name or number appears in any request to Google or Meta.
- [ ] Keyboard use, visible focus, labelled fields, tap targets of 44 px or more, reduced motion.
- [ ] Mobile load under 3 seconds on 4G. No layout jumps.
- [ ] An unknown address shows the branded 404 page.
- [ ] Screenshots of Home, `/emergency/`, `/inpatient-care/` and `/care/alcohol/` at both widths go to Arjun. **Stop there and wait for a yes.**

## 9. Descriptions

| Path | Description |
|---|---|
| `/` | Psychiatrists, inpatient care and 24x7 psychiatric emergency at Bharosa Neuro Psychiatry Hospital, Karmanghat, LB Nagar. Request a call back. |
| `/psychiatry-services/` | See a psychiatrist at Bharosa Neuro Psychiatry Hospital, Karmanghat. OPD Monday to Saturday, emergency care 24x7. |
| `/consultation/` | Request a call back or call +91 95050 58886 to see a psychiatrist in Karmanghat, LB Nagar. OPD Monday to Saturday, 9 AM to 9 PM. |
| `/emergency/` | In a mental health crisis, call +91 95050 58886 any time. Psychiatric emergency care in Karmanghat, LB Nagar, open day and night. |
| `/inpatient-care/` | Hospital care for a family member who cannot be looked after at home: daily psychiatrist review, therapy and nursing round the clock. |
| `/counselling/` | Counselling with psychologists in Karmanghat, LB Nagar: one to one, as a couple or as a family. Request a call back. |
| `/day-care/` | A structured day of therapy and activities in LB Nagar, Monday to Saturday, 10 AM to 4 PM. Home by evening. |
| `/child-and-teen/` | Help for school stress, attention, behaviour, mood and development in Karmanghat, LB Nagar, with parents part of every step. |
| `/older-adults/` | Help for memory problems, low mood, sleep and confusion in older family members. OPD Monday to Saturday in Karmanghat, LB Nagar. |
| `/betting-gaming-addiction/` | When betting apps or games take over money, sleep or family life, talk to a psychiatrist and a counsellor in LB Nagar. |
| `/doctors/` | Meet the psychiatrists and psychologists at Bharosa Neuro Psychiatry Hospital, LB Nagar: degrees, registration numbers and OPD days. |
| Doctor profiles | [Name], [role]: degrees, registration, languages and OPD days at Bharosa Neuro Psychiatry Hospital, Karmanghat. |
| `/visit/` | Plot No. 114, Mythripuram, Karmanghat, opposite TKR College Kaman, LB Nagar. OPD Monday to Saturday, 9 AM to 9 PM. Emergency 24x7. |
| `/about/` | Who runs Bharosa Neuro Psychiatry Hospital in Karmanghat, LB Nagar, since when, and who founded it. |
| `/privacy/` | What this website collects, why, who sees it and how to withdraw consent. Bharosa Neuro Psychiatry Hospital, LB Nagar. |
| `/terms/` | How you may use this website, what a call-back request means, and what to do in an emergency. |
| `/care/alcohol/` | Medical care for alcohol dependence in Karmanghat, LB Nagar: supervised withdrawal care, therapy, family sessions and follow-ups. |
| `/care/drugs/` | Medical care for dependence on cannabis, opioids, other drugs and tobacco in Karmanghat, LB Nagar, with family support. |
| `/care/100-day-programme/` | A longer programme of hospital care, therapy and follow-ups in Karmanghat, LB Nagar, for people at risk of relapse. |
