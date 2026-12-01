import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import { ClosingCallout, ClosingSignupActions } from "@/components/ClosingCallout";
import Footer from "@/components/Footer";
import ResponsiveTable, { Verdict } from "@/components/ResponsiveTable";
import { gatedText } from "@/content/gated";
import { SUPPORT_PHONE } from "@/lib/contact";
import { FLAGS } from "@/lib/flags";
import { defaultOpenGraph, defaultTwitter } from "@/lib/seo";
import { FTC_FAKE_CHECKS, LAST_REVIEWED, OPTIONS, ROWS, TRUE_LINK_FEES, USPS_MONEY_ORDER_REPLACEMENT, ZELLE_ENROLLMENT, type Cell, type Source } from "@/lib/compare-data";
import personalCheck from "@/public/illustrations/compare-personal-check.webp";
import paymentApp from "@/public/illustrations/compare-payment-app.webp";
import moneyOrder from "@/public/illustrations/compare-money-order.webp";
import fiduraCheck from "@/public/illustrations/compare-fidura-check.webp";

export const metadata: Metadata = {
  title: "Fidura vs Cashier's Checks, Money Orders, Zelle, and True Link",
  description:
    "Compare how much different ways to pay cost, what the recipient needs, and what records you can keep.",
  openGraph: { ...defaultOpenGraph, images: [] },
  twitter: { ...defaultTwitter, card: "summary", images: [] },
};

const CARD_ID_PREFIX = "payment-option";
const EXAMPLES = [
  { label: "Personal check", src: personalCheck },
  { label: "Payment app screen", src: paymentApp },
  { label: "Money order", src: moneyOrder },
  { label: "Fidura check", src: fiduraCheck },
];

function Sources({ list }: { list?: Source[] }) {
  return (
    <>
      {list?.map((src) => (
        <a className="cmpx-src" key={src.href} href={src.href} target="_blank" rel="noopener noreferrer">
          {src.label}
          <span className="rt-sr">
            , {src.what} (opens in new tab)
          </span>
        </a>
      ))}
    </>
  );
}

