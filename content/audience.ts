import type { TodoOwner } from "@/components/TodoMark";
import { PRIVACY_LINE } from "@/lib/messaging";
import { SUPPORT_PROMISES } from "@/lib/support";

// Copy for the /caregivers and /seniors pages. Edit strings here, not in page code.

// TODO(scheduler): WEB 07.7-07.9, replace with the scheduler URL; staffing open (Billy)
export const WALKTHROUGH_HREF = "/contact";

// TODO(ops): flip to true once assisted setup is staffed. Copy: "Call us and we'll set it up with you".
export const ASSISTED_SETUP_STAFFED = false;

export const CAREGIVERS = {
  faq: { eyebrow: "Questions caregivers ask", h2: "Before you set it up" },
  hero: {
    eyebrow: "For caregivers and fiduciaries",
    h1: "Pay bills and move money for someone else, with proof and control.",
    trigger:
      "Just became trustee or POA, have a first annual accounting coming up, or tired of texting your brother every time you pay the home aide? Start here.",
    dignity: "Your mom keeps paying her own bills. You keep sign off on the big ones.",
    bodyBefore:
      "Fidura is built for trustees, POAs, and caregivers who pay bills on someone else's behalf and have to account for every dollar. See how it ",
    compareLabel: "compares to paper checks and payment apps",
    bodyMiddle: ", or ",
    pricingLabel: "see what it costs",
    bodyAfter: ".",
    photoPlaceholder: "Photo coming (WEB 11.1)",
    photoAria: "Placeholder for a photo to come (WEB 11.1).",
    cardPill: "Sample data",
    cardTitle: "Approval needed · Mom's household",
    cardText: "Maria wants to send $1,250 to Sunrise Home Care. Approve or decline?",
    cardApprove: "Approve",
    cardDecline: "Decline",
    cardAria:
      "Sample data. Approval needed for Mom's household: Maria wants to send $1,250 to Sunrise Home Care. Approve or decline?",
    walkthroughLabel: "Book a 15 minute walkthrough",
  },
  safety: {
    label: "What we do",
    // COUNSEL: Terms 3.2 (sender identity verification wording)
    idItem: "Every sender shows a photo ID and Social Security number before sending.",
    // COUNSEL: C03 (Stripe processing wording)
    stripeItem: "Payments are processed by Stripe.",
    // COUNSEL: export record claim
    // TODO(product): confirm export format and contents
    recordItem: "Every payment has a record you can export for your attorney and CPA.",
    recordTodo: "export format and contents to confirm",
    // TODO(ops): staffed phone hours confirmation
    phoneBefore: `${SUPPORT_PROMISES.realPerson} at `,
    phoneAfter: ", ",
    phoneEnd: ".",
    // COUNSEL: C07 (safe and legitimate question; no tax authority mention)
    question:
      "You're moving money that isn't yours, and you may have to explain it later. It has to be safe, and it has to be legitimate enough for a trust and an attorney. Payments are processed by Stripe. Your records export for your attorney and CPA.",
  },
  proof: {
    eyebrow: "What you get",
    h2: "Proof you can show your family, attorney, and CPA",
    cards: [
      {
        title: "Approvals before money moves",
        // COUNSEL: approval described as automatic only "when you set an approval rule" (WEB 06.5)
        body: "When you set an approval rule, the payment waits until the right person signs off.",
      },
      {
        title: "A record you can hand over",
        // COUNSEL: export record claim; no promise of legal or tax sufficiency
        // TODO(product): confirm export format and contents
        body: "Every payment is saved with who sent it, who approved it, and when it was paid. Export it for your attorney and CPA.",
      },
      {
        title: "Verified and set aside first",
        // COUNSEL: C06 (verify and set aside wording), C10 (names Venmo as a competitor)
        body: "We verify the sender and set the money aside before each payment moves. That's proof paper checks and payment apps like Venmo don't give you.",
      },
    ],
  },
  quoteSlot: {
    text: "A quote from a named elder law attorney or CPA goes here once they agree to be quoted.",
    // TODO(partner): real, named attorney or CPA quote with written consent
    todo: "real, named attorney or CPA quote with written consent",
  },
  partnerLink: {
    text: "Are you an elder law attorney, CPA, or community bank sending a client here?",
    button: "See our partner program",
  },
  roles: {
    eyebrow: "Who does what",
    h2: "Everyone who shares the job gets the right amount of control.",
    cards: [
      {
        name: "Sender",
        headline: "Writes and sends payments",
        who: "Usually the trustee or POA.",
        // COUNSEL: "Sees every payment and record" is design copy; confirm Sender visibility
        bullets: ["Pays bills up to their own limit", "Sees every payment and record"],
      },
      {
        name: "Approver",
        headline: "Signs off on big payments",
        who: "Often a co trustee or sibling.",
        bullets: ["Approves or declines payments over the limit", "Approves changes to the rules"],
      },
      {
        name: "View only",
        headline: "Sees, but can't send",
        who: "Siblings, the attorney, or the CPA.",
        bullets: ["Sees what was paid and when", "Can't send or change anything"],
      },
    ],
    flowLabel: "How an approval works",
    flowSample: "Sample data",
    flow: [
      { title: "Maria writes a payment", sub: "$1,250 to Sunrise Home Care" },
      { title: "Is it over $1,000?", sub: "Your approval rule" },
      { title: "Jordan approves", sub: "Gets a notice to approve or decline" },
      { title: "Payment is sent", sub: "Under $1,000? It's sent right away." },
    ],
    // COUNSEL: approval described as automatic only "when you set an approval rule" (WEB 06.5)
    explain:
      "Set a limit for the whole household (here, $1,000) and a personal limit for each helper (Jordan can send up to $500 on their own). When you set an approval rule, payments over a limit wait until the right person signs off.",
    windowAria:
      "Sample data. Fidura Limits & Approvals screen: a rule requiring approval for any single payment over $1,000, a rule that a co trustee must approve changes, and a helper, Jordan, who can send up to $500 on their own.",
    toggle1Title: "Payments over this amount need approval",
    toggle1Sub: "Applies to every helper.",
    toggle1Amount: "$1,000",
    toggle2Title: "Co trustee must approve changes",
    toggle2Sub: "Keeps rule changes from happening one-sided.",
    memberName: "Jordan",
    memberText: "Can send up to $500 on their own",
    memberPill: "Co trustee",
    // COUNSEL: approval described only as an approval rule (WEB 06.5)
    caption: "Approvals and limits: when you set a rule, payments over it wait for the right sign-off.",
  },
  household: {
    eyebrow: "Everyone in the loop",
    h2: "Keep siblings and co trustees in the loop.",
    body: "Add the people who share the responsibility as a co trustee or view only. Each one sees what was paid and what's waiting, so nobody is left guessing and no rule changes one-sided.",
    windowPath: "app.fidurapay.com / Mom's household",
    windowEyebrow: "Mom's household",
    title: "Mom's household",
    sub: "3 members \u00b7 You're the trustee",
    addMember: "+ Add member",
    members: [
      { initial: "M", name: "Maria (you)", text: "Sends payments, manages members", pill: "Trustee", tone: "ok" },
      { initial: "J", name: "Jordan", text: "Approves payments over $1,000 \u00b7 can send up to $500", pill: "Co trustee", tone: "known" },
      { initial: "A", name: "Alex", text: "Sees payments and records", pill: "View only", tone: "known" },
    ],
    ruleTitle: "Co trustee must approve changes",
    ruleSub: "Rule changes need a second sign-off.",
    aria:
      "Sample data. Fidura Mom's household screen with three roles: Maria as trustee, Jordan as co trustee, and Alex with view only access.",
    caption: "Trustee, co trustee, and view only roles: everyone sees what's shared.",
  },
  accountability: {
    placeholder: "Caregiver app screens coming (FE-180)",
    placeholderAria: "Placeholder for Fidura caregiver app screens (FE-180). Sample data will be labeled.",
    // COUNSEL: no absolute claims; approval described only as an approval rule
    body: "Coordinate recurring bills (home care, rent, prescriptions) and one-off expenses, while staying accountable to siblings, attorneys, and CPAs. When you set an approval rule, the question of who approved what is answered before the money moves.",
    caption: "Every payment is saved with who sent it, who approved it, and when it was paid.",
  },
  closing: {
    // TODO(product): confirm mailed-check fee (Epic 05) before keeping "$0"
    price: "$0 to send from your bank. No monthly fees.",
    body: "Get the controls and the record in one account you can share with the people who need to see it.",
  },
} as const;

