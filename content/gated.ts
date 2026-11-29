// Single config for copy held back until counsel or product approves it (Epic 05).
// A gated line never renders while its entry has approved: false.
import { PRIVACY_LINE } from "@/lib/messaging";

export type GateOwner = "counsel" | "product";

export interface GatedEntry {
  owner: GateOwner;
  /** Approved wording, or null when no draft exists yet. */
  text: string | null;
  /** Flip to true only after the owner signs off. */
  approved: boolean;
  /** What it covers, where it is used, review ticket. */
  note: string;
}

export const GATED = {
  privacyLine: {
    owner: "counsel",
    text: PRIVACY_LINE,
    approved: false,
    note: "Account number never appears on the check, and any 'never appears on it' wording. C02, WEB 04.3-4",
  },
  notABank: {
    owner: "counsel",
    text: "Fidura is not a bank. Payments are processed by Stripe and held with its partner financial institutions.",
    approved: false,
    note: "Not-a-bank disclosure under the trust row. Counsel sign-off.",
  },
  timingClaims: {
    owner: "product",
    text: null,
    approved: false,
    note: "'instantly', 'in seconds', 'lands immediately', 'fast'. The option name 'instant pay' is not a timing claim. Product sign-off.",
  },
  trackingClaims: {
    owner: "product",
    text: null,
    approved: false,
    note: "Tracking shows 'received' or 'deposited', the Deposited stage, the phone Deposited screen. Product sign-off.",
  },
  mailedCheckFees: {
    owner: "product",
    text: null,
    approved: false,
    note: "Any fee claim that covers mailed checks. Product sign-off.",
  },
  uncashedRefund: {
    owner: "product",
    text: "If a check is never cashed, the money comes back to you",
    approved: false,
    note: "Uncashed check refund line. Product sign-off.",
  },
  payoutTiming: {
    owner: "product",
    text: null,
    approved: false,
    note: "Payout timing per option. Product sign-off.",
  },
  faqIsBank: {
    owner: "counsel",
    text: "No. Fidura is not a bank. Stripe processes our payments, and Stripe and its partner financial institutions hold your money until the person you pay receives it.",
    approved: false,
    note: "FAQ: Is Fidura a bank? Counsel sign-off.",
  },
  faqWhoHolds: {
    owner: "counsel",
    text: "Stripe and its partner financial institutions hold it until the person you pay receives it.",
    approved: false,
    note: "FAQ: Who holds my money? Counsel sign-off.",
  },
  faqCost: {
    owner: "counsel",
    text: "$0 to send from your bank account and $0 for a standard bank deposit. Paying by debit card costs 2.9% + $0.30. No monthly fees.",
    approved: false,
    note: "FAQ: What does it cost? Counsel sign-off.",
  },
  faqRecipient: {
    owner: "counsel",
    text: "They scan the code on the check with their phone and choose how to get paid. They don't need a Fidura account.",
    approved: false,
    note: "FAQ: What does the person I pay do? Counsel sign-off.",
  },
  faqWhyId: {
    owner: "counsel",
    text: null,
    approved: false,
    note: "FAQ: Why do you ask for ID? No approved draft. Counsel sign-off.",
  },
  faqLostOrUncashed: {
    owner: "counsel",
    text: null,
    approved: false,
    note: "FAQ: Lost or uncashed checks. No approved draft. Counsel sign-off.",
  },
  faqFamilyApprovals: {
    owner: "counsel",
    text: null,
    approved: false,
    note: "FAQ: Family approvals. No approved draft. Counsel sign-off.",
  },
  faqCuroGroup: {
    owner: "counsel",
    text: null,
    approved: false,
    note: "FAQ: Is Fidura related to CURO Group? No approved draft. Counsel sign-off.",
  },
} as const satisfies Record<string, GatedEntry>;

export type GateId = keyof typeof GATED;

/** A phrase that shows `on` when its gate is approved, otherwise `off` (default empty). */
export type GatedPart = { gate: GateId; on: string; off?: string };
export type CopyParts = ReadonlyArray<string | GatedPart>;

// Gated phrases used inside sentences on the home page. Counsel and product approve here: flip a gate above, never edit copy elsewhere.
export const GATED_PHRASES = {
  privacyAndPerson: { gate: "privacyLine", on: `${PRIVACY_LINE.slice(0, -1)}, and the person`, off: "The person" },
  privacyClause: { gate: "privacyLine", on: `, and ${PRIVACY_LINE.charAt(0).toLowerCase()}${PRIVACY_LINE.slice(1, -1)}` },
  privacyOnIt: { gate: "privacyLine", on: " Your account number never appears on it." },
  privacySentence: { gate: "privacyLine", on: ` ${PRIVACY_LINE}` },
  instantly: { gate: "timingClaims", on: " instantly" },
  inSeconds: { gate: "timingClaims", on: " in seconds" },
  fastForPayee: { gate: "timingClaims", on: "Fast for the person you pay" },
  stepSeeItLand: { gate: "trackingClaims", on: "You see it land", off: "Every step is saved" },
  stepReceivedPaid: { gate: "trackingClaims", on: "See when it\u2019s received and when it\u2019s paid. " },
} as const satisfies Record<string, GatedPart>;

/** The Deposited stage of the check timeline, shown only when trackingClaims is approved. */
export const DEPOSITED_STAGE = { gate: "trackingClaims", label: "Deposited", sub: "Money reaches them" } as const;


export function isApproved(id: GateId): boolean {
  return GATED[id].approved;
}

/** Approved text for a gate, or null while held or when no draft exists. */
export function gatedText(id: GateId): string | null {
  const entry: GatedEntry = GATED[id];
  return entry.approved ? entry.text : null;
}

export function resolveCopy(parts: CopyParts): string {
  return parts
    .map((p) => (typeof p === "string" ? p : isApproved(p.gate) ? p.on : (p.off ?? "")))
    .join("");
}
