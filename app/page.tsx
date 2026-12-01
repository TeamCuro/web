import Link from "next/link";
import Header from "@/components/Header";
import RegisterLink from "@/components/RegisterLink";
import { ClosingCallout, ClosingSignupActions } from "@/components/ClosingCallout";
import Footer from "@/components/Footer";
import TrustRow from "@/components/TrustRow";
import { gatedText, resolveCopy, GATED_PHRASES as G } from "@/content/gated";
import HowTracks from "@/components/home/HowTracks";
import { getHeroVariant } from "@/content/hero";
import HeroCheck from "@/components/home/HeroCheck";
import ProblemBand from "@/components/home/ProblemBand";
import { FLAGS } from "@/lib/flags";
import type { Metadata } from "next";
import { defaultOpenGraph, defaultTwitter } from "@/lib/seo";
import { SUPPORT_PHONE } from "@/lib/contact";
import { SUPPORT_PROMISES } from "@/lib/support";
import FeaturePhone from "@/components/home/FeaturePhone";
import HomeFaq from "@/components/home/HomeFaq";
import FounderNote from "@/components/home/FounderNote";

const ICO = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const RISK_REVERSAL: string[] = [
  "No monthly fees, no contract",
  "You\u2019ll see every fee before you confirm",
  gatedText("uncashedRefund"),
].filter((t): t is string => Boolean(t));

// Persona portraits (WEB 11.1) go at the top of each card when delivered.
const PERSONAS = [
  {
    id: "caregiver",
    href: "/caregivers",
    title: "I pay bills for a parent or relative",
    body: "Pay bills for a parent or relative and keep a payment record you can share.",
    label: "For caregivers",
  },
  {
    id: "senior",
    href: "/seniors",
    title: "I mail my own checks",
    body: resolveCopy(["Print and mail the check yourself. The person you pay scans its code to get paid.", G.privacySentence]),
    label: "For seniors",
  },
  {
    id: "pro",
    href: "/partners",
    title: "I advise clients",
    body: "You\u2019re an elder law attorney, CPA, fiduciary, bank, or credit union. Refer clients and get a record you can review.",
    label: "For partners",
  },
];

const HOME_DESCRIPTION = resolveCopy([
  "Write a check online. Print and mail it yourself or send it online",
  G.instantly,
  ".",
  G.privacySentence,
  " The person you pay needs no Fidura account.",
]);

// Own description so the gated lines in the layout default never reach the home page.
// Next replaces openGraph/twitter wholesale, so the shared defaults are spread back in.
export const metadata: Metadata = {
  description: HOME_DESCRIPTION,
  openGraph: { ...defaultOpenGraph, description: HOME_DESCRIPTION },
  twitter: { ...defaultTwitter, description: HOME_DESCRIPTION },
};