export const SENIORS = {
  meta: {
    title: "Stop Mail Theft With a Safer Check | Fidura",
    // COUNSEL: C02 (account number off the check; no absolute claims)
    description:
      "Keep mailing checks the way you always have, with your account number off the check, a verified sender, and a real person to call.",
  },
  faq: { eyebrow: "Your questions", h2: "Questions people ask before they start" },
  hero: {
    eyebrow: "Worried about checks stolen from the mail?",
    h1: "The same check you trust. Just safer.",
    // COUNSEL: C02 (privacy line, last sentence of the lede)
    lede: `Keep sending checks the way you always have. Print one, mail it, or hand it over. ${PRIVACY_LINE}`,
    callBefore: "Prefer to talk first? Call ",
    callAfter: ".",
    checkAria:
      "Sample data. A Fidura check with a square code the person you pay scans to deposit it, and no account or routing numbers printed on it.",
  },
  mailTheft: {
    eyebrow: "Why it matters",
    h2: "Mail theft and check washing, in plain words",
    usedTitle: "How a stolen check is used",
    usedSteps: [
      "Someone takes a check from a mailbox.",
      "They wash the ink off and write in a new name and amount, or copy your account number.",
      "They cash it, or print fake checks with your account number.",
    ],
    sourceLabel: "Source: FinCEN, September 2024",
    // Ruling 12: FinCEN's release on check fraud related to mail theft
    sourceHref: "https://www.fincen.gov/news/news-releases/fincen-issues-depth-analysis-check-fraud-related-mail-theft",
    changesTitle: "What Fidura changes",
    // COUNSEL: C02 (account number never appears on the check)
    changesPrivacy: "Your account number never appears on the check, so it can't be copied.",
    // COUNSEL: "shows it's real" wording
    changesCodeBefore: "A secure code on every check shows it's real.",
    // COUNSEL: C04 (sender confirmed; scoped "much harder" wording only)
    changesVerified: "We confirm who sent it, and a stolen check is much harder to cash.",
    costLink: "See what it costs",
    compareLink: "Compare it with money orders and payment apps",
    // COUNSEL: C15 (SSA fact lead-in; the figure and wording come from the claims library, S01)
    ssaLead: "Social Security stopped mailing paper checks.",
  },
  scan: {
    h2: "What to scan",
    label: "This is the code",
    sub: "It's printed on every Fidura check.",
    aria: "The square code printed on every Fidura check.",
    question: "What does my grandson do with it?",
    // COUNSEL: matches the recipient FAQ answer (faqRecipient)
    answer: "He scans the code with his phone and picks how to get paid. He doesn't need a Fidura account.",
    receiveLink: "See what the person you pay sees",
  },
  steps: {
    h2: "Three simple steps",
    // COUNSEL: C02 (privacy line)
    one: { title: "Write your check", body: `Enter who it's for and the amount. ${PRIVACY_LINE}` },
    // COUNSEL: "shows it's real" wording
    two: { title: "Print or mail it", body: "Print it at home and mail it, or hand it over. The code on it shows it's real." },
    three: { title: "Know it arrived", body: "You'll get a confirmation when it's claimed. No more wondering whether it was paid." },
  },
  band: {
    // TODO(product): confirm $0 for mailed checks paid from a bank (Epic 05 fee dependency)
    price: "$0 when you pay from your bank.",
    body: "Keep the check you trust, and add the protection it never had.",
  },
} as const;

