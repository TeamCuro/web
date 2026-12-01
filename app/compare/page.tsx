import type { Metadata } from "next";
import type { ReactNode } from "react";
import Header from "@/components/Header";
import RegisterLink from "@/components/RegisterLink";
import Footer from "@/components/Footer";
import PhoneLink from "@/components/PhoneLink";
import TrustRow from "@/components/TrustRow";
import Link from "next/link";
import ResponsiveTable, { Verdict } from "@/components/ResponsiveTable";
import TodoMark from "@/components/TodoMark";
import { PRIVACY_LINE } from "@/lib/messaging";
import { SUPPORT_PHONE } from "@/lib/contact";
import { BANK_FUNDING_CENTS, formatUsd } from "@/lib/pricing";
import { FLAGS } from "@/lib/flags";
import { FTC_FAKE_CHECKS, LAST_REVIEWED, OPTIONS, ROWS, TRUE_LINK_FEES, USPS_MONEY_ORDER_REPLACEMENT, WIRE_NOTE, type Cell, type Source } from "@/lib/compare-data";

export const metadata: Metadata = {
  title: "Fidura vs Cashier's Checks, Money Orders, Zelle, and True Link",
  description:
    "Compare Fidura with cashier's checks, money orders, Venmo and Zelle, and True Link on cost, verification, approvals, and records.",
};

const SLOTS = ["Personal check", "Payment app screen", "Money order", "Fidura check"];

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
      {c.todo && <TodoMark owner="product">{c.todo}</TodoMark>}
      {c.extra && (
        <span className="cmpx-extra">
          {c.extra.text}
          <Sources list={c.extra.sources} />
        </span>
      )}
    </>
  );
}

export default function ComparePage() {
  return (
    <div className="curopay-site">
      <Header active="/compare" />
      <main id="main" tabIndex={-1}>
        {/* HERO */}
        <section className="hero" style={{ paddingBottom: 48 }}>
          <div className="wrap wrap-narrow center" style={{ margin: "0 auto" }}>
            <span className="eyebrow" style={{ justifyContent: "center" }}>
              Fidura vs. the alternatives
            </span>
            <h1 className="promise" style={{ maxWidth: "none" }}>
              Fidura vs cashier&rsquo;s checks, money orders, Zelle, and True Link
            </h1>
            <p className="lede" style={{ margin: "0 auto" }}>
              The same familiar check, but identity-verified and built with the proof and control the alternatives
              leave out.
            </p>
          </div>
        </section>

        <section className="sec-tight" style={{ paddingTop: 8 }}>
          <div className="wrap">
            {FLAGS.compareArtifactSlots && (
              <ul className="cmpx-slots" aria-label="Examples of each payment type">
                {SLOTS.map((label) => (
                  <li className="cmpx-slot" key={label}>
                    <b>{label}</b>
                    <TodoMark owner="product">image comes from WEB 11.2</TodoMark>
                  </li>
                ))}
              </ul>
            )}

            <div className="cmpx-head">
              <h2 id="compare-table">How Fidura compares, side by side</h2>
              <p>{`Last reviewed ${LAST_REVIEWED}.`}</p>
            </div>
            <div className="cmpx-table">
              <ResponsiveTable
                captionHidden
                cardHeading="h3"
                cardAxis="column"
                breakpoint="wide"
                caption="Fidura compared with a personal check, money order, cashier’s check, Venmo and Zelle, and True Link"
                rowHeader="Feature"
                columns={OPTIONS.map((o) => ({ key: o.key, label: o.label, emphasis: o.key === "fidura" }))}
                groups={[
                  {
                    rows: ROWS.map((r) => ({
                      key: r.key,
                      title: r.label,
                      cells: Object.fromEntries(OPTIONS.map((o) => [o.key, renderCell(r.cells[o.key], r.good, r.key === "phone" && o.key === "fidura")])),
                    })),
                  },
                ]}
              />
            </div>
            <p className="cmpx-note">
              Other ways people pay: a bank wire is {WIRE_NOTE.text} <Sources list={WIRE_NOTE.sources} />. See every Fidura
              fee on the <Link href="/pricing">pricing page</Link>.
            </p>
          </div>
        </section>

        <Compare
          id="vs-cashiers"
          title="Fidura vs. cashier&rsquo;s checks and money orders"
          intro="The same familiar piece of paper, without the trip or your account details on it."
          theirsLabel="Cashier&rsquo;s checks and money orders"
          theirs={[
            "A trip and a fee every time.",
            <>
              Fake cashier&rsquo;s checks are a common scam. <Sources list={[FTC_FAKE_CHECKS]} />
            </>,
            <>
              Lost in the mail means a long wait. <Sources list={[USPS_MONEY_ORDER_REPLACEMENT]} />
            </>,
          ]}
          ours={[
            `Print at home. ${formatUsd(BANK_FUNDING_CENTS)} from your bank.`,
            "A code on every check shows it\u2019s real.",
            PRIVACY_LINE,
          ]}
          cta={<RegisterLink persona="general" className="btn btn-action btn-lg">Print your first check free</RegisterLink>}
        />

        <Compare
          id="vs-apps"
          title="Fidura vs. Venmo and Zelle"
          intro="Payment apps are fine between friends."
          theirsLabel="Venmo and Zelle"
          theirs={[
            "Built for paying people you already know. No co signing or approval rules for money you manage for someone else.",
            "Payment apps leave approvals, limits, and records for someone else\u2019s money up to you.",
            "The person you pay needs the same app.",
          ]}
          ours={[
            "Approval rules for money you manage for someone else.",
            "A record of every payment, and you can export it.",
            "The person you pay does not need an app. They scan the code.",
          ]}
          cta={<Link href="/seniors" className="btn btn-outline btn-lg">See how Fidura works for seniors</Link>}
        />

        <Compare
          id="vs-truelink"
          title="Fidura vs. True Link"
          intro="The closest option built for this job, but a different tool. True Link is a prepaid card. Fidura sends checks and bank payments."
          theirsLabel="True Link (prepaid card)"
          theirs={[
            <>
              $12 per month. <Sources list={[TRUE_LINK_FEES]} />
            </>,
            <>
              Not designed for recurring bill pay, rent, or reimbursement.{" "}
              <TodoMark owner="counsel">verify against True Link&rsquo;s pages</TodoMark>
            </>,
          ]}
          ours={[`No monthly fee. ${formatUsd(BANK_FUNDING_CENTS)} from your bank.`, "Pays bills, rent, and people by check or bank deposit."]}
          cta={<Link href="/caregivers" className="btn btn-outline btn-lg">See how approvals work for families</Link>}
        />

        {/* ONE-LINE FRAME */}
        <section className="sec bg-navy">
          <div className="wrap wrap-narrow center" style={{ margin: "0 auto" }}>
            <p className="lede" style={{ color: "var(--fg-on-navy-strong)", margin: 0 }}>
              Fidura moves the money and keeps the proof: verified sender, money set aside first, approvals on record.
            </p>
          </div>
        </section>

        {/* CTA BAND */}
        <section className="sec-sm">
          <div className="wrap">
            <div className="cta-band">
              <h2>See the difference on your next payment.</h2>
              <p>Move money the way you already do, with proof and control the alternatives don&rsquo;t offer.</p>
              <div className="cta-row" style={{ justifyContent: "center" }}>
                <RegisterLink className="btn btn-white btn-lg" />
              </div>
              <div className="cta-phone"><PhoneLink placement="cta_band" tone="navy" /></div>
              <TrustRow tone="navy" placement="cta_band" />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
