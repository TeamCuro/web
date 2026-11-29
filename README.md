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

Every lead form on the site (waitlist, contact, partner) shares the same [FormSubmit.co](https://formsubmit.co) integration in `lib/formsubmit.ts`. It POSTs JSON to `https://formsubmit.co/ajax/0419ebb025863ab88db0f5f681c6f88f`, which emails the submission to the configured address.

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
