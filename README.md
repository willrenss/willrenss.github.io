# William Lourensius – Portfolio

Developer portfolio built from the Figma design (English + Indonesian, light + dark).

**Stack:** Vite, React 18, TypeScript, React Router, plain CSS with tokens taken from the Figma variables (`src/styles/tokens.css`). Deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Run

```bash
npm install
npm run dev
```

## Build

```bash
npm run build          # served from "/"
BASE=/portfolio/ npm run build   # served from a sub-path, e.g. a GitHub Pages project site
```

The build also copies `index.html` to `404.html` so deep links such as `/projects/seaseek` work on GitHub Pages.

## Structure

- `src/data/projects.ts` – every project (wheel order, texts in EN/ID, stack, highlights, screens)
- `src/data/content.ts` – experience, education, activities, skills, contact links
- `src/i18n.tsx` – UI strings in EN/ID and the language toggle state
- `src/sections/` – home page sections; `Work.tsx` holds the project wheel
- `src/pages/ProjectPage.tsx` – the project viewer at `/projects/:slug`
- `public/assets/` – images and icons exported from Figma

## Add a project

1. Put the logo and screenshots in `public/assets/projects/`.
2. Add an entry to `projects` in `src/data/projects.ts`. Its position in the array is its position on the wheel.
3. Use `device: 'browser'` for web screenshots, `'phone'` for phone screens, or `'none'` for no screens.

## Notes

- Lectio and Nowi screens are not published yet: their sample screens contain third-party photos and posters. Add neutral screenshots to their `slides` (`src` field) to show them.
- Office projects (Digital Insight, Cost Base Unit, CKB Logistics) show recreated screens with dummy data.
- Translations use a small built-in context instead of react-i18next, and the wheel uses a hand-written spring instead of Framer Motion, to keep the bundle small.
