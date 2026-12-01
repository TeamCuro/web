import type { TodoOwner } from "@/components/TodoMark";
import { gatedText } from "@/content/gated";
import { FLAGS } from "@/lib/flags";

// Copy for the /caregivers and /seniors pages. Edit strings here, not in page code.

// TODO(ops): flip to true once assisted setup is staffed. Copy: "Call us and we'll set it up with you".
export const ASSISTED_SETUP_STAFFED = false;

export const CAREGIVERS = {
  meta: {
    title: "Pay a Parent's Bills as a Caregiver, POA, or Trustee | Fidura",
    description:
      "Write checks online for a parent or relative and keep a payment history you can share with family, an attorney, or a CPA.",
  },
  hero: {
    h1: "Pay bills for someone you care for.",
    body: "If you help a parent or relative pay bills as a caregiver, trustee, or agent under a power of attorney, write checks online and keep a record you can share.",
    contactLabel: "Talk to us about setup",
    phoneLabel: "Setup or ID questions? Call",
  },
  record: {
    title: "Payment history",
    sampleLabel: "Sample data",
    body: "Download your payment history when a family member, attorney, or CPA asks for your records.",
    rows: [
      { payee: "Sunrise Home Care", amount: "$1,250.00", sender: "Maria" },
      { payee: "City Utilities", amount: "$84.20", sender: "Maria" },
      { payee: "Meadow Pharmacy", amount: "$36.75", sender: "Maria" },
    ],
  },
  workflow: {
    h2: "How to pay a bill with Fidura",
    steps: [
      { title: "Write the check", body: "Enter the payee and amount. Add a memo if you want to record what the bill is for." },
      { title: "Choose how to send and pay", body: "Send the check online or print and mail it yourself. Fund it from a bank account or with a debit card." },
      { title: "Review and send", body: "Check the details and any fee before you confirm. The person you pay scans the code to get paid and does not need a Fidura account." },
    ],
    compareLabel: "Compare payment options",
    pricingLabel: "See fees and delivery options",
  },
  approval: {
    h2: "Ask someone to approve a payment",
    // COUNSEL: approval described as automatic only when an approval rule is set (WEB 06.5).
    body: "When you set an approval rule, a payment over the limit waits for the right person to sign off.",
    sample: "For example, a $1,250 payment to Sunrise Home Care waits for approval if you set a $1,000 limit.",
  },
  faq: { h2: "Questions before you set up Fidura" },
  partnerLink: {
    text: "Referring a client as an elder law attorney, CPA, or community bank?",
    button: "See our partner program",
  },
  closing: {
    h2: "Ready to pay your first bill?",
    price: "Free to send from your bank account. No monthly fees.",
    body: "Questions about paying on someone else's behalf? Talk to Fidura before you start.",
  },
} as const;

export const SENIORS = {
  meta: {
    title: "Write a Check Online and Mail It Yourself | Fidura",
    description: "Write a check online, print it at home, and mail it yourself. The person you pay scans the code to get paid. Call Fidura if you have questions.",
  },
  faq: { h2: "Questions before you send a check" },
  hero: {
    h1: "Write a check online.",
    lede: "Print it at home and mail it yourself, or hand it to the person you’re paying.",
    sampleNote: "This sample code won’t scan.",
  },
  steps: {
    h2: "How to send a printed check",
    items: [
      { id: "sr-write", title: "Write the check", body: "Enter who you’re paying and the amount. Review the details and any fee before you confirm." },
      { id: "sr-print", title: "Print and deliver it", body: "Print the check, then mail it yourself or hand it to the person you’re paying." },
      { id: "scan-h", title: "They scan to get paid", body: "The person you pay scans the check’s code with their phone camera and chooses how to get paid. They don’t need a Fidura account." },
    ],
    help: "Need help scanning a check? Call us.",
    pricingLabel: "See fees and delivery options",
    compareLabel: "Compare ways to pay",
  },
  mailTheft: {
    h2: "Mail theft and check washing",
    body: "Check washing is when someone changes the name or amount on a stolen check. A Fidura check uses a code the person you pay scans to get paid.",
    sourceLabel: "Read FinCEN’s guide to check fraud",
    sourceHref: "https://www.fincen.gov/news/news-releases/fincen-issues-depth-analysis-check-fraud-related-mail-theft",
  },
  band: {
    h2: "Ready to write your first check?",
    body: "Create an account to start, or call us with questions.",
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

export const CAREGIVER_FAQ: AudienceFaqItem[] = [
  {
    id: "cg-poa",
    question: "Can I pay my parent's bills with power of attorney?",
    open: true,
    answer: [
      [
        // COUNSEL: Terms 6 (delegated access); no legal sufficiency claim.
        "An account owner can authorize someone to send payments on their behalf. If you're acting under a power of attorney, read the ",
        { href: "/terms#t-6", label: "terms for delegated access", live: true },
        ". For help with your setup, call ",
        { tel: true },
        ".",
      ],
    ],
  },
  {
    id: "cg-siblings",
    question: "Can I share my payment history with family?",
    open: false,
    answer: [["You can download your payment history and share it with a family member who needs to see it."]],
  },
  {
    id: "cg-records",
    question: "How can I prepare for an annual accounting?",
    open: false,
    answer: [
      [
        // COUNSEL: record claim; no promise of legal or tax sufficiency.
        "Download your payment history to share with your attorney or CPA. Ask them what records your accounting requires.",
      ],
    ],
  },
  ...(FLAGS.approvalsEnabled
    ? [{
        id: "cg-cotrustee",
        question: "Can a co-trustee approve a payment?",
        open: false,
        answer: [["When you set an approval rule, the designated approver signs off on payments over the limit."]],
      }]
    : []),
  {
    id: "cg-id",
    question: "What ID will we need?",
    open: false,
    answer: [
      [
        ...(FLAGS.identityChecksLive ? ["Senders verify their identity before making a payment. "] : []),
        "To ask what you or the person you help needs to provide, call ",
        { tel: true },
        ".",
      ],
    ],
  },
  {
    id: "cg-bank",
    question: "How do I pay from an account I manage?",
    open: false,
    answer: [["For help with funding and bank access before you start, call ", { tel: true }, "."]],
  },
];

const lostCheckAnswer = gatedText("faqLostOrUncashed");

export const SENIOR_FAQ: AudienceFaqItem[] = [
  {
    id: "sr-phone",
    question: "Do I need a smartphone to write a check?",
    open: true,
    answer: [
      [
        "You can write the check on a computer and print it. The person you pay uses their phone to scan the code. If you’re unsure what will work for you, call ",
        { tel: true },
        ".",
      ],
    ],
  },
  {
    id: "sr-cost",
    question: "What does it cost to send a check?",
    open: false,
    answer: [
      ["There’s no monthly fee. Review the fee for your payment before you confirm."],
      [{ href: "/pricing", label: "See fees and delivery options", live: true }],
    ],
  },
  {
    id: "sr-stuck",
    question: "What if my check is lost or uncashed?",
    open: false,
    answer: lostCheckAnswer
      ? [[lostCheckAnswer]]
      : [["For help with a lost or uncashed check, call ", { tel: true }, " before you send a replacement."]],
  },
];
