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
The home page uses AJ's real job photos, listed in `src/site.ts` (services, small jobs, process, project stories) by file name.
1. Put the original photo in `photos-original/`, named for what it shows (for example `kitchen-finished.jpg`).
2. Run `npm run images`. It writes `public/img/<name>-480.webp`, `-960.webp` and `public/work/<name>.webp` (enlarged view).
3. Use the name in `src/site.ts`, with a plain description as the alt text (never a photo number).

The hero background is `garage-doors` (also a `-1600.webp` version) and the quote background is `storefront-night`,
which has the store signs blurred.

## Backend settings (`backend/.env`)
See `backend/.env.example`. `ADMIN_PASSWORD` is required for `/admin`. Quote emails need `GMAIL_USER` and a
Gmail app password in `GMAIL_APP_PASSWORD`; without them, requests are still saved and listed on `/admin`.
