import type { Metadata } from "next";
import Header from "@/components/Header";
import RegisterLink from "@/components/RegisterLink";
import Footer from "@/components/Footer";
import PhoneLink from "@/components/PhoneLink";
import TrustRow from "@/components/TrustRow";
import Link from "next/link";
import ResponsiveTable, { Verdict } from "@/components/ResponsiveTable";
import TodoMark from "@/components/TodoMark";
import { FLAGS } from "@/lib/flags";
import { LAST_REVIEWED, OPTIONS, ROWS, WIRE_NOTE, type Cell, type Source } from "@/lib/compare-data";

export const metadata: Metadata = {
  title: "Fidura vs Cashier's Checks, Zelle, and True Link",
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
        </a>
      ))}
    </>
  );
}

function renderCell(c: Cell) {
  const body = c.link && c.text ? <Link href={c.link}>{c.text}</Link> : c.text;
  return (
    <>
      {c.verdict ? (
        <Verdict value={c.verdict} sep={c.sep}>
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
              How Fidura compares to what you use today.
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
                caption="Fidura compared with a personal check, money order, cashier\u2019s check, Venmo and Zelle, and True Link"
                rowHeader="Feature"
                columns={OPTIONS.map((o) => ({ key: o.key, label: o.label, emphasis: o.key === "fidura" }))}
                groups={[
                  {
                    rows: ROWS.map((r) => ({
                      key: r.key,
                      title: r.label,
                      cells: Object.fromEntries(OPTIONS.map((o) => [o.key, renderCell(r.cells[o.key])])),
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

        {/* ONE-LINE FRAME */}
        <section className="sec bg-navy">
          <div className="wrap wrap-narrow center" style={{ margin: "0 auto" }}>
            <p className="lede" style={{ color: "var(--fg-on-navy-strong)", margin: 0 }}>
              Paper checks and money orders mean fraud, delays, and exposed account numbers. Payment apps offer no
              verification and no recourse. Fidura is the only one built to move the money itself,{" "}
              <strong style={{ color: "var(--color-white)" }}>verified and controlled.</strong>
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
