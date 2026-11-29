import Link from "next/link";
import Header from "@/components/Header";
import RegisterLink from "@/components/RegisterLink";
import Footer from "@/components/Footer";
import PhoneLink from "@/components/PhoneLink";
import TrustRow from "@/components/TrustRow";
import { PRIVACY_LINE } from "@/lib/messaging";
import { isApproved, gatedText, resolveCopy, type CopyParts } from "@/content/gated";
import HowTracks from "@/components/home/HowTracks";
import LiveLink from "@/components/LiveLink";
import { getHeroVariant } from "@/content/hero";
import HeroCheck from "@/components/home/HeroCheck";
import ProblemBand from "@/components/home/ProblemBand";
import CheckTimeline from "@/components/home/CheckTimeline";
import { FLAGS } from "@/lib/flags";

const ICO = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const TIMELINE: ReadonlyArray<{ label: string; sub: string; show: boolean; optional?: boolean; icon: React.ReactNode }> = [
  { label: "Created", sub: "You write it", show: true, icon: (<><path d="M4 20h4L19 9l-4-4L4 16z" /><path d="M14 6l4 4" /></>) },
  { label: "Approved", sub: "Only if approvals are on", show: FLAGS.approvalsEnabled, optional: true, icon: <path d="M5 12l5 5L20 7" /> },
  { label: "Sent or mailed", sub: "Printed, mailed, or sent", show: true, icon: (<><path d="M4 12l16-8-6 16-3-7z" /><path d="M11 13l9-9" /></>) },
  { label: "Scanned", sub: "They scan the code", show: true, icon: (<><rect x="4" y="4" width="6" height="6" /><rect x="14" y="4" width="6" height="6" /><rect x="4" y="14" width="6" height="6" /><path d="M14 14h2v2h-2zM18 18h2v2h-2zM14 18h2M18 14h2" /></>) },
  { label: "Deposited", sub: "Money reaches them", show: isApproved("trackingClaims"), icon: <path d="M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18" /> },
];
const TIMELINE_STAGES = TIMELINE.filter((t) => t.show);

const SEND_STEP1: CopyParts = [
  "We confirm it\u2019s you and set the money aside before anything is sent.",
  { gate: "privacyLine", on: " Your account number never appears on the check." },
];
const SEND_STEP3_H: CopyParts = [{ gate: "trackingClaims", on: "You see it land", off: "Every step is saved" }];
const SEND_STEP3_P: CopyParts = [
  { gate: "trackingClaims", on: "See when it\u2019s received and when it\u2019s paid. " },
  "Every step is saved to your records.",
];

const RISK_REVERSAL: string[] = [
  "No monthly fees, no contract",
  "You\u2019ll see every fee before you confirm",
  gatedText("uncashedRefund"),
].filter((t): t is string => Boolean(t));

const PERSONAS = [
  {
    id: "caregiver",
    href: "/caregivers",
    slot: "Portrait coming: adult child",
    title: "I pay bills for a parent or relative",
    body: "You pay bills for a parent or relative as a caregiver, trustee, or power of attorney (POA). You need sign off from family and a record you can show.",
    label: "For caregivers",
  },
  {
    id: "senior",
    href: "/seniors",
    slot: "Portrait coming: older adult",
    title: "I mail my own checks",
    body: "Keep the check you trust. We add a secure code that shows it\u2019s real and leave your account number off.",
    label: "For seniors",
  },
  {
    id: "pro",
    href: "/partners",
    slot: "Portrait coming: advisor with a client",
    title: "I advise clients",
    body: "You\u2019re an elder law attorney, CPA, fiduciary, bank, or credit union. Refer clients and get a record you can review.",
    label: "For partners",
  },
];