export default function Home() {
  const privacy = gatedText("privacyLine");
  const hero = getHeroVariant();
  return (
    <div className="curopay-site">
      <Header active="/" />
      <main id="main" tabIndex={-1}>
        {/* HERO */}
        <section className="hero hero-home" data-hero-variant={hero.id}>
          <div className="wrap">
            <div className="hero-grid">
              <div className="hero-intro">
                <h1 className="promise">{resolveCopy(hero.h1)}</h1>
                <p className="lede">{resolveCopy(hero.subhead)}</p>
              </div>
              <div className="hero-visual">
                <HeroCheck />
              </div>
              <div className="hero-actions">
                <div className="cta-row hero-cta" id="signup">
                  <div className="hero-cta-main">
                    <RegisterLink className="btn btn-primary btn-lg" />
                    <p className="hero-micro">
                      Free to send from your bank. No monthly fees.
                      {FLAGS.identityChecksLive && " Have a photo ID ready."}
                    </p>
                  </div>
                  <a className="hero-link" href="#how">
                    See how it works
                  </a>
                </div>
                <TrustRow placement="home_hero" phoneLabel="ID or lost check? Call" />
              </div>
            </div>
          </div>
        </section>

        {/* PERSONAS (FE-136) */}
        <section className="sec-sm bg-tint" id="s-persona">
          <div className="wrap">
            <div className="sec-head center" style={{ marginBottom: 44 }}>
              <h2>Which one sounds like you?</h2>
            </div>
            <div className="hm-personas">
              {PERSONAS.map((c) => (
                <Link
                  key={c.id}
                  className="hm-pcard"
                  href={c.href}
                  aria-labelledby={`pc-${c.id}-h pc-${c.id}-go`}
                >
                  <h3 id={`pc-${c.id}-h`}>{c.title}</h3>
                  <p>{c.body}</p>
                  <span className="hm-pcard-go" id={`pc-${c.id}-go`}>
                    {c.label}
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
                      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* PROBLEM BAND (FE-139) */}
        <ProblemBand />

        {/* HOW IT WORKS (FE-137) */}
        <section className="sec" id="how">
          <div className="wrap">
            <div className="sec-head center" style={{ marginBottom: 32 }}>
              <h2>How to send and receive a check</h2>
            </div>
            <HowTracks
              sending={
                <>
                  <ol className="hm-steps" role="list">
                    <li>
                      <h3>Write the check</h3>
                      <p>Enter who it&rsquo;s for and the amount. Add a memo if you need one.</p>
                    </li>
                    <li>
                      <h3>Choose how to send and pay</h3>
                      <p>Send it online or print and mail it yourself. Pay from your bank account or use a debit card.</p>
                    </li>
                    <li>
                      <h3>Review and send</h3>
                      <p>Check the payment details and any fee before you confirm.</p>
                    </li>
                  </ol>
                  <p className="hm-inapp">
                    Want Fidura to print and mail it for you? That option is coming soon. <Link href="/pricing" className="hm-link">See delivery and fees</Link>.
                  </p>
                </>
              }
              receiving={
                <>
                  <ol className="hm-steps" role="list">
                    <li>
                      <h3>Scan the code</h3>
                      <p>Use your phone camera to scan the QR code on the check.</p>
                    </li>
                    <li>
                      <h3>Choose how to get paid</h3>
                      <p>Pick a free bank deposit, or instant pay to a debit card for 1.5%.</p>
                    </li>
                    <li>
                      <h3>Confirm your details</h3>
                      <p>You don&rsquo;t need a Fidura account to complete the deposit.</p>
                    </li>
                  </ol>
                  <p className="hm-inapp">
                    Need help with a check you received? Call <FeaturePhone placement="home_receiving" />, {SUPPORT_PHONE.hours}.
                  </p>
                </>
              }
            />
          </div>
        </section>

        {/* Pricing strip and risk reversal (FE-140) */}
        <section className="sec-sm" id="pricing-strip" aria-labelledby="hm-price-h">
          <div className="wrap">
            <h2 id="hm-price-h" className="sr-only">What it costs</h2>
            <div className="hm-pstrip">
              <p className="hm-pitem"><b>$0</b>{" "}<span>to send from your bank</span></p>
              <p className="hm-pitem"><b>$0</b>{" "}<span>standard bank deposit</span></p>
              <p className="hm-pitem"><b>No</b>{" "}<span>monthly fees</span></p>
              <Link className="hm-plink" href="/pricing">See every fee ($0 from your bank)</Link>
            </div>
            <p className="hm-pfine">Paying by debit card costs 2.9% + $0.30. Instant pay to a debit card costs the person you pay 1.5%.</p>
            <ul className="hm-rr">
              {RISK_REVERSAL.map((t) => (
                <li key={t}>
                  <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" {...ICO}><path d="M5 12l5 5L20 7" /></svg>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FEATURE ROWS (FE-142) */}
        <section className="sec" id="features">
          <div className="wrap">
            <div className="sec-head center" style={{ margin: "0 auto 56px" }}>
              <h2>See what Fidura saves with each check</h2>
            </div>
            <div className="hm-rows">
              {FLAGS.approvalsEnabled && (
                <div className="hm-row hm-row-rev">
                  <div className="hm-ui-wrap">
                    <div
                      className="hm-ui"
                      role="img"
                      aria-label="Sample data. Fidura approval request: a $1,250 payment to Sunrise Home Care waits for a family member to approve or decline it."
                    >
                      <span className="hm-ui-sample">Sample data</span>
                      <div className="hm-ui-t">Approval needed</div>
                      <div className="hm-appr">
                        <div className="hm-appr-q">Maria wants to send $1,250 to Sunrise Home Care.</div>
                        <div className="hm-appr-bt">
                          <span className="hm-appr-ok">Approve</span>
                          <span className="hm-appr-no">Decline</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="hm-row-text">
                    <h3>Ask family to approve larger payments</h3>
                    <p>Set a rule, and payments over your limit wait until the right family member approves.</p>
                  </div>
                </div>
              )}
              <div className="hm-row">
                <div className="hm-ui-wrap">
                  <div
                    className="hm-ui"
                    role="img"
                    aria-label={`Sample data. Fidura payment history lists who sent each check${FLAGS.approvalsEnabled ? " and who approved it" : ""}. Export record lets you share the history.`}
                  >
                    <span className="hm-ui-sample">Sample data</span>
                    <div className="hm-ui-t">
                      Payment history <span className="hm-chip">Export record</span>
                    </div>
                    <div className="hm-ui-r">
                      <span>Riverside Home Care</span>
                      <span className="hm-ui-m">Sent by Maria{FLAGS.approvalsEnabled && ", approved by Dan"}</span>
                    </div>
                    <div className="hm-ui-r">
                      <span>City Utilities</span>
                      <span className="hm-ui-m">Sent by Maria</span>
                    </div>
                    <div className="hm-ui-r">
                      <span>Meadow Pharmacy</span>
                      <span className="hm-ui-m">Sent by Dan</span>
                    </div>
                  </div>
                </div>
                <div className="hm-row-text">
                  <h3>Share your payment history</h3>
                  <p>
                    See who sent each check{FLAGS.approvalsEnabled && " and who approved it"}.{" "}
                    {resolveCopy([G.stepReceivedPaid])}Download your history to share with an attorney, CPA, or family member.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="sec bg-tint">
          <div className="wrap">
            <div className="sec-head center" style={{ margin: "0 auto 44px" }}>
              <span className="eyebrow" style={{ justifyContent: "center" }}>
                Who&rsquo;s behind Fidura
              </span>
              <h2>Built by people who answer the phone</h2>
            </div>
            <FounderNote />
            <h3 className="hm-tsub">What people tell us</h3>
            <div className="tstack hm-tstack">
              {FLAGS.approvalsEnabled && (
                <figure className="tcard" style={{ borderStyle: "solid", borderColor: "var(--border-default)", background: "var(--color-white)" }}>
                  <blockquote className="t-quote" style={{ fontFamily: "var(--font-body)", fontSize: 18, color: "var(--fg-2)", lineHeight: 1.62, margin: 0 }}>
                    &ldquo;Before Fidura, every payment for my mom meant a text to my brother and a folder of
                    receipts. Now the approval happens before the money moves, and my sister sees exactly what was paid.
                    The arguments stopped.&rdquo;
                  </blockquote>
                  <figcaption className="t-who">
                    <span className="t-avatar"></span>
                    <span className="t-role">
                      Family caregiver / POA
                    </span>
                  </figcaption>
                </figure>
              )}
              <figure className="tcard" style={{ borderStyle: "solid", borderColor: "var(--border-default)", background: "var(--color-white)" }}>
                <blockquote className="t-quote" style={{ fontFamily: "var(--font-body)", fontSize: 18, color: "var(--fg-2)", lineHeight: 1.62, margin: 0 }}>
                  &ldquo;I can hand a client a clean, exportable record at the annual accounting instead of
                  reconstructing it from cashier&rsquo;s checks and email threads.&rdquo;
                </blockquote>
                <figcaption className="t-who">
                  <span className="t-avatar"></span>
                  <span className="t-role">
                    Elder-law attorney / Trustee
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* FAQ (FE-143) */}
        <HomeFaq />

        <ClosingCallout
          heading="Ready to send your first check?"
          description={<>Send your first check free from your bank account. Questions about ID or a lost or uncashed check? {SUPPORT_PROMISES.realPerson}.</>}
          note={<>Payments processed by Stripe.{privacy && <> {privacy}</>}</>}
        >
          <ClosingSignupActions />
        </ClosingCallout>
      </main>
      <Footer />
    </div>
  );
}