// FAQ shared types. An answer is a list of paragraphs; each paragraph is a list of parts.
export type FaqPart =
  | string
  | { todo: TodoOwner; text: string }
  | { tel: true }
  | { qr: true }
  | { href: string; label: string; live: boolean };
export interface AudienceFaqItem {
  id: string;
  question: string;
  open: boolean;
  answer: FaqPart[][];
}

// COUNSEL: shared record wording used in Q2-Q5 answers; WEB 04.3-4
const RECORD_CONTENTS =
  "Each payment is saved with who sent it, who approved it, the payee, the amount, and when it was paid.";
// TODO(product): confirm export format and contents
const RECORD_EXPORT: FaqPart = { todo: "product", text: "export format and contents to confirm" };
// COUNSEL: shared guarantee limits used in Q2-Q5 answers; WEB 04.3-4
const RECORD_LIMITS =
  "Fidura keeps the record. It does not replace your attorney's or CPA's review, and it does not guarantee the record meets any court's or agency's requirements.";

export const CAREGIVER_FAQ: AudienceFaqItem[] = [
  {
    id: "cg-poa",
    question: "Can I pay my parent's bills with power of attorney?",
    open: true,
    answer: [
      [
        // COUNSEL: Terms 6 (delegated access); no legal sufficiency claim
        "Your parent, as the account owner, can give you delegated access to send payments on their behalf. They can set your permissions, spending limits, and approval requirements. If you act under a power of attorney, Fidura does not currently require documents up front, but it may ask for a power of attorney or similar proof of authority at any time.",
      ],
      [
        // COUNSEL: Terms 6 (no independent verification of POA validity)
        "Fidura does not independently verify that a power of attorney is still valid. Every action you take is logged and visible to the account owner.",
        // TODO(counsel): confirm POA answer
        { todo: "counsel", text: "counsel to confirm the POA answer" },
      ],
    ],
  },
  {
    id: "cg-siblings",
    question: "Can my siblings see what I paid?",
    open: false,
    answer: [
      [
        "Yes, if you add them. Give a sibling the View only role and they see what was paid and when, but they can't send payments or change anything.",
      ],
      [RECORD_CONTENTS, " Export format: ", RECORD_EXPORT, ". ", RECORD_LIMITS],
    ],
  },
  {
    id: "cg-records",
    question: "How do I keep records for an annual accounting?",
    open: true,
    answer: [
      [
        // COUNSEL: record claim; no promise of legal or tax sufficiency
        RECORD_CONTENTS,
        " You can export the record to hand to your attorney or CPA. Export format: ",
        RECORD_EXPORT,
        ".",
      ],
      [RECORD_LIMITS],
    ],
  },
  {
    id: "cg-cotrustee",
    question: "Can a co trustee approve?",
    open: false,
    answer: [
      [
        "Yes. Give a co trustee the Approver role. An Approver signs off on payments over the limit you set, and on changes to the rules. For example, a household can require approval for any payment over $1,000.",
      ],
      [
        "Each approval is saved with the payment, so the record shows who approved it. ",
        RECORD_LIMITS,
        " Export format: ",
        RECORD_EXPORT,
        ".",
      ],
    ],
  },
  {
    id: "cg-roles",
    question: "Who sees what?",
    open: false,
    answer: [
      [
        "Senders and approvers see the payments they're part of. View-only members see payments and records but can't send or change anything.",
      ],
      [
        "For example, a helper might have a $500 personal limit, with anything over $1,000 needing approval. ",
        RECORD_CONTENTS,
        " Export format: ",
        RECORD_EXPORT,
        ". ",
        RECORD_LIMITS,
      ],
    ],
  },
  {
    id: "cg-id",
    question: "What ID does the person I manage for need?",
    open: false,
    answer: [
      [
        // COUNSEL: Terms 3.2 (identity verification wording)
        "Before anyone can send or receive payments, Fidura verifies identity with a government-issued photo ID and a Social Security number or TIN, plus more documents if needed. What the person you manage for needs to provide, if anything, when you act for them is not settled yet.",
        // TODO(product): confirm ID needed from the managed person
        { todo: "product", text: "ID needed from the managed person to confirm" },
      ],
      [
        "Questions before you start? Call ",
        { tel: true },
        ".",
      ],
    ],
  },
  {
    id: "cg-bank",
    question: "Do I need my parent's bank login?",
    open: false,
    answer: [
      [
        "Whether you need a parent's bank login, and how funding works when the money is in someone else's account, is not settled yet.",
        // TODO(product): confirm funding source and bank login
        { todo: "product", text: "funding source and bank login needs to confirm" },
      ],
      ["Questions before you start? Call ", { tel: true }, "."],
    ],
  },
];

