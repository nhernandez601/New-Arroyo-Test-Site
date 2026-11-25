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
