# Changelog

## 2026-11-24 — Phase 0: Research
- Created project folder and git repository.
- Crawled all 28 navigation pages, /contact-us, /cart, and 23 old Spanish (/es/) pages.
- Downloaded 117 images to `public/images/original/` and 61 PDF forms to `public/forms/`.
- Wrote `content/inventory.md` (all page text, URLs, image audit, PDF list, key findings).
- Wrote `docs/design-notes.md` (layout patterns; reference sites not reachable live, see caveat).
- Wrote `docs/needs-from-noe.md`.
- Network: allowed arroyovista.org and Squarespace image hosts in the Default cloud environment (approved by Noe).

## 2026-11-24 — Homepage concept images (requested by Noe)
- Built a homepage concept (`docs/concepts/home-concept.html`) using real AVFHC photos, logo, and verified facts only.
- Screenshots: desktop (first screen + full page), tablet (full page), phone (first screen, locations, full page).
- Placeholders are marked: event cards say SAMPLE, the testimonial says ONLY WITH PERMISSION, and the Highland Park photo slot is marked as needed.

## 2026-11-24 — Concept v2: Patient Portal only, modern mobile layout (requested by Noe)
- Removed every "Request Appointment" button (it went to the same place as Patient Portal). Patient Portal is now the single main button in the header and hero.
- New patients see a plain text line instead: "New patient? Call (323) 254-5221 ext. 9022" (tap to call).
- Quick-action card "Request an appointment" replaced with "Our services"; removed "Request an Appointment" from the footer.
- Redesigned the phone layout: full-width photo with a rounded content sheet, "¡Bienvenidos! Welcome" greeting, colorful soft icon tiles, rounded service tiles, rounded trust card, swipeable clinic cards with large Call buttons, floating app-style bottom bar (Call / Portal / Clinics), and ES language pill in the header.
- Tablet layout: the menu collapses into a Menu button below 1180px wide.

## 2026-11-24 — Concept v3: sample site, service photos, flyer event posts (requested by Noe)
- Made this a **sample site**: every link (Patient Portal, Donate, Pay a bill, menus) is a placeholder (`#`), with a yellow "Sample site for review" ribbon at the top.
- **Services:** each of the 11 service cards now has a photo. Own AVFHC photos for Dental, Optometry, and Imaging; the stock photos already used on the current service pages for the rest (license to be confirmed, see needs-from-noe C).
- **Events & announcements:** six posts built from the real flyers on the current homepage, each with the flyer image, a date badge or label, a category chip, a plain-language caption taken from the flyer, details (date, time, place, contact), and "View flyer" / "Ver en español" links:
  Basics of Diabetes Class (Nov 21, 2026), Free Flu Shots (Nov 5, 2026), National Diabetes Awareness Month, Patient Portal, In-Person & Telehealth Care, Free COVID-19 Testing.
- On phones, event posts swipe sideways; on desktop they show in a 3-column grid.

## 2026-11-25 — Public preview of the sample (requested by Noe)
- Event posts: "View flyer" and "Ver en español" now open the actual flyer images.
- Added a no-index tag so search engines don't list the sample.
- Published a copy (page + images only, no notes or forms) to the public repository `nhernandez601/arroyo-sample` for GitHub Pages: https://nhernandez601.github.io/arroyo-sample/

## 2026-11-25 — Full sample site (26 pages × English + Spanish) + Squarespace build guide
- Built a multi-page sample site in `site/` (Astro, used only to make the preview; the real site stays on Squarespace).
- Pages: Home, Services hub + 11 service pages, Locations, Patient Resources hub + Patient Portal, Forms, Records Request, Payment Options, FAQ, Notice of Privacy Practices, Patient Rights, Privacy Policy, About, The Joint Commission, Get Involved. Every page has a Spanish version at `/es/…`.
- Cascade (mega) menus modeled on the Sutter Health example; phone menu drawer; footer with logo + Privacy Policy and Patient Rights links on every page.
- Homepage shows 6 featured services with a "View more services" button; YouTube video (oT9PYEF3o1o) loads only when played.
- Clinic addresses open a menu: Driving directions or Transit directions in Google Maps.
- Careers → ADP; Donate → toucan-dog-ytjp.squarespace.com/donate. Patient Portal is still a placeholder.
- Legal Spanish (Notice of Privacy Practices, Privacy Policy) reused from the official Spanish pages; Spanish FAQ and Portal FAQ reused from old Spanish pages with outdated phone numbers corrected to (323) 254-5221; Patient Rights rebuilt as text from the PDF and translated (needs review).
- Added `docs/squarespace-build-guide.md` and the `squarespace/` folder: custom.css, mega-menu.html, mobile-bar.html, directions-code-block.html, url-mappings.txt (61 redirects). Mega menu + phone bar tested against a copy of the live Squarespace homepage markup.
- Checks: 52 pages built, no broken internal links or images, no horizontal scrolling at 320–1440px.

