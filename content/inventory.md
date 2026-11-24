# Content inventory: arroyovista.org

**Crawled:** 2026-11-24 from the live Squarespace 7.1 site.
**Scope:** All 28 pages in the navigation plus /contact-us and /cart; 23 old Spanish (/es/) pages; 117 images; 61 PDF files.

## How to read this file
- **Section 1** is a summary of the most important findings.
- **Section 2** lists every URL Squarespace publishes (needed for the redirect map).
- **Section 3** has the text of every page, copied as-is. Rewriting happens in Phase 3.
- **Section 4** is the image audit: each image's size and type, plus problems.
- **Section 5** lists the PDF forms that must move to the new site.
- Raw files, for reference: `content/raw/html/` (English page HTML), `content/raw/html-es/` and `content/raw/spanish-old-pages.md` (old Spanish pages), `content/raw/crawl.json`.

## 1. Key findings

### Facts that match your brief (verified on the English /locations page)
All four clinic addresses, phone numbers, and hours; Mobile Clinic contact (323) 987-2000; the 911 notice; new-patient line (323) 254-5221 ext. 9022; Medfusion login URL; myarroyovistaportal.org; cliniccoordinators@arroyovista.org; Joint Commission; CA Dept. of Health Services license; nonprofit; since 1981.

### Conflicts and problems found on the current site
1. **Phone and hours conflict between English and Spanish pages.** The old Spanish /es/localidades page lists medical appointments at (866) 616-9344 for all clinics, an "Administración" line (323) 254-5291, Highland Park dental at ext. 3211 (English says ext. 9002), and Highland Park weekday hours of 8am-5pm (English says 8am-6pm).
2. **Donate page** gives (323) 254-5291 x 3215 (Special Projects). Every English page uses 254-**5221**. 254-5291 also appears as "Administración" on the Spanish pages, so it may be correct. Needs confirmation.
3. **"Request appointment" button on the homepage goes to /patient-portal**, not a page where new patients can request an appointment.
4. **The nurse advice line paragraph on /locations has no phone number.**
5. **The English "TB Screening Questionnaire (adult)" link on /forms opens the pediatric TB form** (Peds-TB-form-V3.pdf).
6. **The Payment page** ("Good Faith Estimate... Please call") cuts off before the number. The page source has (323) 987-2020 nearby; please confirm that's the GFE line.
7. **The Patient Rights page is only a picture of a document.** Screen readers can't read it. The new site will show it as real text.
8. **The homepage events are 12 screenshots of flyers** with file names as their "alt text" (e.g. "Screenshot 2026-11-02 132406.png"). Screen readers and Google can't read them.
9. **Almost no image has alt text, and no page has a meta description** except /donate. Both hurt accessibility and search ranking.
10. **The Privacy Policy mentions "third-party advertising service companies"** and cookies. If the new site uses no ad tracking, this policy must be updated (leadership/compliance review).
11. **Tracking on the current site:** Google Analytics 4 via Google Tag Manager (ID G-02RKZRFVW6) and the UserWay widget. The language picker is Squarespace's built-in one. No Weglot script was found in the page code; the /es/ pages are separate Squarespace pages last updated Aug 2024.
12. **Old/test pages are still public:** /home-1, /home-old, /newhomepagetest, /test-page, /test-languages, /welcome-brine, /new-products, /our-products, /what-we-do, and many "-old" pages. All will get redirects.
13. **Claims that need a source or confirmation before we reuse them:** "18,000 patients / 190 employees" (About), "Arroyo Vista is the only Digital..." mammography claim (Women's Health), "We serve more uninsured patients than any other Dental practice in our community" (Dental), "$20 nominal charge" for self-pay while fixing Medi-Cal (FAQ), "Same day appointments available!" (Contact), latest appointment times 4:15pm (FAQ), and dental walk-ins at 8:30am and 1:30pm (FAQ).
14. **Testimonials:** the site has about 14 named testimonials, not just Renee M. and Victoria B.: Cecilia L., Guillermina H., Rosa C., Brenda S. B., Elizabeth Z., Maria Z., Leticia C., Yunuen P., Armida G., Glenn D., "Anonymous", and a quote attributed to Ms. McDowell (L.A. County Office of Women's Health). Publishing permission is needed for each.

## 2. Every URL in the Squarespace sitemap (84 URLs)
- `/about-us-1`
- `/aboutus-old`
- `/behavioral-health-services`
- `/behavioral-health-services-old`
- `/careers`
- `/contact-us`
- `/contact-us-old`
- `/dental`
- `/dental-old`
- `/donate`
- `/ecm`
- `/employment-old`
- `/es/aviso-de-practicas-de-privacidad`
- `/es/cuidado-prenatal`
- `/es/dental`
- `/es/derechos-del-paciente`
- `/es/donaciones`
- `/es/empleo`
- `/es/especialistas`
- `/es/eventos`
- `/es/inicio`
- `/es/localidades`
- `/es/medicina-familiar`
- `/es/nuestros-servicios`
- `/es/opciones-de-pago`
- `/es/optometria`
- `/es/pediatria`
- `/es/poltica-de-privacidad`
- `/es/portal-del-paciente`
- `/es/preguntas-frecuentes`
- `/es/registros-mdicos`
- `/es/servicios-de-salud-mental`
- `/es/servicios-para-la-mujer`
- `/es/sobre-nosotros`
- `/es/the-joint-commission`
- `/events-old`
- `/family-medicine`
- `/family-medicine-old`
- `/faq`
- `/faq-old`
- `/forms`
- `/get-involved`
- `/health-information-management-old`
- `/home`
- `/home-1`
- `/home-old`
- `/home-page-language`
- `/imaging-service`
- `/locations`
- `/locations-old`
- `/new-products`
- `/newhomepagetest`
- `/optometry`
- `/optometry-old`
- `/our-products`
- `/our-services`
- `/our-services-old`
- `/patient-portal`
- `/patient-portal-1`
- `/patient-portal-old`
- `/patient-rights`
- `/payment-options`
- `/payment-options-old`
- `/payment-options-old-1`
- `/pediatrics`
- `/pediatrics-old`
- `/podiatry-care`
- `/prenatal-care`
- `/prenatal-care-old`
- `/privacy-policy`
- `/privacy-policy-old`
- `/privacy-practice`
- `/privacy-practice-old`
- `/records-request`
- `/specialty-services`
- `/specialty-services-old`
- `/test-languages`
- `/test-page`
- `/the-joint-commission`
- `/the-joint-commission-old`
- `/welcome-brine`
- `/what-we-do`
- `/womens-health`
- `/womens-health-old`

Plus URLs that are not in the sitemap but exist: `/about` (redirects to /about-us-1), `/services` (redirects to /our-services), `/health-information` (nav folder), `/cart`, and 61 PDF files under `/s/...` (see section 5).

## 3. Page-by-page content (copied as-is)

## Site header navigation (as crawled)
- Skip to Content -> #page
- Home -> /
- About Us -> /about-us-1
- The Joint Commission -> /the-joint-commission
- Privacy Practice -> /privacy-practice
- FAQ -> /faq
- Our Services -> /our-services
- Prenatal Care/OB-GYN -> /prenatal-care
- Pediatrics -> /pediatrics
- Family Medicine -> /family-medicine
- Women's Health -> /womens-health
- Dental -> /dental
- Optometry -> /optometry
- Podiatry -> /podiatry-care
- Imaging -> /imaging-service
- Behavioral Health -> /behavioral-health-services
- Enhanced Care Management -> /ecm
- Referrals & Pharmacy -> /specialty-services
- Locations -> /locations
- Patient Records Request -> /records-request
- Patient Forms -> /forms
- Patient Portal -> /patient-portal
- Payment Options -> /payment-options
- Careers -> /careers
- Get Involved -> /get-involved
- Donate -> /donate
- Folder: About Us -> /about
- Back -> /
- Folder: Services -> /services
- Folder: Health Information -> /health-information
- English -> #

## Site footer (as crawled)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1724778890373-VS0KS3HXXB5NMUTCX09S/Arroyo-Vista-7_7_19_v1.png | alt: (none)
© Copyright 2025 | PRIVACY POLICY | PATIENT RIGHTS | Design & Developed BY Mediaspace

Footer links:
-  -> /home
- Mediaspace -> https://mediaspace.co/
- PATIENT RIGHTS -> /patient-rights
- PRIVACY POLICY -> /privacy-policy

---
## Page: `/`
- HTTP status: 200; final URL: https://www.arroyovista.org/
- Title: Arroyo Vista Family Health Center
- Meta description: 

### Content
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/096b8c64-a3e1-4590-82f9-c215e126a497/001--shutterstock_665241169---Homepage+%281%29.jpg | alt: (none)
## Everyone is welcome at Arroyo Vista!
[BUTTON] PATIENT PORTAL -> /patient-portal
[BUTTON] Request appointment -> /patient-portal
### Welcome to Arroyo Vista Family Health Center!
##### The Community's Healthcare Connection, Since 1981
##### Arroyo Vista Family Health Center is a non-profit network of community health centers licensed by the California Department of Health Services and accredited by The Joint Commission, providing high quality, comprehensive and affordable health care services, in a compassionate manner, to you and your family.
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/245d9ad2-4414-4453-82d9-91d36b8b41e4/Arroyo-Vista-7_7_19_v1+%281%29+%281%29.png | alt: (none)
### Upcoming Events & Information
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1793654747828-HIMI7QO9HKF103Y776YQ/Screenshot+2026-11-02+132406.png | alt: Screenshot 2026-11-02 132406.png
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1792080617917-LXN0LKI4JBYHTA1A7AUE/Screenshot+2026-10-15+090848.png | alt: Screenshot 2026-10-15 090848.png
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1791298895088-X0HGNQAYLHBOV65Z8XEP/Screenshot+2026-10-06+080038.png | alt: Screenshot 2026-10-06 080038.png
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1793654747846-3VSUSXRJNFX0JB9N05WJ/Screenshot+2026-11-02+132418.png | alt: Screenshot 2026-11-02 132418.png
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1792080617919-NSJZC7M1RWJCJG726P48/Screenshot+2026-10-15+090859.png | alt: Screenshot 2026-10-15 090859.png
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1791298895099-D5266N9M7NP86UC006S6/Screenshot+2026-10-06+080052.png | alt: Screenshot 2026-10-06 080052.png
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1790808669053-4T95TV6HAGFZGABHPYGO/Screenshot+2026-09-30+155054.png | alt: Screenshot 2026-09-30 155054.png
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1788202254212-0B6M8XBMQXPQV8NNQK6V/Title.png | alt: Title.png
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1793655176338-5NB3JTUWD5OJR4T3BY9H/Covid%2Btesting%2BEnglish.webp | alt: Covid+testing+English.webp
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1790890440208-U6DI4HWUK47DTSKVKL6J/Screenshot+2026-10-01+143303.png | alt: Screenshot 2026-10-01 143303.png
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1790890440203-VHIIK2JQZGY5O19ZU2KS/Screenshot+2026-10-01+143314.png | alt: Screenshot 2026-10-01 143314.png
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/b716b001-4ec1-40fc-878f-28a68238c735/Arroyo%2BVista+%282%29.webp | alt: (none)
#### About
Find out about our organization, mission, services, and our patients.
[BUTTON] Learn More About Us -> /about-us-1
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/4493a9dc-fcf1-4b58-93ec-54d2a9ef40fb/Untitled+design.jpg | alt: (none)
### Get Involved
Ready to take the next step? You can become a contributor to our cause, or participate yourself. Annual Health Fairs, Toy Drives and Flu Shot Clinics are just some of the things we do for our community.
[BUTTON] Find Out How -> https://www.arroyovista.org/get-involved
### Our Services
##### Pediatrics
##### Family Medicine
##### Women's Health
##### Dental
##### Optometry
##### Behavioral Health
##### Enhanced Care Management
##### Referrals & Pharmacy
##### Prenatal Care/OB-GYN
##### Podiatry
##### Imaging
- "Today was my first visit to Arroyo Vista Family Health Center. My visit was great, Front Desk, Nursing, Doctors were very polite and very professional. The clinic was very clean and I would recommend my friends and family to come to Arroyo Vista." — Renee M.
### "Today was my first visit to Arroyo Vista Family Health Center. My visit was great, Front Desk, Nursing, Doctors were very polite and very professional. The clinic was very clean and I would recommend my friends and family to come to Arroyo Vista."
- “I have been an Arroyo Vista patient for 11 years and I am happy with their services. I have recommended the clinic to all my friends and family. I used to have trouble managing my Diabetes but, after attending the Diabetes education classes and having one to one sessions, I was able to get my Diabetes under control. I am very grateful for the Diabetes Management program. Because of Arroyo Vista, I am living better.” — Victoria B.
### “I have been an Arroyo Vista patient for 11 years and I am happy with their services. I have recommended the clinic to all my friends and family. I used to have trouble managing my Diabetes but, after attending the Diabetes education classes and having one to one sessions, I was able to get my Diabetes under control. I am very grateful for the Diabetes Management program. Because of Arroyo Vista, I am living better.”
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/c79ffaba-ad9b-4d01-a600-32eb17e00ff9/the-joint-commission.jpg | alt: (none)

### Links on this page
- PATIENT PORTAL -> /patient-portal
- Request appointment -> /patient-portal
- View fullsize -> https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1793654747828-HIMI7QO9HKF103Y776YQ/Screenshot+2026-11-02+132406.png
- View fullsize -> https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1792080617917-LXN0LKI4JBYHTA1A7AUE/Screenshot+2026-10-15+090848.png
- View fullsize -> https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1791298895088-X0HGNQAYLHBOV65Z8XEP/Screenshot+2026-10-06+080038.png
- View fullsize -> https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1793654747846-3VSUSXRJNFX0JB9N05WJ/Screenshot+2026-11-02+132418.png
- View fullsize -> https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1792080617919-NSJZC7M1RWJCJG726P48/Screenshot+2026-10-15+090859.png
- View fullsize -> https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1791298895099-D5266N9M7NP86UC006S6/Screenshot+2026-10-06+080052.png
- View fullsize -> https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1790808669053-4T95TV6HAGFZGABHPYGO/Screenshot+2026-09-30+155054.png
- View fullsize -> https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1788202254212-0B6M8XBMQXPQV8NNQK6V/Title.png
- View fullsize -> https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1793655176338-5NB3JTUWD5OJR4T3BY9H/Covid%2Btesting%2BEnglish.webp
- View fullsize -> https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1790890440208-U6DI4HWUK47DTSKVKL6J/Screenshot+2026-10-01+143303.png
- View fullsize -> https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1790890440203-VHIIK2JQZGY5O19ZU2KS/Screenshot+2026-10-01+143314.png
- Learn More About Us -> /about-us-1
- Find Out How -> https://www.arroyovista.org/get-involved
- Pediatrics -> /pediatrics
- Family Medicine -> /family-medicine
- Women's Health -> /womens-health
- Dental -> /dental
- Optometry -> /optometry
- Behavioral Health -> /behavioral-health-services
- Enhanced Care Management -> /ecm
- Referrals & Pharmacy -> /specialty-services
- Prenatal Care/OB-GYN -> /prenatal-care
- Podiatry -> /podiatry-care
- Imaging -> /imaging-service

---
## Page: `/about-us-1`
- HTTP status: 200; final URL: https://www.arroyovista.org/about-us-1
- Title: About Us — Arroyo Vista Family Health Center
- Meta description: 

### Content
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/b66451ee-8ffa-4c63-9dcc-f9ef3dbb05ec/shutterstock_2149947765.jpg | alt: (none)
## About Us
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/245d9ad2-4414-4453-82d9-91d36b8b41e4/Arroyo-Vista-7_7_19_v1+%281%29+%281%29.png | alt: (none)
Welcome to Arroyo Vista!  Growing up in Northeast LA, my family and community did not have access to affordable quality health care services, like those provided by Arroyo Vista today. We are proud of our long history of meeting the health care needs of our community. Arroyo Vista is a testament to what communities can do when we pull together and reach out to help others. It is with sincere gratitude that I recognize our dedicated staff, who demonstrates the tremendous good we can accomplish when we have faith in the value and dignity of each and every individual. Special thanks must be given to our dedicated Board of Directors, partners, and volunteers for their unwavering support and countless contributions to our achievements with ensuring a bright and healthy future for our children and families.
- J. Lorraine Estradas, RN, MPH - Arroyo Vista Chief Executive Officer
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/6a1cb57f-00fb-493d-912b-ba17f68ddafc/lorrainecolorlong4.png | alt: (none)
“Our Mission is to meet the current and future health needs of greater Northeast Los Angeles by providing high quality, comprehensive, and affordable health care services in a compassionate and financially responsible manner.”
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/83cbd528-086e-4a1c-afc1-2b365fdcb541/shutterstock_2383722743+%281%29.jpg | alt: (none)
Made for the community, by the community, Arroyo Vista is a non-profit community health center governed by a consumer Board of Directors with a trusted team of healthcare professionals serving the Greater Northeast Los Angeles since 1981. We are licensed by the State of California Department of Health Services. As a Federally Qualified Health Center (FQHC), funding is provided through Public Health Services Act, section 330, with additional funding from the State of California, Los Angeles County and private sources. We are accredited by The Joint Commission which means that Arroyo Vista has been rigorously inspected and evaluated assuring that Arroyo Vista adheres to the highest standards of quality health care delivery. Arroyo Vista is affiliated with universities and serves as a clinical training center for medical residents and nurse practitioners.
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/b3fd96a0-0665-433a-83ab-92605f9011b3/shutterstock_2449515189%2B%281%29+%281%29.webp | alt: (none)
### Our Services
With four locations and a mobile clinic serving every member of the community, Arroyo Vista Family Health Center provides a comprehensive range of medical, dental, optometry, behavioral health, imaging, and pharmaceutical services. Our services are designed for all ages, from infants and children, to teens, adults, and the elderly. Many of our doctors, nurses, and administrative staff come from the local community, and many of us – including our board members – are also patients of Arroyo Vista. Our qualified, compassionate, culturally sensitive and bilingual staff is ready to serve you, listen to you, and answer your questions.
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/95efa064-b015-4642-86ca-fcb7af4f6875/shutterstock_2241298103+%281%29.jpg | alt: (none)
##### Prenatal Care
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/aa0ac20c-84b5-4b5a-a2dd-f277f1de6b40/image-asset+%287%29.jpeg | alt: (none)
##### Pediatrics
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/e5ddb7c8-b7c1-41e8-a377-d25bb7286dc5/shutterstock_71731051.jpg | alt: (none)
##### Family Medicine
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/9a4ffb90-1e42-4dee-bbdf-c15597013416/image-asset+%283%29.jpeg | alt: (none)
##### Women's Health
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/fc9cba9a-5351-48b9-87ba-3cc7a0437291/shutterstock_2478171963+%281%29.jpg | alt: (none)
##### Dental
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1cdbce3d-5e73-4c6a-98db-563dcccd4130/0224-AVFHC-Taproot-112+%281%29.jpg | alt: (none)
##### Optometry
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/da0be1c6-4266-4379-8ab5-5e8f42913047/shutterstock_2262322107.jpg | alt: (none)
##### Behavioral Health
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/d45a5cd7-58c0-495c-ba40-16c234924a83/shutterstock_107859338.jpg | alt: (none)
##### Referrals & Pharmacy
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/734a4bd5-ae38-434f-a4e4-a99c2de6202d/shutterstock_2375820247+%281%29.jpg | alt: (none)
##### Patient Portal
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/590c0138-0611-48fa-b0fd-35435e396471/image-asset+%288%29.jpeg | alt: (none)
##### Imaging
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/ad1006fb-13fe-4ca6-b86e-13270356dc70/shutterstock_2263208865.jpg | alt: (none)
##### Enhanced Care Management
[BUTTON] Learn more -> /our-services
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/21d36e64-c229-4b8c-9348-7dcad152f497/shutterstock_1374776483%2B%281%29.jpg | alt: (none)
##### Podiatry
#### Arroyo Vista by the numbers
##### 18,000 Patients
##### 190 Employees
##### 4 Health Centers and 1 Mobile Medical Clinic
##### Founded in 1981
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1726573016962-MKWSM2OJAXERHFGD6AMZ/unsplash-image-IicyiaPYGGI.jpg | alt: (none)
#### “My family and I have been coming to Arroyo Vista Family Health Center since 1987. We now live in Lancaster, CA but we still drive all the way over here to Highland Park.”
— Cecilia L.

### Links on this page
- (image link) -> /prenatal-care
- Prenatal Care -> /prenatal-care
- (image link) -> /pediatrics
- Pediatrics -> /pediatrics
- (image link) -> /family-medicine
- Family Medicine -> /family-medicine
- (image link) -> /womens-health
- Women's Health -> /womens-health
- (image link) -> /dental
- Dental -> /dental
- (image link) -> /optometry
- Optometry -> /optometry
- (image link) -> /behavioral-health-services
- Behavioral Health -> /behavioral-health-services
- (image link) -> /specialty-services
- Referrals & Pharmacy -> /specialty-services
- (image link) -> /patient-portal
- Patient Portal -> /patient-portal
- (image link) -> /imaging-service
- Imaging -> /imaging-service
- (image link) -> /ecm
- Enhanced Care Management -> /ecm
- Learn more -> /our-services
- (image link) -> /podiatry-care
- Podiatry -> /podiatry-care

---
## Page: `/the-joint-commission`
- HTTP status: 200; final URL: https://www.arroyovista.org/the-joint-commission
- Title: The Joint Commission — Arroyo Vista Family Health Center
- Meta description: 

### Content
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/6728ef63-ec61-483d-ac5b-7ce1a239306c/shutterstock_2332675663+%281%29.jpg | alt: (none)
## The Joint Commission
The Joint Commission (TJC) accreditation means that Arroyo Vista Family Health Center health meets or exceeds rigorous standards for patient care and safety. These standards focus on the way Arroyo Vista functions and works to meet patient needs.  TJC is the nation's largest and only accreditor that reaches across the full continuum of care. They accredit nearly 15,000 healthcare organizations in the United States.  Arroyo Vista has volunteered and successfully achieved accreditation and re-accreditation by TJC since 1994 and strives for continued improvement.
Arroyo Vista is also TJC certified as a Primary Care Medical Home (PCMH), meaning it meets specific standards that focus on centering care around the patient.  PCMH certification emphasizes providing high-quality, coordinated, and patient-centered primary care. Standards also address access, comprehensive care, and a strong relationship between the patient and their healthcare team.
#### We appreciate your feedback on your health care experience.
We care about your health. We strive to provide a positive health care experience and appreciate your input on how to better serve you. If you have a concern about safety or the quality of care at Arroyo Vista please inquire with any Department Manager of the Arroyo Vista Team or contact our Community Relations Department at 323-987-2000 x2007 or you may contact The Joint Commission directly regarding the safety or the quality of care without retaliatory action from Arroyo Vista. The Joint commission may be contacted in any of the following ways:
- The Joint Commission 630-792-5800
- Monday-Friday 8:30am to 5:00pm PT
- E-mail to submit a complaint https://www.jointcommission.org/resources/patient-safety-topics/report-a-patient-safety-concern-or-complaint/
- Fax to 630-792-5636
- Address: Office of Quality and Patient Safety The Joint Commission One Renaissance Blvd. Oakbrook Terrace, Illinois 60181
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/5996cb57-f674-44c5-80ea-e959eb211289/images.jpg | alt: (none)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/ab84374b-ae71-4bda-ba3f-451852a47efc/JC%2BLogo%2BFinal2008.jpg | alt: (none)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/e2597b12-f4b6-4805-a5f9-3dadd5601a90/PCMH.png | alt: (none)

### Links on this page
- 630-792-5800 -> tel:+16307925800
- https://www.jointcommission.org/resources/patient-safety-topics/report-a-patient-safety-concern-or-complaint/ -> https://www.jointcommission.org/resources/patient-safety-topics/report-a-patient-safety-concern-or-complaint/
- (image link) -> https://www.jointcommission.org/

---
## Page: `/privacy-practice`
- HTTP status: 200; final URL: https://www.arroyovista.org/privacy-practice
- Title: Privacy Practice — Arroyo Vista Family Health Center
- Meta description: 

### Content
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/2c7f6b3e-151e-4ffa-9edf-b4dffa3e0e3f/shutterstock_2119868795+%281%29.jpg | alt: (none)
## Privacy Practice
### NOTICE OF PRIVACY PRACTICES
This notice describes how health information about you may be used and disclosed and how you can get access to this information. Please review it carefully.
If you have any questions about this notice, please contact Arroyo Vista Family Health Center’s (Arroyo Vista) Privacy Officer at (323) 987-2000 ext. #2013.
##### A. WHO WILL FOLLOW THIS NOTICE
This notice describes Arroyo Vista’s practices and that of:
- Any health care professional authorized to enter information into your health record.
- All Health Center sites.
- Any member of a volunteer group.
- All employees, staff and other personnel.
All Arroyo Vista sites shall follow the terms of this notice and may share your information with each other for treatment, payment or health care operations purposes described in this notice.
##### B. ARROYO VISTA’S PLEDGE REGARDING MEDICAL INFORMATION
- Arroyo Vista understands that information about you and your health is personal.
- Arroyo Vista is committed to protecting information about you.
- Arroyo Vista creates a record of the care and services you receive. A record is required to provide you with quality care and to comply with certain legal requirements. This notice applies to all of the records of your care generated by Arroyo Vista.
This notice will tell you about the ways in which Arroyo Vista may use and disclose information about you. Arroyo Vista’s Notice of Privacy Practices also describes your rights and certain obligations that Arroyo Vista has regarding the use and disclosure of your information.
Arroyo Vista is required by law to:
- Make sure that the information that identifies you is kept private (with certain exceptions)
- Give you this notice of our legal duties and privacy practices with respect to information about you
- Follow the terms of the Privacy Notice that is currently in effect.
##### C. HOW ARROYO VISTA MAY USE AND DISCLOSE HEALTH INFORMATION ABOUT YOU
The following categories describe different ways that Arroyo Vista may use and disclose information. Not every use or disclosure in a category will be listed. However, all of the ways Arroyo Vista is permitted to use and disclose information will fall within one of the following categories:
##### DISCLOSURE AT YOUR REQUEST
Arroyo Vista may disclose information when requested by you. This disclosure at your request will require a written authorization by you.
- FOR TREATMENT Arroyo Vista may use information about you to provide you with healthcare treatment or services. Arroyo Vista may disclose information about you to doctors, nurses, technicians, health care students, or other personnel who are involved in taking care of you. For example, a doctor treating you for a broken leg may need to know if you have diabetes because diabetes may slow the healing process.
##### FOR TREATMENT
- FOR PAYMENT Arroyo Vista may use and disclose information about you so that the treatment and services you receive may be billed to you and payment may be collected from you, or an insurance company or a third party. For example, Arroyo Vista may need to give information about treatment you received at Arroyo Vista to your health plan for payment to Arroyo Vista or reimburse you for the treatment you received.
##### FOR PAYMENT
- FOR HEALTH CARE OPERATIONS Arroyo Vista may use and disclose information about you for health care operations. These uses and disclosures are necessary to run our facility and make sure that all of our patients receive quality care. For example, Arroyo Vista may use information to review our treatment and services and to evaluate the performance of our staff in caring for you.
##### FOR HEALTH CARE OPERATIONS
- INCIDENTAL USES AND DISCLOSURES There are certain incidental uses or disclosures of your health information that occurs while Arroyo Vista is conducting standard flow of operation. For instance, individuals waiting in the same area may hear your name called. Arroyo Vista will make reasonable efforts to limit these incidental uses and disclosures.
##### INCIDENTAL USES AND DISCLOSURES
- FUNDRAISING ACTIVITIES Arroyo Vista may use information about you for fundraising purposes, but only with a valid signed authorization from you. All patients have the right to refuse receiving fundraising communications.
##### FUNDRAISING ACTIVITIES
- FAMILY MEMBERS OR OTHERS YOU DESIGNATE If your spouse, parent, child, or sibling makes a request for information and you are unable to authorize the release of this information, Arroyo Vista is required to give the requesting person notification of your presence in our facility. Unless you request to withhold this information, Arroyo Vista must make reasonable attempts to notify your next of kin or any other person designated by you. Upon request of a family member, Arroyo Vista is required to provide information regarding your serious illness, injury, or death.
##### FAMILY MEMBERS OR OTHERS YOU DESIGNATE
- TO INDIVIDUALS INVOLVED IN YOUR CARE OR PAYMENT FOR YOUR CARE Arroyo Vista may release information about you to a friend or family member who is authorized to be involved in your health care. Arroyo Vista may also give information to someone who helps pay for your care. In addition, Arroyo Vista may disclose information about you to an organization assisting in a disaster relief effort so that your family can be notified about your condition, status and location.
##### TO INDIVIDUALS INVOLVED IN YOUR CARE OR PAYMENT FOR YOUR CARE
- RESEARCH Under certain circumstances, Arroyo Vista may use and disclose information about you for research purposes. For example, a research project may involve comparing the health and recovery of all patients who received one medication to those who received a different medication, for the same condition.
##### RESEARCH
- AS REQUIRED BY LAW Arroyo Vista will disclose information about you when required to do so by federal, state or local law.
##### AS REQUIRED BY LAW
- TO AVERT A SERIOUS THREAT TO HEALTH OR SAFETY Arroyo Vista may use and disclose information about you when necessary to prevent a serious threat to your health and safety or the health and safety of the public or another person.
##### TO AVERT A SERIOUS THREAT TO HEALTH OR SAFETY
- HEALTH INFORMATION EXCHANGE Arroyo Vista may share your health information electronically with other groups through a Health Information Exchange network. These other groups may include hospitals, laboratories, doctors, public health departments, health plans, and other participants. Sharing data electronically is a faster way to get your health data to the providers treating you. For example, if you travel and need treatment, it allows other doctors that participate to electronically access your information to help care for you. Arroyo Vista is also involved in the Affordable Care Act and may use and share information as permitted to achieve national goals related to meaningful use of electronic health systems. You may opt out of your information being accessible in or through the HIE(s) and disable access to your health information by completing and submitting an Opt-Out form ( HIE Change of Consent )  to Arroyo Vista Family Health Center by email ( Healthinformation@arroyovista.org ).  Even if you opt-out of your information being generally accessible through the HIE(s), your health information relating to public health reporting and controlled dangerous substances information will still be available to providers through the HIE(s) as permitted by law. Your health care provider may also participate in other HIEs, including HIEs that allow your provider to share your information directly through our electronic medical record system.
##### HEALTH INFORMATION EXCHANGE
- SPECIAL SITUATIONS ORGAN, EYE AND TISSUE DONATION Arroyo Vista may release information to organizations that handle organ procurement or organ, eye or tissue transplantation or to an organ donation bank for the purposes of facilitating donation and transplantation. MILITARY AND VETERANS If you are a member of the armed forces, Arroyo Vista may release information about you as required by military command authorities. WORKERS’ COMPENSATION Arroyo Vista may release information about you for workers’ compensation or similar programs. These programs provide benefits for work-related injuries or illness. PUBLIC HEALTH REQUIREMENTS Arroyo Vista may disclose information about you for public health activities. These activities may include, without limitation, the following: To prevent or control disease, injury or disability; To report births and deaths; To report regarding the abuse or neglect of children, elders and dependent adults; To report reactions to medications or problems with products; To notify people of recalls of products they may be using; To notify a person who may have been exposed to a disease or may be at risk for contracting or spreading a disease or condition; To notify the appropriate government authority if Arroyo Vista believes a patient has been the victim of abuse, neglect or domestic violence. Arroyo Vista will only make this disclosure if you agree or when required or authorized by law; To notify emergency response employees regarding exposure to HIV/AIDS, to the extent necessary to comply with state and federal laws. HEALTH OVERSIGHT ACTIVITIES Arroyo Vista may disclose information to a health oversight agency for activities authorized by law. These oversight activities may include audits, investigations, inspections, and licensure. These activities are necessary for the government to monitor the health care system, government programs and compliance with civil rights laws. LAWSUITS AND DISPUTES If you are involved in a lawsuit or a dispute, Arroyo Vista may disclose information about you in response to a court or administrative order. Arroyo Vista may also disclose information about you in response to a subpoena, discovery request, or other lawful process by someone else involved in the dispute, but only if efforts have been made to tell you about the request (which may include written notice to you) or to obtain an order protecting the information requested. LAW ENFORCEMENT Arroyo Vista may release information if asked to do so by a law enforcement official: In response to a court order, subpoena, warrant, summons or similar process; To identify or locate a suspect, fugitive, material witness, escapees and certain missing persons; About the victim of a crime if, under certain limited circumstances, Arroyo Vista is unable to obtain the person’s agreement; To report abuse, neglect, or assaults as required or permitted by law; To report certain threats to third parties; If the police bring you to our facility and asks Arroyo Vista to test your blood for alcohol or substance abuse; About a death we believe may be the result of criminal conduct; About criminal conduct at our facility; In emergency circumstances to report a crime; the location of the crime or victims; or the identity, description or location of the person who committed the crime; When requested by an officer who lodges a warrant with the facility; When requested at the time of a patient’s involuntary hospitalization (information may be released to the county mental health director/ designee) If you are in police custody or are an inmate of a correctional institution and the information is necessary to provide you with health care, to protect your health and safety, the health and safety of others or for the safety and security of the correctional institution. CORONERS, MEDICAL EXAMINERS, AND FUNERAL DIRECTORS Arroyo Vista may release information to a coroner or medical examiner. This may be necessary, for example, to identify a deceased person or determine the cause of death. Arroyo Vista may also release information about patients to funeral directors as necessary. NATIONAL SECURITY AND INTELLIGENCE ACTIVITIES Arroyo Vista may release information about you to authorize federal officials for intelligence, counterintelligence, and other national security activities authorized by law. PROTECTIVE SERVICES FOR THE PRESIDENT AND OTHERS Arroyo Vista may disclose information about you to authorized federal officials so they may provide protection to the President, elective constitutional officers and their families, or foreign heads of state or conduct special investigations. ADVOCACY GROUPS Arroyo Vista may disclose mental/behavioral health information to Disability Rights California for the purposes of certain investigations as permitted by law. DEPARTMENT OF JUSTICE Arroyo Vista may disclose limited information to the California Department of Justice for identification purposes about certain criminal patients, or regarding persons nor approved to purchase, possess or control a firearm or deadly weapon. MULTIDISCIPLINARY TEAMS Arroyo Vista may disclose information to a multidisciplinary personnel team relevant to the prevention, identification, management or treatment of an abused child and the child’s parents, or elder abuse or dependent adult and neglect. SPECIAL CATEGORIES OF INFORMATION In some circumstances, your information may be subject to restrictions that may limit or preclude some uses or disclosures described in this notice. For example, there are special restrictions on the use or disclosure of certain categories of information—e.g., tests for HIV or treatment for mental health conditions, genetic information, or alcohol and drug abuse. Government health benefit programs, such as Medi-Cal, may also limit the disclosure of beneficiary information for purposes unrelated to the program. SENATE AND ASSEMBLY RULES COMMITTEES Arroyo Vista may disclose your information to the Senate or Assembly Rules Committee for purpose of legislative investigation. PSYCHOTHERAPY NOTES Psychotherapy notes mean notes recorded (in any medium) by a health care provider who is a mental health professional documenting or analyzing the contents of conversation during a private counseling session or a group, joint, or family counseling session and that are separated from the rest of the individual’s medical record. Arroyo Vista may use or disclose your psychotherapy notes, as required by law, or: For use by the originator of the notes In supervised mental health training programs for students, trainees, or practitioners By the covered entity to defend a legal action or other proceeding brought by the individual To prevent or lessen a serious and imminent threat to the health or safety of a person or the public For the health oversight of the originator of the psychotherapy notes For use or disclosure to coroner or medical examiner to report a patient’s death For use or disclosure to the Secretary of DHHS in the course of an investigation
##### SPECIAL SITUATIONS
##### ORGAN, EYE AND TISSUE DONATION
##### MILITARY AND VETERANS
##### WORKERS’ COMPENSATION
##### PUBLIC HEALTH REQUIREMENTS
##### HEALTH OVERSIGHT ACTIVITIES
##### LAWSUITS AND DISPUTES
##### LAW ENFORCEMENT
##### CORONERS, MEDICAL EXAMINERS, AND FUNERAL DIRECTORS
##### NATIONAL SECURITY AND INTELLIGENCE ACTIVITIES
##### PROTECTIVE SERVICES FOR THE PRESIDENT AND OTHERS
##### ADVOCACY GROUPS
##### DEPARTMENT OF JUSTICE
##### MULTIDISCIPLINARY TEAMS
##### SPECIAL CATEGORIES OF INFORMATION
##### SENATE AND ASSEMBLY RULES COMMITTEES
##### PSYCHOTHERAPY NOTES
##### D. YOUR RIGHTS REGARDING MEDICAL INFORMATION ABOUT YOU
You have the following rights regarding information Arroyo Vista maintains about you:
- RIGHT TO INSPECT AND COPY You have the right to inspect and obtain a copy of information that may be used to make decisions about your care. Usually, this includes medical and billing records, but may not include some mental health information. To inspect and obtain a copy of information that may be used to make decisions about you, you must submit your request in writing to Arroyo Vista Family Health Center, Health Information Management Department located at 2411 North Broadway, Los Angeles, CA 90031. If you request a copy of the information, Arroyo Vista may charge a fee for the costs of copying, mailing or other supplies associated with your request. Arroyo Vista may deny your request to inspect and obtain a copy in certain very limited circumstances. If you are denied access to mental health/behavioral information, you may request that the denial be reviewed. Another licensed health care professional chosen by Arroyo Vista will review your request and the denial. The person conducting the review will not be the person who denied your request. Arroyo Vista will comply with the outcome of the review.
##### RIGHT TO INSPECT AND COPY
- RIGHT TO AMEND If you feel that information Arroyo Vista has about you is incorrect or incomplete, you may ask Arroyo Vista to amend the information. You have the right to request an amendment for as long as Arroyo Vista keeps the information. To request an amendment, your request must be made in writing and submitted to Arroyo Vista Family Health Center, Health Information Management Department located at 2411 North Broadway, Los Angeles, CA 90031. In addition, you may provide a reason that supports your request. Arroyo Vista may deny your request for an amendment if it is not in writing or does not include a reason to support the request. In addition, Arroyo Vista may deny your request if you ask Arroyo Vista to amend information that: Was not created by Arroyo Vista, unless the person or entity that created the information is no longer available to make the amendment; Is not part of the information kept by Arroyo Vista or for Arroyo Vista; Is not part of the information which you would be permitted to inspect and copy; or Is accurate and complete. Even if Arroyo Vista denies your request for amendment, you have the right to submit a written addendum, not to exceed 250 words, with respect to any item or statement in your record you believe is incomplete or incorrect. If you clearly indicate in writing that, you want the addendum to be made part of your health record Arroyo Vista will attach it to your records and include it whenever we make a disclosure of the item or statement you believe to be incomplete or incorrect.
##### RIGHT TO AMEND
- RIGHT TO AN ACCOUNTING OF DISCLOSURES You have the right to request an “accounting of disclosures.” This will be a list of the disclosures Arroyo Vista has made of information about you other than our own uses for treatment, payment and health care operations (as those functions are described above), and with other exceptions by law. To request this list or accounting of disclosures, you must submit your request in writing to Arroyo Vista Family Health Center, Health Information Management Department located at 2411 North Broadway, Los Angeles, CA 90031. Your request must state a time, which may not be longer than six years and may not include dates before April 14, 2003. Your request should indicate in what form you want the list (for example, on paper or electronically). The first list you request within a 12-month period will be free. For additional lists, Arroyo Vista may charge you for the costs of providing the list. Arroyo Vista will notify you of the cost involved and you may choose to withdraw or modify your request at that time before any costs have incurred. In addition, Arroyo Vista will notify you as required by law following a breach of your unsecured protected health information.
##### RIGHT TO AN ACCOUNTING OF DISCLOSURES
- RIGHT TO REQUEST RESTRICTIONS You have the right to request a restriction or limitation on the information Arroyo Vista uses or discloses about you for treatment, payment or health care operations. You also have the right to request a limit on the information Arroyo Vista discloses about you to someone who is involved in your care or the payment for your care, like a family member or friend. For example, you could ask that Arroyo Vista not use or disclose information about a surgery you had. Arroyo Vista is not required to agree to your request, except to the extent that you request Arroyo Vista to restrict disclosure to a health plan or insurer for payment or health care operations purposes if you, or someone else on your behalf (other than the health plan or insurer), has paid for the item or service in full. Even if you request this special restriction, Arroyo Vista can disclose the information to a health plan or insurer for purposes of treating you. If Arroyo Vista agrees to another special restriction, Arroyo Vista will comply with your request unless the information is required to provide you emergency treatment. To request restrictions, you must make your request in writing to Arroyo Vista Family Health Center, Health Information Management Department located at 2411 North Broadway, Los Angeles, CA 90031. In your request, you must tell Arroyo Vista: 1) what information you want to limit; 2) whether you want to limit our use, disclosure or both; and 3) to whom you want the limits to apply, for example, disclosures to your spouse.
##### RIGHT TO REQUEST RESTRICTIONS
- RIGHT TO REQUEST CONFIDENTIAL COMMUNICATIONS You have the right to request that Arroyo Vista communicate with you about health matters in a certain way or at a certain location. For example, you can ask that Arroyo Vista only contact you at work or by mail. To request confidential communications, you must make your request in writing Arroyo Vista Family Health Center, Health Information Management Department located at 2411 North Broadway, Los Angeles, CA 90031. Arroyo Vista will not ask you the reason for your request. Arroyo Vista will accommodate all reasonable requests. Your request must specify how or where you wish to be contacted.
##### RIGHT TO REQUEST CONFIDENTIAL COMMUNICATIONS
- RIGHT TO A PAPER COPY OF THIS NOTICE You have the right to a paper copy of this notice. You may ask Arroyo Vista to give you a copy of this notice at any time. Even if you have agreed to receive this notice electronically, you are still entitled to a paper copy of this notice. You may obtain a copy of this notice at our website: www.arroyovista.org To obtain a paper copy of this notice: Copies of the Notice are available at all Arroyo Vista Family Health Center locations or you may contact the Health Information Management Department to request a copy to be mailed.
##### RIGHT TO A PAPER COPY OF THIS NOTICE
##### E. CHANGES TO THIS NOTICE
Arroyo Vista reserves the right to change this notice. Arroyo Vista reserves the right to make the revised or changed notice effective for information the organization already has about you as well as any information Arroyo Vista receives in the future. Arroyo Vista will post a copy of the current notice in the facility and website. The notice will contain the effective date on the first page.
##### F. BREACH NOTIFICATION
Arroyo Vista Family Health Center shall notify affected individual(s) if a breach occurs that compromised the patients of their information.
##### G. COMPLAINTS
If you believe your privacy rights have been violated, you may file a complaint with Arroyo Vista or with the Secretary of the U.S. Department of Health and Human Services. To file a complaint with Arroyo Vista, contact Arroyo Vista Family Health Center’s Privacy Officer at (323) 987-2000 ext. 2013. All complaints must be submitted in writing.
You will not be penalized for filing a complaint.
##### H. OTHER USES OF MEDICAL INFORMATION
Other uses and disclosures of information not covered by this notice of the laws that apply to Arroyo Vista will be made only with your written permission. If you provide Arroyo Vista with permission to use or disclose information about you, you may revoke the permission, in writing, at any time. If you revoke your permission, this will stop any further use or disclosure of your information for the purposes covered by your written authorization, except if Arroyo Vista has already acted in reliance on your permission. You understand that Arroyo Vista is unable to take back any disclosures Arroyo Vista has already made with your permission, and that Arroyo Vista is required to retain our records of the care that Arroyo Vista provided to you.

