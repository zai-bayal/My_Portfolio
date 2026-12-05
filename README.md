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

## Personal information
The portfolio currently uses Bayal, John Zymon A.'s name, email, location, and education details in `src/main.jsx` and `index.html`. Update those values before publishing if they need to change.

## Customize
- Navigation and sections live in `src/main.jsx`.
- Skill cards are generated from the `skills` array near the top of `src/main.jsx`.
- Colors, spacing, and responsive styles live in `src/styles.css`.

## Deploy
After `npm run build`, publish the generated `dist` folder using a static host such as Vercel, Netlify, or GitHub Pages. For a Vite project, Vercel and Netlify can detect the defaults automatically.
