import { test } from "node:test";
import assert from "node:assert/strict";
import {
  CARD_FUNDING_BPS,
  CARD_FUNDING_FIXED_CENTS,
  CARD_FUNDING_LABEL,
  INSTANT_PAYOUT_BPS,
  INSTANT_PAYOUT_LABEL,
  SHOW_WALLET_PAYOUT,
  bankFundingFeeCents,
  cardFundingFeeCents,
  formatUsd,
  instantPayoutFeeCents,
  pricingExamples,
} from "../../lib/pricing.ts";

test("constants match published rates", () => {
  assert.equal(CARD_FUNDING_BPS, 290);
  assert.equal(CARD_FUNDING_FIXED_CENTS, 30);
  assert.equal(INSTANT_PAYOUT_BPS, 150);
  assert.equal(CARD_FUNDING_LABEL, "2.9% + $0.30");
  assert.equal(INSTANT_PAYOUT_LABEL, "1.5%");
});

test("worked example amounts equal constants and expected literals", () => {
  assert.equal(formatUsd(bankFundingFeeCents()), "$0");
  assert.equal(formatUsd(cardFundingFeeCents(250_00)), "$7.55");
  assert.equal(formatUsd(instantPayoutFeeCents(250_00)), "$3.75");
  assert.equal(formatUsd(cardFundingFeeCents(1000_00)), "$29.30");
  // Independent integer check: 2.9% of 25000 = 725, +30 = 755; 1.5% of 25000 = 375; 2.9% of 100000 = 2900, +30.
  assert.equal(cardFundingFeeCents(25000), 755);
  assert.equal(instantPayoutFeeCents(25000), 375);
  assert.equal(cardFundingFeeCents(100000), 2930);
});

test("pricingExamples renders the spec cards", () => {
  const ex = pricingExamples();
  assert.deepEqual(
    ex.map((e) => [e.label, e.amount, e.amountSuffix, e.note, Boolean(e.cheapest)]),
    [
      ["$250 from your bank", "$0", undefined, "Paid from your bank account.", true],
      ["The same check by debit card", "$7.55", undefined, "2.9% + $0.30, paid by you.", false],
      ["If the person you pay picks instant", "$3.75", "from their payment", "1.5% fee, taken from their payment.", false],
      ["$1,000 by debit card", "$29.30", undefined, "2.9% + $0.30. From your bank it's $0.", false],
    ],
  );
});

test("formatUsd", () => {
  assert.equal(formatUsd(0), "$0");
  assert.equal(formatUsd(5), "$0.05");
  assert.equal(formatUsd(755), "$7.55");
  assert.equal(formatUsd(100000), "$1,000");
  assert.equal(formatUsd(123456789), "$1,234,567.89");
});

test("wallet payout row stays hidden pending counsel", () => {
  assert.equal(SHOW_WALLET_PAYOUT, false);
});