export default function Home() {
  const hero = getHeroVariant();
  const heroEyebrow = resolveCopy(hero.eyebrow);
  return (
    <div className="curopay-site">
      <Header active="/" />
      <main id="main" tabIndex={-1}>
        {/* HERO */}
        <section className="hero hero-home" data-hero-variant={hero.id}>
          <div className="wrap">
            <div className="hero-grid">
              <div>
                {heroEyebrow && <p className="eyebrow">{heroEyebrow}</p>}
                <h1 className="promise">{resolveCopy(hero.h1)}</h1>
                <p className="lede">{resolveCopy(hero.subhead)}</p>
                <div className="cta-row hero-cta" id="signup">
                  <div className="hero-cta-main">
                    <RegisterLink className="btn btn-primary btn-lg" />
                    <p className="hero-micro">Free to send from your bank. No monthly fees. About 5 minutes. Have a photo ID ready.</p>
                  </div>
                  <a className="hero-link" href="#how">
                    See how it works
                  </a>
                </div>
                <TrustRow placement="home_hero" />
              </div>
              <HeroCheck />
            </div>
          </div>
        </section>

        {/* PERSONAS (FE-136) */}
        <section className="sec-sm bg-tint" id="s-persona">
          <div className="wrap">
            <div className="sec-head center" style={{ marginBottom: 44 }}>
              <h2>Which one sounds like you?</h2>
              <p>Start where you fit.</p>
            </div>
            <div className="hm-personas">
              {PERSONAS.map((c) => (
                <Link
                  key={c.id}
                  className="hm-pcard"
                  href={c.href}
                  aria-labelledby={`pc-${c.id}-h pc-${c.id}-go`}
                >
                  <span className="hm-pcard-ph" aria-hidden="true">
                    {c.slot}
                    <br />
                    (WEB 11.1)
                  </span>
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
              <span className="eyebrow">How it works</span>
              <h2>Write a check in 3 steps: who it&rsquo;s for, the amount, and a memo.</h2>
            </div>
            <HowTracks
              sending={
                <>
                  <ol className="hm-steps" role="list">
                    <li>
                      <h3>We confirm it&rsquo;s you</h3>
                      <p>{resolveCopy(SEND_STEP1)}</p>
                    </li>
                    <li>
                      <h3>They scan the code</h3>
                      <p>The person you pay scans the code to get their money. They don&rsquo;t need a Fidura account.</p>
                    </li>
                    <li>
                      <h3>{resolveCopy(SEND_STEP3_H)}</h3>
                      <p>{resolveCopy(SEND_STEP3_P)}</p>
                    </li>
                  </ol>
                  <p className="hm-inapp">
                    In the app, sending takes five short screens: <b>Amount</b>, <b>Delivery</b> (print, mail, or send),{" "}
                    <b>Payee</b>, <b>Funding</b> (bank or debit card), and <b>Review</b>.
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
                      <h3>Deposit it</h3>
                      <p>Confirm your details and the money is on its way to you. You don&rsquo;t need a Fidura account.</p>
                    </li>
                  </ol>
                  <p className="hm-inapp">
                    <LiveLink href="/receive" className="hm-link">
                      How receiving works
                    </LiveLink>
                  </p>
                </>
              }
            />
            <CheckTimeline>
              <ol className="hm-lc" role="list" aria-label="What happens to a Fidura check" style={{ "--n": TIMELINE_STAGES.length } as React.CSSProperties}>
                {TIMELINE_STAGES.map((t) => (
                  <li key={t.label} className={t.optional ? "hm-stg hm-stg-opt" : "hm-stg"}>
                    <span className="hm-dot">
                      <svg aria-hidden="true" viewBox="0 0 24 24" {...ICO}>{t.icon}</svg>
                    </span>
                    <b>{t.label}</b>
                    <small>{t.sub}</small>
                  </li>
                ))}
              </ol>
            </CheckTimeline>
          </div>
        </section>

        {/* Pricing strip and risk reversal (FE-140) */}
        <section className="sec-sm" id="pricing-strip" aria-labelledby="hm-price-h">
          <div className="wrap">
            <h2 id="hm-price-h" className="hm-sr">What it costs</h2>
            <div className="hm-pstrip">
              <p className="hm-pitem"><b>$0</b><span>to send from your bank</span></p>
              <p className="hm-pitem"><b>$0</b><span>standard bank deposit</span></p>
              <p className="hm-pitem"><b>No</b><span>monthly fees</span></p>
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

        {/* WHY FIDURA */}
        <section className="sec bg-tint">
          <div className="wrap">
            <div className="sec-head" style={{ marginBottom: 48 }}>
              <span className="eyebrow">Why Fidura</span>
              <h2>Proof and control, built into the money itself.</h2>
            </div>
            <div className="proof-grid">
              <div className="proof">
                <span className="p-icon">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
                    <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                    <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <h3>Money set aside first</h3>
                <p>The money is set aside before a payment is sent, so both sides get proof, not a promise.</p>
              </div>
              <div className="proof">
                <span className="p-icon">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
                    <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.8" />
                    <path d="M4 20c0-3.3 3.6-5 8-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    <path d="M16.5 18.5l1.8 1.8 3.2-3.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <h3>Verified identity</h3>
                <p>Every sender&rsquo;s identity is verified, so recipients know exactly who a payment came from.</p>
              </div>
              <div className="proof">
                <span className="p-icon">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
                    <path d="M8 5h9a2 2 0 012 2v12a2 2 0 01-2 2H8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    <path d="M8 3v18l-3-2-3 2V3z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                    <path d="M11 9h6M11 13h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </span>
                <h3>Full audit trail</h3>
                <p>
                  Approvals, roles, and receipts are recorded on every payment. It&rsquo;s the record a family member,
                  attorney, or CPA can act on.
                </p>
              </div>
              <div className="proof">
                <span className="p-icon">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
                    <rect x="4" y="4" width="16" height="16" rx="3" stroke="currentColor" strokeWidth="1.8" />
                    <path d="M8 8h3v3H8zM8 13h3v3H8zM13 8h3v3h-3zM13 13h3v3h-3z" stroke="currentColor" strokeWidth="1.4" />
                  </svg>
                </span>
                <h3>QR-secured checks</h3>
                <p>A printable, mailable check backed by a secure QR code. The familiar check, now fraud-protected.</p>
              </div>
              <div className="proof">
                <span className="p-icon">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
                    <path d="M4 12h5l2 5 3-10 2 5h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <h3>No account required</h3>
                <p>Recipients can get what you send without opening an account, then choose a bank deposit or instant pay to a debit card.</p>
              </div>
              <div className="proof">
                <span className="p-icon">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
                    <path d="M12 2a10 10 0 100 20 10 10 0 000-20z" stroke="currentColor" strokeWidth="1.8" />
                    <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <h3>Bank deposit or debit card</h3>
                <p>Send instantly or on a schedule; recipients choose a bank deposit or instant pay to a debit card, whichever they prefer.</p>
              </div>
            </div>
          </div>
        </section>

        {/* PRODUCT SHOWCASE */}
        <section className="sec">
          <div className="wrap">
            <div className="sec-head center" style={{ margin: "0 auto 56px" }}>
              <span className="eyebrow" style={{ justifyContent: "center" }}>
                See it in action
              </span>
              <h2>The app that does the work behind the check.</h2>
            </div>
            <div className="showcase">
              <div className="appshot">
                <div
                  className="appwin"
                  role="img"
                  aria-label="Sample data. Fidura Payees screen listing saved recipients: Riverside Home Care and City Utilities marked Known, Meadow Pharmacy marked Unverified, all Active."
                >
                  <div className="awtop" aria-hidden="true">
                    <i></i>
                    <i></i>
                    <i></i>
                    <b>app.fidurapay.com / Payees</b>
                    <span className="aw-sample">Sample data</span>
                  </div>
                  <div className="awbody" aria-hidden="true">
                    <div className="aw-head">
                      <div>
                        <div className="aw-eyebrow">Payees</div>
                        <div className="aw-title">Your saved recipients</div>
                      </div>
                      <span className="aw-btn blue">+ Create payee</span>
                    </div>
                    <div className="aw-tbl">
                      <div className="aw-trow hd">
                        <span>Name</span>
                        <span>Trust</span>
                        <span>Status</span>
                      </div>
                      <div className="aw-trow">
                        <span className="aw-name">
                          <span className="aw-ava">R</span>Riverside Home Care
                        </span>
                        <span className="aw-pill known">Known</span>
                        <span className="aw-pill ok">Active</span>
                      </div>
                      <div className="aw-trow">
                        <span className="aw-name">
                          <span className="aw-ava">C</span>City Utilities
                        </span>
                        <span className="aw-pill known">Known</span>
                        <span className="aw-pill ok">Active</span>
                      </div>
                      <div className="aw-trow">
                        <span className="aw-name">
                          <span className="aw-ava">M</span>Meadow Pharmacy
                        </span>
                        <span className="aw-pill warn">Unverified</span>
                        <span className="aw-pill ok">Active</span>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="appshot-cap">
                  <CheckSvg />
                  See who&rsquo;s verified before you pay.
                </p>
              </div>
              <div>
                <span className="eyebrow">Send securely</span>
                <h2 style={{ marginBottom: 18 }}>You always know exactly who it&rsquo;s going to.</h2>
                <p className="lede" style={{ color: "var(--fg-3)" }}>
                  Every recipient is a saved payee with a trust status you can see at a glance. Print the check, mail
                  it, or send it instantly. {PRIVACY_LINE}
                </p>
              </div>
            </div>
            <div className="showcase" style={{ marginTop: 64 }}>
              <div>
                <span className="eyebrow">Track &amp; confirm</span>
                <h2 style={{ marginBottom: 18 }}>Track it, with the record already made.</h2>
                <p className="lede" style={{ color: "var(--fg-3)" }}>
                  See what you&rsquo;ve sent, received, and what&rsquo;s still pending. Every payment keeps an
                  audit-ready record automatically, so when someone asks, the answer is already there.
                </p>
              </div>
              <div className="appshot">
                <div
                  className="appwin"
                  role="img"
                  aria-label="Sample data. Fidura Dashboard screen: 30-day totals for checks sent, received, pending, and not yet cashed."
                >
                  <div className="awtop" aria-hidden="true">
                    <i></i>
                    <i></i>
                    <i></i>
                    <b>app.fidurapay.com / Dashboard</b>
                    <span className="aw-sample">Sample data</span>
                  </div>
                  <div className="awbody" aria-hidden="true">
                    <div className="aw-head">
                      <div>
                        <div className="aw-eyebrow">Dashboard</div>
                        <div className="aw-title">Welcome back, Morgan</div>
                        <div className="aw-sub">Here&rsquo;s what&rsquo;s happening with your payments.</div>
                      </div>
                      <div className="aw-seg">
                        <span>7d</span>
                        <span className="on">30d</span>
                        <span>90d</span>
                      </div>
                    </div>
                    <div className="aw-cards">
                      <div className="aw-card">
                        <div className="k">Sent</div>
                        <div className="v">$3,941.00</div>
                        <div className="d">13 checks</div>
                      </div>
                      <div className="aw-card">
                        <div className="k">Received</div>
                        <div className="v">$37.00</div>
                        <div className="d">2 checks</div>
                      </div>
                      <div className="aw-card">
                        <div className="k">Pending</div>
                        <div className="v">$3,795.00</div>
                        <div className="d">7 pending</div>
                      </div>
                      <div className="aw-card">
                        <div className="k">Not yet cashed</div>
                        <div className="v">0</div>
                        <div className="d">All cashed</div>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="appshot-cap">
                  <CheckSvg />
                  Sent, received, and pending totals, each with an audit-ready record.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="sec bg-tint">
          <div className="wrap">
            <div className="sec-head center" style={{ margin: "0 auto 44px" }}>
              <span className="eyebrow" style={{ justifyContent: "center" }}>
                What people tell us
              </span>
              <h2>Built for the people who answer for the money.</h2>
            </div>
            <div className="tstack">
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
              <figure className="tcard" style={{ borderStyle: "solid", borderColor: "var(--border-default)", background: "var(--color-white)" }}>
                <blockquote className="t-quote" style={{ fontFamily: "var(--font-body)", fontSize: 18, color: "var(--fg-2)", lineHeight: 1.62, margin: 0 }}>
                  &ldquo;Reconciling a client&rsquo;s trust used to mean chasing paper. Every payment already
                  carries the record I need, so the review takes a fraction of the time.&rdquo;
                </blockquote>
                <figcaption className="t-who">
                  <span className="t-avatar"></span>
                  <span className="t-role">
                    CPA
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* CTA BAND */}
        <section className="sec-sm">
          <div className="wrap">
            <div className="cta-band">
              <h2>Ready to move money with proof attached?</h2>
              <p>
                Managing money, for yourself or for someone else, is a real responsibility. Fidura is built to
                make it easier.
              </p>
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

function CheckSvg() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M5 12l4 4L19 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
