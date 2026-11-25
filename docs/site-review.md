# Website review: Arroyo Vista sample site

**Date:** 2026-11-25 · **Reviewed:** all 26 pages × English and Spanish (52 pages), desktop and phone
**Compared with:** Sutter Health, Kaiser Permanente (Southern California), AltaMed (LA community health center), One Medical.
Mayo Clinic blocked automated visits, and Northeast Valley Health Corp. redirected to an address outside our allowed network list, so neither could be compared.

---

## 1. Scores (measured, not estimated)

**Google Lighthouse** (the same engine as PageSpeed Insights), on the local copy of the sample:

| Page | Device | Performance | Accessibility | Best practices | SEO* |
|---|---|---|---|---|---|
| Home | Phone | 98 | 100 | 100 | 63* |
| Home | Desktop | 100 | 100 | 100 | 63* |
| Dental (service page) | Phone / Desktop | 100 / 100 | 100 | 100 | 63* |
| Locations | Phone / Desktop | 100 / 100 | 100 | 100 | 63* |
| FAQ | Phone / Desktop | 100 / 100 | 100 | 100 | 63* |

\* SEO is low **on purpose**: the sample tells search engines *not* to list it, so patients can't find a draft by accident. That one setting is the only SEO item left. On the real Squarespace site it goes away.
The **Google Ad Grant** requires a mobile PageSpeed score of 70+. The design scores 97–100. Squarespace adds its own code, so expect lower scores there; re-test after building (see section 5).

**Accessibility scan (axe-core, WCAG 2.1 AA):** 16 page types × English and Spanish × desktop and phone = 64 page views. Result: **0 problems**, after the fixes in section 3.

**Checked on every build:** no broken links or images, no script errors, and no sideways scrolling at 320–1920 pixels wide.

---

## 2. How we compare

| What visitors expect | Sutter | Kaiser | AltaMed | One Medical | **Arroyo Vista sample** |
|---|---|---|---|---|---|
| Short, warm headline + one main button | ✅ | ➖ (suggestions instead) | ❌ (rotating slideshow) | ✅ | ✅ |
| Real people in the main photo | ✅ staff | ✅ | ✅ | ✅ | ✅ own staff + patient |
| Nothing covering the photo, no slideshow | ✅ | ✅ | ❌ dark overlay, slideshow | ✅ | ✅ |
| Menus with large dropdown panels | ✅ | ✅ | ✅ | ➖ | ✅ (modeled on Sutter) |
| Patient portal one click away | ✅ | ✅ Sign in | ✅ MyAltaMed | ✅ Log in | ✅ Medfusion |
| "Need care today?" (where to go) | ✅ | ➖ | ➖ | ✅ | ✅ **added in this round** |
| **Site search** | ✅ | ✅ | ✅ | ✅ | ❌ **recommendation 1** |
| Spanish without a pop-up | ➖ | ✅ dropdown | ❌ pop-up | ➖ | ✅ ES/EN button, `/es/` pages |
| Find a doctor / provider profiles | ✅ | ✅ | ✅ | ✅ | ❌ **recommendation 4** (needs provider info) |
| Alerts bar (closures, flu clinics) | ✅ | ➖ | ✅ | ✅ | ➖ **recommendation 3** |
| Language-assistance / nondiscrimination notice | ➖ | ✅ "Important notices" | ✅ | ➖ | ❌ **recommendation 2** (needs compliance text) |
| Social media links | ✅ | ✅ | ✅ | ✅ | ✅ **added in this round** |
| Speed on phones | good | fair | heavy | good | ✅ 98–100 |

**Bottom line:** the sample already matches the big systems on the basics. Its look is calm, it shows real people, it's easy to reach the portal and call, it works in two languages, and it's fast and accessible. It's also ahead of the closest local peer (AltaMed) on clarity and phone experience. What's missing is mostly **content** (search, provider profiles, notices), not design.

---

## 3. Changes made in this round (already on the sample site)

