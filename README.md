# Fidura Web

Marketing website for Fidura - a modern digital payment platform for sending and receiving secure checks via QR codes.

## Tech Stack

- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS 4** - Utility-first styling
- **FormSubmit.co** - Form backend for waitlist submissions

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone git@github.com:TeamCuro/web.git
cd web

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Run production build |
| `npm run lint` | Run ESLint |
| `npm run check:dashes` | Fail on em dashes in `app/`, `components/`, `lib/` |
| `npm run check:dashes:built` | Fail on em dashes in the built HTML (`.next/server/app`) |
| `npm run check:claims` | Fail on banned or counsel-removed claims in `app/`, `components/`, `lib/` |
| `npm run check:claims:built` | Same claims check on the built HTML |
| `npm run check:claims:launch` | Built claims check that also fails while any counsel decision is Pending |

## House Style

Site copy never uses the em dash (U+2014). Use a period, comma, or colon instead, rewriting the sentence if needed. `scripts/check-em-dash.mjs` enforces this and prints `file:line:col` for every hit. It also catches encoded forms (`&mdash;`, `&#8212;`, `&#x2014;`, `\u2014`). En dashes in ranges such as "2–3 business days" are allowed.

It runs in four places:

1. **Pre-commit hook** (`.githooks/pre-commit`): checks staged files. `npm install` enables it via the `prepare` script (`git config core.hooksPath .githooks`).
2. **`prebuild`**: checks source before every `npm run build`, so a Vercel deploy fails too.
3. **`postbuild`**: checks the prerendered HTML.
4. **CI** (`.github/workflows/house-style.yml`): runs the source check and the build on every push and pull request.

### Claims (FE-130)

`scripts/check-claims.mjs` keeps unapproved claims off the site. It runs in the same four places as the em dash check and prints `file:line:col` and the rule name for every hit.

Some claims are always banned, whatever counsel decides: FDIC (and "pass-through insurance"), "bank level" or "bank-level", "KYC verified", user counts such as "10,000 users" or "trusted by thousands of families", and "certified" in any form until counsel rules on claim C01.

`compliance/claims-review.md` is the counsel packet. Its "Claims for counsel" table gives each claim a search pattern, and the Decision column drives the check. `Remove` fails the build while the pattern still matches site copy. `Reword` prints a warning until the copy is updated. `Approve` and `Pending` are not flagged.

Before launch, run `npm run build` and then `npm run check:claims:launch`. It must pass, which means counsel has decided every claim and none of the removed ones remain.

#### Claims library (FE-131)

`compliance/claims-library.md` is the one approved list of statistics. Each entry has an ID (S01, S02, ...), the exact wording, the publisher, the primary source URL, the source date, who verified it, and a status (`Approved`, `Pending counsel`, `Hold`, `Internal only`, `Retired`).

Writer flow: find the statistic in the library, check that it is `Approved`, and render it with `<Stat id="S01" />` (`components/Stat.tsx`, server component). It prints the exact wording plus a "Source: publisher, month year" link to the primary source. `lib/claimsLibrary.ts` reads the library at build time, so the build fails if the ID is missing or the entry is not `Approved`. To add or change a statistic, edit the library table, not the page.

The rule: `scripts/check-claims.mjs` validates the library on every run and fails on any "unsourced statistic", meaning stat-shaped text (a percent, "N times more", a dollar amount in millions or billions) typed straight into `app/`, `components/` or `lib/`. Stat-shaped means: percents (`50%`, `50 percent`, `50 per cent`), multiples (`16 times more`, `16x more`, `16-fold`, `sixteen times more`), ratios (`1 in 4`), and money in millions or billions (`$688 million`, `$7.7bn`, `688 million dollars`, `$688,000,000`). Numbers spelled out beyond the words the patterns list are not detected, so review copy by eye too. CSS files are skipped. `--built` also removes every rendered `Approved` wording from each page and requires its source URL on the same page. It also scans `content`, `alt`, `aria-label` and `title` attribute values. Use `--library <path>` to check another file.

"Not statistics": numbers that look like statistics but are not (Fidura's own prices, UI mock-ups) go in the "Not statistics" table at the bottom of the library as a case-insensitive regex. A hit is skipped when a pattern matches the text around it. Never list a third-party figure there.

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Home page (landing)
│   ├── globals.css         # Global styles + Fidura marketing design system
│   ├── caregivers/         # For Caregivers & Fiduciaries
│   ├── seniors/            # For Seniors
│   ├── compare/            # Compare vs. alternatives
│   ├── partners/           # Partner program + referral form/modal
│   ├── contact/            # Contact page
│   ├── pricing/            # Fees page
│   ├── privacy/page.tsx    # Privacy Policy
│   └── terms/page.tsx      # Terms of Service
│
├── components/
│   ├── Header.tsx          # Navigation header (desktop + mobile)
│   ├── Footer.tsx          # Footer
│   ├── ContactForm.tsx     # /contact lead form
│   ├── PartnerForm.tsx     # /partners referral form (inline + modal)
│   ├── PartnerModal.tsx    # /partners referral modal
│   └── PartnerNav.tsx      # Header + modal wiring for /partners
│
├── lib/
│   └── formsubmit.ts       # Shared FormSubmit.co integration used by every lead form
│
├── assets/                 # Design assets
├── compliance/             # Legal documents
└── roadmap/                # Product planning
```

## Form Submissions

Every lead form on the site (waitlist, contact, partner) shares the same [FormSubmit.co](https://formsubmit.co) integration in `lib/formsubmit.ts`. It POSTs form-encoded data to `https://formsubmit.co/ajax/1882ef500fdb4cae148944414f5c9e15`, the activated FormSubmit alias for info@fidurapay.com.

**How it works:**
1. The form POSTs to `https://formsubmit.co/ajax/<endpoint>` via `fetch`
2. FormSubmit emails the submission to the configured address
3. A hidden honeypot input is included on every form. Bots that auto-fill forms will populate it, and the form skips submission client-side
4. On first use, FormSubmit sends an activation email to confirm the endpoint

**Pending setup:** Confirm the one-time activation email for the configured FormSubmit endpoint before live submissions are delivered.

## Features

- Seven-page marketing site (Home, Caregivers, Seniors, Compare, Partners, Contact, Fees) built around the Fidura design system
- Contact and partner referral forms with client-side validation and shared FormSubmit.co integration
- Privacy Policy and Terms of Service pages
- Tailwind CSS custom color theme

## License

Proprietary - Curo Co LLC
