# Fidura claims review packet (FE-130)

For: counsel. Owner: PM. Prepared 2026-11-29 against the site as of commit `e21f0e0`.

Counsel: please fill in the **Decision** column for every row with one of `Approve`, `Reword`, or `Remove`. For `Reword`, put the wording you will accept in **Counsel wording**. Leave the other columns as they are. Every row needs a decision before launch.

PM: the proposed safer wording below is a draft built from the FE-130 brief. Check it against Billy's notes before sending.

## How decisions reach the site

- `scripts/check-claims.mjs` reads the table below. It runs before and after every build, in the pre-commit hook, and in CI.
- `Remove`: the build fails while the row's search pattern still matches any site copy.
- `Reword`: the check warns while the old pattern still matches, until the copy is updated.
- `npm run check:claims:launch` also fails while any row is still `Pending`. Run it before launch.
- Search patterns are case-insensitive regular expressions. `\|` separates alternatives.

## Claims for counsel

| ID | Claim | Page(s) | Current site copy | Proposed safer wording | Search pattern | Decision | Counsel wording | Tickets to update |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C01 | "Certified": H1 and title ("The trust of a certified check"), "funds-certified", the CERTIFIED stamp on the /partners check, "certified digital-check platform" | / (H1, title, OG alt), /caregivers, /compare, /partners (stamp, intro) | Removed in FE-128. Interim wording now live (FE-130): "money set aside first", and the /partners stamp reads MONEY SET ASIDE | "The money is set aside before the check is sent." Do not use "certified" in any form. | `certif` | Pending | | Epics 05-07 hero and proof rewrites (PM to link); FE-128 vocabulary |
| C02 | Privacy line: "never appears on the check" | / (step 1, delivery section), /seniors (x3), /pricing, /compare (cashier's check table), /partners, site meta description | "Your account number never appears on the check." | "Your bank account number is not printed on the check." | `never appears on the check` | Pending | | FE-128 privacy line (`lib/messaging.ts` `PRIVACY_LINE`), positioning line |
| C03 | Not-a-bank / Stripe line | Every page with the trust row (/, /caregivers, /seniors, /compare, /pricing, /partners); /terms short version | Live: "Payments processed by Stripe". Hidden behind a flag: "Fidura is not a bank. Payments are processed by Stripe and held with its partner financial institutions." /terms: "Fidura is not a bank. Payments are handled by our payment processors." | "Fidura is a technology company, not a bank. Payment services are provided by Stripe, Inc." Drop "held with its partner financial institutions", which invites FDIC questions. | `not a bank\|processed by Stripe\|handled by our payment processors` | Pending | | FE-116 disclosure line (`lib/flags.ts` `notABankDisclosure`) |
| C04 | "A stolen check can't simply be cashed" | /seniors (benefits, meta description), /compare (cashier's check table) | "Every check is tied to a verified identity, so a stolen check can't simply be cashed by someone else." Meta: "now much harder to cash if stolen". /compare: "QR-backed, so a stolen check can't simply be cashed" | "Each check carries a QR code and is tied to a verified sender, which makes a stolen check harder to misuse." | `can.{1,7}t simply be cashed\|harder to cash if stolen` | Pending | | Epics 05-07 /seniors and /compare rewrites (PM to link) |
| C05 | "Real time" tracking | / (how it works, step 3) | "Track it in real time and keep an audit-ready record automatically." | "Track its status in your account and keep a record of every payment." | `real time\|real-time` | Pending | | Epics 05-07 home rewrite (PM to link) |
| C06 | "Recourse" | /caregivers (proof card), /compare (Venmo and Zelle table, summary band) | "That is a level of proof and recourse neither paper checks nor payment apps were built to provide." /compare: "Little recourse", "no verification and no recourse" | Drop "recourse". "Every payment has a record you can show if questions come up later." | `recourse` | Pending | | Epics 05-07 /caregivers and /compare rewrites (PM to link) |
| C07 | IRS acceptance | /caregivers (objection block) | "It has to be safe, and it has to be legitimate enough for a trust, an attorney, and the IRS." | "It has to be safe, and the record has to be clear enough to show a trustee, an attorney, or a tax preparer." | `the IRS` | Pending | | Epics 05-07 /caregivers rewrite (PM to link) |
| C08 | CPA outcome: "a fraction of the time" | / (testimonial), /caregivers (testimonial), /partners (CPA benefit) | Quote: "carries the record I need, so the review takes a fraction of the time." /partners: "Every payment arrives audit-ready, so the annual accounting takes a fraction of the time." | Quotes: "carries the record I need, all in one place." /partners: "Every payment comes with a record, so the annual accounting starts from one place." Quotes must be real and attributable before launch. | `fraction of the time` | Pending | | Epics 05-07 testimonial and /partners rewrites (PM to link) |
| C09 | Competitor claims: cashier's checks and money orders | /compare (first table), page title and description | "A trip and a fee every time"; "Account and routing numbers printed in the open"; "No way to verify who's really sending or receiving"; "Vulnerable to mail theft and loss" | State only what is true of most products and can be sourced. Note: a cashier's check or money order does not print the buyer's account number, so the "printed in the open" row likely needs to go. | `printed in the open\|A trip and a fee every time\|No way to verify who` | Pending | | Epics 05-07 /compare rewrite (PM to link) |
| C10 | Competitor claims: Venmo and Zelle | /compare (second table) | "No co-signing or role-based approvals"; "No identity check of the other party"; "They tell you to only send to people you already trust"; "Little recourse" | Keep factual, dated, and sourced to each provider's public help pages ("As of [date], Zelle advises paying only people you know and trust"). Drop "Little recourse" (see C06). | `No identity check of the other party\|only send to people you already trust\|No co-signing` | Pending | | Epics 05-07 /compare rewrite (PM to link) |
| C11 | Competitor claims: True Link | /compare (third table and intro) | "A prepaid card, built around card spending"; "Not designed for it" (bill-pay, rent, reimbursement); "Not offered" (printable check) | Describe True Link from its own public materials and date the comparison. Replace "Not designed for it" with a sourced statement or drop the row. | `Not designed for it\|built around card spending` | Pending | | Epics 05-07 /compare rewrite (PM to link) |
| C12 | Competitor summary band | /compare (navy band) | "Paper checks and money orders mean fraud, delays, and exposed account numbers. Payment apps offer no verification and no recourse. Fidura is the only one built to move the money itself, verified and controlled." | "Fidura adds approvals, a verified sender, and a record of every payment to the check you already know." Drop "the only one". | `only one built\|offer no verification` | Pending | | Epics 05-07 /compare rewrite (PM to link) |
| C13 | "Always free" | /pricing (fees at a glance, FAQ, FAQ structured data) | "Bank-funded checks and standard bank deposits are always free." FAQ: "The standard bank deposit is always free." | "Bank-funded checks and standard bank deposits are free today. We will tell you before any fee changes." | `always free` | Pending | | Epics 05-07 /pricing rewrite (PM to link) |
| C14 | "CuroPay Wallet payout" row, now "Fidura Wallet" (licensing and FDIC questions) | /pricing (fee table, "Coming later" group) | "Fidura Wallet. Recipient keeps funds in a Fidura Wallet. $0, Free for both." | Remove the row until licensing is settled. If kept, no wording about holding, storing, or insuring funds. | `Fidura Wallet\|CuroPay Wallet` | Pending | | Epics 05-07 /pricing rewrite (PM to link) |
| C15 | SSA figure | Not on the site today | None. Billy's notes held two versions of the figure until he checked SSA directly. | Use library entry S01 in compliance/claims-library.md (exact wording, SSA source link, source date). Billy checked SSA directly; the older version is retired (R01). | `Social Security Administration\|\bSSA\b` | Pending | | Any Epics 05-07 ticket that cites the figure (PM to link) |

## Never on the site (not for counsel)

These stay off every page, including metadata, alt text, and structured data. The checker blocks them outright.

| Term | Why |
| --- | --- |
| FDIC, FDIC-insured, "pass-through insurance" | Fidura is not a bank and holds no deposits. |
| "bank level", "bank-level" (security, encryption) | Unsupported comparison. |
| "KYC verified", "KYC-verified" | Regulatory term used as a marketing badge. Plain "identity verified" is fine. |
| User counts ("10,000 users", "trusted by thousands of families") | No figures to back them up before launch. |
| "certified" in any form, until counsel rules on C01 | Interim rule. Use "money set aside first". |

## Closing the loop

For each row, once counsel decides:

1. Copy the decision and any counsel wording into this table.
2. Update the site copy to match, then run `npm run build` (the claims check runs inside it).
3. Update the linked Epics 05-07 ticket with the decision and final wording, and close it out.
4. Tick the row below.

| ID | Copy updated | Ticket updated |
| --- | --- | --- |
| C01 | [ ] | [ ] |
| C02 | [ ] | [ ] |
| C03 | [ ] | [ ] |
| C04 | [ ] | [ ] |
| C05 | [ ] | [ ] |
| C06 | [ ] | [ ] |
| C07 | [ ] | [ ] |
| C08 | [ ] | [ ] |
| C09 | [ ] | [ ] |
| C10 | [ ] | [ ] |
| C11 | [ ] | [ ] |
| C12 | [ ] | [ ] |
| C13 | [ ] | [ ] |
| C14 | [ ] | [ ] |
| C15 | [ ] | [ ] |

Blocked on this packet: FE-116 (not-a-bank disclosure line), FE-128 (privacy line), and the Epics 05-07 rewrites listed above.
