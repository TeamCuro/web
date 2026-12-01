// /compare table data (FE-154). The page renders from this file; change copy here only.
import { SUPPORT_PHONE } from "./contact";
import { BANK_FUNDING_CENTS, formatUsd } from "./pricing";

export type Source = { label: string; href: string; verified: boolean };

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
export type CompareRow = { key: string; label: string; cells: Record<OptionKey, Cell> };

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
    cells: {
      fidura: { text: `${formatUsd(BANK_FUNDING_CENTS)} from your bank`, link: "/pricing" },
      check: {
        text: "A check and a stamp",
        extra: { text: "Mail with proof of delivery, about $5.55 plus a stamp" },
      },
      moneyOrder: t("About $2.65"),
      cashier: t("$10–$15"),
      apps: t("Free from a bank account"),
      trueLink: t("$12 per month"),
    },
  },
  {
    key: "trip",
    label: "Trip to the bank or post office",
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
