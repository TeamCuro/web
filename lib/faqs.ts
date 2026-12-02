// Single source of every FAQ question and answer on the site (Epic 08.4).
// Pages pick entries by id through FAQ_SETS; /help lists them all by topic.
import type { TodoOwner } from "@/components/TodoMark";
import { GATED, type GateId } from "@/content/gated";
import { SUPPORT_EMAIL, SUPPORT_PHONE } from "@/lib/contact";
import { FACTS } from "@/lib/factBlock";
import { PRIVACY_LINE } from "@/lib/messaging";
import { INSTANT_PAYOUT_LABEL, PAYOUT_TIMING, STANDARD_PAYOUT_CENTS, formatUsd } from "@/lib/pricing";
import { SIGN_IN_URL } from "@/lib/register";
import { SUPPORT_PROMISES } from "@/lib/support";
import { SECURITY_LINE } from "@/lib/trust";

// An answer is a list of paragraphs; each paragraph is a list of parts.
export type FaqPart =
  | string
  | { todo: TodoOwner; text: string }
  | { tel: true }
  | { qr: true }
  | { href: string; label: string; live: boolean };

export const FAQ_TOPICS = [
  { id: "getting-started", label: "Getting started" },
  { id: "sending", label: "Sending a check" },
  { id: "receiving", label: "Receiving a check" },
  { id: "fees", label: "Fees" },
  { id: "security", label: "Security and ID" },
  { id: "caregivers", label: "Caregivers and approvals" },
  { id: "account", label: "Account and sign in" },
] as const;

export type FaqTopicId = (typeof FAQ_TOPICS)[number]["id"];

export interface FaqEntry {
  id: string;
  topic: FaqTopicId;
  question: string;
  answer: FaqPart[][];
  /** Home shows the entry only when this gate is approved. */
  gate?: GateId;
  /** Not listed on /help (only to avoid near-duplicate questions there). */
  helpHidden?: boolean;
}

// COUNSEL: shared record wording used in Q2-Q5 answers; WEB 04.3-4
const RECORD_CONTENTS =
  "Each payment is saved with who sent it, who approved it, the payee, the amount, and when it was paid.";
// TODO(product): confirm export format and contents
const RECORD_EXPORT: FaqPart = { todo: "product", text: "export format and contents to confirm" };
const COTRUSTEE_APPROVE =
  "Yes. Give a co trustee the Approver role. An Approver signs off on payments over the limit you set, and on changes to the rules. For example, a household can require approval for any payment over $1,000.";
// COUNSEL: shared guarantee limits used in Q2-Q5 answers; WEB 04.3-4
const RECORD_LIMITS =
  "Fidura keeps the record. It does not replace your attorney's or CPA's review, and it does not guarantee the record meets any court's or agency's requirements.";

// COUNSEL: Terms 3.2 (identity verification wording)
const ID_VERIFY =
  "Before anyone can send or receive payments, Fidura verifies identity with a government-issued photo ID and a Social Security number or TIN, plus more documents if needed.";

// COUNSEL REVIEW: counsel-held wording, rendered on /help now by ruling (ignores the approved flag).
const NOT_A_BANK = GATED.notABank.text;
// COUNSEL REVIEW: counsel-held wording, rendered on /help now by ruling.
const WHO_HOLDS = GATED.faqWhoHolds.text;
// COUNSEL REVIEW: counsel-held wording, rendered on /help now by ruling.
const IS_BANK = GATED.faqIsBank.text;
// COUNSEL REVIEW: counsel-held wording, rendered on /help now by ruling.
const RECIPIENT = GATED.faqRecipient.text;
// COUNSEL REVIEW: counsel-held wording, rendered on /help now by ruling.
const COST = GATED.faqCost.text;

/** Payout timing text per option, or a visible todo until product signs off (GATED.payoutTiming). */
function timingPart(label: string, value: string | null): FaqPart[] {
  return value === null
    ? [{ todo: "product", text: `confirm ${label} payout timing` }]
    : [`${label} timing: ${value}`];
}

