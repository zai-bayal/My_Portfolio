# Aspiring Developer Portfolio

A responsive single-page portfolio built with React, Vite, and custom CSS. It intentionally has no projects section, since you mentioned you have not built any projects yet.

## Requirements
- Node.js 18+ (recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Build for production
```bash
npm run build
npm run preview
```

## Personalize before publishing
Search the project for these placeholders and replace them:
- `Your Name` / `yourname`
- `your.email@example.com`
- `[Your City, Country]`
- `[Your Degree / Program]`
- `[Your School / University]`
- `[Start Year]`

Also update the page title and description in `index.html`.

## Customize
- Navigation and sections live in `src/main.jsx`.
- Skill cards are generated from the `skills` array near the top of `src/main.jsx`.
- Colors, spacing, and responsive styles live in `src/styles.css`.

## Deploy
After `npm run build`, publish the generated `dist` folder using a static host such as Vercel, Netlify, or GitHub Pages. For a Vite project, Vercel and Netlify can detect the defaults automatically.
