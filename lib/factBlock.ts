// Single source of company facts. The footer, Organization JSON-LD (lib/schema.ts), /about and
// /contact all read from here. Phone and email stay defined in lib/contact.ts (re-exported below).
import { SUPPORT_EMAIL, SUPPORT_PHONE } from "@/lib/contact";
import { FLAGS } from "@/lib/flags";
import { GATED_PHRASES, isApproved, resolveCopy } from "@/content/gated";
import { FOUNDER } from "@/content/founder";

/** A value not decided yet. Renders as a visible TodoMark, never as a fact; omitted from JSON-LD. */
export type Placeholder = `TODO_${string}`;
export function isPlaceholder(v: unknown): v is Placeholder {
  return typeof v === "string" && v.startsWith("TODO_");
}

// Gate-resolved positioning line: timing and tracking claims appear only when approved (content/gated.ts),
// optional approvals only when FLAGS.approvalsEnabled. Same wording as POSITIONING_LINE when all are on.
const POSITIONING = resolveCopy([
  "Fidura lets you write a check online and print, mail, or send it",
  GATED_PHRASES.instantly,
  ", with ",
  ...(isApproved("trackingClaims") ? ["tracking, "] : []),
  ...(FLAGS.approvalsEnabled ? ["optional approvals, "] : []),
  "a record of every payment, and your account number kept off the check.",
]);

export const FACTS = {
  name: "Fidura",
  formerName: "CuroPay",
  legalName: "Curo Co LLC",
  address: {
    street: "600 Boulevard South, Ste 104",
    locality: "Huntsville",
    region: "AL",
    postalCode: "35802",
    country: "US",
  },
  phone: SUPPORT_PHONE,
  email: SUPPORT_EMAIL,
  hours: SUPPORT_PHONE.hours,
  // TODO(Billy): founding date (ISO YYYY-MM-DD) not decided yet.
  foundingDate: "TODO_FOUNDING_DATE" as string,
  // TODO(Billy): real bios and photos.
  founders: [{ name: FOUNDER.name, role: FOUNDER.role, bio: "TODO_FOUNDER_BIO" as string, photo: FOUNDER.photo }],
  positioning: POSITIONING,
  independence: "Fidura (formerly CuroPay) is an independent company based in Huntsville, Alabama.",
} as const;

/** Street line, then city line. */
export function addressLines(): [string, string] {
  const a = FACTS.address;
  return [a.street, `${a.locality}, ${a.region} ${a.postalCode}`];
}

export function formatAddressLine(): string {
  const a = FACTS.address;
  return `${a.street}, ${a.locality}, ${a.region} ${a.postalCode}`;
}

// Footer fact line.
export const FACT_BLOCK: string | null = `${FACTS.legalName} · ${formatAddressLine()}`;
