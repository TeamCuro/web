// /compare table data (FE-154). The page renders from this file; change copy here only.
import { SUPPORT_PHONE } from "./contact";
import { BANK_FUNDING_CENTS, formatUsd } from "./pricing";
import { FLAGS } from "./flags";
import { isApproved } from "@/content/gated";

/** `what` is read by screen readers after the visible label so every source link has a distinct name. */
export type Source = { label: string; what: string; href: string; verified: boolean };

export type Cell = {
  /** Leading Yes/No shown with an icon and the word (never color alone). */
  verdict?: "yes" | "no";
  /** Separator after the verdict word. Defaults to a period. */
  sep?: string;
  text?: string;
  /** Internal link on the cell text. */
  link?: string;
  sources?: Source[];
};

export type CompareOption = { key: OptionKey; label: string };
/** `good` is the verdict word that is the good answer for this row (icon and colour follow it, not the word). */
export type CompareRow = { key: string; label: string; good: "yes" | "no"; cells: Record<OptionKey, Cell> };

/** Shown near the table title as "Last reviewed <LAST_REVIEWED>." Update when the sourced figures are rechecked. */
export const LAST_REVIEWED = "November 2026";

const USPS_MONEY_ORDERS: Source = { label: "Source: USPS", what: "money order pricing and replacement", href: "https://www.usps.com/shop/money-orders.htm", verified: true };
const USPS_EXTRA_SERVICES: Source = { label: "Source: USPS", what: "mailing services and fees", href: "https://www.usps.com/ship/insurance-extra-services.htm", verified: true };
const WELLS_FEES: Source = { label: "Source: Wells Fargo", what: "cashier’s check fees and ordering", href: "https://www.wellsfargo.com/online-banking/service-fees/", verified: true };
const VENMO_FEES: Source = { label: "Source: Venmo", what: "fees page", href: "https://venmo.com/resources/our-fees", verified: true };
const ZELLE_FEES: Source = { label: "Source: Zelle", what: "fees page", href: "https://www.zelle.com/faq/are-there-any-fees-send-money-using-zelle", verified: true };
export const TRUE_LINK_FEES: Source = { label: "Source: True Link", what: "prepaid card fees by plan", href: "https://www.truelinkfinancial.com/prepaid-card/schedule-of-fees-and-charges", verified: true };

export const FTC_FAKE_CHECKS: Source = { label: "Source: FTC", what: "fake cashier’s check scams", href: "https://consumer.ftc.gov/fake-check-scams", verified: true };

export const USPS_MONEY_ORDER_REPLACEMENT = USPS_MONEY_ORDERS;
export const ZELLE_ENROLLMENT: Source = { label: "Source: Zelle", what: "recipient enrollment", href: "https://www.zelle.com/faq/what-if-person-i-am-sending-money-hasnt-enrolled-zelle", verified: true };
const ZELLE_SUPPORT: Source = { label: "Source: Zelle", what: "help with payments", href: "https://www.zelle.com/support/contact-support", verified: true };

export type OptionKey = "fidura" | "check" | "moneyOrder" | "cashier" | "apps" | "trueLink";

export const OPTIONS: CompareOption[] = [
  { key: "fidura", label: "Fidura" },
  { key: "check", label: "Personal check" },
  { key: "moneyOrder", label: "Money order" },
  { key: "cashier", label: "Cashier’s check" },
  { key: "apps", label: "Venmo and Zelle" },
  { key: "trueLink", label: "True Link" },
];

const yes = (text?: string, sep?: string): Cell => ({ verdict: "yes", text, sep });
const no = (text?: string, sep?: string): Cell => ({ verdict: "no", text, sep });
const t = (text: string): Cell => ({ text });