### Links on this page
- HIE Change of Consent -> https://www.arroyovista.org/s/HIE-change-of-consent-43pl.pdf
- Healthinformation@arroyovista.org -> mailto:Healthinformation@arroyovista.org

---
## Page: `/faq`
- HTTP status: 200; final URL: https://www.arroyovista.org/faq
- Title: FAQ — Arroyo Vista Family Health Center
- Meta description: 

### Content
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/39cbe840-f3e2-43f5-a02c-ec12a579407b/shutterstock_2348274605+%281%29.jpg | alt: (none)
## FAQ
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/39cbe840-f3e2-43f5-a02c-ec12a579407b/shutterstock_2348274605+%281%29.jpg | alt: (none)
- How can you help me if I am sick and do not have insurance or Medi-Cal? We have the right programs for you, as well as our discount and payment plans for those who qualify. Please visit our Payment Options page for more information.
##### How can you help me if I am sick and do not have insurance or Medi-Cal?
- What do I need to bring to apply for these programs? For most programs and the discount all you need to bring is a Picture ID, proof of income issued within the last 45 days and proof of address issued within the last 60 days. For the discount you only bring proof of income, Picture ID, and proof of address. Please visit our Payment Options page for more information or contact us at (323)254-5221 for assistance.
##### What do I need to bring to apply for these programs?
- What if I get GR (General Relief)? Your GR documents would be your proof of income.
##### What if I get GR (General Relief)?
- What if I'm not working? You can write a letter explaining that you are not currently working and stating what kind of financial support, if any, you are receiving. This letter will serve in place of your proof of income.
##### What if I'm not working?
- I don't have the full documents to apply for the discount, how many days do I have to bring in information, and can I see the doctor today? Yes, you can see the doctor the same day! You have 30 days to bring the required documents from the date of service.
##### I don't have the full documents to apply for the discount, how many days do I have to bring in information, and can I see the doctor today?
- I'm in the process of fixing my Medi-Cal, if I'm seen today will I have to pay? Yes, you can see the doctor the same day but you will be processed as a Self-Pay and asked to pay a nominal charge of $20. Once your Medi-Cal is approved you must bring your Medi-Cal insurance card so we can check eligibility coverage. When, Medi-Cal coverage is verified you will receive your nominal fee refund via mail.
##### I'm in the process of fixing my Medi-Cal, if I'm seen today will I have to pay?
- How soon can I schedule an appointment? Appointments are usually available within a one week time frame. Some appointments can be scheduled the same day and dental appointments may be available within two weeks.
##### How soon can I schedule an appointment?
- What is the latest time I can schedule an appointment? The latest available Medical appointment is at 4:15pm Monday to Friday at all Arroyo Vista locations and at 4:15pm on Saturdays at the Highland Park Health Center for Medical. Same day appointments may be available. Please visit our Locations page for more information and hours of operation.
##### What is the latest time I can schedule an appointment?
- Do you accept Walk-ins? Yes, walk-ins are welcomed at all locations, but we strongly recommend making an appointment. Dental walk-ins are accepted at 8:30am and 1:30pm.
##### Do you accept Walk-ins?
- Do you have Pediatricians? Yes, we have experienced, board certified Pediatricians on staff. We also have Family Medicine doctors, Nurse Practitioners and a Physician Associate that can also take care of all patients, from newborns to our elderly.
##### Do you have Pediatricians?
- Do you have Specialists? Yes, we offer a variety of on-site specialty services, including OB/GYN, podiatry, dental, radiology, ultrasound, optometry and pharmacy. For more information, please visit Our Services pages.
##### Do you have Specialists?
- Are your doctors bilingual? Yes, and we make every effort to meet the cultural and linguistic needs of our patients. Some doctors are bilingual in English/Spanish and some in English/Asian languages. All nurses and other support staff are bilingual in English/Spanish.
##### Are your doctors bilingual?
- How often can I schedule my Physical Exam? We believe that every person should have a complete physical examination every year. Please visit the American Academy of Pediatrics website at: AAP Recommendations and the American Academy of Family Medicine website at: for preventive guidelines.
##### How often can I schedule my Physical Exam?
- How much is a Physical Exam and what does it include? Physical exams are covered by major health plans and other programs. Discounts are provided to the uninsured. See Payment Options for more information. We have seasonal discounts, for example we offer a Physical Exam for $50 which includes laboratories (Chem Panel 56 includes: urine test, cholesterol, liver test, diabetes complete blood count, sodium, kidney), TB skin test and anti-tetanus vaccine. A pap smear and breast exam for women and a prostate exam for men is included. Please contact us at (323) 254-5221 for more information. We care about your health.
##### How much is a Physical Exam and what does it include?
- Do you offer free physicals for children and teens? Physicals are free of cost for most children and teens! We enroll children in Children’s Presumptive Eligibility (CPE) and Medi-Cal! Please visit our Payment Options page for more information or contact us at (323) 254-5221 for assistance.
##### Do you offer free physicals for children and teens?
- Do you offer free pregnancy tests? We have the Presumptive Eligibility program where you can get a pregnancy test for free! If your results are positive, we extend the program for one month until you apply for Medi-Cal with the Department of Public Social Services. We are also available to assist you with the Medi-Cal application process.
##### Do you offer free pregnancy tests?
- What is a normal blood pressure level? The normal range is considered to be less than 120/80. Ranges can vary depending on age, physical activity and weight. Please call us today at (323) 254-5221 for a free blood pressure screen and to schedule an appointment for a check-up. For more information you can visit the CDC website at: http://www.cdc.gov/bloodpressure/index.htm .
##### What is a normal blood pressure level?
- What is a normal blood sugar level? From 70-110 mg/dl is considered normal for non-diabetic adult patients. Please call us today at (323) 254-5221 to schedule an appointment. For more information you can visit the CDC website at: http://www.cdc.gov/diabetes/index.htm .
##### What is a normal blood sugar level?
- Do you have Dental Services? We are a comprehensive General Dental Practice that services adults and children. Please visit our Dental Services page for more information. Please call us today at (323) 254-5221 to schedule an appointment.
##### Do you have Dental Services?
- Do you have Vision Services? We offer comprehensive optometry services for adults and children. Please visit our Optometry Services page for more information. Please call us today at (323) 254-5221 to schedule an appointment.
##### Do you have Vision Services?
- Do you accept Medi-Cal for Dental? Most Medi-Cal patients are covered for Dental services. Arroyo Vista also offers Sliding Fee Scale discounts to dental patients who qualify. Please visit our Payment Options page for more information.
##### Do you accept Medi-Cal for Dental?
- Do you accept Private Insurances? Yes, contracted private insurances are accepted. Please contact your insurance representative to verify or contact us at (323) 254-5221 for assistance.
##### Do you accept Private Insurances?
- If I have Private Insurance but my deductible is too high, can I still see the Doctor even if I do not have the full amount to pay? Yes, we offer payment arrangements. Please contact us at (323) 254-5221 for more information.
##### If I have Private Insurance but my deductible is too high, can I still see the Doctor even if I do not have the full amount to pay?
- What is the minimum payment I have to give for my pending balance? We will accept any amount a patient can give on a regular monthly basis.
##### What is the minimum payment I have to give for my pending balance?
- Do you offer transportation assistance? If transportation is an obstacle, taxi transportation services are offered to patients if deemed medically necessary for transportation to the hospital or other providers in the AVFHC service area.
##### Do you offer transportation assistance?
We are a Community Health Center, we are not a free clinic, but our services are offered at low or no cost. We offer free screenings and health education, discounted prices and payment plans for those who qualify. We are also contracted with a variety of healthplans and programs that offer free and low cost coverage to our patients. Please visit our Payment Options page for more information.

