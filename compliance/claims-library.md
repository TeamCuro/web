# Fidura claims library (FE-131)

Owner: Billy. Reviewed by: counsel. Started 2026-11-29.

This is the one approved list of statistics and claims for Fidura copy. Every page quotes these facts the same way: same wording, same source link.

## For writers

1. Find the statistic in the table below. Use it only if its **Status** is `Approved`.
2. Copy the **Exact wording** as written. Do not round, reorder, or paraphrase it. If a sentence needs to change, ask Billy to add a new entry.
3. Copy the **Primary source URL** with it. Every statistic on the site links to its primary source, not to a news story about it.
4. In code, render it with `<Stat id="S01" />` (`components/Stat.tsx`). The component reads this file at build time and prints the exact wording plus the source link, so the site cannot drift from the library. The build fails if the ID is missing or not `Approved`.

A statistic typed straight into a page fails the build (`scripts/check-claims.mjs`, rule "unsourced statistic"). If a number on the site is not a statistic (a Fidura price, a UI mock), add it to "Not statistics" below.

## Status key

| Status | Meaning |
| --- | --- |
| Approved | Counsel approved. Safe to publish with the exact wording and source link. |
| Pending counsel | Source checked. Waiting on counsel. Do not publish. |
| Hold | Do not publish until counsel rules. |
| Internal only | Research for our own design decisions. Never in site copy. |
| Retired | Do not use. Kept so nobody re-adds it. |

## Statistics

Source dates are the date the source itself shows (`YYYY-MM-DD`, `YYYY-MM` when it gives only a month, or `YYYY` when it gives only an edition year). **Verified** records who last checked the wording against the source and when.

| ID | Exact wording | Publisher | Primary source URL | Source date | Verified | Status | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| S01 | Paper checks are 16 times more likely to be lost, stolen, altered, or returned undeliverable than electronic payments. | Social Security Administration | https://www.ssa.gov/news/en/mip/2026-08-01-e.html | 2026-08-01 | Dev check 2026-11-29 (wording matches the SSA page). Billy checked SSA directly. | Pending counsel | The one approved version of the SSA figure. Billy's notes date it June 2, 2026; the SSA page is the August 2026 Monthly Information Package item and carries 2026-08-01. Billy to confirm the date. The older version is retired (R01). |
| S02 | Financial institutions reported more than $688 million in suspicious activity tied to mail theft-related check fraud in six months. | FinCEN (U.S. Department of the Treasury) | https://www.fincen.gov/news/news-releases/fincen-issues-depth-analysis-check-fraud-related-mail-theft | 2024-09-09 | Dev check 2026-11-29 | Pending counsel | 15,417 reports from 841 institutions in the six months after FinCEN's February 2023 alert. Includes attempted as well as completed transactions, so do not call it "losses". |
| S03 | 26% of checks stolen from the mail were used as templates to create counterfeit checks. | FinCEN (U.S. Department of the Treasury) | https://www.fincen.gov/news/news-releases/fincen-issues-depth-analysis-check-fraud-related-mail-theft | 2024-09-09 | Dev check 2026-11-29 | Pending counsel | Same release as S02. It also gives 44% altered and deposited, 20% fraudulently signed and deposited. The base is FinCEN's analysis of the reports, not all stolen checks nationwide. |
| S04 | People age 60 and older reported more than $7.7 billion in losses to the FBI in 2025, up 59% from 2024. | FBI Internet Crime Complaint Center (IC3) | https://www.fbi.gov/news/stories/scammers-target-older-adult-victims | 2026-05-15 | Dev check 2026-11-29 | Pending counsel | Found via AARP (https://www.aarp.org/money/scams-fraud/fbi-ftc-report-2025-losses/, 2026-04-16), which rounds the increase to "about 60 percent". Link the FBI, not AARP, and keep 59%. Full report: https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf |
| S05 | The average documented online shopping cart abandonment rate is 70.22%. | Baymard Institute | https://baymard.com/lists/cart-abandonment-rate | 2026-10-28 | Dev check 2026-11-29 | Internal only | Unweighted average of 50 third-party studies (2006 to 2025). The page updates as studies are added; recheck before quoting. |
| S06 | 17% of US online shoppers have abandoned an order because of a too long or complicated checkout process. | Baymard Institute | https://baymard.com/lists/cart-abandonment-rate | 2026-10-28 | Dev check 2026-11-29 | Internal only | Basis for keeping sign-up and check-writing forms short. Survey sample not published on the page. |
| S07 | 60% of consumers have abandoned an online financial application. | Signicat | https://www.signicat.com/battle-to-onboard-2026 | 2026 | Dev check 2026-11-29 | Internal only | Battle to Onboard 2026. 4,050 consumers in nine European markets. Supersedes the 2022 figure (68%, 14 countries); do not quote 68% as current. |
| S08 | The median landing page conversion rate across all industries is 6.6%. | Unbounce | https://unbounce.com/conversion-benchmark-report/ | 2024 | Dev check 2026-11-29 | Internal only | Conversion Benchmark Report, 2024 edition. Landing pages built on Unbounce. |
| S09 | The median landing page conversion rate for financial services is 8.3%. | Unbounce | https://unbounce.com/conversion-benchmark-report/finance-insurance-conversion-rate/ | 2024 | Dev check 2026-11-29 | Internal only | Same report as S08. Do not mix with the insurance subcategory (18.2%). |
| S10 | On an average web page, users read about 20% of the text. | Nielsen Norman Group (NN/g) | https://www.nngroup.com/articles/how-little-do-users-read/ | 2008-05-05 | Dev check 2026-11-29 | Internal only | 28% is the upper bound; 20% is the realistic figure. Data from 2005. Basis for short, scannable copy. |

