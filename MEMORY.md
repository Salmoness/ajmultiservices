# MEMORY.md: what matters right now

Living file. Rules for using it are in `CLAUDE.md`. Delete items once they stop mattering.
Last updated: 2026-12-23

## Current focus

- **New home page with AJ's real photos** (2026-12-22). Saymon approved the layout through the mock-up
  "AJ homepage photo plan" https://claude.ai/artifact/AbYq83LVXCoJxBLi84aTsT (rounds 1-4, incl. phone and tablet).
  Built into the code (Home.tsx, Services.tsx, Stories.tsx, Img.tsx, home.css, site.ts) and put on the Vercel
  preview https://aj-painting-preview.vercel.app . Not committed yet; waiting on Saymon's review of the preview.
  - Section order: hero, trust band + service area, services (switch on phones/tablets), small jobs, how we work,
    project stories (prep to finish), quote. Nav follows that order.
  - Breakpoints: menu sheet and services switch at 1080px and below; phone redesigns at 699px and below.
  - Wide screens (2026-12-23, Saymon chose "edge photos + wider column"): above 1440px the column grows to 1440px
    (`--wrapmax` in home.css) and the hero kitchen photo, small-jobs photo row (adds a wide-only door-prep photo)
    and How-we-work crew photo reach halfway into the side margin (Saymon, 2026-12-23). At 1440px and below the layout is unchanged.

## Decisions

- 2026-10-09: Revamp built on branch `website-revamp` (commits 1862b38, 050493c). Brand kit look,
  pre-rendered home page, working quote form (saved to Mongo, emailed via Gmail), password-protected
  `/admin`. Mobile Lighthouse went from 72 to 99. Not merged into `main`, not deployed.
- Reviews section stays hidden until real, approved reviews exist (fake sample reviews were removed).

## Open questions

- Is AJ licensed and insured? The site must not claim it until Saymon confirms.
- Hosting: Saymon's Hostinger plan is "Unlimited web hosting", which may not run Node.js apps
  (Business/Cloud do). Not yet checked in hPanel.
- Instagram: AJ has no account yet, so no Instagram link on the site.

## Keep in mind

- **Push not approved.** `website-revamp` exists only on Saymon's computer; `origin/main` (GitHub
  Salmoness/ajmultiservices) is still the old site. Do not push or merge without Saymon's OK.
- Uncommitted: Windows path fix in `ajmultiservices/scripts/prerender.mjs` (pathToFileURL), waiting on
  Saymon's OK to commit. Also an untracked `package-lock.json` at this folder's root.
- Photo numbers (IMG_xxxx) must never appear in visitor-facing text or alt text.
- The storefront photo has the jewelry store's signs blurred; keep it that way unless the store agrees.
- Before launch: Gmail app password set on the live server for quote emails, and `npm audit` fixes
  (one critical in `backend`).
- Tailwind v4 syntax: use `text-(--var)` for CSS variables; `text-[--var]` compiles to invalid CSS.