### Links on this page
- http://www.cdc.gov/bloodpressure/index.htm -> http://www.cdc.gov/bloodpressure/index.htm
- http://www.cdc.gov/diabetes/index.htm -> http://www.cdc.gov/diabetes/index.htm
- Payment Options -> /payment-options
- (image link) -> https://www.arroyovista.org/payment-options

---
## Page: `/our-services`
- HTTP status: 200; final URL: https://www.arroyovista.org/our-services
- Title: Our Services — Arroyo Vista Family Health Center
- Meta description: 

### Content
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/359a67f3-413b-4129-9c90-92a2d2db62d9/shutterstock_2427795145+%281%29.jpg | alt: (none)
## Our Services
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/5e11fc41-1ed4-483c-8eee-c9cca92b6477/shutterstock_2449515189+%281%29.jpg | alt: (none)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/95efa064-b015-4642-86ca-fcb7af4f6875/shutterstock_2241298103+%281%29.jpg | alt: (none)
##### Prenatal Care
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/8ccd679d-3b3d-4a1c-b493-11a2175524c3/shutterstock_2485565027+%281%29.jpg | alt: (none)
##### Pediatrics
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/e5ddb7c8-b7c1-41e8-a377-d25bb7286dc5/shutterstock_71731051.jpg | alt: (none)
##### Family Medicine
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/9a4ffb90-1e42-4dee-bbdf-c15597013416/image-asset+%283%29.jpeg | alt: (none)
##### Women's Health
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/fc9cba9a-5351-48b9-87ba-3cc7a0437291/shutterstock_2478171963+%281%29.jpg | alt: (none)
##### Dental
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/da1f9d33-2dc2-499b-8011-3780c816fd63/0224-AVFHC-Taproot-112+%282%29.jpg | alt: (none)
##### Optometry
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/25e2a4c6-e7d4-418d-bd90-47315744dd8f/shutterstock_2262322107.jpg | alt: (none)
##### Behavioral Health
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/d45a5cd7-58c0-495c-ba40-16c234924a83/shutterstock_107859338.jpg | alt: (none)
##### Referrals & Pharmacy
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/734a4bd5-ae38-434f-a4e4-a99c2de6202d/shutterstock_2375820247+%281%29.jpg | alt: (none)
##### Patient Portal
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/21d36e64-c229-4b8c-9348-7dcad152f497/shutterstock_1374776483%2B%281%29.jpg | alt: (none)
##### Podiatry
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/ad1006fb-13fe-4ca6-b86e-13270356dc70/shutterstock_2263208865.jpg | alt: (none)
##### Enhanced Care Management
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/590c0138-0611-48fa-b0fd-35435e396471/image-asset+%288%29.jpeg | alt: (none)
##### Imaging
#### We Care About Your Health!
We provide a comprehensive range of medical, dental, optometry, behavioral health, imaging, and pharmaceutical services. Our services are designed for all ages, from infants and children, to teens, adults including Women's Health, and the elderly. Many services are provided at no cost, including daily screenings, health education, annual flu vaccine clinics, immunizations for children, and our annual health fairs.
We are The Community's Healthcare Connection Since 1981. We believe in preventive care for healthy living and well-being. Every individual should have a complete physical examination annually; future moms should receive prenatal care throughout the entire pregnancy from the first trimester to post-partum care; every child should have timely vaccinations; every woman should have access to a mammogram when needed; our children and teens; the elderly, special needs and chronically ill individuals should have an annual flu vaccine.
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/29dcffb9-ce94-48ce-8250-65bf6baa3016/video-banner+%281%29.jpg | alt: (none)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/352dd699-67a2-495c-810a-ddd4329b4e0d/FTCA%2BBadge_web%2Bversion.jpg | alt: (none)
Arroyo Vista Family Health Center receives HHS funding and has Federal Public Health Service (PHS) deemed status with respect to certain health or health-related claims, including medical malpractice claims, for itself and its covered individuals. For more information, see https://bphc.hrsa.gov/compliance/ftca/what-ftca .
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1726662436853-3018SY8BAM96LKBB0CU5/unsplash-image-urUdKCxsTUI.jpg | alt: (none)
#### “ I have been coming to this clinic for many years for dental, medical and optical services. I am very happy here and recommend this clinic for its customer services and many programs that make my healthcare affordable. “
— Rosa C.

### Links on this page
- (image link) -> /prenatal-care
- Prenatal Care -> /prenatal-care
- (image link) -> /pediatrics
- Pediatrics -> /pediatrics
- (image link) -> /family-medicine
- Family Medicine -> /family-medicine
- (image link) -> /womens-health
- Women's Health -> /womens-health
- (image link) -> /dental
- Dental -> /dental
- (image link) -> /optometry
- Optometry -> /optometry
- (image link) -> /behavioral-health-services
- Behavioral Health -> /behavioral-health-services
- (image link) -> /specialty-services
- Referrals & Pharmacy -> /specialty-services
- (image link) -> /patient-portal
- Patient Portal -> /patient-portal
- (image link) -> /podiatry-care
- Podiatry -> /podiatry-care
- (image link) -> /ecm
- (image link) -> /imaging-service
- Imaging -> /imaging-service
- (image link) -> https://bphc.hrsa.gov/initiatives/ftca
- https://bphc.hrsa.gov/compliance/ftca/what-ftca -> https://bphc.hrsa.gov/compliance/ftca/what-ftca

