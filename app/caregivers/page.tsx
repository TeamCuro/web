import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import RegisterLink from "@/components/RegisterLink";
import Footer from "@/components/Footer";
import PhoneLink from "@/components/PhoneLink";
import TrustRow from "@/components/TrustRow";
import TodoMark from "@/components/TodoMark";
import AudienceFaq from "@/components/AudienceFaq";
import { CAREGIVERS, CAREGIVER_FAQ, WALKTHROUGH_HREF } from "@/content/audience";
import { SUPPORT_PHONE } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Pay a Parent's Bills as POA or Trustee | Fidura",
  description:
    "Pay a parent's bills as a POA, trustee, or caregiver with approval rules, verified identity, and an audit ready record of every payment.",
};

function CheckSvg() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M5 12l4 4L19 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function CaregiversPage() {
  return (
    <div className="curopay-site">
      <Header active="/caregivers" persona="caregiver" />
      <main id="main" tabIndex={-1}>
        {/* HERO */}
        <section className="hero">
          <div className="wrap">
            <div className="hero-grid">
              <div>
                <span className="eyebrow">{CAREGIVERS.hero.eyebrow}</span>
                <h1 className="promise">{CAREGIVERS.hero.h1}</h1>
                <p className="lede au-trigger">{CAREGIVERS.hero.trigger}</p>
                <p className="au-dignity">{CAREGIVERS.hero.dignity}</p>
                <p className="lede">
                  {CAREGIVERS.hero.bodyBefore}
                  <Link href="/compare">{CAREGIVERS.hero.compareLabel}</Link>
                  {CAREGIVERS.hero.bodyMiddle}
                  <Link href="/pricing">{CAREGIVERS.hero.pricingLabel}</Link>
                  {CAREGIVERS.hero.bodyAfter}
                </p>
                <div className="cta-row" id="signup">
                  <RegisterLink className="btn btn-primary btn-lg" persona="caregiver" />
                  <Link className="btn btn-outline btn-lg" href={WALKTHROUGH_HREF}>
                    {CAREGIVERS.hero.walkthroughLabel}
                  </Link>
                </div>
                <TrustRow placement="caregivers_hero" />
              </div>
              <div className="au-hero-visual">
                <div className="au-photo-ph" role="img" aria-label={CAREGIVERS.hero.photoAria}>
                  <span aria-hidden="true">{CAREGIVERS.hero.photoPlaceholder}</span>
                </div>
                <div className="au-sample-card" role="img" aria-label={CAREGIVERS.hero.cardAria}>
                  <div aria-hidden="true">
                    <span className="au-pill">{CAREGIVERS.hero.cardPill}</span>
                    <p className="au-sc-title">{CAREGIVERS.hero.cardTitle}</p>
                    <p className="au-sc-text">{CAREGIVERS.hero.cardText}</p>
                    <div className="au-sc-btns">
                      <span className="au-sc-btn on">{CAREGIVERS.hero.cardApprove}</span>
                      <span className="au-sc-btn">{CAREGIVERS.hero.cardDecline}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* LIMITS & APPROVALS (moved out of the hero; Task 4 relabels) */}
        <section className="sec-sm">
          <div className="wrap">
            <div className="au-limits">
<div className="appshot">
                  <div
                    className="appwin"
                    role="img"
                    aria-label="Sample data. Fidura Limits & Approvals screen: a rule requiring the owner's approval for any single payment over $1,000, a co-sign rule for shared splits, and a delegate limited to $500."
                  >
                    <div className="awtop" aria-hidden="true">
                      <i></i>
                      <i></i>
                      <i></i>
                      <b>app.fidurapay.com / Limits &amp; Approvals</b>
                      <span className="aw-sample">Sample data</span>
                    </div>
                    <div className="awbody" aria-hidden="true">
                      <div className="aw-tabs">
                        <span className="on">Limits</span>
                        <span>Approvals</span>
                      </div>
                      <div className="aw-eyebrow">Approval rules for everyone</div>
                      <div className="aw-toggle">
                        <span className="aw-sw on"></span>
                        <div>
                          <div className="tt">Require my approval for any single payment over a set amount</div>
                          <div className="td">Applies to every helper, even within their own limit.</div>
                        </div>
                        <span className="aw-over">$1,000</span>
                      </div>
                      <div className="aw-toggle">
                        <span className="aw-sw on"></span>
                        <div>
                          <div className="tt">Co-payer must co-sign changes to shared splits</div>
                          <div className="td">Keeps household changes from happening one-sided.</div>
                        </div>
                      </div>
                      <div className="aw-mem" style={{ borderTop: "1px solid var(--awbord)", paddingTop: 13 }}>
                        <span className="aw-ava">J</span>
                        <div>
                          <div className="mn">Jordan</div>
                          <div className="mr">Can move up to $500 on their own</div>
                        </div>
                        <span className="aw-pill known">Delegate</span>
                      </div>
                    </div>
                  </div>
                  <p className="appshot-cap">
                    <CheckSvg />
                    Role-based approvals &amp; thresholds: funds don&rsquo;t move without the right sign-off.
                  </p>
                </div>
              </div>
          </div>
        </section>

        {/* PROOF POINTS */}
        <section className="sec">
          <div className="wrap">
            <div className="sec-head" style={{ marginBottom: 48 }}>
              <span className="eyebrow">The proof points</span>
              <h2>Everything a fiduciary needs, built into the payment.</h2>
            </div>
            <div className="proof-grid">
              <div className="proof">
                <span className="p-icon">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
                    <path d="M5 12l4 4 10-10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M3 12a9 9 0 019-9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </span>
                <h3>Role-based approvals &amp; thresholds</h3>
                <p>
                  Set who can approve, who can only view, and the dollar amount that requires sign-off. Funds never
                  move without the right approval. Siblings and co-trustees stay in the loop, not in the dark.
                </p>
              </div>
              <div className="proof">
                <span className="p-icon">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
                    <path d="M8 5h9a2 2 0 012 2v12a2 2 0 01-2 2H8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    <path d="M8 3v18l-3-2-3 2V3z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                    <path d="M11 9h6M11 13h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </span>
                <h3>Audit-ready receipts</h3>
                <p>
                  Every payment produces the record your attorney and CPA can act on. No more stitching together
                  cashier&rsquo;s checks, email threads, and shared folders before the annual accounting.
                </p>
              </div>
              <div className="proof">
                <span className="p-icon">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
                    <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                    <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <h3>Verified identity, money set aside first</h3>
                <p>
                  Every sender is verified and the money is set aside first, before a payment moves. That is a level of proof and
                  recourse neither paper checks nor payment apps were built to provide.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* OBJECTION / REBUTTAL */}
        <section className="sec bg-tint">
          <div className="wrap">
            <div className="sec-head center" style={{ marginBottom: 40 }}>
              <span className="eyebrow" style={{ justifyContent: "center" }}>
                The question everyone asks
              </span>
              <h2>&ldquo;Is this safe and legitimate?&rdquo;</h2>
            </div>
            <div className="objection">
              <div className="q">
                <p className="q-label">The concern</p>
                <p>
                  You&rsquo;re moving money that isn&rsquo;t yours, and you may have to defend the decision later. It
                  has to be safe, and it has to be legitimate enough for a trust, an attorney, and the IRS.
                </p>
              </div>
              <div className="a">
                <p className="a-label">{CAREGIVERS.safety.label}</p>
                <ul className="au-checklist">
                  <li>
                    <CheckSvg />
                    <span>{CAREGIVERS.safety.idItem}</span>
                  </li>
                  <li>
                    <CheckSvg />
                    <span>{CAREGIVERS.safety.stripeItem}</span>
                  </li>
                  <li>
                    <CheckSvg />
                    <span>
                      {CAREGIVERS.safety.recordItem} <TodoMark owner="product">{CAREGIVERS.safety.recordTodo}</TodoMark>
                    </span>
                  </li>
                  <li>
                    <CheckSvg />
                    <span>
                      {CAREGIVERS.safety.phoneBefore}
                      <a href={SUPPORT_PHONE.href}>{SUPPORT_PHONE.display}</a>
                      {CAREGIVERS.safety.phoneAfter}
                      {SUPPORT_PHONE.hours}
                      {CAREGIVERS.safety.phoneEnd}
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT FITS THE REAL WORKFLOW */}
        <section className="sec">
          <div className="wrap">
            <div className="hero-grid grid-rev">
              <div className="appshot">
                <div
                  className="appwin"
                  role="img"
                  aria-label="Sample data. Fidura Dashboard screen: 30-day totals for checks sent, received, pending, and unclaimed, each with an audit-ready record."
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
                        <div className="k">Unclaimed</div>
                        <div className="v">0</div>
                        <div className="d">All claimed</div>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="appshot-cap">
                  <CheckSvg />
                  Audit-ready receipts: every payment produces the record your attorney and CPA can act on.
                </p>
              </div>
              <div>
                <span className="eyebrow">Built for the accountability problem</span>
                <h2 style={{ marginBottom: 20 }}>Replace the cashier&rsquo;s checks, email threads, and shared folders.</h2>
                <p className="lede" style={{ marginBottom: 24 }}>
                  Coordinate recurring outflows (home care, rent, prescriptions) and one-off expenses, while
                  staying accountable to siblings, attorneys, and CPAs. Disputes over &ldquo;who approved what&rdquo;
                  don&rsquo;t happen after the money&rsquo;s gone, because approval happens before it moves.
                </p>
                <div className="cta-row">
                  <RegisterLink className="btn btn-primary btn-lg" persona="caregiver" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* HOUSEHOLD / KEEP EVERYONE IN THE LOOP */}
        <section className="sec">
          <div className="wrap">
            <div className="showcase">
              <div>
                <span className="eyebrow">Everyone in the loop</span>
                <h2 style={{ marginBottom: 18 }}>Keep siblings and co-trustees in the loop.</h2>
                <p className="lede" style={{ color: "var(--fg-3)" }}>
                  Add the people who share the responsibility as owners, co-payers, or view-only. Each one sees
                  what&rsquo;s shared and what was paid, so nobody&rsquo;s left guessing, and no change happens
                  one-sided.
                </p>
              </div>
              <div className="appshot">
                <div
                  className="appwin"
                  role="img"
                  aria-label="Sample data. Fidura Household group 'Elm Street House' with an owner and two co-payers who can pay and approve shared payments."
                >
                  <div className="awtop" aria-hidden="true">
                    <i></i>
                    <i></i>
                    <i></i>
                    <b>app.fidurapay.com / Household group</b>
                    <span className="aw-sample">Sample data</span>
                  </div>
                  <div className="awbody" aria-hidden="true">
                    <div className="aw-head">
                      <div>
                        <div className="aw-eyebrow">Household group</div>
                        <div className="aw-title">Elm Street House</div>
                        <div className="aw-sub">3 members · Owner: You</div>
                      </div>
                      <span className="aw-btn blue">+ Add member</span>
                    </div>
                    <div>
                      <div className="aw-mem">
                        <span className="aw-ava">J</span>
                        <div>
                          <div className="mn">Jordan</div>
                          <div className="mr">Can pay and approve shared payments</div>
                        </div>
                        <span className="aw-pill known">Co-payer</span>
                      </div>
                      <div className="aw-mem">
                        <span className="aw-ava">A</span>
                        <div>
                          <div className="mn">Alex</div>
                          <div className="mr">Can pay and approve shared payments</div>
                        </div>
                        <span className="aw-pill known">Co-payer</span>
                      </div>
                      <div className="aw-mem">
                        <span className="aw-ava">Y</span>
                        <div>
                          <div className="mn">You</div>
                          <div className="mr">Full control. Manages members &amp; roles.</div>
                        </div>
                        <span className="aw-pill ok">Owner</span>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="appshot-cap">
                  <CheckSvg />
                  Owners, co-payers, and view-only roles: everyone sees what&rsquo;s shared.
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
                From the people who answer for the money
              </span>
              <h2>A recommendation they can stand behind.</h2>
            </div>
            <div className="tstack">
              <figure className="tcard" style={{ borderStyle: "solid", borderColor: "var(--border-default)", background: "var(--color-white)" }}>
                <blockquote className="t-quote" style={{ fontFamily: "var(--font-body)", fontSize: 18, color: "var(--fg-2)", lineHeight: 1.62, margin: 0 }}>
                  &ldquo;I can hand a client a clean, exportable record at the annual accounting instead of
                  reconstructing it from cashier&rsquo;s checks and email threads.&rdquo;
                </blockquote>
                <figcaption className="t-who">
                  <span className="t-avatar"></span>
                  <span className="t-role">Elder-law attorney / Trustee</span>
                </figcaption>
              </figure>
              <figure className="tcard" style={{ borderStyle: "solid", borderColor: "var(--border-default)", background: "var(--color-white)" }}>
                <blockquote className="t-quote" style={{ fontFamily: "var(--font-body)", fontSize: 18, color: "var(--fg-2)", lineHeight: 1.62, margin: 0 }}>
                  &ldquo;Reconciling a client&rsquo;s trust used to mean chasing paper. Every payment already
                  carries the record I need, so the review takes a fraction of the time.&rdquo;
                </blockquote>
                <figcaption className="t-who">
                  <span className="t-avatar"></span>
                  <span className="t-role">CPA</span>
                </figcaption>
              </figure>
              <figure className="tcard" style={{ borderStyle: "solid", borderColor: "var(--border-default)", background: "var(--color-white)" }}>
                <blockquote className="t-quote" style={{ fontFamily: "var(--font-body)", fontSize: 18, color: "var(--fg-2)", lineHeight: 1.62, margin: 0 }}>
                  &ldquo;Before Fidura, every payment for my mom meant a text to my brother and a folder of
                  receipts. Now the approval happens before the money moves, and my sister sees exactly what was paid.
                  The arguments stopped.&rdquo;
                </blockquote>
                <figcaption className="t-who">
                  <span className="t-avatar"></span>
                  <span className="t-role">Family caregiver / POA</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <AudienceFaq items={CAREGIVER_FAQ} eyebrow="Questions caregivers ask" heading="Before you set it up" idPrefix="cg" />

        {/* REFERRAL / PARTNER CROSSLINK */}
        <section className="sec-sm">
          <div className="wrap wrap-narrow center">
            <p className="lede" style={{ margin: "0 0 20px", color: "var(--fg-2)" }}>
              Are you an elder-law attorney, POA, or community bank sending a client here?
            </p>
            <Link className="btn btn-outline" href="/partners">
              See our partner program
            </Link>
          </div>
        </section>

        {/* CTA BAND */}
        <section className="sec-sm">
          <div className="wrap">
            <div className="cta-band">
              <h2>Set up approvals for your family&rsquo;s money.</h2>
              <p className="au-price">{CAREGIVERS.closing.price}</p>
              <p>{CAREGIVERS.closing.body}</p>
              <div className="cta-row">
                <RegisterLink className="btn btn-white btn-lg" persona="caregiver" />
                <Link className="btn btn-outline-light btn-lg" href={WALKTHROUGH_HREF}>
                  {CAREGIVERS.hero.walkthroughLabel}
                </Link>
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