## 2026-11-25 — Patient Portal link + FAQ (requested by Noe)
- Every Patient Portal button/link now opens the Medfusion login (https://medfusion.net/arroyovistafamilyhealthfoundation-28235/portal/#/user/login) in a new tab. Updated the Squarespace phone bar and build guide too.
- FAQ: moved to `/faq/` (same address as today's site), grouped into 5 topics with jump buttons (Paying for care & insurance 11, Appointments & visits 5, Doctors & services 7, Health tips 2, Patient Portal 22). Added a "Common questions" section on the homepage (6 questions) and an FAQ link in the top bar and phone menu.
- Fixed: the English FAQ and Patient Portal FAQ answers had been dropped during the earlier content import (questions only). All 47 English answers restored from the current site; verified every question in both languages has an answer.
- Sample ribbon now reads "Sample site for review · This is not the live Arroyo Vista website".

## 2026-11-25 — Layout changes requested by Noe
- Home: the Joint Commission card no longer covers the main photo; removed the six quick-action buttons above Our Services.
- Header: removed the separate dark top bar. Everything now sits in one row beside the logo: menus, language button (ES/EN), Donate, Patient Portal. Fits in one row from 1241px wide in English and Spanish; smaller screens use the Menu button. Spanish header label "Pacientes" (full title "Recursos para Pacientes" in the dropdown).
- FAQ is now its own menu section (topics + "All questions" + help card), no longer inside Patient Resources.
- About: CEO photo cropped to a round head-and-shoulders portrait; removed the "By the numbers" section.
- Patient Forms: each category (New patients, Existing patients, Pediatric patients, Complete physical packets) is an expandable panel showing the form count; opens to the download buttons.
- Squarespace guide, mega-menu.html (FAQ feature card) and custom.css updated to match.

## 2026-11-25 — Desktop menu, Highland Park photo, full site review
- Desktop/laptop: the menu buttons stay in the header at every width above 900px (two rows between 901 and 1240px) and open their dropdowns; the collapsed Menu button is now only for phones and small tablets.
- Added the Highland Park building photo and a sharper Lincoln Heights photo (both from the old Spanish Locations page); added the Spanish Telehealth and COVID-19 flyers.
- New homepage section "Need care today?" (call your clinic, walk-ins, phone/video visits, emergency 911 / crisis 988, after-hours answering service).
- Footer: Facebook and Instagram @arroyovistafhc (to confirm). Browser-tab icon added.
- Fixes from Lighthouse and axe: absolute hreflang + x-default, descriptive link text, heading order, landmarks. Results: Lighthouse Accessibility 100, Best Practices 100, Performance 98–100; axe 0 violations on 64 page views.
- Wrote `docs/site-review.md` (comparison with Sutter, Kaiser Permanente, AltaMed, One Medical + prioritized recommendations).
- Network: created a personal cloud environment "Arroyo Vista website" for this project (approved by Noe) that also allows the comparison sites.
- Highland Park photo upscaled from 410px to 4096px with Higgsfield (bytedance upscaler, 2 credits); website version cropped 16:10 at 1600px; full-size JPG saved for Squarespace in `squarespace/images/`. Network: allowed Higgsfield's file host (d8j0ntlcm91z4.cloudfront.net) in the "Arroyo Vista website" environment (approved by Noe).

## 2026-11-25 — Round 6 (requested by Noe)
- Home: removed the FAQ section; moved the YouTube video into that spot. Fixed the video play button being covered by the thumbnail.
- Services by clinic (confirmed by Noe): each service page's "Where" card lists only the clinics that offer it; each clinic card on Locations shows "Services at this clinic". Table added to the Squarespace guide.
- Payment Options: health plans moved to a full-width section with three equal, aligned cards.
- About: replaced the optometry photo with a staff photo (2024 Taproot shoot, from the old Spanish site).
- Less white space and more depth: tighter section spacing, light blue-gray page background with white cards and soft shadows, alternating white / blue / sand sections, warm gradient on page banners.
- Get Involved menu: removed "Community programs" (it went to the same place as "Volunteer").
- New Donate page (`/donate/`, English + Spanish): banner with Donate online, $50/$100/$200 impact cards, ways to give (online, mail, phone, volunteer), donor thank-you list. All Donate buttons now go to this page.
- Squarespace: dropdown-menu pictures now come from a hidden "Menu Pictures" page (matched by alt text), so staff can change them without touching code; new guide section "Changing pictures".

## 2026-11-25 — Lincoln Heights photo (requested by Noe)
- Lincoln Heights now uses Noe's preferred photo (white building, blue sign, "2411" awning), from the current site's Locations page. Saved for Squarespace as `squarespace/images/lincoln-heights-exterior.jpg`.
- Clinic photo cards changed from 16:10 to 4:3 so whole storefronts show (sign top to entrance); Highland Park re-cropped to 4:3 from its 4K version.
- Fixed: in narrow homepage clinic cards the map-pin icon sat on its own line above the address.