---
## Page: `/prenatal-care`
- HTTP status: 200; final URL: https://www.arroyovista.org/prenatal-care
- Title: Prenatal Care/OB-GYN — Arroyo Vista Family Health Center
- Meta description: 

### Content
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/40f6a81f-4a82-4202-b99f-b600257a2bb0/shutterstock_2525553065+%281%29.jpg | alt: (none)
## Prenatal Care/OB-GYN
### Prenatal Care/OB-GYN
From pregnancy to delivery, Arroyo Vista is with families every step of the way. We believe that every woman and child should have access to prenatal care from the first trimester, for the health and well-being of the mother and child. Our OB/GYN physicians are Board Certified, with many years of experience in this specialty. We work directly with community accessible, fully accredited hospitals to take care of you during deliveries, inpatient and post-partum care.
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/245d9ad2-4414-4453-82d9-91d36b8b41e4/Arroyo-Vista-7_7_19_v1+%281%29+%281%29.png | alt: (none)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/2231d7fc-cb3e-43bd-ac3a-fd47034bdecc/007-iStock-696315498-prenatal-care.jpg | alt: (none)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1724778878728-SRT3G2M0VMB8LGWNPGLC/0224-AVFHC-Taproot-164.jpg | alt: (none)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/14b6483c-cd29-4601-b89f-bfe93c6fb111/shutterstock_2020121936.jpg | alt: (none)
#### On-site Prenatal Care/OB-GYN Programs and Services
- Free Pregnancy Test (if you qualify for a program)
- Prenatal Care
- Comprehensive Perinatal Services Program (CPSP)
- Assessment and Counseling
- Ultrasound
- Deliveries at contracted community accessible hospitals
- Postpartum Care
- Family Planning
- Coordination of access to the Sweet Success Program for diabetic pregnant patients
- Referrals to the WIC Program
- Referrals for Breastfeeding Classes
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1726573016962-MKWSM2OJAXERHFGD6AMZ/unsplash-image-IicyiaPYGGI.jpg | alt: (none)
#### “ I love this clinic. I started coming here while planning my first pregnancy; now I have two kids. The doctors and staff are very professional and friendly. I will definitely recommend it. Customer service is wonderful. Thank you Arroyo Vista. ”
— Brenda S. B.

### Links on this page

---
## Page: `/pediatrics`
- HTTP status: 200; final URL: https://www.arroyovista.org/pediatrics
- Title: Pediatrics — Arroyo Vista Family Health Center
- Meta description: 

### Content
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/aaedf7bf-0922-4023-8b02-95671906bd59/shutterstock_2466628083+%281%29.jpg | alt: (none)
## Pediatrics
### Pediatric Services
Arroyo Vista strives to keep every child and teen in our community healthy, active and happy. We follow the American Academy of Pediatrics and the Children’s Presumptive Eligibility (CPE) Program guidelines for preventive services, physical examinations and immunizations.
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/245d9ad2-4414-4453-82d9-91d36b8b41e4/Arroyo-Vista-7_7_19_v1+%281%29+%281%29.png | alt: (none)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/0023d7f2-b895-4b01-af1b-944c3fdfe869/shutterstock_2472679181+%281%29.jpg | alt: (none)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1736258661171-U6VDJ1ZNIJ9UMP9KS9CV/unsplash-image-oGJQt3-X_FY.jpg | alt: (none)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/347e7646-cabc-42e0-a565-3a7a268b0419/shutterstock_2310717197+%281%29.jpg | alt: (none)
### Our Services for Children and Teens include:
- Physical Exams, including Back-to-School and Sports Physicals
- Free Immunizations
- Developmental Assessments
- Obesity Prevention
- Asthma Care
- Lab Testing, including Lead Testing
- TB Testing
- Psychosocial Assessments
- Hearing Exams
- Health Education
- Confidential STD testing, Teen Pregnancy and Family Planning services
- We also serve children in our Dental and Optometry Departments.
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1726573016962-MKWSM2OJAXERHFGD6AMZ/unsplash-image-IicyiaPYGGI.jpg | alt: (none)
#### “I have been with Arroyo Vista for the past four years and this is the only Clinic I like to come to for care. I bring my children here also. I love how the receptionists greet me, how the nurses show dedication to their patients, and my doctors are great.”
— Elizabeth Z.

### Links on this page

---
## Page: `/family-medicine`
- HTTP status: 200; final URL: https://www.arroyovista.org/family-medicine
- Title: Family Medicine — Arroyo Vista Family Health Center
- Meta description: 

### Content
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/4059b683-1bc0-4f8b-83a0-b8d877ec03a7/shutterstock_2227169845+%281%29.jpg | alt: (none)
## Family Medicine
### Family Medicine Services
Our medical team of Family Medicine, Internists and General Practice Doctors, as well as Nurse Practitioners and the Physician Assistant at Arroyo Vista provide health care services for the entire family, including our comprehensive Diabetes Case Management Program.
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/245d9ad2-4414-4453-82d9-91d36b8b41e4/Arroyo-Vista-7_7_19_v1+%281%29+%281%29.png | alt: (none)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/e5ddb7c8-b7c1-41e8-a377-d25bb7286dc5/shutterstock_71731051.jpg | alt: (none)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/d4f05ec7-73c1-4f86-9fbd-6ba9cbcb46c9/shutterstock_2197738035+%281%29.jpg | alt: (none)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/4059b683-1bc0-4f8b-83a0-b8d877ec03a7/shutterstock_2227169845+%281%29.jpg | alt: (none)
### Our Family Medicine Services Include:
- Annual Physical/Wellness Exams
- Cholesterol/Blood Sugar Screenings
- Cancer Screenings Prostate screenings / PSA Testing Colon Lab Exams Mammograms Cervical / Paps
- Family Planning
- STD/STI Testing and Treatment
- HIV and AIDS Testing
- TB Testing
- Psychosocial Assessments
- Chronic Disease Management
- Free Blood Pressure check
- Geriatric Services Physical, Vision and Hearing Exams Screening and Treatment for Age-associated Diseases Flu, Covid, Pneumococcal, and RSV Vaccinations Psychosocial Assessments Medicare eligibility and coverage assistance
- Diabetes classes, one-on-one counseling, free glucometers
- Laboratory
- Pharmacy
- Specialty Referrals
### Check with your health plan for any rewards for completing a wellness exam.
To see the schedule of our Free Diabetes Classes, please visit our Events Page . For more information regarding Diabetes and our Case Management Program, please contact us at 323-254-5221 .
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/245d9ad2-4414-4453-82d9-91d36b8b41e4/Arroyo-Vista-7_7_19_v1+%281%29+%281%29.png | alt: (none)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1726573016962-MKWSM2OJAXERHFGD6AMZ/unsplash-image-IicyiaPYGGI.jpg | alt: (none)
### “Thank you Arroyo Vista for helping me control my Diabetes. They help me with free medicine and I don’t have to pay for my doctor visits since they put me in a program”
— Maria Z.

### Links on this page
- Events Page -> /get-involved
- 323-254-5221 -> tel:3232545221

---
## Page: `/womens-health`
- HTTP status: 200; final URL: https://www.arroyovista.org/womens-health
- Title: Women's Health — Arroyo Vista Family Health Center
- Meta description: 

### Content
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/39ebe639-6ee7-42a4-bf71-36844383d36b/shutterstock_2476573373+%281%29.jpg | alt: (none)
## Women’s Health
### Women's Health Services
Our Mammography Program is accredited by the American College of Radiology (ACR), which means we have met the highest level of quality required by the State. Free mammograms and Breast Exams are available for those who qualify. Arroyo Vista is the only Digital Mammography center in our community, delivering better quality images with less radiation! Our on-site Case Management Workers will guide you every step of the process.
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/245d9ad2-4414-4453-82d9-91d36b8b41e4/Arroyo-Vista-7_7_19_v1+%281%29+%281%29.png | alt: (none)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/590c0138-0611-48fa-b0fd-35435e396471/image-asset+%288%29.jpeg | alt: (none)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/6ed96b9d-9f7b-4567-9570-9883b881f1fe/shutterstock_2428640813+%281%29.jpg | alt: (none)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/3ba6313a-ede7-45ca-a78b-84a58914e772/shutterstock_2323157019+%281%29.jpg | alt: (none)
### Because women have special medical needs, Arroyo Vista offers the following services:
- Annual Physical Exams
- Pap Smears
- Pelvic Exams
- Gynecological & Obstetric Services
- Breast Exams
- Mammograms
- Family Planning, including IUD's
- STD/STI Testing and Treatment
- HIV and AIDS Testing
- TB Testing
- Psychosocial Assessments

### Links on this page

---
## Page: `/dental`
- HTTP status: 200; final URL: https://www.arroyovista.org/dental
- Title: Dental — Arroyo Vista Family Health Center
- Meta description: 

### Content
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/adf75d30-08e0-4ccb-bfb1-ba2a801a2938/shutterstock_2523738153+%281%29.jpg | alt: (none)
## Dental Services
We serve more uninsured patients than any other Dental practice in our community! We offer low cost dental plans to those who qualify. Whatever your circumstance, we will make every effort to accommodate your needs and give you something to smile about!
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/245d9ad2-4414-4453-82d9-91d36b8b41e4/Arroyo-Vista-7_7_19_v1+%281%29+%281%29.png | alt: (none)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/4d319bc6-7319-42f6-b54d-1f67a8407b9e/04_2017_Arroyo_Clinic_017.jpg | alt: (none)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/162bee20-75d3-46f5-a694-ee60c532de24/0224-AVFHC-Taproot-004.jpg | alt: (none)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/59d8b8f6-40ca-4cc7-903b-3a18d6ba51d5/shutterstock_2479499661+%281%29.jpg | alt: (none)
### We offer the following comprehensive dental services:
- Oral Examinations
- X-rays
- Oral Hygiene Instructions
- Routine Checkups
- Cleaning
- Endodontics (Root Canals)
- Restorative Dentistry such as Fillings, Prosthetics (Dentures, Partials), Crowns and Bridges
- Cosmetic Dentistry
- Oral surgery (Extractions)
### Thank you, L.A. Care Health Plan!
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/446bd120-983e-471f-8dd3-ec568549e97a/Health+Observances+Templates+%286%29.jpg | alt: (none)
[BUTTON] Visit the L.A. Care Health Plan website -> https://www.lacare.org/
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1726573016962-MKWSM2OJAXERHFGD6AMZ/unsplash-image-IicyiaPYGGI.jpg | alt: (none)
### “ I always waited until I was in pain to visit the dentist. Arroyo Vista makes it affordable for me to visit the dentist regularly. And now, no more pain! ”
— Anonymous

### Links on this page
- Visit the L.A. Care Health Plan website -> https://www.lacare.org/

---
## Page: `/optometry`
- HTTP status: 200; final URL: https://www.arroyovista.org/optometry
- Title: Optometry — Arroyo Vista Family Health Center
- Meta description: 

### Content
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1726730451905-62OS0CLCDADFSKUV73IX/unsplash-image--OpWKFHA_yQ.jpg | alt: (none)
## Optometry
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/aa08eba6-0dbf-4542-9cdc-56f5b2cbe929/shutterstock_2471499395+%281%29.jpg | alt: (none)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/452adc7b-8d13-461f-96eb-0e82b9c6856d/0224-AVFHC-Taproot-112.jpg | alt: (none)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1726730641859-RD83UCF3XIBIQRGBJW3P/unsplash-image-J7pWvj-Tqmo.jpg | alt: (none)
### Optometry Services
- Annual Eye Exams, including Dilations
- Diagnosis and treatment of minor ocular conditions
- Glaucoma and Cataract Testing
- Full Optical Facility with a wide selection of Eyeglasses, Stylish Designer Frames and Sunglasses
- Eyeglass repair and adjustments

### Links on this page

---
## Page: `/podiatry-care`
- HTTP status: 200; final URL: https://www.arroyovista.org/podiatry-care
- Title: Podiatry — Arroyo Vista Family Health Center
- Meta description: 

### Content
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/8fdbbd37-1e89-47c5-98c6-3931fa552b9f/shutterstock_2503742791+%281%29.jpg | alt: (none)
## Podiatry Care
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/8af36b0b-8b83-42ee-9108-fc412e71e6e4/shutterstock_1374776483+%281%29.jpg | alt: (none)
#### Podiatry Services
- Foot Exams
- Orthotics
- Nail Fungus / Athlete Foot Treatment
- In-grown Toenails
- Diabetic Foot Checks
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1726573016962-MKWSM2OJAXERHFGD6AMZ/unsplash-image-IicyiaPYGGI.jpg | alt: (none)
### “My family and I have been coming to Arroyo Vista Family Health Center since 1987. We now live in Lancaster, CA but we still drive all the way over here to Highland Park.”
— Cecilia L.

### Links on this page

---
## Page: `/imaging-service`
- HTTP status: 200; final URL: https://www.arroyovista.org/imaging-service
- Title: Imaging — Arroyo Vista Family Health Center
- Meta description: 

### Content
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1730879758664-M1KNXJFQ35ATYUCUWH2G/unsplash-image-T-iifFLk3KU.jpg | alt: (none)
## Imaging
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/8604e30c-64b5-402a-9960-90ea97553701/008-iStock-916855788-specialty-01+%282%29.jpg | alt: (none)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/f0e6dddb-cedd-4791-b5b3-20b8ff80c98e/Teresa%2BHoang%2BMammo.jpeg | alt: (none)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/def6e240-fd1c-4a1a-8cd4-2b9ea7de9949/04_2017_Arroyo_Clinic_001.jpg | alt: (none)
#### Imaging Services
- X-rays
- Mammography
- Ultrasound
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1726573016962-MKWSM2OJAXERHFGD6AMZ/unsplash-image-IicyiaPYGGI.jpg | alt: (none)
### “I’ve been with Arroyo Vista for over a year. My doctor has given me all the referrals I need to my specialists. The receptionist makes me feel comfortable every time I come. They help me with all my needs. I like coming here and I will continue to come here. Keep up the good work!”
— Leticia C.

### Links on this page

---
## Page: `/behavioral-health-services`
- HTTP status: 200; final URL: https://www.arroyovista.org/behavioral-health-services
- Title: Behavioral Health — Arroyo Vista Family Health Center
- Meta description: 

### Content
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/a0d4a945-bd69-4b8c-9cb3-a62fd247a02f/003-shutterstock_735156682-behavioral-health.jpg | alt: (none)
## Behavioral Health
### Behavioral Health Services
Arroyo Vista’s integrated Behavioral Health Program is designed to support patients who are in need of mental health and substance use services.  The Behavioral Health team consists of Licensed Clinical Social Workers (LCSW) and Behavioral Health Case Managers.
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/245d9ad2-4414-4453-82d9-91d36b8b41e4/Arroyo-Vista-7_7_19_v1+%281%29+%281%29.png | alt: (none)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/0d02493c-1365-445b-ac59-23b1d8afd36a/shutterstock_2330146787+%281%29.jpg | alt: (none)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/a0d4a945-bd69-4b8c-9cb3-a62fd247a02f/003-shutterstock_735156682-behavioral-health.jpg | alt: (none)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/da0be1c6-4266-4379-8ab5-5e8f42913047/shutterstock_2262322107.jpg | alt: (none)
### The Behavioral Health Program services include :
- Assessment and Referral
- Short-term Individual Counseling
- Case Management
- Linkages to Community Resources
#### Suicide Prevention - 988 Suicide & Crisis Lifeline
- If you or someone you care about is in a suicidal, mental health, and/or substance use crisis, call or text the '988' Suicide & Crisis Lifeline to talk with a caring, trained counselor.
- Additional resources are also available at Los Angeles County Department of Mental Health: https://dmh.lacounty.gov/

### Links on this page
- https://dmh.lacounty.gov/ -> https://dmh.lacounty.gov/

---
## Page: `/ecm`
- HTTP status: 200; final URL: https://www.arroyovista.org/ecm
- Title: Enhanced Care Management — Arroyo Vista Family Health Center
- Meta description: 

### Content
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/0b32be37-819e-4776-be10-d6a289dc7f3b/shutterstock_2271632039.jpg | alt: (none)
## Enhanced Care Management
#### Enhanced Care Management
The Enhanced Care Management (ECM) program is the newest Medi-Cal benefit. Our ECM program aims to provide a whole-person approach to care addressing the clinical and social needs of complex Medi-Cal managed care patients. Arroyo Vista assigns a Lead Care Manager to each ECM enrolled patient with the overall goal to provide comprehensive care coordination and achieve better health outcomes by providing support with:
- Medical and social service appointments
- Medication Management
- Transition of care after hospital discharge
- Community programs and social services applications, including housing, transportation, in-home support services, and much more!
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/245d9ad2-4414-4453-82d9-91d36b8b41e4/Arroyo-Vista-7_7_19_v1+%281%29+%281%29.png | alt: (none)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/16e67a21-9552-4edd-a83b-a26de74bbe2c/shutterstock_2263208865+%281%29.jpg | alt: (none)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1726573016962-MKWSM2OJAXERHFGD6AMZ/unsplash-image-IicyiaPYGGI.jpg | alt: (none)
### “My family and I have been coming to Arroyo Vista Family Health Center since 1987. We now live in Lancaster, CA but we still drive all the way over here to Highland Park.”
— Cecilia L.

### Links on this page

---
## Page: `/specialty-services`
- HTTP status: 200; final URL: https://www.arroyovista.org/specialty-services
- Title: Referrals & Pharmacy — Arroyo Vista Family Health Center
- Meta description: 

### Content
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/2c6707a0-a64e-4c71-8c90-c5b00dfa396c/shutterstock_1726021492.jpg | alt: (none)
## Referrals & Pharmacy
#### Specialty Referral Coordination
Our on-site dedicated and bilingual referral services coordinators are here to help you with all your specialty care needs. Specialty referrals are coordinated with you to expedite prior authorizations, schedule specialty appointments and to help you find quality specialists in our area.
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/245d9ad2-4414-4453-82d9-91d36b8b41e4/Arroyo-Vista-7_7_19_v1+%281%29+%281%29.png | alt: (none)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/c516c6c1-e321-485a-ac2f-04c253e86a3f/shutterstock_2505121917+%281%29.jpg | alt: (none)
#### Pharmacy Services
Arroyo Vista provides discounted pharmaceuticals under the 340B and programs with contracted pharmacies for qualifying individuals. All our patients enjoy the convenience of an on-site pharmacy at our Highland Park location where prescriptions can be picked up following their visits.
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1726573016962-MKWSM2OJAXERHFGD6AMZ/unsplash-image-IicyiaPYGGI.jpg | alt: (none)
### “I’ve been with Arroyo Vista for over a year. My doctor has given me all the referrals I need to my specialists. The receptionist makes me feel comfortable every time I come. They help me with all my needs. I like coming here and I will continue to come here. Keep up the good work!”
— Leticia C.

