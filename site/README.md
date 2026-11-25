# Sample site (preview only)

This folder builds the **sample/preview** of the new Arroyo Vista website.
The real website stays on **Squarespace**. Use `docs/squarespace-build-guide.md` to recreate these pages there.

## Where the words live
- `src/data/site.js`: services, locations, events, forms, health plans (English + Spanish)
- `src/data/i18n.js`: menu, buttons, labels, and the cascade-menu feature cards
- `src/content/*.md`: long legal text and FAQs (`.en.md` English, `.es.md` Spanish)
- `src/pages/[...lang]/`: page layouts (each builds both English and Spanish)

## Preview it on your own computer (optional)
1. Install Node.js (LTS) from nodejs.org.
2. Open a terminal in this `site` folder and run `npm install`, then `npm run dev`.
3. Open the address it prints (http://localhost:4321/Arroyo-Sample/).

## Publish the preview
Run `npm run build`, then copy everything inside `dist/` into the public `Arroyo-Sample` repository.
