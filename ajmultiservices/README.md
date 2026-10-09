# AJ Painting Services website

Vite + React 19 + Tailwind 4, styled with the AJ Painting brand kit (Deep Gray #15181E, AJ Blue #0C428D,
Yellow #FFC72C, Montserrat). The home page is pre-rendered to HTML at build time, so it shows up before any
JavaScript runs. The backend in `../backend` serves the built site and the API.

## Run locally
```bash
npm install
npm run dev          # front end on http://localhost:5173 (API calls go to the backend on :5001)
```

## Build for production
```bash
npm run build        # builds, then pre-renders the home page into dist/index.html
```
Then restart the backend with `NODE_ENV=production` (it serves `dist/`).

## Where things are
- `src/site.ts`: phone, email, service towns, services, process steps and gallery list. Most text edits happen here.
- `src/Home.tsx`: the home page sections.
- `src/QuoteForm.tsx`: the quote form (posts to `/api/quotes`).
- `src/pages/`: `/admin` (quote requests, review approval, review links) and `/review/:token`. These load only when opened.
- `scripts/prerender.mjs`: turns the home page into static HTML after the build.

## Swapping in AJ's own photos
1. Put the original photos in `photos-original/` (for example `work-1.jpg`).
2. Run `npm run images`. It writes the sizes the site needs to `public/work` and `public/img`.
3. Update the `projects` list in `src/site.ts` with the file names and titles.

The hero photo is `public/img/hero-640.webp`, `hero-1100.webp` and `hero-1600.webp`.

## Backend settings (`backend/.env`)
See `backend/.env.example`. `ADMIN_PASSWORD` is required for `/admin`. Quote emails need `GMAIL_USER` and a
Gmail app password in `GMAIL_APP_PASSWORD`; without them, requests are still saved and listed on `/admin`.