### Links on this page

---
## Page: `/locations`
- HTTP status: 200; final URL: https://www.arroyovista.org/locations
- Title: Locations — Arroyo Vista Family Health Center
- Meta description: 

### Content
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/e9b294e6-272c-4583-ae69-1bcf143846af/shutterstock_2447193093+%281%29.jpg | alt: (none)
## Locations
### Call any of our locations to schedule an appointment.
### IN CASE OF AN EMERGENCY CALL 911
We have four health centers and a mobile medical clinic to better serve our community.
Services vary by location. Please call for more information and to schedule your appointment. Scheduling is also available for current patients through our patient portal.
Patients can call the following number to be connected with licensed professionals to receive medical advice during and/or after our hours of operation. (In the event someone is ever experiencing a medical emergency, please dial 911 immediately or visit an emergency room or emergency department.)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1724778891128-8P4UFJVIENK9K2YNWLA5/Arroyo+Vista+Logo_JPG.jpg | alt: (none)
#### Locations
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/6266c568-414c-4ce0-88ea-15fae1d22788/HP2.jpg | alt: (none)
#### Highland Park
Medical & Specialty Appointments: (323) 254-5221 Dental Appointments: (323) 254-5221 Ext. 9002 6000 N. Figueroa St., Los Angeles, CA 90042 Monday – Friday  8:00am – 6:00pm Saturday  8:00am – 5:00pm For Directions go to: Link to Google Maps | Link to MTA
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/0cfa9369-e9bf-4dd5-ab19-876020e00591/LH2+.jpg | alt: (none)
#### Lincoln Heights
Medical & Specialty Appointments: (323) 987-2000 Dental Appointments: (323) 987-2060 2411 N. Broadway, Los Angeles, CA 90031 Monday – Friday  8:00am – 5:00pm For Directions go to: Link to Google Maps | Link to MTA
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/3145bf00-8116-4c10-bf87-fe59f3c421b9/esv2+.jpg | alt: (none)
#### El Sereno - Valley Blvd.
Medical & Specialty Appointments: (323) 222-1134 4815 Valley Blvd., Suite C, Los Angeles, CA 90032 Monday – Friday  8:00am – 5:00pm For Directions go to: Link to Google Maps | Link to MTA
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/3fc12218-1e43-4965-8299-8d256ce19e1b/esh2+jpg.jpg | alt: (none)
#### El Sereno - Huntington
Medical & Specialty Appointments: (323) 225-0024 4837 Huntington Dr. North, Los Angeles, CA 90032 Monday – Friday 8:00am – 5:00pm For Directions go to: Link to Google Maps | Link to MTA
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/424275be-951a-442f-a917-e2340a25a0aa/MOBILE+CLININC+.jpg | alt: (none)
#### Mobile Medical Clinic
Mobile Clinic hours vary.  For more information contact the Community Outreach Department at (323) 987-2000.
#### Arroyo Vista Family Health Centers
##### Highland Park - 6000 N. Figueroa St., Los Angeles, CA 90042
##### El Sereno - Valley Blvd. - 4815 Valley Blvd., Suite C, Los Angeles, CA 90032
##### El Sereno - Huntington - 4837 Huntington Dr. North, Los Angeles, CA 90032
##### Lincoln Heights - 2411 N. Broadway, Los Angeles, CA 90031

### Links on this page
- Link to Google Maps -> https://www.google.com/maps?gs_lcrp=EgZjaHJvbWUqDQgBEC4YrwEYxwEYgAQyCggAEAAY4wIYgAQyDQgBEC4YrwEYxwEYgAQyBggCEEUYOTIICAMQABgWGB4yCAgEEAAYFhgeMggIBRAAGBYYHjIICAYQABgWGB4yCAgHEAAYFhgeMggICBAAGBYYHjIHCAkQABjvBdIBCDcwNThqMGo0qAIAsAIA&um=1&ie=UTF-8&fb=1&gl=us&sa=X&geocode=KSGmfPQRxMKAMf5pxLTgKoSi&daddr=6000+N+Figueroa+St,+Highland+Park,+CA+90042
- Link to MTA -> https://www.metro.net/
- Link to Google Maps -> https://www.google.com/maps?gs_lcrp=EgZjaHJvbWUqBggAEEUYOzIGCAAQRRg7MgYIARBFGDsyCggCEC4YsQMYgAQyBggDEEUYOzIGCAQQRRg8MgYIBRBFGDwyBggGEEUYPDIGCAcQRRg80gEIMzAxOGowajeoAgCwAgA&um=1&ie=UTF-8&fb=1&gl=us&sa=X&geocode=Ke9Fd0N9xsKAMftAMn03S_XO&daddr=2411+N+Broadway,+Los+Angeles,+CA+90031
- Link to MTA -> http://www.metro.net/
- Link to Google Maps -> https://www.google.com/maps/place/4815+Valley+Blvd,+Los+Angeles,+CA+90032/@34.0668346,-118.1798694,19.5z/data=!4m7!1m4!3m3!1s0x80c2c5bf1da6a365:0x4ff69076e5086062!2s4815+Valley+Blvd,+Los+Angeles,+CA+90032!3b1!3m1!1s0x80c2c5bf1da6a365:0x4ff69076e5086062?hl=en
- Link to Google Maps -> http://maps.google.com/maps?f=q&source=s_q&hl=en&geocode=&q=4837+Huntington+Dr+North,+Los+Angeles,+CA+90032&aq=&sll=34.059806,-118.266343&sspn=0.010239,0.01766&ie=UTF8&hq=&hnear=4837+Huntington+Dr+N,+Los+Angeles,+California+90032&z=16

---
## Page: `/records-request`
- HTTP status: 200; final URL: https://www.arroyovista.org/records-request
- Title: Patient Records Request — Arroyo Vista Family Health Center
- Meta description: 

### Content
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/de154586-f78a-4282-b2fc-cc6e20e6dc0d/Shutterstock_2323051735.png | alt: (none)
## Patient Records Request
### Health Information Management
Previously known as Medical Records, the Health Information Management (HIM) Department at Arroyo Vista Family Health Center is responsible for gathering, storing and managing the medical records of current and former patients. HIM team members help to ensure that each medical record is accurate, timely, complete and secure.
Above all else, the department is responsible for protecting the privacy of all personal health information. That includes carefully controlling the release of patient information so that only individuals and entities that have a legal right to view information may gain access to it.
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/245d9ad2-4414-4453-82d9-91d36b8b41e4/Arroyo-Vista-7_7_19_v1+%281%29+%281%29.png | alt: (none)
### How To Get A Copy Of Your Medical Record Three (3) Easy Steps
#### Step 01
You must fill out and submit a ROI authorization form (“ Release of Information Authorization form”). There are a few ways to get access to this form:
- English ROI form
- Spanish ROI form
- Online - You can view the blank form with Adobe’s Acrobat Reader, print it out, and fill it in by hand.
- In person ( Lincoln Heights Office ). Our office is open Monday through Friday between 8:00 a.m. and 5:00 p.m.
- By phone —Call the Health Information Management (HIM) office at 323-987-2095 , Monday through Friday, between 8:00 a.m. and 5:00 p.m. Our staff can mail, email or fax an ROI form to you.
ROI authorizations MUST contain the following information. If any of these items are missing from the form or if the form is not signed and dated, your request will be returned.
Patient information:
- Patient’s full name (list any other names the patient may have had)
- Date of birth
- Medical record number (if available)
- To whom the records will be released (name and full address)
- Purpose for which the information may be disclosed ( such as personal use, continuity of care, legal matter, insurance )
- The health information being requested (clinic visit notes, prenatal records, etc.)
- Your initials to acknowledge release of sensitive information. Information related to Drug and Alcohol abuse treatment, Mental health or Psychiatry treatment records, HIV test results, or Genetic Test results will NOT be released without an initial.
- A written signature is preferred for verification purposes , Docusign is also acceptable. Electronically typed names are not accepted as a signature.
- Records can be released to anyone whom the patient authorizes (in writing) to receive them. If an expiration date is not noted, the authorization is valid for one year.
- Disclaimer : We do not accept attorney requests for medical records via email. All requests must be submitted by certified mail and must include a $15 processing fee paid by check.
#### Step 02
The ROI authorization form must be filled out either by the patient or the patient’s legal representative. If the medical record you’re requesting is your own, you must provide current government-issued ID .
If you are requesting a medical record for another person, you must submit that person’s current government-issued ID and your own identification.
Authorizations signed by a representative must be verified by including a copy of one of the following documents:
- Legal guardianship papers
- Advance directive or health care power of attorney, for patients unable to make health care decisions Advanced Healthcare Directive Form
- Designation of a personal representative, which allows the representative to act on the patient's behalf with regard to personal health information ( only pertains to independent patients who want to identify a personal representative ).
- HIPAA Authorization Form English Spanish Requests for medical records of deceased patients require a copy of the death certificate or evidence of next of kin or executorship of the estate.
##### English
##### Spanish
#### Step 03
Submit your completed ROI Authorization form . (See how to submit below.) In order for your request to be valid and processed, please fill out all fields on the form.
We are unable to process incomplete ROI authorization forms.
Click to view sample guide to complete an ROI forms.
How to Submit:
- In person — ( Lincoln Heights Office )
- By mail — ( Lincoln Heights Office )
- By email — ( healthinformation@arroyovista.org )
- By fax for only continuation of care requests — 323-987-1450
Cost and Timing
The charge for a medical record depends on the source of the request:
- Insurance company or attorney requests—A $15 processing fee is required for all insurance and attorney record requests. Payment must be made by check only .
- Your physician or patients for continuation of care —no charge
- Your physician—no charge
- Please allow up to 3-5 business days to process your ROI request.
[BUTTON] English -> /s/2020_AuthorizationForm_English-z3w4.pdf
[BUTTON] Spanish -> /s/2020_AVFHCROIAuthorizationForm_Spanish-wehd.pdf
#### Requests for Birth Certificates or Death Certificates
Please contact the County of Los Angeles or see https://www.lavote.gov/home/records/death-records/death-records-request/online-request .
#### Lincoln Heights HIM Contact Information
##### Our Mailing Address:
Arroyo Vista Family Health Center
Health Information Management
2411 N. Broadway, Los Angeles, Ca, 90031
Phone: 323-987-2095
Fax: 323-987-1450
Office hours: Monday-Friday, 8:00 a.m. to 5:00 p.m.

### Links on this page
- English ROI form -> /s/2020_AuthorizationForm_English.pdf
- Spanish ROI form -> /s/2020_AVFHCROIAuthorizationForm_Spanish.pdf
- (image link) -> https://www.arroyovista.org/s/2020_AVFHC-ROI-Authorization-Form_Spanish.pdf
- Lincoln Heights Office -> https://www.google.com/maps/place/2411+N+Broadway,+Los+Angeles,+CA+90031/@34.0739811,-118.2186208,17z/data=!3m1!4b1!4m5!3m4!1s0x80c2c67d44f6a68b:0x44d58524bd340c97!8m2!3d34.0739767!4d-118.2164321
- 323-987-2095 -> tel:+13239872095
- Advanced Healthcare Directive Form -> /s/AdvancedHealthcareDirectiveform_3-1_2.pdf
- English -> /s/HIPAAPRIVACYAUTHORIZATIONFORM-v2.pdf
- Spanish -> /s/HIPAAPRIVACYAUTHORIZATIONFORspanishv2.pdf
- form -> /s/2020_AuthorizationForm_English-em7r.pdf
- Click to view sample guide to complete an ROI forms. -> /s/ROISAMPLE2021EnglishSpanish.pdf
- (image link) -> https://www.arroyovista.org/s/ROI-SAMPLE-2021-English-Spanish.pdf
- Lincoln Heights Office -> https://www.arroyovista.org/health-information-management#lh-address
- healthinformation@arroyovista.org -> mailto:healthinformation@arroyovista.org
- 323-987-1450 -> tel:+13239871450
- English -> /s/2020_AuthorizationForm_English-z3w4.pdf
- Spanish -> /s/2020_AVFHCROIAuthorizationForm_Spanish-wehd.pdf
- https://www.lavote.gov/home/records/death-records/death-records-request/online-request -> https://www.lavote.gov/home/records/death-records/death-records-request/online-request
- Lincoln Heights HIM Contact Information -> https://www.arroyovista.org/health-information-management#lh-address
- (image link) -> https://www.arroyovista.org/health-information-management/#lh-address
- Our Mailing Address: -> https://www.arroyovista.org/health-information-management#address
- 2411 N. Broadway, Los Angeles, Ca, 90031 -> https://www.google.com/maps/place/2411+N+Broadway,+Los+Angeles,+CA+90031/@34.0739811,-118.2186208,17z/data=!3m1!4b1!4m5!3m4!1s0x80c2c67d44f6a68b:0x44d58524bd340c97!8m2!3d34.0739767!4d-118.2164321

---
## Page: `/forms`
- HTTP status: 200; final URL: https://www.arroyovista.org/forms
- Title: Patient Forms — Arroyo Vista Family Health Center
- Meta description: 

### Content
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/672f9a24-d006-43a0-a43d-3c177481835d/shutterstock_2186931107+%281%29.jpg | alt: (none)
## PATIENT FORMS
### NEW PATIENTS
Thank you for choosing Arroyo Vista Family Health Center as your Primary Care Provider! We look forward to helping you and request that you print and complete the forms below and bring them to your first visit. You can print the New Patient Packet and complete it accordingly. Please give us a call if you have any questions (323-987-2000)
New Patient Packet (Spanish PDF)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/245d9ad2-4414-4453-82d9-91d36b8b41e4/Arroyo-Vista-7_7_19_v1+%281%29+%281%29.png | alt: (none)
#### Existing Patients
Get a head start on your paperwork and Update your information before your next appointment
- Registration form (Annual Update) (Spanish PDF)
- Privacy Consent (Update every Three years)
- Adult Health History (Required for Complete Physical Exams)
- Depression Screening (Required for Complete Physical Exams) (Spanish PDF)
- TB Screening Questionnaire (Annual update - Required for Complete Physical Exams) (Spanish PDF)
- Adult Vaccine screening (Annually) (Spanish PDF)
- Health Literacy Assessment (Annual assessment) (Spanish PDF)
- Self-management goal (Diabetic population) (Spanish PDF)
- Arroyo Vista Family Health Center’s patient self-reported blood glucose log (Spanish PDF)
- Arroyo Vista Family Health Center’s patient self-reported blood pressure log (Spanish PDF)
- Social Determinant of Health Resource sheet (Spanish PDF)
#### Pediatric Patients
- Pediatric Vaccine screening (Spanish PDF)
- Autism Screening MCHAT form (required at 18 and 24 months) (Spanish PDF)
- Lead Screening Form (Spanish PDF)
- SCD screening (Cardiac arrest screening) (Spanish PDF)
- Pediatric TB screening questionnaire and Hepatitis Risk Assessment (Spanish PDF)
#### Adult Complete Physical Packet Breakdown (English & Spanish)
18-64 Years, Adult Health History form, PRAPARE assessment, Drug abuse screening form Adult CPE packet.pdf (Spanish PDF)
65+ Adult Health history form, PRAPARE assessment, Drug abuse screening form Adult CPE packet.pdf (Spanish PDF)
#### Pediatric Well-Child Packet Breakdown (English & Spanish)
- 0-6 month-  Pediatric Health History form, Vaccine Questionnaire, Nutrition Form Patient Packet (0-6months).pdf
- 7-12 months  - Pediatric Health History form, Nutrition form, Vaccine Questionnaire Patient Packet (7-12 months).pdf (Spanish PDF)
- 1-2 Year- Pediatric Health History form, Nutrition form, Vaccine Questionnaire, MCHAT-R, Blood lead screening Patient Packet( 1-2yrs ).pdf (Spanish PDF)
- 3-4 years – Pediatric Health History form, Nutrition form, Vaccine Questionnaire Patient Packet ( 3-4 yrs).pdf (Spanish PDF)
- 5-8 years- Pediatric Health History form, Nutrition, Vaccine Questionnaire, Child lead poisoning evaluation Questionnaire Patient Packet ( 5-8 yrs).pdf (Spanish PDF)
- 9-11 years- Pediatric Health History form, Nutrition form, Vaccine Screening Patient Packet ( 9-11 yrs).pdf (Spanish PDF)
- 12-17 years- Pediatric Health History form, Nutrition form, Vaccine screening, PHQ-9A, SCD screening Patient Packets (12-17 yrs).pdf (Spanish PDF)
#### PATIENT FORMS TO DOWNLOAD OR COMPLETE ONLINE
By clicking on the links above, you can access and complete any forms needed for your upcoming visit. You have two options for filling out the forms: Option 1: Download and Print You may download and print the form from your computer. Fill it out by hand and bring it with you to your next scheduled appointment. Option 2: Fill Out Electronically Most forms are enabled for electronic completion. To do this: - Download the form to your computer - Type your responses directly into the form - Save the completed form You may then: - Email the form to: Healthinformation@arroyovista.org - Or print it and bring it with you to your appointment Important : When submitting forms by email, please include the following information in the body of your message: - Your first and last name - Your date of birth - Your scheduled appointment date - The type of appointment (e.g., physical exam, follow-up, new patient, etc.) This helps us correctly match your form to your visit and avoid delays. Coming to the Clinic ? Printed forms are available at all clinic locations. However, we strongly encourage patients to complete forms in advance. If completing forms on-site, please arrive early to allow time before your appointment. For Forms Requiring a Provider’s Signature : Please complete your portion of the form before your appointment. Important Notes - Please ensure the appointment date entered on the form matches your scheduled appointment date (Date of Service) . - If you reschedule or cancel your appointment, you will need to update and resubmit the form with your new appointment date. This ensures our clinical team has the most accurate information for your visit. If you have any questions or need help, please call our Health information Department at (323)987-9005, or you can contact us through the patient portal.