const FAQS: readonly FaqEntry[] = [
  // ---------- Getting started ----------
  {
    id: "gs-what",
    topic: "getting-started",
    question: "What is Fidura?",
    answer: [
      [
        // COUNSEL REVIEW: positioning line and not-a-bank statement; wording pending counsel sign-off
        FACTS.positioning,
        " Fidura is not a bank.",
      ],
    ],
  },
  {
    id: "gs-signup",
    topic: "getting-started",
    question: "What do I need to sign up?",
    answer: [
      [
        // COUNSEL: Terms 3.2 (identity verification wording)
        "You need a government-issued photo ID and a Social Security number or TIN. To pay for a check, you also need a bank account or a debit card.",
      ],
    ],
  },
  {
    id: "gs-app",
    topic: "getting-started",
    question: "Do I need to download an app?",
    answer: [
      [
        "No. Fidura works in your web browser.",
        // TODO(product): confirm whether a mobile app is planned
        { todo: "product", text: "confirm whether a mobile app is planned" },
      ],
    ],
  },
  {
    id: "sr-phone",
    topic: "getting-started",
    question: "Do I need a smartphone?",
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
    id: "sr-stuck",
    topic: "getting-started",
    question: "What if I get stuck?",
    answer: [
      [
        // TODO(ops): confirm staffed phone hours
        "Call ",
        { tel: true },
        " and a real person will walk you through it, step by step.",
      ],
    ],
  },

  // ---------- Sending a check ----------
  {
    id: "send-how",
    topic: "sending",
    question: "How do I send a check?",
    answer: [
      [
        "Write the check online: say who it is for and how much. Then print it and mail it, hand it over, or send it to the person.",
      ],
    ],
  },
  {
    id: "send-know",
    topic: "sending",
    question: "How do I know my check was received?",
    answer: [
      [
        "You'll get a confirmation when it's claimed.",
        // TODO(product): confirm notification channel
        { todo: "product", text: "confirm notification channel" },
      ],
    ],
  },
  {
    id: "sr-mail",
    topic: "sending",
    question: "Is it safe to mail a check?",
    answer: [
      [
        // COUNSEL: scoped mail-risk wording; no absolute claims
        "Mailing any paper check has some risk. A Fidura check leaves your account number off and carries a code that shows it's real, so it's much harder to misuse.",
        { qr: true },
      ],
    ],
  },
  {
    id: "lost",
    topic: "sending",
    gate: "faqLostOrUncashed",
    question: "What if a check is lost or never cashed?",
    answer: GATED.faqLostOrUncashed.text
      ? [[GATED.faqLostOrUncashed.text]]
      : [
          [
            // COUNSEL REVIEW: faqLostOrUncashed has no approved draft; fallback until counsel supplies it
            "Call us at ",
            { tel: true },
            " and we'll look into it.",
            // TODO(product): confirm what happens to a lost or uncashed check
            { todo: "product", text: "confirm what happens to a lost or uncashed check" },
          ],
        ],
  },

  // ---------- Receiving a check ----------
  {
    id: "rc-account",
    topic: "receiving",
    question: "Do I need a Fidura account to get paid?",
    answer: [
      ["No. You don't need a Fidura account. You do need a bank account or a debit card to receive the money."],
    ],
  },
  {
    id: "rc-qr",
    topic: "receiving",
    question: "How does the code on the check work?",
    answer: [
      [
        "Scan the square code on the check with your phone's camera. It opens a page on fidurapay.com for that check. Make sure the address bar shows fidurapay.com. Then choose how to get paid and enter your bank or debit card details.",
        { qr: true },
      ],
    ],
  },
  {
    id: "rc-options",
    topic: "receiving",
    question: "How can I get paid, and what does it cost?",
    answer: [
      [
        `You can choose a standard bank deposit (${formatUsd(STANDARD_PAYOUT_CENTS)}) or instant pay to a debit card (${INSTANT_PAYOUT_LABEL} fee, taken from the payment).`,
      ],
      [
        // TODO(product): confirm payout timing; null renders a visible TodoMark (GATED.payoutTiming)
        ...timingPart("standard bank deposit", PAYOUT_TIMING.standard),
        " ",
        ...timingPart("instant pay", PAYOUT_TIMING.instant),
      ],
    ],
  },
  {
    id: "rc-nophone",
    topic: "receiving",
    question: "What if I don't have a smartphone?",
    answer: [
      [
        "Ask someone you trust to scan the code with their phone, or call us at ",
        { tel: true },
        " and we'll help you.",
        // TODO(product): confirm how someone without a smartphone gets paid
        { todo: "product", text: "confirm how someone without a smartphone gets paid" },
      ],
    ],
  },
  {
    id: "rc-wrongsite",
    topic: "receiving",
    question: "What if the code doesn't open fidurapay.com?",
    answer: [
      ["Stop. Don't enter any details. Close the page and call us at ", { tel: true }, "."],
      [{ href: "/security#qr-code", label: "How to check a Fidura check is real", live: false }],
    ],
  },
  {
    id: "rc-call",
    topic: "receiving",
    question: "Who do I call?",
    answer: [
      [
        "Call us at ",
        { tel: true },
        `, ${SUPPORT_PHONE.hours}. Or email ${SUPPORT_EMAIL.address}. ${SUPPORT_PROMISES.realPerson}.`,
      ],
    ],
  },
  {
    id: "recipient",
    topic: "receiving",
    gate: "faqRecipient",
    question: "What does the person I pay have to do?",
    answer: [[RECIPIENT, " ", { href: "/receive", label: "How receiving works", live: false }]],
  },

  // ---------- Fees ----------
  {
    id: "pr-signup",
    topic: "fees",
    question: "Is there a signup or monthly fee?",
    answer: [["No. There are no subscriptions, monthly fees, or signup fees."]],
  },
  {
    id: "pr-hidden",
    topic: "fees",
    question: "Are there any hidden fees?",
    answer: [["No. Every fee is shown before you confirm a payment, so you see the exact cost up front."]],
  },
  {
    id: "pr-cheapest",
    topic: "fees",
    question: "What’s the cheapest way to send?",
    answer: [
      ["Pay from your bank account. Checks paid from your bank account and standard bank deposits are free."],
    ],
  },
  {
    id: "pr-instant",
    topic: "fees",
    question: "Who pays the instant payout fee?",
    answer: [
      [
        `The person you pay, only if they choose instant payout to a debit card (${INSTANT_PAYOUT_LABEL} fee). It comes out of their payment.`,
      ],
    ],
  },
  {
    id: "pr-physical",
    topic: "fees",
    question: "What about physical check delivery?",
    answer: [
      [
        "We’re not publishing that fee yet. When it’s available, you’ll see the exact cost before you confirm the payment.",
      ],
    ],
  },
  {
    id: "sr-cost",
    topic: "fees",
    question: "Does it cost anything?",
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
    id: "cost",
    topic: "fees",
    gate: "faqCost",
    helpHidden: true, // near-duplicate of sr-cost on /help
    question: "What does it cost?",
    answer: [[COST, " ", { href: "/pricing", label: "See every fee", live: true }]],
  },

  // ---------- Security and ID ----------
  {
    id: "bank",
    topic: "security",
    gate: "faqIsBank",
    question: "Is Fidura a bank?",
    answer: [[IS_BANK]],
  },
  {
    id: "holds",
    topic: "security",
    gate: "faqWhoHolds",
    question: "Who holds my money?",
    answer: [[WHO_HOLDS]],
  },
  {
    id: "sc-account",
    topic: "security",
    question: "How does my account number stay off the check?",
    answer: [
      [
        // COUNSEL REVIEW: PRIVACY_LINE and the account-number mechanism; wording pending counsel sign-off
        PRIVACY_LINE,
        " Instead of your account and routing numbers, the check carries a code. The person you pay scans it and chooses how to get paid. Payments are processed by Stripe.",
      ],
    ],
  },
  {
    id: "id",
    topic: "security",
    gate: "faqWhyId",
    question: "Why does Fidura need my ID?",
    answer: GATED.faqWhyId.text
      ? [[GATED.faqWhyId.text]]
      : [
          [
            // COUNSEL REVIEW: faqWhyId has no approved draft; Terms 3.2 wording as fallback until counsel supplies it
            ID_VERIFY,
            " It helps stop someone from sending money in your name.",
          ],
        ],
  },
  {
    id: "cg-id",
    topic: "security",
    question: "What ID does the person I manage for need?",
    answer: [
      [
        ID_VERIFY,
        " What the person you manage for needs to provide, if anything, when you act for them is not settled yet.",
        // TODO(product): confirm ID needed from the managed person
        { todo: "product", text: "ID needed from the managed person to confirm" },
      ],
      ["Questions before you start? Call ", { tel: true }, "."],
    ],
  },
  {
    id: "sr-safe",
    topic: "security",
    question: "Is this still safe, the way a check is safe?",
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
    id: "sc-never",
    topic: "security",
    question: "Will Fidura ever ask for my password or a code?",
    answer: [
      [
        SECURITY_LINE,
        " ",
        { href: "/security#never-ask", label: "What Fidura will never ask for", live: false },
      ],
    ],
  },
  {
    id: "sc-real",
    topic: "security",
    question: "How can I tell a message is really from Fidura?",
    answer: [
      [
        `${SECURITY_LINE} If a message asks for either one, don't reply. Call us at `,
        { tel: true },
        " to check.",
        // TODO(product): confirm which sender addresses and numbers Fidura uses
        { todo: "product", text: "confirm which sender addresses and numbers Fidura uses" },
      ],
      [{ href: "/security#verify-messages", label: "How to verify a message", live: false }],
    ],
  },
  {
    id: "sc-fraud",
    topic: "security",
    question: "How do I report fraud?",
    answer: [
      ["Call us at ", { tel: true }, ` or email ${SUPPORT_EMAIL.address} as soon as you notice something wrong.`],
    ],
  },
  {
    id: "group",
    topic: "security",
    gate: "faqCuroGroup",
    question: "Is Fidura related to CURO Group?",
    answer: GATED.faqCuroGroup.text
      ? [[GATED.faqCuroGroup.text]]
      : [
          [
            FACTS.independence,
            // COUNSEL REVIEW: faqCuroGroup has no approved draft; fallback until counsel supplies it
            { todo: "counsel", text: "confirm wording on CURO Group" },
          ],
        ],
  },

  // ---------- Caregivers and approvals ----------
  {
    id: "cg-poa",
    topic: "caregivers",
    question: "Can I pay my parent's bills with power of attorney?",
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
    topic: "caregivers",
    question: "Can my siblings see what I paid?",
    answer: [
      [
        "Yes, if you add them. Give a sibling the View only role and they see what was paid and when, but they can't send payments or change anything.",
      ],
      [RECORD_CONTENTS, " Export format: ", RECORD_EXPORT, ". ", RECORD_LIMITS],
    ],
  },
  {
    id: "cg-records",
    topic: "caregivers",
    question: "How do I keep records for an annual accounting?",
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
    topic: "caregivers",
    question: "Can a co trustee approve?",
    answer: [
      [COTRUSTEE_APPROVE],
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
    topic: "caregivers",
    question: "Who sees what?",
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
    id: "cg-bank",
    topic: "caregivers",
    question: "Do I need my parent's bank login?",
    answer: [
      [
        "Whether you need a parent's bank login, and how funding works when the money is in someone else's account, is not settled yet.",
        // TODO(product): confirm funding source and bank login
        { todo: "product", text: "funding source and bank login needs to confirm" },
      ],
      ["Questions before you start? Call ", { tel: true }, "."],
    ],
  },
  {
    id: "family",
    topic: "caregivers",
    gate: "faqFamilyApprovals",
    helpHidden: true, // cg-cotrustee covers it on /help
    question: "Can family members approve payments?",
    answer: GATED.faqFamilyApprovals.text
      ? [[GATED.faqFamilyApprovals.text]]
      : [
          [
            // COUNSEL REVIEW: faqFamilyApprovals has no approved draft; cg-cotrustee wording as fallback
            COTRUSTEE_APPROVE,
          ],
        ],
  },

  // ---------- Account and sign in ----------
  {
    id: "ac-signin",
    topic: "account",
    question: "How do I sign in?",
    answer: [["Use the sign-in page: ", { href: SIGN_IN_URL, label: "Sign in to Fidura", live: true }, "."]],
  },
  {
    id: "ac-password",
    topic: "account",
    question: "I forgot my password. What do I do?",
    answer: [
      [
        "Call us at ",
        { tel: true },
        " and we'll help you get back into your account.",
        // TODO(product): confirm password reset flow
        { todo: "product", text: "confirm password reset flow" },
      ],
    ],
  },
  {
    id: "ac-close",
    topic: "account",
    question: "How do I close my account?",
    answer: [
      [
        "Call us at ",
        { tel: true },
        ` or email ${SUPPORT_EMAIL.address} and we'll help.`,
        // TODO(product): confirm account closure steps
        { todo: "product", text: "confirm account closure steps" },
      ],
    ],
  },
];

const BY_ID = new Map(FAQS.map((e) => [e.id, e]));

export function faqById(id: string): FaqEntry {
  const entry = BY_ID.get(id);
  if (!entry) throw new Error(`Unknown FAQ id: ${id}`);
  return entry;
}

export function faqsByIds(ids: readonly string[]): FaqEntry[] {
  return ids.map(faqById);
}

/** Entries listed under a /help topic, in source order. */
export function faqsByTopic(topicId: FaqTopicId): FaqEntry[] {
  return FAQS.filter((e) => e.topic === topicId && !e.helpHidden);
}

/** Plain text of an answer for JSON-LD: tel -> phone, link -> label, todo and qr dropped. */
export function faqPlainText(entry: FaqEntry): string {
  return entry.answer
    .map((parts) =>
      parts
        .map((p) => {
          if (typeof p === "string") return p;
          if ("tel" in p) return SUPPORT_PHONE.display;
          if ("href" in p) return p.label;
          return "";
        })
        .join(""),
    )
    .join(" ");
}

/** Which entries each page renders, in order. `open` ids start expanded. */
export const FAQ_SETS = {
  /** Home: entries render only when their gate is approved; `open` = key questions. */
  home: {
    ids: ["bank", "holds", "cost", "recipient", "id", "lost", "family", "group"],
    open: ["bank", "holds", "cost", "recipient"],
  },
  caregivers: {
    ids: ["cg-poa", "cg-siblings", "cg-records", "cg-cotrustee", "cg-roles", "cg-id", "cg-bank"],
    open: ["cg-poa", "cg-records"],
  },
  seniors: {
    ids: ["sr-safe", "sr-mail", "sr-phone", "sr-cost", "sr-stuck"],
    open: ["sr-safe"],
  },
  pricing: {
    ids: ["pr-signup", "pr-hidden", "pr-cheapest", "pr-instant", "pr-physical"],
    open: [],
  },
  receive: {
    ids: ["rc-account", "rc-qr", "rc-options", "rc-nophone", "rc-wrongsite", "rc-call"],
    open: [],
  },
} as const satisfies Record<string, { ids: readonly string[]; open: readonly string[] }>;