1. **Desktop menu:** the menu buttons now stay in the header on every desktop and laptop screen. Between 901 and 1240 pixels wide they move to a second row under the logo, and each still opens its dropdown. Only phones and small tablets (900 pixels and narrower) use the collapsed Menu button.
2. **Highland Park photo** added (building at 6000 N. Figueroa, from our old Spanish Locations page).
3. **Lincoln Heights photo** replaced with a much sharper version (2,188 pixels wide, was 647).
4. **Spanish flyers** added for the Telehealth and COVID-19 testing posts.
5. **"Need care today?"** section on the homepage: call your clinic, walk-ins welcome, phone and video visits, emergency (911) or crisis (988), plus the after-hours answering service. Every statement comes from our current website.
6. **Footer social links:** Facebook and Instagram, @arroyovistafhc (the handle printed on our flyers). **Confirm these are the right accounts.**
7. **Browser-tab icon** (the logo mark) for the browser tab and phone home screens.
8. **Accessibility and SEO fixes:**
   - every page's language links now use full web addresses
   - "Learn more" now says what it leads to
   - heading levels are in proper order
   - the side cards are no longer tagged as page sidebars
   - the sample notice is labeled

---

## 4. Recommendations, in priority order

### Must do before launch
1. **Add site search.** All four comparison sites have it. In Squarespace: create a **Search** page (Squarespace has a built-in search block) and link it with a search icon in the header.
2. **Language-assistance and nondiscrimination notice (Section 1557).** As a health center, we likely must post one, as Kaiser does under "Important notices". It needs **text from compliance**, then a footer link on every page.
3. **Announcement bar** for holiday closures, flu clinics and urgent notices. Squarespace has this built in (Design → Announcement Bar). It's free and easy to keep current.
4. **Confirm the facts** in `docs/needs-from-noe.md` section A (phone numbers and hours), especially the nurse advice line number.
5. **Spanish review** by a native bilingual staff member (all pages, especially Patient Rights).

### Should do (biggest boost to "professional and welcoming")
6. **A short professional photo shoot.** One half-day at each clinic: exteriors (Highland Park still needs a sharper photo), front desk, providers with patients (with releases), and community events. Real photos are what make Sutter and One Medical feel human. Replace the 8 stock service photos as new ones arrive.
7. **"Our providers" page.** Name, photo, specialty, languages spoken, and clinic. Patients look for this first on every comparison site. It needs data from HR or medical staff.
8. **Patient stories (with written permission).** Two or three short quotes or a 30-second video. We have about 14 testimonials on the current site waiting for permission.
9. **Make "Pay a bill" a real step.** Link straight to the bill-pay screen in Medfusion (or a payment page) instead of the Payment Options page.
10. **Accessibility statement page.** One page: our commitment, plus who to contact for help. Then **remove the UserWay overlay**. The site now passes accessibility checks on its own, and overlays often make things harder for screen-reader users.

### Nice to have
11. **Online appointment requests.** Only if the portal or a scheduling tool supports it. Never collect medical details in a website form.
12. **Health-observance posts each month** (diabetes in November, flu season and so on) as News posts. These keep the homepage fresh.
13. **Privacy-friendly analytics** to learn what patients look for (Squarespace's built-in analytics is enough to start).
14. **Leadership and Board** names and photos on the About page.

---

## 5. Squarespace notes for this round
- **Desktop menu:** Squarespace collapses its menu into a "hamburger" button automatically when the items don't fit. To keep the buttons visible on laptops, **keep menu labels short** (Services, Locations, Patient Resources, FAQ, About, Get Involved) and keep the header to the logo, menu, language picker, Donate and Patient Portal button.
- **"Need care today?"** is a List section, Cards, 4 columns. Make the emergency card's background light red with a Code block, or simply bold the 911/988 text.
- **Social links:** Settings → Social Links, then turn on Social Links in the footer.
- **Browser-tab icon:** Design → Browser Icon (favicon) → upload `site/public/favicon.png`.
- **After building in Squarespace,** run https://pagespeed.web.dev/ on the homepage (mobile) and keep it at **70 or higher** for the Ad Grant. Big uploaded photos are the usual cause of low scores, so upload images no wider than 2,500 pixels.