### Links on this page
- any -> /s/New-Patient-Packet-English.pdf
- New Patient Packet -> /s/New-Patient-Packet-English.pdf
- (Spanish PDF) -> /s/New-Patient-Packet-Spanish.pdf
- (image link) -> about:blank
- Registration form -> /s/AVFHC-Registration-form-English-Spanish-Updated.pdf
- (Spanish PDF) -> /s/AVFHC-Registration-form-Spanish.pdf
- Privacy Consent -> /s/AVFHC-Privacy-Notice.pdf
- Adult Health History -> /s/Revised-Adult-Health-Assesment-Form-ENG_SPA-2024.pdf
- Depression Screening -> /s/PHQ9-Form-July-2017-Final-Approval.pdf
- (Spanish PDF) -> /s/Depression-screening-Spanish.pdf
- TB Screening Questionnaire -> /s/Peds-TB-form-V3.pdf
- (Spanish PDF) -> /s/Adult-TB-HEP-Risk-Assesment-form-spanish.pdf
- Adult Vaccine screening -> /s/VACCINE-SCREENING-QUESTIONS-ADULTS-DRAFT.pdf
- (Spanish PDF) -> /s/VACCINE-SCREENING-QUESTIONS-ADULTS-Spanish.pdf
- Health Literacy Assessment -> /s/BRIEF-tool_Finalized.pdf
- (Spanish PDF) -> /s/Health-Literacy-Spanish.pdf
- Self-management goal -> /s/Self-Management-Goals-Adult-v1.pdf
- (Spanish PDF) -> /s/Self-Management-Goals-Adult-spanish.pdf
- Arroyo Vista Family Health Center’s patient self-reported blood glucose log -> /s/AVFHC-BLOOD-GLUCOSE-LOG-SHEET.pdf
- (Spanish PDF) -> /s/AVFHC-BLOOD-GLUCOSE-LOG-SHEET-Spanish.pdf
- Arroyo Vista Family Health Center’s patient self-reported blood pressure log -> /s/AVFHC-BLOOD-PRESSURE-LOG.pdf
- (Spanish PDF) -> /s/AVFHC-BLOOD-PRESSURE-LOG-Spanish.pdf
- Social Determinant of Health Resource sheet -> /s/AVFHC-Community-Resource-Sheet_10222024doc.pdf
- (Spanish PDF) -> /s/Social-Determinant-of-Health-Resource-sheet-Spanish.pdf
- Pediatric Vaccine screening -> /s/SCREENING-QUESTIONS-FOR-IMMUNIZATIONS.pdf
- (Spanish PDF) -> /s/Pediatric-vaccine-screening-Spanish.pdf
- Autism Screening MCHAT form (required at 18 and 24 months) -> /s/MCHAT.pdf
- (Spanish PDF) -> /s/MCHAT-Spanish.pdf
- Lead Screening Form -> /s/Lead-screening-form-9g2p.pdf
- (Spanish PDF) -> /s/Lead-screening-form-Spanish.pdf
- SCD screening (Cardiac arrest screening) -> /s/SuddenCardiacDeath-Screening_English-11-17-Years-w8xh.pdf
- (Spanish PDF) -> /s/SuddenCardiacDeath-Screening-11-17-Years-Spanish.pdf
- Pediatric TB screening questionnaire and Hepatitis Risk Assessment -> /s/Peds-TB-form-V3-z7tp.pdf
- (Spanish PDF) -> /s/Peds-TB-HEP-Risk-Assesment-form-Spanish.pdf
- (image link) -> /s/SuddenCardiacDeath-Screening_English-11-17-Years.pdf
- Adult CPE packet.pdf -> /s/Adult-CPE-packet.pdf
- (Spanish PDF) -> /s/Adult-CPE-packet-spanish.pdf
- Adult CPE packet.pdf -> /s/Adult-CPE-packet-w2zc.pdf
- Patient Packet (0-6months).pdf -> /s/Patient-Packets-0-6months.pdf
- Patient Packet (7-12 months).pdf -> /s/Patient-Packets-7-12-months.pdf
- (Spanish PDF) -> /s/Patient-Packets-7-12-months-Spanish.pdf
- Patient Packet( 1-2yrs ).pdf -> /s/Patient-Packets-1-2yrs.pdf
- (Spanish PDF) -> /s/Patient-Packets-1-2yrs-Spanish.pdf
- Patient Packet ( 3-4 yrs).pdf -> /s/Patient-Packets-3-4-yrs.pdf
- (Spanish PDF) -> /s/Patient-Packets-3-4-yrs-Spanish.pdf
- Patient Packet ( 5-8 yrs).pdf -> /s/Patient-Packets-5-8years.pdf
- (Spanish PDF) -> /s/Patient-Packets-5-8years-Spanish.pdf
- Patient Packet ( 9-11 yrs).pdf -> /s/Patient-Packets-9-11-yrs.pdf
- (Spanish PDF) -> /s/Patient-Packets-9-11-yrs-Spanish.pdf
- Patient Packets (12-17 yrs).pdf -> /s/Patient-Packets-12-17.pdf
- (Spanish PDF) -> /s/Patient-Packets-12-17-Spanish.pdf

---
## Page: `/patient-portal`
- HTTP status: 200; final URL: https://www.arroyovista.org/patient-portal
- Title: Patient Portal — Arroyo Vista Family Health Center
- Meta description: 

### Content
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/548cf3aa-61f3-41db-a499-a58858b48acd/shutterstock_2164426015.jpg | alt: (none)
## Patient Portal
#### Welcome to our Patient Portal!
A patient portal is a secure online website that gives patients convenient, 24-hour access to personal health information from anywhere with an internet connection.  Take advantage of the online services offered by our practice with the assurance that all of your information is encrypted and stored securely.
If you are a new patient or do not have a Patient Portal account, please request an appointment
by contacting us at (323) 254-5221 ext. 9022
After you create your account, you will receive an e-mail from us that includes your user ID and a link back to our patient portal. You may log in at any time to begin using our services.
If you are experiencing a medica l emergency, please dial 911 or your local emergency number for immediate assistance.
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/03ba05be-bfeb-4408-8d99-0d6f66296c94/patient-portal-icon4.jpg | alt: (none)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/893852e6-8b3e-4f19-89ce-de444a2c28c7/Arroyo-Vista-7_7_19_v1+%282%29.png | alt: (none)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/46a5c1dc-7c58-47d4-bdc9-690e63e56f56/Screenshot+2024-10-15+183149.png | alt: (none)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/5a7c307f-4bf6-438f-8926-010eca3b32d1/shutterstock_2489273105-ai.jpg | alt: (none)
### Patient Portal Frequently Asked Questions (FAQ)
- What is the Patient Portal? Patient Portal is a secure website that will give our patients 24-hour access to their health information. You will be able to connect with your Arroyo Vista care team online in an effective and secure way.
##### What is the Patient Portal?
- Is the Patient Portal the same as email? No. Regular email is typically not secure. A patient portal is a secure encrypted web portal that allows you to communicate with your Arroyo Vista Care team.
##### Is the Patient Portal the same as email?
- Can I ask emergency questions through the Patient Portal? No, the patient portal should not be used for emergency health care issues. Please call your Arroyo Vista Clinic directly for any questions you may have. If you are experiencing a health care emergency, please call 911 or visit the nearest emergency room.
##### Can I ask emergency questions through the Patient Portal?
- Can I send a message about my child (spouse, parent, etc…) through my Patient Portal account? The patient portal is available to the patient who creates an account. A family member or a friend cannot make appointments or ask medical questions on behalf of the patient. The patient is responsible for keeping his/her account information secure. A username or password is not allowed to be shared.
##### Can I send a message about my child (spouse, parent, etc…) through my Patient Portal account?
- How quickly can I expect a response to my message? You can expect a response from the Arroyo Vista Care team within two business days.
##### How quickly can I expect a response to my message?
- I have forgotten my User Name/ Password, how can I retrieve it? You can retrieve your username and/or password by visiting the Patient Portal website at www.myarroyovistaportal.org . Click on the “don’t remember your user name or password” link and follow the instructions. You will then be able to set up a new password. If you need further assistance, you can contact the Medical Reception team at 1-323-254-5221.
##### I have forgotten my User Name/ Password, how can I retrieve it?
- My User Name, Password, or Security Question Answer is not working. I know I entered it correctly. What should I do? Please remember that all login information (username, password and security question) is case sensitive. If you still cannot login, go to www.myarroyovistaportal.org and click on “don’t remember your user name or password” and follow the instructions. If you need further assistance, you can contact our Medical Reception team at 323-254-5221.
##### My User Name, Password, or Security Question Answer is not working. I know I entered it correctly. What should I do?
- I have been locked out of my account, how can I unlock it? As a security feature, the system will automatically lock you out of your account after 3 failed login attempts. The system will request you to wait for 30 minutes before trying again. If you cannot figure out your password, you must visit your Arroyo Vista Clinic so that we can verify your identity in person. Please bring photo identification with you (i.e. driver’s license or other form of identification). We apologize for this inconvenience, but it’s necessary to protect your identity and medical information.
##### I have been locked out of my account, how can I unlock it?
- I have a new email address, how can I change it? You will need to visit your Arroyo Vista Health Center to update the new email address that you would like to use. Please bring a photo identification with you (i.e. driver’s license or other form of identification). We apologize for this inconvenience, but it’s necessary to protect your identity and medical information.
##### I have a new email address, how can I change it?
- My doctor sent me a Patient Portal message, but I never received an email letting me know that a message was available. What should I do? The email notification may have been sent to your Spam/Junk folder. Please adjust your email settings. Even if you did not receive the notification, any messages or documents that were sent via the Patient Portal can be retrieved by logging into your account. You may also subscribe to receive text message alerts and updates about your account via your Patient Portal account.
##### My doctor sent me a Patient Portal message, but I never received an email letting me know that a message was available. What should I do?
- What services can I access through the Patient Portal? • Email care team with questions • Schedule and request an appointment • View financial statements/pay bills • Request to refill prescriptions • Access to health education resources
##### What services can I access through the Patient Portal?
- How secure is my medical information? Your medical information is secure. To make sure that your private health information (PHI) is safe from unauthorized access, patient portals are hosted on a secure connection and accessed via an encrypted, password-protected logon.
##### How secure is my medical information?
- How do I register for the Patient Portal? If you are interested in having access to the Patient Portal, please notify the Medical Receptionist at your Arroyo Vista Health Center.
##### How do I register for the Patient Portal?
- Can I schedule, cancel, or change an appointment through the Patient Portal? Yes, you can. Select the appointment you would like to schedule, cancel or change and follow the instructions.
##### Can I schedule, cancel, or change an appointment through the Patient Portal?
- How will I know that my request has been taken care of? You will receive an email notifying you that your request has been received or you may sign up to receive text message alerts through the Patient Portal. Due to HIPAA (privacy) laws, we cannot email you a response directly that contains any medical information. If you have any additional questions that cannot be addressed through the patient portal, please contact Arroyo Vista Family Health Center at 323-254-5221.
##### How will I know that my request has been taken care of?
- Do messages sent and received through the Patient Portal become part of my medical record? Yes, the messages that you send within the Patient Portal, and the responses to those messages, become part of your medical record.
##### Do messages sent and received through the Patient Portal become part of my medical record?
- I think my Patient Portal account has been accessed without my permission. What should I do? Call Arroyo Vista Family Health Center immediately and we will disable your account. If you would like to continue to use the patient portal, we can create a new user name and password for you at your next visit. The information will only be given in person, not by phone or email, for confidentiality purposes.
##### I think my Patient Portal account has been accessed without my permission. What should I do?
- Will my doctor be the only person to see my message or information submitted? No, the Arroyo Vista Care team involved in your care will be receiving your messages. If your doctor is out of the office that day, your request may be handled by the doctor on-call, or held until your doctor returns to the office.
##### Will my doctor be the only person to see my message or information submitted?
- Will my lab results be available on the Patient Portal? You will have access to your lab results through the Patient Portal, but for an explanation of your results, you will need to contact your doctor. Some patients will continue to receive a phone call from the Arroyo Vista Care Team regarding their lab results as deemed necessary by their doctor.
##### Will my lab results be available on the Patient Portal?
- What is the Patient Portal Website address? You can access the Portal by visiting the Arroyo Vista website at www.arroyovista.org or by going directly to www.myarroyovistaportal.org .
##### What is the Patient Portal Website address?
- What are the password requirements? Passwords should be eight (8) characters in length, and contain only numbers and/or letters. No special characters can be used in your password.
##### What are the password requirements?
- I have not received a response from a request I submitted to the Patient Portal. What should I do? Log into the Patient Portal account and see if the information is available in your account. If not, you can send another secure message through the patient portal, or call your Arroyo Vista Family Health Center to inquire about your request. Please remember that the patient portal should not be used for emergency cases. You can expect a response from the Arroyo Vista Care team within two business days.
##### I have not received a response from a request I submitted to the Patient Portal. What should I do?

### Links on this page
- If you are experiencing a medica -> mailto:cliniccoordinators@arroyovista.org
- (image link) -> https://medfusion.net/arroyovistafamilyhealthfoundation-28235/portal/#/user/login
- www.myarroyovistaportal.org -> http://www.myarroyovistaportal.org
- www.arroyovista.org -> http://www.arroyovista.org

---
## Page: `/payment-options`
- HTTP status: 200; final URL: https://www.arroyovista.org/payment-options
- Title: Payment Options — Arroyo Vista Family Health Center
- Meta description: 

### Content
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/e0d021b4-13c9-4338-91c5-70f96fc2feff/shutterstock_2449935675+%281%29.jpg | alt: (none)
## Payment
### Payment Options
As part of our mission to provide access to health care to everyone, Arroyo Vista offers a wide range of payment options, including Sliding Fee Scale discounts, see attached notice . Payment plans are also available. Many services and special events are provided at no cost, including health education, immunizations for children, annual flu vaccine clinics, health fair screenings, and transportation assistance for those who qualify. As part of the No Surprises Billing Act, uninsured and underinsured patients may also request a Good Faith Estimate (GFE) of costs for your appointment. Please call the Billing Department for more information at 323-987-2020.
We have dedicated and bilingual financial screeners that will evaluate and guide you through the eligibility process for our free or discounted services and payment plans. Our Patient Enrollment Coordinators assist you with all your managed care needs, including enrollment into Medi-Cal, Covered California and Medicare Advantage, as well as Primary Care Provider and Healthplan selections.
Patients with or without insurance, Medi-Cal and Medicare are welcome at Arroyo Vista, services are provided to you, our valued patient, regardless of ability to pay! We work with patients to make paying for care simple and comfortable. You may also submit payments through your patient portal. If you’re concerned about financial arrangements, please speak with a member of our financial screening team. We’re here to help.
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/245d9ad2-4414-4453-82d9-91d36b8b41e4/Arroyo-Vista-7_7_19_v1+%281%29+%281%29.png | alt: (none)
#### We accept Cash, Credit Cards, Checks and Money Orders.
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/9a4ffb90-1e42-4dee-bbdf-c15597013416/image-asset+%283%29.jpeg | alt: (none)
“I haven’t had medical insurance in 6 years. Arroyo Vista gave me an opportunity to get a check-up and we discovered I have high cholesterol. I am changing my lifestyle and working toward a cleaner bill of health with the help of Arroyo Vista.”
— Yunuen P.
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1f6ab6d5-1bf6-402a-bb12-2b24c01102cf/shutterstock_1898297899+%281%29.jpg | alt: (none)
#### We accept the following Health plans:
##### Medi-Cal and all Managed Care (HMO) Plans:
- Anthem Blue Cross
- Blue Shield of CA Promise
- Health Net
- LA Care
##### Medicare, Medi-Medi and Medicare Advantage (HMO) Plans:
- Anthem Blue Cross
- Blue Shield of CA
- Clever
- Health Net
- Humana
- LA Care
- SCAN
- United/Pacific Secure Horizons/AARP
- Wellcare
##### Employer-based Commercial and Covered CA Private Insurance Plans :
- Aetna
- AHMC
- Anthem Blue Cross
- Blue Shield
- Cigna
- Health Net
- LA Care Covered
- Oscar
- United/Pacific
##### Discount (Sliding Fee Scale) and Payment Plan Options:
- We have discount (Sliding Fee Scale) and Payment Plan Options available for those who qualify!
##### Arroyo Vista also provides access to other health plans and programs to patients who qualify:
- Every Woman Counts (EWC)
- Children's Presumptive Eligibility (CPE)
- Family PACT Program (Family Planning)
- Presumptive Eligibility
##### The following services are offered at no cost to our valued and respected patients:
- Health Education, e.g. Bilingual Diabetes Classes
- Nutrition Education and counseling
- Annual Adult and Children's Health Fair
- Pregnancy Tests
- Childhood Vaccines (VFC)
- Vaccines for Adults (VFA)
- Annual Flu Vaccine Clinics and Pneumonia Vaccinations
- Health Screenings during special events. Screenings generally include Height, Weight, Vision, and Blood Pressure and sometimes include Dental.
- Dedicated staff at all locations to coordinate specialty care referral appointments
- Enrollment assistance for Medi-Cal, Medicare Advantage and more!
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/4b923679-4628-4e8e-ab79-1c7040a39b3d/medical%2Bdec%2Beng_page-0001+%281%29.jpg | alt: (none)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/2036f6bb-21f6-4660-aead-9c1d43646e9d/Medi-Cal%2BRdetermination%2Bflyer%2BEnglish_Spanish_page-0001.jpg | alt: (none)
### Covered California
“Covered California,” “California Health Benefit Exchange”, and the Covered California Logo are registered trademarks or service marks of Covered California, in the United States. This web site is owned and maintained by Arroyo Vista Family Health Center, which is solely responsible for its content. This site is not maintained by or affiliated with Covered California, and Covered California bears no responsibility for its content. The e-mail addresses and telephone numbers that appear throughout this site belong to Arroyo Vista Family Health Center, and cannot be used to contact Covered California.
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/2ae75136-d054-4779-a12d-4cc4f6bf57c0/covered-california.png | alt: (none)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1726573016962-MKWSM2OJAXERHFGD6AMZ/unsplash-image-IicyiaPYGGI.jpg | alt: (none)
### Arroyo Vista is a good clinic. It has dental, optometry and good programs that help a lot of patients who do not have any type of insurance or Medi-Cal. I’m a Diabetic patient and the program I have through Arroyo Vista is very good. I don’t pay anything for consultations or my medication. Arroyo Vista is very good and I recommend this clinic to all the people I talk to.
— Armida G.

### Links on this page
- notice -> https://www.arroyovista.org/s/Notice_To_Patients-thbt.pdf

---
## Page: `/careers`
- HTTP status: 200; final URL: https://www.arroyovista.org/careers
- Title: Careers — Arroyo Vista Family Health Center
- Meta description: 