## Retired wording

| ID | Wording not to use | Why | Use instead |
| --- | --- | --- | --- |
| R01 | Treasury checks are 16 times more likely to be reported lost or stolen (and similar versions attributed to the Executive Order or to news coverage). | One of the two versions in Billy's notes. It comes from news coverage of Executive Order 14247, not from SSA. | S01 |
| R02 | Americans 60 and older reported $7.7 billion in losses, about a 60 percent increase. | AARP's rounding of the FBI figure. | S04 |
| R03 | 68% of consumers abandoned an onboarding application. | Signicat 2022 figure, superseded by the 2026 edition. | S07 |

## Claims on hold

These product and competitor claims stay off the site, or keep their interim wording, until counsel rules. The counsel packet `compliance/claims-review.md` holds the current copy, proposed wording, and the decision for each one. When counsel approves a wording, add it here as an `Approved` claim with the exact text.

| ID | Claim | Status | Counsel packet row |
| --- | --- | --- | --- |
| C01 | "Certified" in any form: H1, title, "funds-certified", the CERTIFIED stamp on the /partners check, "certified digital-check platform" | Hold | C01 |
| C02 | "Never appears on the check" (privacy line) | Hold | C02 |
| C03 | Not-a-bank / Stripe line | Hold | C03 |
| C04 | "A stolen check can't simply be cashed" | Hold | C04 |
| C05 | "Real time" tracking | Hold | C05 |
| C06 | "Recourse" | Hold | C06 |
| C07 | IRS acceptance | Hold | C07 |
| C08 | CPA outcome: "a fraction of the time" | Hold | C08 |
| C09 | Competitor claims: cashier's checks and money orders (/compare) | Hold | C09 |
| C10 | Competitor claims: Venmo and Zelle (/compare) | Hold | C10 |
| C11 | Competitor claims: True Link (/compare) | Hold | C11 |
| C12 | Competitor summary band (/compare) | Hold | C12 |
| C13 | "Always free" | Hold | C13 |
| C14 | "CuroPay Wallet payout" row, now "Fidura Wallet" (licensing and FDIC questions) | Hold | C14 |
| C15 | SSA figure | Pending counsel | C15 (wording and source are S01 above) |

## Never on the site

FDIC language, "bank level", "KYC verified", and user counts stay off every page, whatever counsel decides. The full list and reasons are in "Never on the site" in `compliance/claims-review.md`; `scripts/check-claims.mjs` blocks them.

## Not statistics

Numbers on the site that look like statistics but are not. The "unsourced statistic" rule skips a hit when one of these patterns (case-insensitive regular expression; escape a literal `|` as `\|`) matches the text around it. Add a row only for Fidura's own prices and for UI mock-ups, never for a third-party figure.

| Pattern | Why |
| --- | --- |
| `2\.9% \+ \$0\.30` | Fidura's debit card funding fee (/pricing) |
| `1\.5%(?!\s+of\b)` | Fidura's instant pay fee (/pricing) |
