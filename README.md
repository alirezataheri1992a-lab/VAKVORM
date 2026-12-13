# Nederdam Bouw — Bouw & Interieur

Public website for Nederdam Bouw, a premium construction & interior company in Utrecht.
One professional partner for complete bouw-, renovatie- and maatwerk interieur projects.

## Stack

- **Next.js (App Router) + TypeScript**, server components, static pages
- The pages are generated from the design mock in `design/mock` by `node scripts/port-mock.mjs`
  (HTML to JSX, shared header and footer, the mock's CSS and scripts). Edit the mock, then re-run the port.
- Hand-written: `src/app/werkgebied/*`, `src/app/not-found.tsx`, `src/app/api/aanvraag` (form endpoint, Resend)
- Font: Hanken Grotesk from Google Fonts
- The site is `noindex` while it shows demo content: `SITE_INDEXABLE` in `src/lib/site.ts` and `next.config.mjs`

Brand identity and rules: **[`/docs/brand-identity.md`](docs/brand-identity.md)**.
Strategy & architecture: **[`/DISCOVERY.md`](DISCOVERY.md)**.

## Run it locally

Requires **Node 20 or newer** (`node -v` to check; install from [nodejs.org](https://nodejs.org)
if missing) and git. No `.env` file is needed to view the site — without one it runs on the
local seed content and still builds.

**Windows (PowerShell)** — run each line separately. Do not clone into `C:\Windows\System32`;
start from a folder you own:

```powershell
cd $HOME\Desktop
git clone https://github.com/alirezataheri1992a-lab/VAKVORM.git
cd VAKVORM
git checkout claude/vakvorm-discovery-architecture-rbcju2
npm install
npm run dev
```

**macOS / Linux**

```bash
cd ~/Desktop
git clone https://github.com/alirezataheri1992a-lab/VAKVORM.git
cd VAKVORM
git checkout claude/vakvorm-discovery-architecture-rbcju2
npm install
npm run dev
```

Wait for `✓ Ready`, then open **http://localhost:3000** (plain `http`, not `https`). The
terminal has to stay open — closing it or pressing Ctrl+C stops the server. If port 3000 is
taken, Next picks 3001 and prints the actual port.

Already have a clone? `git pull origin claude/vakvorm-discovery-architecture-rbcju2 && npm install && npm run dev`.

## Scripts

```bash
npm run dev        # dev server, hot reload, http://localhost:3000
npm run build      # production build
npm start          # serve the production build
npm run typecheck  # tsc --noEmit
npm run lint       # next lint
```

In `npm run dev` the guided project intake at `/start-uw-project` runs through to its final
screen and logs the submission to the terminal instead of emailing it — no mail provider
needed to click through the whole journey.

## Deploy

Putting the site on a real URL, and the branch-per-preview workflow that goes with it:
[`/docs/deploy.md`](docs/deploy.md).

## Content

The site shows the mock's demo projects, AI photos and labelled example texts (owner's decision,
2026-12-13). Every demo item is listed in [`/docs/content-status.md`](docs/content-status.md) and
is replaced as real content arrives.

## Environment

Copy `.env.example` → `.env.local`. RESEND_API_KEY, INQUIRY_FROM and INQUIRY_TO make the intake and
contact form send email; without them the forms show the phone number and email instead. Set the same variables in Vercel.

## Project structure

```
design/mock/      the design mock (source of the pages), with its own build and Vercel preview
scripts/port-mock.mjs   mock -> Next.js port
src/
  app/            routes (generated pages, werkgebied, 404, api/aanvraag, sitemap, robots)
  components/site Shell, Header, MobileMenu, Footer, ActionBar (generated), PageParts
  lib/            site settings, areas (werkgebied), routes
  styles/         site.css, pages.css (generated from the mock)
public/           img, vid, js (generated), brand (supplied logo files)
sanity/           content studio, not connected to the pages at the moment
```