function Compare({
  id,
  title,
  intro,
  theirsLabel,
  theirs,
  ours,
  cta,
}: {
  id: string;
  title: string;
  intro: string;
  theirsLabel: string;
  theirs: ReactNode[];
  ours: ReactNode[];
  cta: ReactNode;
}) {
  return (
    <section className="sec-sm" aria-labelledby={id}>
      <div className="wrap">
        <div className="cmpx-sec">
          <h2 id={id}>{title}</h2>
          <p className="cmpx-intro">{intro}</p>
          <div className="cmpx-cols">
            <div className="cmpx-col">
              <h3>{theirsLabel}</h3>
              <ul>
                {theirs.map((x, i) => (
                  <li key={i}>{x}</li>
                ))}
              </ul>
            </div>
            <div className="cmpx-col cmpx-col--us">
              <h3>Fidura</h3>
              <ul>
                {ours.map((x, i) => (
                  <li key={i}>{x}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="cmpx-cta">{cta}</div>
        </div>
      </div>
    </section>
  );
}

function renderCell(c: Cell, good: "yes" | "no", phone?: boolean) {
  const body = c.link && c.text ? <Link href={c.link}>{c.text}</Link> : phone && c.text ? <a href={SUPPORT_PHONE.href}>{c.text}</a> : c.text;
  return (
    <>
      {c.verdict ? (
        <Verdict value={c.verdict} tone={c.verdict === good ? "good" : "bad"} sep={c.sep}>
          {body}
        </Verdict>
      ) : (
        body
      )}
      <Sources list={c.sources} />
    </>
  );
}

export default function ComparePage() {
  const privacy = gatedText("privacyLine");

  return (
    <div className="curopay-site">
      <Header active="/compare" />
      <main id="main" tabIndex={-1}>
        <section className="hero cmpx-hero">
          <div className="wrap">
            <h1 className="promise">
              Fidura vs cashier&rsquo;s checks, money orders, Zelle, and True Link
            </h1>
            <p className="lede">
              Compare costs, what the person you pay needs, and the record each option leaves behind.
            </p>
            <a className="hero-link" href="#compare-table">Jump to comparison</a>
          </div>
        </section>

        <section className="sec-tight cmpx-matrix" aria-labelledby="compare-table">
          <div className="wrap">
            <div className="cmpx-head">
              <h2 id="compare-table" tabIndex={-1}>How the payment options compare</h2>
              <p>{`Last reviewed ${LAST_REVIEWED}.`}</p>
            </div>
            <nav className="cmpx-jumps" aria-labelledby="cmpx-jump-label">
              <p id="cmpx-jump-label">Jump to a payment option</p>
              <ul role="list">
                {OPTIONS.map((option) => (
                  <li key={option.key}>
                    <a href={`#${CARD_ID_PREFIX}-${option.key}`}>{option.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="cmpx-table">
              <ResponsiveTable
                captionHidden
                cardHeading="h3"
                cardAxis="column"
                cardIdPrefix={CARD_ID_PREFIX}
                breakpoint="wide"
                caption="Fidura compared with a personal check, money order, cashier’s check, Venmo and Zelle, and True Link"
                rowHeader="Feature"
                columns={OPTIONS.map((o) => ({ key: o.key, label: o.label, emphasis: o.key === "fidura" }))}
                groups={[
                  {
                    rows: ROWS.map((r) => ({
                      key: r.key,
                      title: r.label,
                      cells: Object.fromEntries(OPTIONS.map((o) => [
                        o.key,
                        renderCell(r.cells[o.key], r.good, o.key === "fidura" && (r.key === "phone" || r.key === "lost")),
                      ])),
                    })),
                  },
                ]}
              />
            </div>
            <p className="cmpx-note">
              Check your provider&rsquo;s current fees before you pay. <Link href="/pricing">See all Fidura fees</Link>.
            </p>
          </div>
        </section>

        {FLAGS.compareArtifactSlots && (
          <section className="sec-sm bg-tint" aria-labelledby="cmpx-examples">
            <div className="wrap">
              <div className="cmpx-head">
                <h2 id="cmpx-examples">Illustrated payment examples</h2>
                <p>The documents and screen show sample details.</p>
              </div>
              <ul className="cmpx-slots" role="list">
                {EXAMPLES.map(({ label, src }) => (
                  <li key={label}>
                    <figure className="cmpx-slot">
                      <Image
                        src={src}
                        alt=""
                        sizes="(max-width: 900px) calc(50vw - 32px), (max-width: 1120px) calc(25vw - 24px), 256px"
                      />
                      <figcaption>{label}</figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <Compare
          id="vs-cashiers"
          title="Fidura vs. cashier&rsquo;s checks and money orders"
          intro="Choose the kind of check or money order your recipient accepts."
          theirsLabel="Cashier&rsquo;s checks and money orders"
          theirs={[
            "Ask the issuer how to buy one and what it charges.",
            <>
              Verify an unfamiliar cashier&rsquo;s check with the issuing bank. <Sources list={[FTC_FAKE_CHECKS]} />
            </>,
            <>
              USPS explains how to report a lost postal money order. <Sources list={[USPS_MONEY_ORDER_REPLACEMENT]} />
            </>,
          ]}
          ours={[
            "Write a check online, then print and mail it yourself.",
            "The person you pay scans the code on the check to get paid.",
            ...(privacy ? [privacy] : []),
          ]}
          cta={<Link href="/seniors" className="hero-link">See how to send a printed check</Link>}
        />

        <Compare
          id="vs-apps"
          title="Fidura vs. Venmo and Zelle"
          intro="Check what the recipient needs before you send."
          theirsLabel="Venmo and Zelle"
          theirs={[
            <>
              Recipients use Venmo or enroll in Zelle, depending on how you send. <Sources list={[ZELLE_ENROLLMENT]} />
            </>,
            "Use the provider&rsquo;s payment history to check what you sent.",
          ]}
          ours={[
            "The person you pay scans a code and can get paid without a Fidura account.",
            "Export your payment history when you need a copy.",
            ...(FLAGS.approvalsEnabled ? ["Set approval rules for the payments you manage."] : []),
          ]}
          cta={<Link href="/#how" className="hero-link">See how sending and receiving work</Link>}
        />

        <Compare
          id="vs-truelink"
          title="Fidura vs. True Link"
          intro="Compare a prepaid card for purchases with online checks for paying a person or a bill."
          theirsLabel="True Link (prepaid card)"
          theirs={[
            <>
              Monthly fees vary by card. <Sources list={[TRUE_LINK_FEES]} />
            </>,
            "The card offers spending controls.",
          ]}
          ours={["No monthly fee.", "Write a check to pay a bill or a person."]}
          cta={<Link href="/caregivers" className="hero-link">See how Fidura works for caregivers</Link>}
        />

        <ClosingCallout
          heading="Ready to write a check online?"
          description="Send it online or print and mail it yourself."
        >
          <ClosingSignupActions />
        </ClosingCallout>
      </main>
      <Footer />
    </div>
  );
}
