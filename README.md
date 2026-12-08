# Mindhex

A bilingual landing-page template for presenting a fictional digital product studio. The page pairs responsive layouts with English and Vietnamese copy and remembers the visitor’s language choice locally.

## Preview

![image](https://user-images.githubusercontent.com/72783924/222011304-859783c2-3a38-47b6-9427-d323f01d0fba.png)

## What’s in the template

- Hero, statistics, and service sections for websites, mobile apps, and desktop apps.
- Testimonials, client-logo artwork, calls to action, and a shared footer.
- An English/Vietnamese switch with browser-local preference storage.
- A static build using React, Tailwind CSS, and Vite; no application server is required.

All business names, figures, and testimonials are demonstration content, not claims about a real company.

## Run locally

Use Node.js 20.19+ on Node 20, or Node.js 22.12+.

```sh
npm ci
npm run dev
npm test
npm run build
```

Open the local URL printed by Vite. Use the language switch in the navigation and reload to check that the preference is remembered. The production build is written to `dist/`; `npm run preview` serves a local preview of that build.

## Customize

| File | Change here |
| --- | --- |
| [`src/App.jsx`](src/App.jsx) | Section order and page composition |
| [Translations](src/translations/index.js) | English and Vietnamese text |
| [Language context](src/contexts/LanguageContext.jsx) | Language selection and persistence |
| [Translation test](test/translations.test.js) | Matching, nonempty copy across both languages |

## Credits

Design references retained from the original project: [Mindhex Figma concept](https://www.figma.com/file/bUGIPys15E78w9bs1l4tgS/MINDHEX?node-id=310%3A485) and [JavaScript Mastery tutorial](https://youtu.be/_oO4Qi5aVZs).
