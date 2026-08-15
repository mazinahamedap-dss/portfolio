# Mazin Ahamed A P — Portfolio

A minimal, black-themed personal portfolio built with React + Vite. All content is sourced
directly from the provided CV (`src/data/content.js`).

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  data/content.js     Single source of truth for all portfolio content
  components/          One component per section (Hero, About, Skills, Experience, ...)
  App.jsx              Composes the page from components
  index.css            Global black-theme styles (design system, layout, responsiveness)
```

## Editing content

Update `src/data/content.js` — every section reads from it, so there's nothing else to touch
to change text, add an entry, or reorder items.
# portfolio
