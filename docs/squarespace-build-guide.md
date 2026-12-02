# Squarespace build guide: Arroyo Vista website

**Who this is for:** Noe and anyone on the team editing the Squarespace site.
**What it is:** step-by-step instructions to recreate the sample site
(https://nhernandez601.github.io/Arroyo-Sample/) inside Squarespace 7.1, which stays our host.

> **Before anything goes live:** build and test on the staging site first
> (`toucan-dog-ytjp.squarespace.com`, the same site the Donate button points to), then switch the domain.
> Nothing in this guide changes DNS.

---

## 0. What needs code and what doesn't

Most of the design uses Squarespace's own sections and blocks, so it needs no code. A few pieces need copy-and-paste code from the `squarespace/` folder in this project.

| Feature | How in Squarespace | Code needed? | Plan needed |
|---|---|---|---|
| Colors, fonts, buttons | Site Styles | No | Any |
| Page layouts, cards, photos | Sections + List sections + Image/Text/Button blocks | No | Any |
| Video on the homepage | Video block (paste the YouTube link) | No | Any |
| Events with flyers | Events page (collection) + Summary block | No | Any |
| Footer logo + Privacy Policy + Patient Rights links | Footer editor | No | Any |
| Spanish version | Weglot extension (what we use today) | No (setup only) | Weglot subscription |
| Redirects from old URLs | Settings → Developer Tools → URL Mappings | Paste a list | Any |
| Brand polish (rounded cards, shadows, colors) | `squarespace/custom.css` → Design → Custom CSS | Paste | Any |
| Address → "Driving / Transit directions" menu | Code block per clinic (`squarespace/directions-code-block.html`) | Paste | Core plan or higher* |
| Cascade (mega) menu like the Sutter example | `squarespace/mega-menu.html` → Code Injection (Header) | Paste | Core plan or higher* |
| Phone bottom bar (Call / Portal / Clinics) | `squarespace/mobile-bar.html` → Code Injection (Footer) | Paste | Core plan or higher* |

\* Our current site already uses Code Injection (it loads UserWay and Google Analytics), so our plan supports it.
If the plan ever changes, there's a **no-code fallback** for every coded item (see each section).

**Important:** I could not test the three coded items inside a real Squarespace site from my workspace.
They're written for Squarespace 7.1's standard header, but test them on the staging site first. If something looks off, send me a screenshot.

---

## 1. Site Styles (colors, fonts, buttons)

**Website → Pages → (paintbrush icon) Site Styles**

### Colors
Squarespace → Site Styles → Colors → **Edit palette**. Set these 5 palette colors:

| Palette slot | Hex | Used for |
|---|---|---|
| Darkest | `#0B2E4F` | Headings, top bar, footer background |
| Dark | `#0068B5` | Buttons, links (Arroyo Vista logo blue) |
| Accent | `#A8431C` | Donate / Get Involved highlights |
| Light | `#EEF5FB` | Light blue section backgrounds |
| Lightest | `#FFFFFF` | Page background |

Use the section themes **Lightest 1** (white), **Light 1** (light blue) and **Darkest 1** (navy) for sections.
All text and button color pairs above pass WCAG AA contrast (4.5:1 or better).

### Fonts
Site Styles → Fonts → choose **Inter** for Headings, Paragraphs, and Buttons.
- Heading 1: 56px, weight 800 · Heading 2: 36px, weight 800 · Heading 3: 20px, weight 700
- Paragraph: 18px (desktop), line height 1.55

### Buttons
Site Styles → Buttons → **Primary**: fill, shape **Pill**, padding medium, font Inter 600.
Secondary: outline, pill. Tertiary: text link.

---

## 1b. Changing pictures (for staff, no code needed)
Every picture on the site is a normal Squarespace image, so anyone with editor access can swap it:

| Where the picture is | How to change it |
|---|---|
| Image in a section (page banners, About photo, CEO portrait, etc.) | Click the image → **Edit** (pencil) → **Replace** → upload → set the **focal point** (drag the dot onto faces) → **Save** |
| Cards in a **List section** (services, locations, donate impact) | Click the section → **Edit content** → pick the item → click its image → **Replace** |
| Event flyers | **Pages → Events** → open the event → **Thumbnail** → replace |
| Section background photo | Section → **Edit section** → **Background** → **Image** → replace |
| **Dropdown-menu pictures** | Open the hidden page **Menu Pictures** (`/menu-pictures`) → replace the image for that menu. Keep its **alt text** as `menu: services`, `menu: locations`, `menu: patient resources`, `menu: faq`, `menu: about`, `menu: get involved` |
| Browser-tab icon | Design → Browser Icon |

**Rules of thumb**
- Use **JPG or PNG, 1,500–2,500px wide**. Squarespace resizes them automatically, and anything bigger slows the site.
- Always fill in **alt text**: a short description of what's in the photo, e.g. "Nurse at the Highland Park clinic". It's required for accessibility.
- **Don't put words inside images** (except flyers, which always need a text caption too). Put text in Text blocks so it can be translated and read aloud.
- No pictures live inside the custom code. The code reads them from Squarespace pages, so changing a picture never requires editing code.

**Set up the Menu Pictures page once:** Pages → **Not Linked** → + → Blank page → title "Menu Pictures", URL slug `menu-pictures`. Add one Image block per menu with the alt text above. Then Page Settings → **SEO** → turn on "Hide page from search results".

## 2. Navigation (menu structure)

**Website → Pages.** Build the main navigation as **folders** (Squarespace's dropdown menus):

| Folder | Pages inside (in this order) |
|---|---|
| Services | Our Services (`/our-services`), Family Medicine, Pediatrics, Prenatal Care / OB-GYN, Women's Health, Dental, Optometry, Behavioral Health, Podiatry, Imaging, Enhanced Care Management, Referrals & Pharmacy |
| Locations | Locations (`/locations`) |
| Patient Resources | Patient Resources (`/patient-resources`), Patient Portal, Patient Forms, Medical Records Request, Payment Options, Patient Rights, Notice of Privacy Practices |
| FAQ | FAQ (`/faq`), then **Links** to each topic: `/faq#cost`, `/faq#appointments`, `/faq#services`, `/faq#health`, `/faq#portal` |
| About | About Us, The Joint Commission, Careers (**Link** → ADP URL below), Privacy Policy |
| Get Involved | Get Involved, Events, Volunteer (`/get-involved#volunteer`), Donate (`/donate`) |

**Keep the current page URLs** (for example `/dental`, `/podiatry-care`, `/ecm`). That protects our Google rankings and means fewer redirects. When you create a page: page settings (gear icon) → **URL Slug**.

**Header (Edit site header):** everything sits in **one row next to the logo**. There's no separate top bar.
- Layout: logo left, navigation right.
- Elements: turn on **Button** (Patient Portal) and the **language picker** (Weglot). Add **Donate** as the last navigation item; `custom.css` styles it in the accent color.
- Careers, Contact and Find a location live inside the menus (About and Locations), not in the header.
- **Header button:** ON, text "Patient Portal", link = `https://medfusion.net/arroyovistafamilyhealthfoundation-28235/portal/#/user/login`, tick **Open in new window**.
- Turn ON "Sticky / fixed header".

**Link targets:**
- Careers: `https://workforcenow.adp.com/mascsr/default/mdf/recruitment/recruitment.html?cid=8e5211d3-9381-4cdc-9ef5-4f2fea8b4e9b&ccId=19000101_000001&type=MP&lang=en_US`
- Donate: our own `/donate` page (rebuilt). Its "Donate online" button goes to the donation form at `https://toucan-dog-ytjp.squarespace.com/donate` (on the live site, a Squarespace Donation block on that page).
- Tick **Open in new window** for these two.

### Cascade (mega) menu
1. Make sure the five folders above exist.
2. **Settings → Developer Tools → Code Injection → Header**: paste everything from `squarespace/mega-menu.html`.
3. Save, then open the site in a new tab and click "Services". The panel shows that folder's links on the left and a feature card on the right, like the sample.
4. **Pictures** for the feature cards come from the hidden **Menu Pictures** page (see section 1b), so staff change them like any other image. Only the card **words** live in the code (the `FEATURES` list at the top of the file).

**No-code fallback:** without the code, the folders still work as normal Squarespace dropdown menus.

---

## 3. Footer (every page)

**Edit site footer:**
- Background: **Darkest 1** (navy).
- Column 1: **Image block** with the logo on a white rounded box, plus one Text block: "The Community's Healthcare Connection, Since 1981…" and "In case of an emergency call 911."
- Columns 2–4: Text blocks with links (Patients · Clinics · About), same as the sample.
- Bottom row: Text block with links to **Privacy Policy** (`/privacy-policy`), **Patient Rights** (`/patient-rights`), **Notice of Privacy Practices** (`/privacy-practice`), plus the FTCA statement.
- The footer is shared, so you build it once and it appears on every page in both languages.

---

## 4. Phone bottom bar (Call / Portal / Clinics)
**Settings → Developer Tools → Code Injection → Footer**: paste `squarespace/mobile-bar.html`. It only shows on screens narrower than 760px.
**No-code fallback:** add a Call button and a Patient Portal button near the top of the homepage.

---

## 5. Pages, section by section

General tips:
- **Add Section → choose a layout**, then edit the text.
- **List sections** (Add Section → Lists) make the card grids for services, quick actions, and locations: each item has an image, title, description, and button.
- Set image focal points (click the image → focal point) so faces aren't cropped.
- **Alt text:** click every image → Design/Content → **Image alt text**. Required for accessibility. The sample site has the alt text for each photo.
- Copy the wording from the sample site. It's also in `site/src/data/site.js` and the `.astro` page files in the project.

### Home
| # | Section (Squarespace type) | Content |
|---|---|---|
| 1 | Image + text section, image right (**no text or badge over the photo**) | Eyebrow "The Community's Healthcare Connection, Since 1981", H1 "Everyone is welcome at Arroyo Vista!", short intro, **Patient Portal** button, text "New patient? Call (323) 254-5221 ext. 9022" (link `tel:+13232545221,9022`), "Hablamos español…" |
| 2 | **List section → Cards, 3 columns** | **Only 6 services**: Family Medicine, Pediatrics, Prenatal Care, Dental, Optometry, Behavioral Health (photo, title, one line, link). Below it a **"View more services"** button → `/our-services` |
| 3 | **List section → Cards, 4 columns** | **Need care today?** Call your clinic · Walk-ins welcome · Phone & video visits · Emergency or crisis (911 / 988), plus the after-hours answering-service note (wording on the sample) |
| 4 | Section theme Darkest, 4 text columns | Trust strip: Joint Commission · Nonprofit · Since 1981 · Bilingual care |
| 5 | **List section → Carousel** | Locations: photo, name, address, phone, hours |
| 6 | **Summary block** (Events collection, Carousel layout, "Upcoming" only, show thumbnail + title + excerpt + date) | Events & announcements |
| 7 | Text + **Video block** | "Made for the community, by the community" text, then Video block with `https://www.youtube.com/watch?v=oT9PYEF3o1o` |  ← in the spot where the FAQ section used to be
| 8 | Two columns: Quote block + Image/Text | Mission statement + Get Involved |
| 9 | Section theme Accent | Donate banner with **Donate** button |

### Our Services (`/our-services`)
- Intro text + "New patients" phone button.
- **List section → Cards, 4 columns** with all 11 services (photo + title + one line + link).
- "Prevention first" checklist + "Ready to become a patient?" card.

### Which services each clinic offers (confirmed by Noe, 2026-11-25)
| Service | Highland Park | Lincoln Heights | El Sereno – Huntington | El Sereno – Valley Blvd. |
|---|:-:|:-:|:-:|:-:|
| Family Medicine | ✓ | ✓ | ✓ | ✓ |
| Pediatrics | ✓ | ✓ | | |
| Prenatal Care / OB-GYN | ✓ | | | |
| Women's Health | ✓ | ✓ | | |
| Dental | ✓ | ✓ | ✓ | |
| Optometry | ✓ | ✓ | | |
| Behavioral Health | ✓ | ✓ | ✓ | |
| Podiatry | ✓ | ✓ | | |
| Imaging | ✓ | ✓ | ✓ | |
| Enhanced Care Management | ✓ | ✓ | ✓ | |
| Referrals & Pharmacy | ✓ (on-site pharmacy) | ✓ referrals | ✓ referrals | |

Use this table for the **Where** card on each service page and for the **Services at this clinic** list on each clinic card (Text block with links, or small Button blocks).

### Each service page (duplicate one, then change the text)
**Pages → ⋯ → Duplicate**, so all 11 pages share the same layout:
1. Image + text: breadcrumb text, H1 (service name), intro, "Call to make an appointment" button.
2. Two columns: left "What we offer" (bulleted list); right three cards: *Who it's for*, *How to make an appointment*, *Where*.
3. Behavioral Health only: red callout with the **988 Suicide & Crisis Lifeline** text.
4. "Other services": List section with 3 cards.

### Locations (`/locations`)
- Intro + **911 emergency notice**.
- One section per clinic (or a 2-column List section): photo (Highland Park: `squarespace/images/highland-park-exterior-4k.jpg`; Lincoln Heights, Noe's preferred photo: `squarespace/images/lincoln-heights-exterior.jpg`). Use a **4:3** image shape so the whole building shows, name, **directions Code block** (below), hours, click-to-call numbers.
- Nurse advice line card (**phone number still needed**).
- **Map block** (or an Embed block with our Google My Maps link: `https://www.google.com/maps/d/embed?mid=1-kpacRt39JhHjzzQKr1mbOhB7Vqy4okf`).

#### Address → Driving / Transit directions
Paste `squarespace/directions-code-block.html` into a **Code block** for each clinic and change the two address lines at the top. Clicking the address opens a small menu with **Driving directions** and **Transit directions**, both opening Google Maps.
**No-code fallback:** two Button blocks per clinic:
- Driving: `https://www.google.com/maps/dir/?api=1&destination=6000+N.+Figueroa+St.,+Los+Angeles,+CA+90042&travelmode=driving`
- Transit: same link ending `&travelmode=transit`

### Patient Resources (`/patient-resources`, new page)
**List section → Cards, 3 columns** with 7 cards linking to the subpages.

### Patient Portal (`/patient-portal`)
Intro, **Log in to the Patient Portal** button (link `https://medfusion.net/arroyovistafamilyhealthfoundation-28235/portal/#/user/login`, open in new window), "With the portal you can" checklist, emergency warning, **Accordion block** with the 22 portal FAQs.

### Patient Forms (`/forms`)
One **Accordion block** with 4 items, one per category: New patients · Existing patients · Pediatric patients · Complete physical packets. Each item opens to list its forms, and each form name links to its PDF (**Link → File → upload**). The PDFs are already in `public/forms/` in this project. Accordion setting: allow several items open at once; start all closed.

### Medical Records Request (`/records-request`)
Three numbered steps (Text blocks), file links for the ROI and HIPAA forms, side cards for cost and HIM office contact.

### Payment Options (`/payment-options`)
Checklist, then a **full-width section** with the three health-plan cards side by side (List section → Cards, 3 columns, so they line up evenly), other programs, "Free for our patients" card, Covered California disclaimer.

### FAQ (`/faq`), its own menu section
- Top: intro text and a row of **Button blocks** that jump to each topic: Paying for care & insurance · Appointments & visits · Doctors & services · Health tips · Patient Portal. To make a button jump: give each topic section an **anchor** (Section → ⋯ → Anchor link, e.g. `cost`) and set the button link to `#cost`.
- One section per topic: a heading + an **Accordion block** with that topic's questions (47 in total: 25 general + 22 Patient Portal). The grouping is listed in `site/src/data/faq.js`.
- Right side card: "Still have a question?" with click-to-call numbers and a Patient Portal button.
- Add **FAQ** to the header (Header → Navigation → add Link `/faq`) and to the footer.
- Spanish questions come from our old Spanish page (Weglot: paste them in as the Spanish translation).

### Patient Rights (`/patient-rights`), Privacy Policy (`/privacy-policy`), Notice of Privacy Practices (`/privacy-practice`)
Text pages. Copy the text from the sample site. Patient Rights is now **real text** instead of a picture, so screen readers can read it.

### About (`/about-us-1`) and The Joint Commission (`/the-joint-commission`)
Mission quote, "Who we are", CEO message with a **round head-and-shoulders portrait** (Image block → Design → shape **circle**; the cropped photo is `site/public/assets/ceo.webp`), links to Joint Commission, Careers, Get Involved. (The "By the numbers" section has been removed.)

### Donate (`/donate`, rebuilt)
- **Banner section** (theme Accent / clay): headline "You can make a difference", intro, **Donate online** button (Squarespace **Donation block** or a button to the donation form), "Other ways to give" button (anchor `#other-ways`).
- **List section → Cards, 3 columns:** $50 wellness exam · $100 prescription glasses · $200 medical equipment. Each card links to the donation form.
- **Ways to give (4 cards):** Online · By mail (Attn: Accounting Department, 6000 North Figueroa Street, Los Angeles, CA 90042) · By phone (Special Projects; **confirm the number**) · Volunteer.
- **Thank-you list** of donors (confirm current list).
- Every Donate button on the site (header, menus, homepage banner, Get Involved) links to **this page**.

### Get Involved (`/get-involved`)
Intro + Donate/Volunteer buttons, Summary block of all events, Volunteer card (call (323) 987-2007), Mobile Clinic card, Donate banner.

---

## 6. Events with flyers (replaces the flyer screenshots)

1. **Pages → + → Collections → Events**, name it "Events", URL `/events`.
2. For each event, click **+** and fill in:
   - **Title**, **Start/End date and time**, **Location** (address)
   - **Thumbnail** (Options/Media tab): the flyer image. Files are in `site/public/assets/flyers/`.
   - **Excerpt:** the short caption from the sample (it's what shows on the cards)
   - **Body:** the details, the flyer image (with alt text), and a link "Ver en español" to the Spanish flyer
3. On the homepage and Get Involved page, add a **Summary block** → Events, layout **Carousel** or **Grid**, show **Thumbnail, Title, Excerpt, Date**, filter **Upcoming**. Past events disappear on their own.
4. Undated announcements (Patient Portal, Telehealth, COVID-19 testing) work best as a **Blog** collection called "News", with its own Summary block.

---

## 7. Spanish (Weglot)

We already use Weglot for the language switcher. Setup:
1. **Extensions** (or Settings → Extensions) → Weglot → confirm Spanish is enabled and URLs use the subdirectory form, `/es/…`.
2. In the Weglot dashboard → **Translations**, open each page. Weglot machine-translates first; **replace its text with the reviewed Spanish from the sample site** (switch the sample to "Español" and copy page by page). Mark each one as reviewed.
3. Turn on the language switcher in the header (Weglot → Language button → position: header / top-right).
4. **Delete or redirect the old manual Spanish pages** (`/es/inicio`, `/es/localidades`, …). They hold out-of-date phone numbers (866-616-9344, 254-5291) and would clash with Weglot's `/es/` pages. The redirect list is below.
5. A native bilingual staff member must review the Spanish before launch.

Note: legal pages (Notice of Privacy Practices, Privacy Policy) use the **official Spanish text** from our current site, not a new translation. Patient Rights Spanish is a new translation and needs review.

---

## 8. Redirects (keep old links and Google rankings working)
**Settings → Developer Tools → URL Mappings**: paste the contents of `squarespace/url-mappings.txt`, then **Save**.
Test a few in a private browser window (for example `/home-old` should land on the homepage).

---

## 8b. Review findings
See `docs/site-review.md` for the full comparison with other health care sites, the scores, and the remaining recommendations (site search, nondiscrimination notice, announcement bar, provider profiles). Section 5 of that file has the Squarespace steps for this round (social links, browser icon, keeping the menu visible on laptops).

## 9. Final checks before launch
- [ ] Every image has alt text
- [ ] Every phone number is tap-to-call (`tel:` link) and correct (see `docs/needs-from-noe.md` section A)
- [x] Patient Portal buttons point to the Medfusion login
- [ ] Spanish reviewed by bilingual staff
- [ ] Google PageSpeed Insights (mobile) ≥ 70; target 90
- [ ] Remove the UserWay overlay once accessibility is built in (optional, discuss with leadership)
- [ ] Review the Privacy Policy wording on advertising/cookies with compliance
