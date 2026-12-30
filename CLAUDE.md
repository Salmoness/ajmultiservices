# CLAUDE.md: AJ Painting Services website

Read this file and `MEMORY.md` before starting any work in this repo.

- **CLAUDE.md** (this file) holds the rules that do not change from task to task. Follow them every time.
- **MEMORY.md** holds what matters right now: the current task or feature, decisions made, open questions,
  and anything near-future work must take into account. See "How to use MEMORY.md" below.

## Non-negotiable rules

1. **Saymon approves the direction before any code changes.** For any visual or functional change, first
   describe or preview what you plan to do and wait for Saymon's OK. Only then edit code.
2. **Design quality bar.** Every component is crafted intentionally and follows excellent stylistic
   practices. No generic or throwaway UI.
3. **Use AJ's confirmed business details, and nothing else.**
   - Email: `ajmultiservicesllc@gmail.com` (never the old `quotes@ajmultiservices.com`)
   - Phone: `(407) 881-5267` (never the `(407) 555-0123` placeholder)
   - Website: `ajmultiservicesllc.com`
   - Owner: Alejandro Martinez
   These live in `ajmultiservices/src/site.ts`. Change them there, not inline.
4. **Stay on the AJ Painting brand kit.** Colors are defined in `ajmultiservices/src/index.css` (`@theme`):
   Deep Gray `#15181E`, AJ Blue `#0C428D`, Yellow `#FFC72C`, White. Font is Montserrat. The full kit
   (logos, pattern, guidelines PDF) is in the client folder's `brand\`.
5. **Never put secrets in the repo or in these files.** `backend/.env` is git-ignored and holds passwords
   and keys; do not read it. Document new settings in `backend/.env.example` with empty values.

## Repo layout

- `ajmultiservices/`: front end (Vite 6, React 19, Tailwind 4). Text and contact details in `src/site.ts`,
  home page sections in `src/Home.tsx`. Details in `ajmultiservices/README.md`.
- `backend/`: Express 5 + MongoDB server. Serves the built site and the API (`/api/quotes`, reviews, `/admin`).
- Run npm and git from this `website\` folder (or its subfolders), not from the client folder above it.

## How to use MEMORY.md

MEMORY.md is a living file. Keep it short and current, so that reading it puts the most relevant
information at the front of your mind.

- **Read it at the start of every session**, before planning or editing.
- **Update it as you work**, not only at the end: when a decision is made, a task starts or finishes,
  something is learned the hard way, or a question is opened or answered.
- **Delete what is no longer relevant.** A finished task, a resolved question, a superseded decision: remove
  it. Git history keeps the old versions, so there is no need to archive in the file.
- **Keep what near-future work needs**, even after the task that produced it is done. Examples: a decision
  that constrains the next feature, a known bug or workaround, a pending approval, a deploy blocker.
- **Rules that should hold for every task do not go in MEMORY.md.** Propose adding them here instead, and
  only once Saymon has stated or approved the rule.
- **Date entries** (YYYY-MM-DD) so stale items are easy to spot.
- Use the sections already in the file: Current focus, Decisions, Open questions, Keep in mind.