### Content
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/934c3e70-b43a-47c5-b81a-c2ade3ca4453/image-asset+%284%29.jpeg | alt: (none)
## Careers
[BUTTON] Apply Now! -> https://workforcenow.adp.com/mascsr/default/mdf/recruitment/recruitment.html?cid=8e5211d3-9381-4cdc-9ef5-4f2fea8b4e9b&ccId=19000101_000001&type=MP&lang=en_US
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/bba81ae9-9455-4244-b058-b1b9fe3b02ef/image-asset+%285%29.jpeg | alt: (none)
#### Careers
Arroyo Vista Family Health Center, a Joint Commission accredited primary health care non-profit agency and a National Health Service Corps provider site, has proudly provided health care services to the underserved population in greater Northeast Los Angeles since 1981 through a network of four health centers and a mobile medical clinic. Located between beautiful downtown Los Angeles and the world famous Pasadena Rose Bowl, Arroyo Vista is easily accessible to main freeways that lead to warm beaches, cool mountains and beautiful deserts.
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/0b78e2b2-4e94-4d73-92fd-71d748080f06/shutterstock_2284551137+%281%29.jpg | alt: (none)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/552b077e-4ba4-4f41-ab79-5afa640e8f20/shutterstock_2427795145+%281%29.jpg | alt: (none)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/f90cd132-fe59-4755-b9bc-e246c5fbb144/shutterstock_2469643607+%281%29.jpg | alt: (none)
### We recruit the finest medical professionals and offer the following benefits:
- Medical (Three benefit plans to select from)
- Dental (Three dental plans to select from)
- Vision
- Retirement Plan (401K)
- Life Insurance (100% paid by the company)
- Supplemental Insurance (Accident, Critical Illness, Disability and Hospital)
- Training Programs for all levels of staff
[BUTTON] Apply Now! -> https://workforcenow.adp.com/mascsr/default/mdf/recruitment/recruitment.html?cid=8e5211d3-9381-4cdc-9ef5-4f2fea8b4e9b&ccId=19000101_000001&type=MP&lang=en_US
We participate in Student Loan Repayment Programs which provides loan repayments for providers for their first two years of service through the National Health Services Corps http://nhsc.hrsa.gov/ .
Arroyo Vista Family Health Center is proud to be an Equal Opportunity Employer. Applicants are considered on the basis of their qualifications without regard to actual or perceived race, color, national origin, ancestry, sex, gender, gender identity or expression, pregnancy, childbirth or related medical condition, religious creed, physical disability, mental disability, age, medical condition (cancer), marital status, protected veteran status, sexual orientation, genetic information, or any other characteristic protected by federal, state or local law.  Arroyo Vista Family Health Center supports and is committed to a drug-free workplace.
If you are looking for a challenging and rewarding career committed to our mission, you can submit your application and/or resume for any of the open positions listed by clicking on the link below. You will be redirected to our ADP portal where you can apply and submit your resume. You will be contacted if your application is selected for interest. We unfortunately cannot accept phone calls to verify all applications and/or resumes that have been received.
Employment Opportunities / Applications
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1726573016962-MKWSM2OJAXERHFGD6AMZ/unsplash-image-IicyiaPYGGI.jpg | alt: (none)
### “It is easy to see that this is a great place to work. The staff is busy from the time the doors open until they close, and they are nice, friendly and patient.”
— Glenn D.

### Links on this page
- Apply Now! -> https://workforcenow.adp.com/mascsr/default/mdf/recruitment/recruitment.html?cid=8e5211d3-9381-4cdc-9ef5-4f2fea8b4e9b&ccId=19000101_000001&type=MP&lang=en_US
- http://nhsc.hrsa.gov/ -> http://nhsc.hrsa.gov/
- Employment Opportunities / Applications -> https://workforcenow.adp.com/jobs/apply/posting.html?client=arroyo&ccId=19000101_000001&type=MP&lang=en_US

---
## Page: `/get-involved`
- HTTP status: 200; final URL: https://www.arroyovista.org/get-involved
- Title: Get Involved — Arroyo Vista Family Health Center
- Meta description: 

### Content
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/44411b75-d60f-4e72-9f97-d9dda434e20f/shutterstock_2481904799+%281%29.jpg | alt: (none)
## Get Involved
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/f7698e5b-88eb-4ab4-96f9-5e18c5244ff6/IMG_6183.jfif | alt: (none)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/a19923ef-7880-4e01-8600-574bb3a10340/thumbnail_image001.jpg | alt: (none)
#### Events
We are active in the community, working hand in hand with local schools, churches, libraries and other community partners; offering free health screenings, preventive health workshops, free flu fairs and immunizations, health education materials and more! Our Mobile Medical Clinic is available for preventive health services throughout the Northeast Los Angeles community. To help us continue with our mission of service to our communities, kindly consider serving as a volunteer.
For Volunteer Opportunities, please call 323-987-2007
- Annual Health Fairs
- Food / Toy Drives
- Flu Shot Clinics
[BUTTON] Donate -> /donate
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/6e6357e0-0f13-41a6-9a01-f9fb1e0f25ee/ECM%2BCombined%2BFlyer_page-0001.jpg | alt: (none)
[BUTTON] Download PDF -> /s/ECMCombinedFlyer.pdf
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/8d18af64-28e4-441c-9fb5-4a3cd9eadf89/PATIENT%2BPORTAL%2BPOSTER_page-0001.jpg | alt: (none)
[BUTTON] Download PDF -> /s/PATIENTPORTALPOSTER.pdf
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1726573016962-MKWSM2OJAXERHFGD6AMZ/unsplash-image-IicyiaPYGGI.jpg | alt: (none)
#### “The L.A. County Office of Women’s Health acknowledges Arroyo Vista Family Health Center as a valuable Community Partner, providing access to Pap test appointments for underserved, low-income women of color who often lack a regular source of medical care. We look forward to continuing to work together with Arroyo Vista in improving the health status of the residents of Los Angeles County.”
— Ms. McDowell, Outreach and Education Manager

### Links on this page
- Donate -> /donate
- Download PDF -> /s/ECMCombinedFlyer.pdf
- Download PDF -> /s/PATIENTPORTALPOSTER.pdf

---
## Page: `/donate`
- HTTP status: 200; final URL: https://www.arroyovista.org/donate
- Title: Donate — Arroyo Vista Family Health Center
- Meta description: You can make a difference!

### Content
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/44411b75-d60f-4e72-9f97-d9dda434e20f/shutterstock_2481904799+%281%29.jpg | alt: (none)
## Donate
### Donate
At Arroyo Vista we are very proud to serve greater Northeast Los Angeles communities. Most of those living in our community are uninsured and underserved, sometimes having to delay their medical care. Through the years we have seen how our services are making a difference in people's quality of life, thanks in part to the generous financing of our supporters and the invaluable help of our volunteers. To help us continue with our mission of service to our communities, kindly consider making a donation to Arroyo Vista.
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1724778855888-YZ0GW9D0RWM88SKHTOW7/green1.png | alt: (none)
#### Give now
Every gift, no matter the size, makes a vital difference and will be received with heartfelt gratitude. For more information, please call 323-254-5291 x 3215 and ask for the Special Projects Department or mail your donation to the attention of the Accounting Department at Arroyo Vista Family Health Center, 6000 North Figueroa Street, Los Angeles, CA  90042.
### Here are examples of what your contribution will provide:
##### Donating $50 helps a patient receive a wellness exam.
##### $100 helps a patient receive a pair of glasses with prescription lenses
##### $200 can help towards replacing medical equipment
#### Arroyo Vista is thankful for the generous contributions of the following donors:
- Ahmanson Foundation
- CA Community Foundation
- Direct Relief
- Health Net
- LA Care Health Plan
- Ralph M. Parsons Foundation
- Rose Hills Foundation
- W.M. Keck Foundation
- and many other wonderful sponsors!

### Links on this page
- (image link) -> https://www.paypal.com/cgi-bin/webscr?cmd+=_s-xclick&hosted_button_id=SUXDQET3354DJ

---
## Page: `/privacy-policy`
- HTTP status: 200; final URL: https://www.arroyovista.org/privacy-policy
- Title: PRIVACY POLICY — Arroyo Vista Family Health Center
- Meta description: 

### Content
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/44411b75-d60f-4e72-9f97-d9dda434e20f/shutterstock_2481904799+%281%29.jpg | alt: (none)
## Privacy Policy
#### Normal website usage:
ARROYO VISTA has a strong commitment to internet privacy. You can visit all portions of arroyovista.org without telling us who you are and without revealing any personal information. The only information we collect from a normal web site visit is the name of your internet service provider, the browser and type of machine you are using, the web site that referred you to us, the pages you request and the date and time you request them. We use this information to generate statistics and measure site activity to improve the usefulness of the ARROYO VISTA site to our visitors.
#### Collection of personally identifiable information:
ARROYO VISTA may collect email addresses and other personally identifiable data about visitors when such data is voluntarily submitted to arroyovista.org. For example, our site uses information collection forms for visitors to request information, subscribe to our free e-mail updates, make a donation or submit an employment application. Contact information from these sign-up forms is used to send information and data about ARROYO VISTA to our visitors and job candidates. To become a registered user of the ARROYO VISTA site, we require registration of personal information. We use this information to make this function more effective and provide participants with additional information about ARROYO VISTA. All such information is collected and stored in a manner appropriate to the nature of the data. ARROYO VISTA makes every effort to insure the secure collection and transmission of sensitive user information using industry accepted data collection and encryption methodologies. ARROYO VISTA does not sell or otherwise disclose user information outside the organization. This policy has no exceptions. We do not sell or exchange your information with any other organization, public, private, or non-profit.
#### Cookies:
Like most websites, ARROYO VISTA may place a "cookie," or small file, in the browser files of a visitor's computer. We use cookies to save information you give us so you don't have to re-enter it each time you visit our site. This allows us to personalize the site to your taste and provide the best web experience possible to our visitors. We may use cookies to track your movement among different web sites but do not exchange cookies with other entities.
#### Online Ad Serving:
We use industry-standard, third party advertising service companies to serve advertisements when you visit our sites or open our emails. These companies may use cookies, pixel tags, and other methods to collect information (not including your name, address, email address or telephone number) about your visits to our and other web sites to provide you with relevant advertisements about products, services, and events during your visit to our website. They can also provide us with aggregate pictures of traffic patterns, help us improve site experience, help advertisers better understand our services, and monitor advertising efforts. If you would like more information about this practice and to know your choices about not having this information used by these companies, click here to visit the Network Advertising Initiative's website. You can also learn how to opt out of third-party advertisers' tracking methods in conjunction with links, online ads, etc. by visiting the advertisers' sites.
#### Amendment:
ARROYO VISTA may amend this policy from time to time. If we make substantial changes in the way we use your name, address, or other information about you that you have disclosed to us, we will notify you by posting announcements on our web site.
#### Privacidad Uso normal del sitio web:
ARROYO VISTA tiene un sólido compromiso con la privacidad de internet. Puede visitar todas las secciones de arroyovista.org sin revelarnos su identidad ni otra información personal. La única información que reunimos de una visita normal a un sitio web es el nombre de su proveedor de servicios de internet, el navegador y tipo de máquina que utiliza, el sitio web que lo derivó a nosotros, las páginas que consulta y la fecha y hora de las consultas. Usamos esta información para generar estadísticas y medir la actividad del sitio con el fin de mejorar la utilidad del mismo en beneficio de nuestros visitantes.
#### Recopilación de información de identificación personal:
ARROYO VISTA puede recopilar direcciones de correo electrónico y otros datos de identificación personal cuando dichos datos son enviados voluntariamente a arroyovista.org. Por ejemplo, nuestro sitio usa formularios de recopilación de información para los visitantes que solicitan información, se suscriben a nuestras actualizaciones gratuitas de correo electrónico, hacen una donación o envían una solicitud de empleo. La información para establecer contacto que figura en el formulario de inscripción se utiliza para enviar información y datos sobre ARROYO VISTA a nuestros visitantes y candidatos para empleos. Para ser un usuario registrado del sitio de ARROYO VISTA, necesitamos el registro de la información personal. Utilizamos esta información para optimizar esta función y proporcionar información adicional sobre nuestra Corporación a los participantes. Recopilamos y almacenamos toda la información de una manera adecuada a la naturaleza de dichos datos. ARROYO VISTA hace todo lo posible para garantizar una recopilación y transmisión segura de los datos personales de usuarios mediante metodologías aceptadas de recopilación y encriptación de información. ARROYO VISTA no vende ni revela la información del usuario fuera de la organización. Esta política no admite excepciones. No vendemos ni cambiamos su información con ninguna otra organización, sea pública, privada o sin fines de lucro.
#### Cookies:
Como la mayoría de los sitios web, ARROYO VISTA puede colocar una “cookie” o pequeño archivo, en los archivos del navegador de la computadora de un visitante. Utilizamos la cookies para guardar la información que usted nos brinda para que no tenga que ingresarla de nuevo cada vez que visite nuestro sitio. Esto nos permite personalizar el sitio a su gusto y proporcionar la mejor experiencia web posible para nuestros visitantes. Podemos utilizar las cookies para rastrear su movimiento entre diferentes sitios web, pero no las intercambiamos con otras entidades.
#### Servicio de publicidad en línea
Usamos empresas terciarias con estándares en la industria de servicio de publicidad para brindar servicios publicitarios cuando usted visita nuestros sitios o abre sus correos electrónicos. Estas empresas pueden utilizar cookies, etiquetas de píxel u otros métodos para reunir información (que no incluyen su nombre, domicilio, dirección de correo electrónico o número de teléfono) sobre sus visitas a nuestro sitio web u otros sitios web, a fin de proporcionarle a usted las publicidades relevantes acerca de productos, servicios y acontecimientos durante su visita a nuestro sitio web. Además, dichos métodos nos pueden proveer de imágenes agregadas de patrones de tráfico, ayudarnos a optimizar la experiencia del sitio, asistir a los anunciantes a comprender mejor nuestros servicios y controlar los esfuerzos publicitarios. Si desea obtener más información sobre esta práctica y conocer sus opciones acerca de inhabilitar el uso de esta información por estas empresas, haga clic aquí para visitar el sitio web de la Iniciativa Publicitaria de la Red. Además, puede aprender cómo no permitir los métodos de rastreo de los anunciantes terciarios en conjunción con los enlaces, anuncios en línea, entre otros, al visitar los sitios de los anunciantes.
#### Enmienda:
De vez en cuando, ARROYO VISTA puede enmendar esta póliza. Si realizamos cambios importantes en la manera en que utilizamos su nombre, domicilio u otra información sobre usted que nos haya revelado, le notificaremos publicando comunicados en nuestro sitio web.

### Links on this page

---
## Page: `/patient-rights`
- HTTP status: 200; final URL: https://www.arroyovista.org/patient-rights
- Title: Patient Rights — Arroyo Vista Family Health Center
- Meta description: 

### Content
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/44411b75-d60f-4e72-9f97-d9dda434e20f/shutterstock_2481904799+%281%29.jpg | alt: (none)
## Patient Rights
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/4274e434-52d1-4073-a2ae-fddde7440499/PATIENT%2BRIGHTS-%2BEnglish%2BVersion_page-0001.jpg | alt: (none)

### Links on this page
- (image link) -> /s/PATIENTRIGHTS-EnglishVersion.pdf

---
## Page: `/contact-us`
- HTTP status: 200; final URL: https://www.arroyovista.org/contact-us
- Title: Contact Us — Arroyo Vista Family Health Center
- Meta description: 

### Content
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/b60368b0-c75a-4f71-a182-1491e2d0d12a/shutterstock_1960911625+%281%29.jpg | alt: (none)
## Contact Us
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/232b6481-6f4f-4370-8a39-c3a5447f76d5/shutterstock_2137351583+%281%29.jpg | alt: (none)
### Call any of our locations to schedule an appointment.
Same day appointments available!
#### IN CASE OF AN EMERGENCY CALL 911
We have four health centers and a mobile clinic to better serve our community.
Services vary by location. Please call for more information and to schedule your appointment.
[EMBED] https://www.google.com/maps/d/embed?mid=1-kpacRt39JhHjzzQKr1mbOhB7Vqy4okf&hl=en_US&ehbc=2E312F
##### MEDICAL
Call any of our offices and our answering service will take a message or, if necessary, connect you to the on-call physician.
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1726595475488-I0O4H5LF8MEAPQCIHZ9H/unsplash-image-L8tWZT4CcVQ.jpg | alt: (none)
##### DENTAL
Call any of our offices and leave a message with our answering service. We will return your call promptly.
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1726595887096-1OKZ1QB9M8CNOQQ89K29/unsplash-image-hl6uG9cHW5A.jpg | alt: (none)
[IMAGE] https://images.squarespace-cdn.com/content/v1/66ce096087b36730b4facf15/1726573016962-MKWSM2OJAXERHFGD6AMZ/unsplash-image-IicyiaPYGGI.jpg | alt: (none)
“Arroyo Vista at El Sereno gave me the opportunity to take my life back. After spending some time unemployed I needed a TB test for a new job. The staff was very helpful and their services were very well coordinated. Thank you to all the staff for the high quality of service.”
— Guillermina H.

### Links on this page
- four health centers -> /locations

---
## Page: `/cart`
- HTTP status: 200; final URL: https://www.arroyovista.org/cart
- Title: Arroyo Vista Family Health Center
- Meta description: 

### Content

### Links on this page


## 4. Image audit (117 files, downloaded to `public/images/original/`)

Flags: **LOW-RES** = under 1200px wide (too small for a full-width banner); **VERY LOW-RES** = under 600px wide. "Stock (Shutterstock)" images were licensed through Squarespace or by your team. Please confirm we can keep using them off Squarespace (see needs-from-noe). "Unclear" means I can't tell from the file name whether it's your own photo.

