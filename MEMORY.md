# MEMORY.md: what matters right now

Living file. Rules for using it are in `CLAUDE.md`. Delete items once they stop mattering.
Last updated: 2026-12-31

## Current focus

- **New home page with AJ's real photos** (2026-12-22). Saymon approved the layout through the mock-up
  "AJ homepage photo plan" https://claude.ai/artifact/AbYq83LVXCoJxBLi84aTsT (rounds 1-4, incl. phone and tablet).
  Built into the code (Home.tsx, Services.tsx, Stories.tsx, Img.tsx, home.css, site.ts) and put on the Vercel
  preview https://aj-painting-preview.vercel.app . Committed and pushed to `website-revamp` on 2026-12-30;
  still waiting on Alejandro's review of the preview.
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
- Instagram: AJ has no account yet, so no Instagram link on the site.

## Keep in mind

- 2026-12-31: Moving hosting from the DigitalOcean droplet (159.203.70.100, old site, nginx + Let's Encrypt)
  to Hostinger. Hostinger now runs Node.js web apps on all web plans incl. Unlimited (help center, Dec 2026).
  Plan: deploy from GitHub on a temporary hostingersite.com address, test, then point the A records for @ and
  www at Namecheap (DNS is at Namecheap, not Hostinger) to Hostinger. Keep Namecheap's MX/SPF email-forwarding
  records. Leave the droplet running untouched until the new site is confirmed; it is the way back.
  Deploy settings are in README.md.

- 2026-12-30: `website-revamp` is pushed to GitHub (Salmoness/ajmultiservices). It is not merged into `main`,
  which is still the old site. Do not merge or deploy without Saymon's OK.
- Photo numbers (IMG_xxxx) must never appear in visitor-facing text or alt text.
- The storefront photo has the jewelry store's signs blurred; keep it that way unless the store agrees.
- Before launch: Gmail app password set on the live server for quote emails.
- 2026-12-30: `npm audit` is clean in both folders (nodemailer 7 to 11, sharp 0.34 to 0.35, plus safe fixes).
  nodemailer 11 drops a malformed Reply-To instead of repairing it; the quote is still saved and emailed.
  Quote form tested end to end against the real database (test record deleted); the Gmail send itself was
  not tested, since it needs the app password on the server.
- Tailwind v4 syntax: use `text-(--var)` for CSS variables; `text-[--var]` compiles to invalid CSS.
