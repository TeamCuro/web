// /compare table data (FE-154). The page renders from this file; change copy here only.
import { SUPPORT_PHONE } from "./contact";
import { BANK_FUNDING_CENTS, formatUsd } from "./pricing";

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
  /** Product still has to confirm this cell; the page shows a visible TODO marker. */
  todo?: string;
  sources?: Source[];
  extra?: { text: string; sources?: Source[] };
};

export type CompareOption = { key: OptionKey; label: string };
/** `good` is the verdict word that is the good answer for this row (icon and colour follow it, not the word). */
export type CompareRow = { key: string; label: string; good: "yes" | "no"; cells: Record<OptionKey, Cell> };

/** Shown near the table title as "Last reviewed <LAST_REVIEWED>." Update when the sourced figures are rechecked. */
export const LAST_REVIEWED = "November 2026";

export const USPS_MONEY_ORDERS: Source = { label: "Source: USPS", what: "money order price", href: "https://www.usps.com/shop/money-orders.htm", verified: true };
// TODO(source): USPS extra-services page not fetched; $5.55 not confirmed against it.
const USPS_EXTRA_SERVICES: Source = { label: "Source: USPS", what: "mail with proof of delivery price", href: "https://www.usps.com/ship/insurance-extra-services.htm", verified: false };
// TODO(source): Wells Fargo shows $10 (cashier's check) and $30 (outgoing domestic wire) in search results; the page itself was not fetched and the spec ranges ($10-$15, $25-$40) are not confirmed.
const WELLS_FEES: Source = { label: "Source: Wells Fargo fee schedule", what: "cashier’s check fee", href: "https://www.wellsfargo.com/online-banking/service-fees", verified: false };
const VENMO_FEES: Source = { label: "Source: Venmo", what: "fees page", href: "https://venmo.com/about/fees", verified: true };
// TODO(source): zelle.com returned 403 to the fetch tool; URL is the redirect target of the old zellepay.com FAQ.
const ZELLE_FEES: Source = { label: "Source: Zelle", what: "fees page", href: "https://www.zelle.com/faq/are-there-fees-using-zelle", verified: false };
// Seen in search results as True Link's own help page showing $12 (other True Link pages show $10).
export const TRUE_LINK_FEES: Source = { label: "Source: True Link", what: "True Link monthly fee", href: "https://help.truelinkfinancial.com/article/27-true-link-card-fees", verified: true };

export const FTC_FAKE_CHECKS: Source = { label: "Source: FTC", what: "fake cashier’s check scams", href: "https://consumer.ftc.gov/fake-check-scams", verified: true };

export const USPS_MONEY_ORDER_REPLACEMENT: Source = { ...USPS_MONEY_ORDERS, what: "money order replacement" };
const WELLS_WIRE: Source = { ...WELLS_FEES, what: "bank wire fee" };

/** Bank wire, not a column: shown in the "Other ways people pay" note under the table. */
export const WIRE_NOTE = { text: "$25\u2013$40", sources: [WELLS_WIRE] };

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
      fidura: { text: `${formatUsd(BANK_FUNDING_CENTS)} from your bank`, link: "/pricing" },
      check: {
        text: "A check and a stamp",
        extra: { text: "Mail with proof of delivery, about $5.55 plus a stamp", sources: [USPS_EXTRA_SERVICES] },
      },
      moneyOrder: { text: "About $2.65", sources: [USPS_MONEY_ORDERS] },
      cashier: { text: "$10–$15", sources: [WELLS_FEES] },
      apps: { text: "Free from a bank account", sources: [VENMO_FEES, ZELLE_FEES] },
      trueLink: { text: "$12 per month", sources: [TRUE_LINK_FEES] },
    },
  },
  {
    key: "trip",
    label: "Trip to the bank or post office",
    good: "no",
    cells: {
      fidura: no("Print at home"),
      check: no("Mail it"),
      moneyOrder: yes(),
      cashier: yes(),
      apps: no(),
      trueLink: no(),
    },
  },
  {
    key: "account",
    label: "Your account number on it",
    good: "no",
    cells: {
      fidura: no("Never printed"),
      check: yes("on every check", ","),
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
      fidura: yes("Photo ID and SSN"),
      check: no(),
      moneyOrder: no(),
      cashier: yes("at the bank", ","),
      apps: yes("by the app", ","),
      trueLink: yes("by True Link", ","),
    },
  },
  {
    key: "approvals",
    label: "Approvals for someone else’s money",
    good: "yes",
    cells: {
      fidura: yes("Set approval rules"),
      check: no(),
      moneyOrder: no(),
      cashier: no(),
      apps: no(),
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
      check: t("A bank, or a cashing fee"),
      moneyOrder: t("A bank, or a cashing fee"),
      cashier: t("A bank, or a cashing fee"),
      apps: yes("the same app", ","),
      trueLink: t("Paid by card at stores"),
    },
  },
  {
    key: "lost",
    label: "If it’s lost or stolen",
    good: "yes",
    cells: {
      fidura: { todo: "confirm lost or stolen handling" },
      check: t("Stop payment, often a fee"),
      moneyOrder: t("Refund claim, can take weeks"),
      cashier: t("A long wait for a replacement"),
      apps: t("Hard to reverse once sent"),
      trueLink: t("Freeze the card"),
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
      apps: t("In-app help"),
      trueLink: yes(),
    },
  },
];