| Category | File | Size (px) | KB | Used on | Flags |
|---|---|---|---|---|---|
| FLYER (screenshot) | Covid-testing-English.webp | 750x425 | 49 | / | LOW-RES for hero/banner use |
| FLYER (screenshot) | Screenshot-2024-10-15-183149.png | 637x612 | 31 | /patient-portal | LOW-RES for hero/banner use |
| FLYER (screenshot) | Screenshot-2026-09-30-155054.png | 838x494 | 111 | / | LOW-RES for hero/banner use |
| FLYER (screenshot) | Screenshot-2026-10-01-143303.png | 582x725 | 400 | / | LOW-RES for hero/banner use; VERY LOW-RES |
| FLYER (screenshot) | Screenshot-2026-10-01-143314.png | 584x727 | 404 | / | LOW-RES for hero/banner use; VERY LOW-RES |
| FLYER (screenshot) | Screenshot-2026-10-06-080038.png | 624x804 | 283 | / | LOW-RES for hero/banner use |
| FLYER (screenshot) | Screenshot-2026-10-06-080052.png | 623x797 | 291 | / | LOW-RES for hero/banner use |
| FLYER (screenshot) | Screenshot-2026-10-15-090848.png | 560x720 | 177 | / | LOW-RES for hero/banner use; VERY LOW-RES |
| FLYER (screenshot) | Screenshot-2026-10-15-090859.png | 564x718 | 189 | / | LOW-RES for hero/banner use; VERY LOW-RES |
| FLYER (screenshot) | Screenshot-2026-11-02-132406.png | 602x778 | 286 | / | LOW-RES for hero/banner use |
| FLYER (screenshot) | Screenshot-2026-11-02-132418.png | 604x778 | 297 | / | LOW-RES for hero/banner use |
| FLYER (screenshot) | Title.png | 940x530 | 467 | / | LOW-RES for hero/banner use |
| Logo / badge | Arroyo-Vista-7_7_19_v1-1-1-.png | 171x175 | 2 | /, /about-us-1, /behavioral-health-services, /dental, /ecm, /family-medicine, /forms, /payment-options, /pediatrics, /prenatal-care, /records-request, /specialty-services, /womens-health | VERY LOW-RES |
| Logo / badge | Arroyo-Vista-7_7_19_v1-2-.png | 674x175 | 9 | /patient-portal |  |
| Logo / badge | Arroyo-Vista-7_7_19_v1.png | 674x175 | 13 | (header/footer/other) |  |
| Logo / badge | Arroyo-Vista-Logo_JPG.jpg | 137x136 | 20 | /locations | VERY LOW-RES |
| Logo / badge | JC-Logo-Final2008.jpg | 1186x205 | 24 | /the-joint-commission |  |
| Logo / badge | PCMH.png | 2400x2401 | 113 | /the-joint-commission |  |
| Logo / badge | images.jpg | 225x225 | 10 | /the-joint-commission | VERY LOW-RES |
| Logo / badge | the-joint-commission.jpg | 1240x217 | 28 | / |  |
| OWN photo | 0224-AVFHC-Taproot-004.jpg | 1000x667 | 99 | /dental | LOW-RES for hero/banner use |
| OWN photo | 0224-AVFHC-Taproot-112-1-.jpg | 2500x1667 | 359 | /about-us-1 |  |
| OWN photo | 0224-AVFHC-Taproot-112-2-.jpg | 2500x1667 | 359 | /our-services |  |
| OWN photo | 0224-AVFHC-Taproot-112.jpg | 2500x1667 | 359 | /optometry |  |
| OWN photo | 0224-AVFHC-Taproot-164.jpg | 2500x1667 | 405 | /prenatal-care |  |
| OWN photo | 04_2017_Arroyo_Clinic_001.jpg | 1500x2248 | 496 | /imaging-service |  |
| OWN photo | 04_2017_Arroyo_Clinic_017.jpg | 2497x1393 | 397 | /dental |  |
| OWN photo | HP2.jpg | 278x208 | 20 | /locations | LOW-RES for hero/banner use; VERY LOW-RES |
| OWN photo | LH2-.jpg | 647x531 | 68 | /locations | LOW-RES for hero/banner use |
| OWN photo | MOBILE-CLININC-.jpg | 1920x1080 | 123 | /locations |  |
| OWN photo | esh2-jpg.jpg | 584x315 | 35 | /locations | LOW-RES for hero/banner use; VERY LOW-RES |
| OWN photo | esv2-.jpg | 640x481 | 55 | /locations | LOW-RES for hero/banner use |
| OWN photo | lorrainecolorlong4.png | 1641x909 | 790 | /about-us-1 |  |
| Stock (Shutterstock, licensed) | 001--shutterstock_665241169---Homepage-1-.jpg | 1920x1275 | 340 | / |  |
| Stock (Shutterstock, licensed) | 003-shutterstock_735156682-behavioral-health.jpg | 1920x1080 | 182 | /behavioral-health-services |  |
| Stock (Shutterstock, licensed) | 2-shutterstock_1374776483-1-.jpg | 2500x1667 | 203 | /podiatry-care |  |
| Stock (Shutterstock, licensed) | 2-shutterstock_2262322107.jpg | 1800x1177 | 194 | /about-us-1, /behavioral-health-services |  |
| Stock (Shutterstock, licensed) | 2-shutterstock_2427795145-1-.jpg | 2500x1491 | 226 | /careers |  |
| Stock (Shutterstock, licensed) | Shutterstock_2323051735.png | 2500x1663 | 3133 | /records-request | heavy file |
| Stock (Shutterstock, licensed) | shutterstock_107859338.jpg | 1500x1001 | 136 | /about-us-1, /our-services |  |
| Stock (Shutterstock, licensed) | shutterstock_1374776483-1-.jpg | 1000x667 | 46 | /about-us-1, /our-services | LOW-RES for hero/banner use |
| Stock (Shutterstock, licensed) | shutterstock_1726021492.jpg | 1800x951 | 152 | /specialty-services |  |
| Stock (Shutterstock, licensed) | shutterstock_1898297899-1-.jpg | 2000x1133 | 133 | /payment-options |  |
| Stock (Shutterstock, licensed) | shutterstock_1960911625-1-.jpg | 2500x1666 | 228 | /contact-us |  |
| Stock (Shutterstock, licensed) | shutterstock_2020121936.jpg | 1500x1016 | 121 | /prenatal-care |  |
| Stock (Shutterstock, licensed) | shutterstock_2119868795-1-.jpg | 2500x1037 | 148 | /privacy-practice |  |
| Stock (Shutterstock, licensed) | shutterstock_2137351583-1-.jpg | 2500x1668 | 126 | /contact-us |  |
| Stock (Shutterstock, licensed) | shutterstock_2149947765.jpg | 1000x1605 | 118 | /about-us-1 | LOW-RES for hero/banner use |
| Stock (Shutterstock, licensed) | shutterstock_2164426015.jpg | 1800x942 | 126 | /patient-portal |  |
| Stock (Shutterstock, licensed) | shutterstock_2186931107-1-.jpg | 2500x4093 | 670 | /forms |  |
| Stock (Shutterstock, licensed) | shutterstock_2197738035-1-.jpg | 2000x1298 | 231 | /family-medicine |  |
| Stock (Shutterstock, licensed) | shutterstock_2227169845-1-.jpg | 2500x1667 | 332 | /family-medicine |  |
| Stock (Shutterstock, licensed) | shutterstock_2241298103-1-.jpg | 2000x1333 | 292 | /about-us-1, /our-services |  |
| Stock (Shutterstock, licensed) | shutterstock_2262322107.jpg | 1800x1177 | 194 | /our-services |  |
| Stock (Shutterstock, licensed) | shutterstock_2263208865-1-.jpg | 1800x949 | 172 | /ecm |  |
| Stock (Shutterstock, licensed) | shutterstock_2263208865.jpg | 1500x791 | 129 | /about-us-1, /our-services |  |
| Stock (Shutterstock, licensed) | shutterstock_2271632039.jpg | 1800x724 | 48 | /ecm |  |
| Stock (Shutterstock, licensed) | shutterstock_2284551137-1-.jpg | 2500x1531 | 416 | /careers |  |
| Stock (Shutterstock, licensed) | shutterstock_2310717197-1-.jpg | 2000x1334 | 227 | /pediatrics |  |
| Stock (Shutterstock, licensed) | shutterstock_2323157019-1-.jpg | 2000x1333 | 188 | /womens-health |  |
| Stock (Shutterstock, licensed) | shutterstock_2330146787-1-.jpg | 2000x1380 | 248 | /behavioral-health-services |  |
| Stock (Shutterstock, licensed) | shutterstock_2332675663-1-.jpg | 2500x937 | 215 | /the-joint-commission |  |
| Stock (Shutterstock, licensed) | shutterstock_2348274605-1-.jpg | 2500x1666 | 485 | /faq |  |
| Stock (Shutterstock, licensed) | shutterstock_2375820247-1-.jpg | 2000x1242 | 112 | /about-us-1, /our-services |  |
| Stock (Shutterstock, licensed) | shutterstock_2383722743-1-.jpg | 2000x1334 | 150 | /about-us-1 |  |
| Stock (Shutterstock, licensed) | shutterstock_2427795145-1-.jpg | 2500x1491 | 226 | /our-services |  |
| Stock (Shutterstock, licensed) | shutterstock_2428640813-1-.jpg | 2000x1333 | 304 | /womens-health |  |
| Stock (Shutterstock, licensed) | shutterstock_2447193093-1-.jpg | 2500x1517 | 301 | /locations |  |
| Stock (Shutterstock, licensed) | shutterstock_2449515189-1-.jpg | 2500x674 | 240 | /our-services |  |
| Stock (Shutterstock, licensed) | shutterstock_2449515189-1-1-.webp | 1500x404 | 54 | /about-us-1 |  |
| Stock (Shutterstock, licensed) | shutterstock_2449935675-1-.jpg | 2500x1406 | 183 | /payment-options |  |
| Stock (Shutterstock, licensed) | shutterstock_2466628083-1-.jpg | 2500x1668 | 237 | /pediatrics |  |
| Stock (Shutterstock, licensed) | shutterstock_2469643607-1-.jpg | 2000x1385 | 188 | /careers |  |
| Stock (Shutterstock, licensed) | shutterstock_2471499395-1-.jpg | 2000x1333 | 193 | /optometry |  |
| Stock (Shutterstock, licensed) | shutterstock_2472679181-1-.jpg | 2000x1335 | 146 | /pediatrics |  |
| Stock (Shutterstock, licensed) | shutterstock_2476573373-1-.jpg | 2500x1574 | 195 | /womens-health |  |
| Stock (Shutterstock, licensed) | shutterstock_2478171963-1-.jpg | 2500x1667 | 201 | /about-us-1, /our-services |  |
| Stock (Shutterstock, licensed) | shutterstock_2479499661-1-.jpg | 2000x1261 | 175 | /dental |  |
| Stock (Shutterstock, licensed) | shutterstock_2481904799-1-.jpg | 2500x912 | 167 | /donate, /get-involved, /patient-rights, /privacy-policy |  |
| Stock (Shutterstock, licensed) | shutterstock_2485565027-1-.jpg | 2500x1667 | 162 | /our-services |  |
| Stock (Shutterstock, licensed) | shutterstock_2489273105-ai.jpg | 2500x1153 | 235 | /patient-portal |  |
| Stock (Shutterstock, licensed) | shutterstock_2503742791-1-.jpg | 2500x1663 | 236 | /podiatry-care |  |
| Stock (Shutterstock, licensed) | shutterstock_2505121917-1-.jpg | 2000x800 | 110 | /specialty-services |  |
| Stock (Shutterstock, licensed) | shutterstock_2523738153-1-.jpg | 2500x1250 | 206 | /dental |  |
| Stock (Shutterstock, licensed) | shutterstock_2525553065-1-.jpg | 2500x1265 | 205 | /prenatal-care |  |
| Stock (Shutterstock, licensed) | shutterstock_71731051.jpg | 1800x1257 | 262 | /about-us-1, /family-medicine, /our-services |  |
| Stock (Unsplash) | unsplash-image--OpWKFHA_yQ.jpg | 2500x2500 | 440 | /optometry |  |
| Stock (Unsplash) | unsplash-image-IicyiaPYGGI.jpg | 2500x1656 | 417 | /about-us-1, /careers, /contact-us, /dental, /ecm, /family-medicine, /get-involved, /imaging-service, /payment-options, /pediatrics, /podiatry-care, /prenatal-care, /specialty-services |  |
| Stock (Unsplash) | unsplash-image-J7pWvj-Tqmo.jpg | 2500x2500 | 912 | /optometry |  |
| Stock (Unsplash) | unsplash-image-L8tWZT4CcVQ.jpg | 2500x1667 | 332 | /contact-us |  |
| Stock (Unsplash) | unsplash-image-T-iifFLk3KU.jpg | 2500x1667 | 737 | /imaging-service |  |
| Stock (Unsplash) | unsplash-image-hl6uG9cHW5A.jpg | 1667x2500 | 404 | /contact-us |  |
| Stock (Unsplash) | unsplash-image-oGJQt3-X_FY.jpg | 2500x2279 | 763 | /pediatrics |  |
| Stock (Unsplash) | unsplash-image-urUdKCxsTUI.jpg | 2500x1667 | 160 | /our-services |  |
| Unclear - please confirm | 007-iStock-696315498-prenatal-care.jpg | 1000x664 | 114 | /prenatal-care | LOW-RES for hero/banner use |
| Unclear - please confirm | 008-iStock-916855788-specialty-01-2-.jpg | 1000x675 | 90 | /imaging-service | LOW-RES for hero/banner use |
| Unclear - please confirm | Arroyo-Vista-2-.webp | 1000x750 | 122 | / | LOW-RES for hero/banner use |
| Unclear - please confirm | ECM-Combined-Flyer_page-0001.jpg | 1275x1650 | 275 | /get-involved |  |
| Unclear - please confirm | FTCA-Badge_web-version.jpg | 900x750 | 99 | /our-services | LOW-RES for hero/banner use |
| Unclear - please confirm | Health-Observances-Templates-6-.jpg | 940x788 | 104 | /dental | LOW-RES for hero/banner use |
| Unclear - please confirm | IMG_6183.jfif | 1500x2000 | 439 | /get-involved |  |
| Unclear - please confirm | Medi-Cal-Rdetermination-flyer-English_Spanish_page-0001.jpg | 1275x1650 | 191 | /payment-options |  |
| Unclear - please confirm | PATIENT-PORTAL-POSTER_page-0001.jpg | 1650x2550 | 564 | /get-involved |  |
| Unclear - please confirm | PATIENT-RIGHTS--English-Version_page-0001.jpg | 1275x2100 | 426 | /patient-rights |  |
| Unclear - please confirm | Teresa-Hoang-Mammo.jpeg | 2500x1875 | 394 | /imaging-service |  |
| Unclear - please confirm | Untitled-design.jpg | 545x409 | 48 | / | LOW-RES for hero/banner use; VERY LOW-RES |
| Unclear - please confirm | covered-california.png | 800x1020 | 78 | /payment-options | LOW-RES for hero/banner use |
| Unclear - please confirm | green1.png | 391x391 | 143 | /donate | LOW-RES for hero/banner use; VERY LOW-RES |
| Unclear - please confirm | image-asset-3-.jpeg | 1000x667 | 70 | /about-us-1, /our-services, /payment-options | LOW-RES for hero/banner use |
| Unclear - please confirm | image-asset-4-.jpeg | 2121x1414 | 327 | /careers |  |
| Unclear - please confirm | image-asset-5-.jpeg | 1000x667 | 109 | /careers | LOW-RES for hero/banner use |
| Unclear - please confirm | image-asset-7-.jpeg | 2123x1413 | 180 | /about-us-1 |  |
| Unclear - please confirm | image-asset-8-.jpeg | 2121x1414 | 253 | /about-us-1, /our-services, /womens-health |  |
| Unclear - please confirm | medical-dec-eng_page-0001-1-.jpg | 1275x1650 | 245 | /payment-options |  |
| Unclear - please confirm | patient-portal-icon4.jpg | 806x294 | 19 | /patient-portal | LOW-RES for hero/banner use |
| Unclear - please confirm | thumbnail_image001.jpg | 480x640 | 65 | /get-involved | LOW-RES for hero/banner use; VERY LOW-RES |
| Unclear - please confirm | video-banner-1-.jpg | 2500x1667 | 114 | /our-services |  |

Totals: {'FLYER (screenshot)': 12, 'Logo / badge': 8, 'OWN photo': 13, 'Stock (Shutterstock, licensed)': 53, 'Stock (Unsplash)': 8, 'Unclear - please confirm': 23}

## 5. PDF files to migrate (downloaded to `public/forms/`)
Old address pattern: `https://www.arroyovista.org/s/<file name>`. Each old address will redirect to the new location.

- 2020_AVFHCROIAuthorizationForm_Spanish-wehd.pdf
- 2020_AVFHCROIAuthorizationForm_Spanish.pdf
- 2020_AuthorizationForm_English-em7r.pdf
- 2020_AuthorizationForm_English-z3w4.pdf
- 2020_AuthorizationForm_English.pdf
- AVFHC-BLOOD-GLUCOSE-LOG-SHEET-Spanish.pdf
- AVFHC-BLOOD-GLUCOSE-LOG-SHEET.pdf
- AVFHC-BLOOD-PRESSURE-LOG-Spanish.pdf
- AVFHC-BLOOD-PRESSURE-LOG.pdf
- AVFHC-Community-Resource-Sheet_10222024doc.pdf
- AVFHC-Privacy-Notice.pdf
- AVFHC-Registration-form-English-Spanish-Updated.pdf
- AVFHC-Registration-form-Spanish.pdf
- Adult-CPE-packet-spanish.pdf
- Adult-CPE-packet-w2zc.pdf
- Adult-CPE-packet.pdf
- Adult-TB-HEP-Risk-Assesment-form-spanish.pdf
- AdvancedHealthcareDirectiveform_3-1_2.pdf
- BRIEF-tool_Finalized.pdf
- Depression-screening-Spanish.pdf
- ECMCombinedFlyer.pdf
- HIPAAPRIVACYAUTHORIZATIONFORM-v2.pdf
- HIPAAPRIVACYAUTHORIZATIONFORspanishv2.pdf
- Health-Literacy-Spanish.pdf
- Lead-screening-form-9g2p.pdf
- Lead-screening-form-Spanish.pdf
- MCHAT-Spanish.pdf
- MCHAT.pdf
- New-Patient-Packet-English.pdf
- New-Patient-Packet-Spanish.pdf
- PATIENTPORTALPOSTER.pdf
- PATIENTRIGHTS-EnglishVersion.pdf
- PHQ9-Form-July-2017-Final-Approval.pdf
- Patient-Packets-0-6months.pdf
- Patient-Packets-1-2yrs-Spanish.pdf
- Patient-Packets-1-2yrs.pdf
- Patient-Packets-12-17-Spanish.pdf
- Patient-Packets-12-17.pdf
- Patient-Packets-3-4-yrs-Spanish.pdf
- Patient-Packets-3-4-yrs.pdf
- Patient-Packets-5-8years-Spanish.pdf
- Patient-Packets-5-8years.pdf
- Patient-Packets-7-12-months-Spanish.pdf
- Patient-Packets-7-12-months.pdf
- Patient-Packets-9-11-yrs-Spanish.pdf
- Patient-Packets-9-11-yrs.pdf
- Pediatric-vaccine-screening-Spanish.pdf
- Peds-TB-HEP-Risk-Assesment-form-Spanish.pdf
- Peds-TB-form-V3-z7tp.pdf
- Peds-TB-form-V3.pdf
- ROISAMPLE2021EnglishSpanish.pdf
- Revised-Adult-Health-Assesment-Form-ENG_SPA-2024.pdf
- SCREENING-QUESTIONS-FOR-IMMUNIZATIONS.pdf
- Self-Management-Goals-Adult-spanish.pdf
- Self-Management-Goals-Adult-v1.pdf
- Social-Determinant-of-Health-Resource-sheet-Spanish.pdf
- SuddenCardiacDeath-Screening-11-17-Years-Spanish.pdf
- SuddenCardiacDeath-Screening_English-11-17-Years-w8xh.pdf
- SuddenCardiacDeath-Screening_English-11-17-Years.pdf
- VACCINE-SCREENING-QUESTIONS-ADULTS-DRAFT.pdf
- VACCINE-SCREENING-QUESTIONS-ADULTS-Spanish.pdf
