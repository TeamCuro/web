// Copy for the /caregivers and /seniors pages. Edit strings here, not in page code.

// TODO(scheduler): WEB 07.7-07.9, replace with the scheduler URL; staffing open (Billy)
export const WALKTHROUGH_HREF = "/contact";

// TODO(ops): flip to true once assisted setup is staffed. Copy: "Call us and we'll set it up with you".
export const ASSISTED_SETUP_STAFFED = false;

export const CAREGIVERS = {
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
    phoneBefore: "A real person answers at ",
    phoneAfter: ", ",
    phoneEnd: ".",
  },
  closing: {
    // TODO(product): confirm mailed-check fee (Epic 05) before keeping "$0"
    price: "$0 to send from your bank. No monthly fees.",
    body: "Get the controls and the record in one account you can share with the people who need to see it.",
  },
} as const;

export const SENIORS = {} as const;

// FAQ shared types. An answer is a list of paragraphs; each paragraph is a list of parts.
export type FaqOwner = "product" | "partner" | "ops" | "scheduler" | "counsel";
export type FaqPart =
  | string
  | { todo: FaqOwner; text: string }
  | { tel: true }
  | { href: string; label: string; live: boolean };
export interface AudienceFaqItem {
  id: string;
  question: string;
  open: boolean;
  answer: FaqPart[][];
}

const RECORD_CONTENTS =
  "Each payment is saved with who sent it, who approved it, the payee, the amount, and when it was paid.";
const RECORD_EXPORT: FaqPart = { todo: "product", text: "export format and contents to confirm" };
const RECORD_LIMITS =
  "Fidura keeps the record. It does not replace your attorney's or CPA's review, and it does not guarantee the record meets any court's or agency's requirements.";

export const CAREGIVER_FAQ: AudienceFaqItem[] = [
  {
    id: "cg-poa",
    question: "Can I pay my parent's bills with power of attorney?",
    open: true,
    answer: [
      [
        // COUNSEL: POA acceptance wording; no legal sufficiency claim
        "Many people who pay bills for a parent hold a power of attorney, and Fidura is built for that kind of work: approval limits, shared visibility, and a record of every payment. Whether Fidura can accept your power of attorney, and what documents it would need, is not settled yet.",
        { todo: "counsel", text: "POA acceptance and required documents to confirm" },
      ],
      ["Fidura does not give legal advice. Ask your attorney how your document applies to paying someone else's bills."],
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
      [RECORD_CONTENTS, " Export format: ", RECORD_EXPORT, " ", RECORD_LIMITS],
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
        "A Sender writes and sends payments up to their own limit, and sees every payment and record. An Approver signs off on payments over the limit and on rule changes. View only sees what was paid and when, and can't send or change anything.",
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
        { todo: "product", text: "funding source and bank login needs to confirm" },
      ],
      ["Questions before you start? Call ", { tel: true }, "."],
    ],
  },
];