export const ROWS: CompareRow[] = [
  {
    key: "cost",
    label: "What you pay today",
    good: "yes",
    cells: {
      fidura: { text: `${formatUsd(BANK_FUNDING_CENTS)} with bank funding`, link: "/pricing" },
      check: { text: "Cost of the check and any postage", sources: [USPS_EXTRA_SERVICES] },
      moneyOrder: { text: "USPS charges $2.65 up to $500", sources: [USPS_MONEY_ORDERS] },
      cashier: { text: "Varies by bank. Wells Fargo charges $10 per check", sources: [WELLS_FEES] },
      apps: { text: "Fees depend on the app and how you pay", sources: [VENMO_FEES, ZELLE_FEES] },
      trueLink: { text: "Monthly fee varies by card", sources: [TRUE_LINK_FEES] },
    },
  },
  {
    key: "trip",
    label: "Trip to the bank or post office",
    good: "no",
    cells: {
      fidura: no("Print at home"),
      check: no("Mail it"),
      moneyOrder: t("Usually bought in person"),
      cashier: t("Depends on the bank"),
      apps: no(),
      trueLink: no(),
    },
  },
  {
    key: "account",
    label: "Your account number on it",
    good: "no",
    cells: {
      fidura: isApproved("privacyLine") ? no("Never printed") : { text: "Ask Fidura", link: "/contact" },
      check: yes("typically printed along the bottom", ","),
      moneyOrder: no(),
      cashier: no(),
      apps: t("Not a check"),
      trueLink: t("Not a check"),
    },
  },
  {
    key: "sender",
    label: "Sender confirmed",
    good: "yes",
    cells: {
      fidura: FLAGS.identityChecksLive ? yes("Identity verified") : t("Planned at launch"),
      check: t("Bank account holder"),
      moneyOrder: t("Rules vary by seller"),
      cashier: t("Bank issues the check"),
      apps: t("Rules vary by provider"),
      trueLink: t("Ask True Link"),
    },
  },
  {
    key: "approvals",
    label: "Approvals for someone else’s money",
    good: "yes",
    cells: {
      fidura: FLAGS.approvalsEnabled ? yes("Set approval rules") : t("Not available yet"),
      check: t("Depends on the account"),
      moneyOrder: t("Handled separately"),
      cashier: t("Handled separately"),
      apps: t("Check with the provider"),
      trueLink: t("Spending controls on the card"),
    },
  },
  {
    key: "record",
    label: "Record of every payment",
    good: "yes",
    cells: {
      fidura: yes("Export it"),
      check: t("Bank statement"),
      moneyOrder: t("Your receipt stub"),
      cashier: t("Bank receipt"),
      apps: t("App history"),
      trueLink: t("Card history"),
    },
  },
  {
    key: "account-needed",
    label: "Does the person you pay need an account?",
    good: "no",
    cells: {
      fidura: no("They scan the code"),
      check: t("Deposit or cash it"),
      moneyOrder: t("Deposit or cash it"),
      cashier: t("Deposit or cash it"),
      apps: { ...yes("Venmo account or Zelle enrollment"), sources: [ZELLE_ENROLLMENT] },
      trueLink: t("Paid by card at stores"),
    },
  },
  {
    key: "lost",
    label: "If it’s lost or stolen",
    good: "yes",
    cells: {
      fidura: t(`Call Fidura at ${SUPPORT_PHONE.display}`),
      check: t("Ask your bank about stop payment"),
      moneyOrder: { text: "Contact the seller about a replacement", sources: [USPS_MONEY_ORDERS] },
      cashier: t("Contact the issuing bank"),
      apps: t("Contact the app or your bank"),
      trueLink: t("Contact True Link about the card"),
    },
  },
  {
    key: "phone",
    label: "Phone support",
    good: "yes",
    cells: {
      fidura: yes(SUPPORT_PHONE.display),
      check: t("Your bank"),
      moneyOrder: t("Post office or seller"),
      cashier: t("Your bank"),
      apps: { text: "Venmo support or your bank for Zelle", sources: [ZELLE_SUPPORT] },
      trueLink: t("Contact True Link"),
    },
  },
];