export const SENIOR_FAQ: AudienceFaqItem[] = [
  {
    id: "sr-safe",
    question: "Is this still safe, the way a check is safe?",
    open: true,
    answer: [
      [
        // COUNSEL: C02 (account number never appears) and C04 (safety wording); no absolute claims
        "Yes. It's the same check you know. Your account number never appears on it, we confirm who sent it, and a stolen check is much harder to cash. Questions? Call ",
        { tel: true },
        ".",
      ],
    ],
  },
  {
    id: "sr-mail",
    question: "Is it safe to mail a check?",
    open: false,
    answer: [
      [
        // COUNSEL: scoped mail-risk wording; no absolute claims
        "Mailing any paper check has some risk. A Fidura check leaves your account number off and carries a code that shows it's real, so it's much harder to misuse.",
        { qr: true },
      ],
    ],
  },
  {
    id: "sr-phone",
    question: "Do I need a smartphone?",
    open: false,
    answer: [
      [
        // TODO(product): confirm devices needed to send and to receive
        "You can write and print a check from a computer with a printer. The person you pay uses a phone to scan the code on the check.",
        { qr: true },
        { todo: "product", text: "confirm devices needed to send and to receive" },
      ],
    ],
  },
  {
    id: "sr-cost",
    question: "Does it cost anything?",
    open: false,
    answer: [
      [
        // TODO(product): confirm mailed-check fees (Epic 05 dependency)
        // COUNSEL: faqCost
        "$0 when you pay from your bank. No monthly fees. Paying by debit card costs 2.9% + $0.30.",
      ],
      [{ href: "/pricing", label: "See every fee", live: true }],
    ],
  },
  {
    id: "sr-stuck",
    question: "What if I get stuck?",
    open: false,
    answer: [
      [
        // TODO(ops): confirm staffed phone hours
        "Call ",
        { tel: true },
        " and a real person will walk you through it, step by step.",
      ],
    ],
  },
];
