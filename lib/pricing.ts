// Single source of truth for Fidura prices. Integer cents and basis points only (no float math).
// No "@/" imports: tests import this file directly with a relative .ts path.

/** Card funding, paid by the sender: 2.9% + $0.30. */
export const CARD_FUNDING_BPS = 290;
export const CARD_FUNDING_FIXED_CENTS = 30;
/** Instant payout to a debit card, deducted from the recipient's payment: 1.5%. */
export const INSTANT_PAYOUT_BPS = 150;
/** Bank funding and standard ACH bank deposit are free. */
export const BANK_FUNDING_CENTS = 0;
export const STANDARD_PAYOUT_CENTS = 0;

// TODO(product): confirm payout timing. null renders a visible TodoMark; never write a timing claim until product signs off (GATED.payoutTiming).
export const PAYOUT_TIMING: { standard: string | null; instant: string | null } = { standard: null, instant: null };

/** Wallet payout row on /pricing. Hidden until counsel clears it. */
export const SHOW_WALLET_PAYOUT = false;

/** amount * bps / 10000, rounded half up, in integer cents. */
function percentOf(amountCents: number, bps: number): number {
  return Math.floor((amountCents * bps + 5000) / 10000);
}

export function cardFundingFeeCents(amountCents: number): number {
  return percentOf(amountCents, CARD_FUNDING_BPS) + CARD_FUNDING_FIXED_CENTS;
}

export function instantPayoutFeeCents(amountCents: number): number {
  return percentOf(amountCents, INSTANT_PAYOUT_BPS);
}

export function bankFundingFeeCents(): number {
  return BANK_FUNDING_CENTS;
}

/** 0 -> "$0", 100000 -> "$1,000", 755 -> "$7.55". Whole dollars drop the cents. */
export function formatUsd(cents: number): string {
  const whole = Math.floor(cents / 100);
  const rem = cents % 100;
  const dollars = String(whole).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return rem === 0 ? `$${dollars}` : `$${dollars}.${String(rem).padStart(2, "0")}`;
}

function formatPercent(bps: number): string {
  const whole = Math.floor(bps / 100);
  const rem = bps % 100;
  if (rem === 0) return `${whole}%`;
  const frac = rem % 10 === 0 ? String(rem / 10) : String(rem).padStart(2, "0");
  return `${whole}.${frac}%`;
}

/** "$0.30": fixed fees are always shown with cents. */
function formatFixed(cents: number): string {
  return `$${Math.floor(cents / 100)}.${String(cents % 100).padStart(2, "0")}`;
}

/** "2.9% + $0.30" */
export const CARD_FUNDING_LABEL = `${formatPercent(CARD_FUNDING_BPS)} + ${formatFixed(CARD_FUNDING_FIXED_CENTS)}`;
/** "1.5%" */
export const INSTANT_PAYOUT_LABEL = formatPercent(INSTANT_PAYOUT_BPS);

export const EXAMPLE_SMALL_CENTS = 250_00;
export const EXAMPLE_LARGE_CENTS = 1000_00;

export type PricingExample = {
  key: string;
  label: string;
  amount: string;
  /** Small text after the amount, e.g. "from their payment". */
  amountSuffix?: string;
  note: string;
  cheapest?: boolean;
};

export function pricingExamples(): PricingExample[] {
  const small = formatUsd(EXAMPLE_SMALL_CENTS);
  const large = formatUsd(EXAMPLE_LARGE_CENTS);
  return [
    {
      key: "bank",
      label: `${small} from your bank`,
      amount: formatUsd(bankFundingFeeCents()),
      note: "Paid from your bank account.",
      cheapest: true,
    },
    {
      key: "card",
      label: "The same check by debit card",
      amount: formatUsd(cardFundingFeeCents(EXAMPLE_SMALL_CENTS)),
      note: `${CARD_FUNDING_LABEL}, paid by you.`,
    },
    {
      key: "instant",
      label: "If the person you pay picks instant",
      amount: formatUsd(instantPayoutFeeCents(EXAMPLE_SMALL_CENTS)),
      amountSuffix: "from their payment",
      note: `${INSTANT_PAYOUT_LABEL} fee, taken from their payment.`,
    },
    {
      key: "card-large",
      label: `${large} by debit card`,
      amount: formatUsd(cardFundingFeeCents(EXAMPLE_LARGE_CENTS)),
      note: `${CARD_FUNDING_LABEL}. From your bank it's ${formatUsd(bankFundingFeeCents())}.`,
    },
  ];
}
