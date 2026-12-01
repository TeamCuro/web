import type { Metadata } from "next";
import Header from "@/components/Header";
import RegisterLink from "@/components/RegisterLink";
import Footer from "@/components/Footer";
import PhoneLink from "@/components/PhoneLink";
import ResponsiveTable from "@/components/ResponsiveTable";
import JsonLd from "@/components/JsonLd";
import { faqPageSchema, type FaqItem } from "@/lib/schema";
import {
  CARD_FUNDING_LABEL,
  INSTANT_PAYOUT_LABEL,
  SHOW_WALLET_PAYOUT,
  STANDARD_PAYOUT_CENTS,
  bankFundingFeeCents,
  formatUsd,
  pricingExamples,
} from "@/lib/pricing";

export const metadata: Metadata = {
  title: "Fidura Pricing: Free Bank Funded Checks, No Monthly Fee",
  description:
    "Fidura pricing: $0 for checks paid from your bank account and standard bank deposits, 2.9% + $0.30 to pay by debit card, instant payout to a debit card (1.5% fee). No monthly fees.",
};

// Single source for the visible FAQ and the FAQPage JSON-LD; keep them identical.
const PRICING_FAQ: readonly FaqItem[] = [
  {
    question: "Is there a signup or monthly fee?",
    answer: "No. There are no subscriptions, monthly fees, or signup fees.",
  },
  {
    question: "Are there any hidden fees?",
    answer: "No. Every fee is shown before you confirm a payment, so you see the exact cost up front.",
  },
  {
    question: "What\u2019s the cheapest way to send?",
    answer: "Pay from your bank account. Checks paid from your bank account and standard bank deposits are free.",
  },
  {
    question: "Who pays the instant payout fee?",
    answer: `The person you pay, only if they choose instant payout to a debit card (${INSTANT_PAYOUT_LABEL} fee). It comes out of their payment.`,
  },
  {
    question: "What about physical check delivery?",
    answer:
      "We\u2019re not publishing that fee yet. When it\u2019s available, you\u2019ll see the exact cost before you confirm the payment.",
  },
];

const EXAMPLES = pricingExamples();

export default function PricingPage() {
  return (
    <div className="curopay-site">
      <JsonLd data={faqPageSchema(PRICING_FAQ)} />
      <Header active="/pricing" />
      <main id="main" tabIndex={-1}>
        {/* HERO */}
        <section className="hero" style={{ paddingBottom: 40 }}>
          <div className="wrap wrap-narrow center" style={{ margin: "0 auto" }}>
            <h1 className="promise" style={{ maxWidth: "none", marginBottom: 8 }}>
              Pricing
            </h1>
            <p className="pr-zero" aria-hidden="true">
              {formatUsd(bankFundingFeeCents())}
            </p>
            <p className="pr-zero-line">
              <span className="rt-sr">{formatUsd(bankFundingFeeCents())} </span>to send a check from your bank.
            </p>
            <p className="lede" style={{ margin: "0 auto" }}>
              No subscriptions, no monthly fee, no signup fee. You pay only if you choose a card or an instant option, and you see the exact fee before you confirm.
            </p>
          </div>
        </section>

        {/* HIGHLIGHTS + TABLE */}
        <section className="sec-sm" style={{ paddingTop: 8 }}>
          <div className="wrap">
            <h2 className="rt-sr">Pricing at a glance</h2>
            <ul className="pr-ex">
              {EXAMPLES.map((ex) => (
                <li className={ex.cheapest ? "pr-card pr-card--best" : "pr-card"} key={ex.key}>
                  {ex.cheapest && <span className="pr-flag">Cheapest</span>}
                  <p className="pr-label">{ex.label}</p>
                  <p className="pr-amt">
                    {ex.amount}
                    {ex.amountSuffix && <span className="pr-amt-sfx"> {ex.amountSuffix}</span>}
                  </p>{" "}
                  {/* The space keeps the amount and note from merging into stat-shaped text for the claims checker. */}
                  <p className="pr-note">{ex.note}</p>
                </li>
              ))}
            </ul>
            <p className="pr-advice">Pay from your bank whenever you can. Use a card for speed, or when you can&rsquo;t link a bank.</p>

            <ResponsiveTable
              caption="What each way of paying costs"
              rowHeader="How you pay or get paid"
              columns={[
                { key: "fee", label: "Fee" },
                { key: "who", label: "Who pays" },
              ]}
              groups={[
                {
                  rows: [
                    {
                      key: "bank-check",
                      title: "Pay from your bank account",
                      sub: "The way most people send",
                      cells: { fee: <span className="rt-strong rt-free">{formatUsd(bankFundingFeeCents())}</span>, who: "Free for both" },
                    },
                    {
                      key: "card-check",
                      title: "Pay with a debit or prepaid card",
                      sub: "For speed, or when you can\u2019t link a bank",
                      cells: { fee: <span className="rt-strong">{CARD_FUNDING_LABEL}</span>, who: "You, the sender" },
                    },
                    {
                      key: "standard-payout",
                      title: "Standard bank deposit",
                      sub: "The person you pay picks this",
                      cells: { fee: <span className="rt-strong rt-free">{formatUsd(STANDARD_PAYOUT_CENTS)}</span>, who: "Free for both" },
                    },
                    {
                      key: "instant-payout",
                      title: "Instant payout to a debit card",
                      sub: "Lands right away",
                      cells: {
                        fee: <span className="rt-strong">{INSTANT_PAYOUT_LABEL}</span>,
                        who: "The person you pay, from their payment",
                      },
                    },
                  ],
                },
                {
                  label: "Coming later",
                  rows: [
                    {
                      key: "physical-check",
                      title: "Physical check delivery",
                      badge: "Coming soon",
                      sub: "We print and mail it for you",
                      cells: { fee: "Price not set yet", who: "Not available yet" },
                    },
                    ...(SHOW_WALLET_PAYOUT
                      ? [
                          {
                            key: "wallet-payout",
                            title: "Fidura Wallet payout",
                            badge: "Coming soon",
                            sub: "The person you pay keeps it in a Fidura Wallet",
                            cells: { fee: "Price not set yet", who: "Not available yet" },
                          },
                        ]
                      : []),
                  ],
                },
              ]}
            />
            <p className="fees-note">Fees are shown before confirmation and may change.</p>
          </div>
        </section>

        {/* FAQ */}
        <section className="sec bg-tint">
          <div className="wrap">
            <div className="sec-head center" style={{ margin: "0 auto 44px" }}>
              <span className="eyebrow" style={{ justifyContent: "center" }}>
                Pricing questions
              </span>
              <h2>No signup, monthly, or hidden fees.</h2>
            </div>
            <div className="faq">
              {PRICING_FAQ.map(({ question, answer }) => (
                <div className="faq-item" key={question}>
                  <h3>{question}</h3>
                  <p>{answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA BAND */}
        <section className="sec-sm">
          <div className="wrap">
            <div className="cta-band">
              <h2>Start sending for free.</h2>
              <p>Send from your bank at no cost. Pay only if you choose a card or instant option.</p>
              <div className="cta-row" style={{ justifyContent: "center" }}>
                <RegisterLink className="btn btn-white btn-lg" />
              </div>
              <div className="cta-phone"><PhoneLink placement="cta_band" tone="navy" /></div>
              <p className="pr-stripe">Payments processed by Stripe. Fees shown before you confirm.</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
