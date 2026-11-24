# Design notes: patterns to borrow

**Status:** Draft for Phase 0.
**Important caveat:** This workspace's network blocks the reference sites (Mayo Clinic, One Medical, Kaiser Permanente, AltaMed, Northeast Valley Health Corp., Clínica Romero, QueensCare), so they were **not reviewed live this session**. These notes describe well-established patterns these kinds of sites use. If you'd like a live review before Phase 2, I can ask to allow those sites (see the open questions).
We borrow **layout patterns only**: no branding, text, or images from any other organization.

## 1. Header: "do the task" before "browse"
- Logo on the left. Five or fewer top menu items. On the right: Donate and **one** solid primary button: **Patient Portal** (decided by Noe on 2026-11-24; there is no separate Request Appointment button). New patients get a tap-to-call line for ext. 9022.
- The header stays visible while you scroll but shrinks, so it doesn't eat the screen on a phone.
- **Phones:** round menu button, an ES pill, and a **floating bottom bar** with *Call*, *Portal* (highlighted), and *Clinics*. Health systems do this because most visits are someone trying to call or log in.

## 2. Hero: short and honest
- One short headline ("Everyone is welcome at Arroyo Vista!"), the tagline, one Patient Portal button, and a new-patient call line. No slider, carousel, or autoplay video. They hurt PageSpeed and accessibility, and most visitors never see slide 2.
- One real photo of a clinic or community, cropped to work on both phone and desktop.

## 3. Quick-action cards right under the hero
- 6 tasks as icon cards: Patient portal, Find a clinic, Our services, Pay a bill, Request records, Patient forms.
- Health systems lead with tasks because most visitors arrive with one job to do.

## 4. Services as a scannable grid
- 11 cards: same icon style, service name, one line of description. 2 columns on phones, 3–4 on desktop.
- Every service page uses the same template: *What we offer / Who it's for / Where (locations) / How to book / FAQs*. Patients learn the layout once.

## 5. Locations: cards, not paragraphs
- One card per clinic: photo, address, tap-to-call numbers (labeled Medical and Dental), hours with "Open today until 6pm" highlighted, Get directions, Transit.
- One map with all locations, and a small map per location page. Maps load only when tapped or scrolled into view (a "click to load map" image), so they don't slow the page.
- Emergency notice ("In case of an emergency call 911") shown clearly but calmly on the Locations and Contact pages.

## 6. Trust strip
- One quiet row: Joint Commission accredited · Nonprofit since 1981 · Bilingual care · Care regardless of ability to pay (wording to confirm).
- Real accreditation badges, used only per The Joint Commission's logo rules.

## 7. Language
- The "Español" toggle is always in the header (not hidden in a menu). It switches to the *same* page in Spanish (`/es/...`), not the Spanish homepage.
- Community health center sites usually say upfront that care is offered in Spanish, and include a "language assistance / nondiscrimination" notice in the footer. FQHCs commonly need this under Section 1557. Text to come from your compliance team.

## 8. Patient stories
- At most 2–3 short quotes with first name and last initial, shown only with written permission. Never a slider.

## 9. Footer
- Columns: Clinics (with phones), Patients, About, Get Involved.
- Bottom row: Notice of Nondiscrimination, Privacy Policy, Notice of Privacy Practices, Patient Rights, FTCA deemed-status statement, accessibility statement, copyright.

## 10. Visual style (to formalize in the Phase 2 style guide)
- **Primary color:** Arroyo Vista blue **#0068B5**, taken from the logo. It contrasts 5.7:1 on white, which passes WCAG AA for normal text. Darker and lighter tints will be made for hovers and backgrounds.
- **Text:** near-black on white. Light blue-gray section backgrounds. One warm accent color for the Donate and Get Involved areas, chosen in Phase 2 and checked for contrast.
- **Font:** the current site uses Rubik and Poppins. Proposal: one self-hosted family. Inter is very readable and has full Spanish accents; Rubik would keep continuity. Decided in Phase 2.
- 18px body text on phones, generous spacing, rounded cards, soft shadows, buttons at least 48px tall.
- **Icons:** one open-source outline icon set (e.g. Lucide or Tabler) at one stroke weight.

## Patterns we will **not** use
Image sliders/carousels, autoplay video, pop-ups on page load, accessibility overlay widgets, chat bots, infinite scroll, text inside images.
