import type { Metadata } from "next";
import Footer from "@/components/Footer";
import PhoneLink from "@/components/PhoneLink";
import TrustRow from "@/components/TrustRow";
import PartnerForm from "@/components/PartnerForm";
import PartnerNav from "@/components/PartnerNav";
import { PARTNERS_OG_IMAGE, socialImage } from "@/lib/seo";
import Link from "next/link";
import TodoMark from "@/components/TodoMark";
import { PRIVACY_LINE } from "@/lib/messaging";
import { PARTNER_CONTACT, REFERRAL_TERMS } from "@/lib/partners";
import { PARTNER_RESOURCES } from "@/lib/partner-resources";

export const metadata: Metadata = {
  title: "Partner Program for Attorneys, CPAs, and Banks | Fidura",
  description:
    "Refer clients to Fidura. A partner program for elder law attorneys, CPAs, fiduciaries, community banks, and credit unions.",
  ...socialImage(PARTNERS_OG_IMAGE),
};

function CheckSvg() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M5 12l4 4L19 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function PartnersPage() {
  return (
    <div className="curopay-site">
      <PartnerNav />
      <main id="main" tabIndex={-1}>
        {/* HERO */}
        <section className="partner-hero">
          <div className="wrap">
            <div className="partner-hero-grid">
              <div>
                <span className="eyebrow">Partner with Fidura</span>
                <h1>A referral program for elder law attorneys, CPAs, and community banks</h1>
                <p>Protect the clients who trust you, and grow the relationship while you do it.</p>
                <div className="cta-row">
                  <a className="btn btn-action btn-lg" href="#partner-form">
                    Become a partner
                  </a>
                  <a className="partner-hero-link" href="#partners-get">
                    See what partners get
                  </a>
                </div>
              </div>
              <div className="hero-media hero-scene">
                <div
                  className="scene-check"
                  role="img"
                  aria-label="A Fidura check made out to Riverside Home Care for $1,250.00, marked verified, with a QR code."
                >
                  <div className="sc-top" aria-hidden="true">
                    <span className="sc-brand">Fidura</span>
                    <span className="sc-cert">Verified</span>
                  </div>
                  <div className="sc-line" aria-hidden="true">
                    <span className="sc-lbl">Pay to the order of</span>
                    <span className="sc-val">Riverside Home Care</span>
                  </div>
                  <div className="sc-line" aria-hidden="true">
                    <span className="sc-lbl">Amount</span>
                    <span className="sc-num">$1,250.00</span>
                  </div>
                  <div className="sc-foot" aria-hidden="true">
                    <div className="sc-qr"></div>
                    <div className="sc-sign">
                      <CheckSvg />
                      Identity-verified
                    </div>
                  </div>
                  <span className="scene-badge" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
                      <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                      <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Verified
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TWO PARTNER TRACKS */}
        <section className="sec" id="tracks">
          <div className="wrap">
            <div className="sec-head" style={{ marginBottom: 44 }}>
              <span className="eyebrow">Two ways to partner</span>
              <h2>Built around what you&rsquo;re trying to do.</h2>
              <p>Whether you advise families or serve members, the partnership starts from your goal, not our product.</p>
            </div>
            <div className="tracks">
              <div className="track">
                <p className="t-label">Attorneys, fiduciaries &amp; CPAs</p>
                <h3>Give clients a defensible way to move money.</h3>
                <div className="kv">
                  <span className="lbl">Your goal</span>
                  <p>Protect clients and keep clean, defensible records, without the work landing back on your desk.</p>
                </div>
                <div className="kv">
                  <span className="lbl">Today</span>
                  <p>Client money-movement turns into chased paper, reconstructed accountings, and elder-fraud exposure you can&rsquo;t see.</p>
                </div>
                <p className="with-label">With Fidura</p>
                <ul className="tlist">
                  <li>
                    <CheckSvg />
                    Every transfer comes with an exportable record for the annual accounting.
                  </li>
                  <li>
                    <CheckSvg />
                    Configurable, multi-level approvals and an audit trail give you a defensible record for the file.
                  </li>
                  <li>
                    <CheckSvg />
                    Concierge onboarding handles the client&rsquo;s first payment, so support calls don&rsquo;t route to you.
                  </li>
                </ul>
                <a className="btn btn-outline" href="#partner-form">
                  Become a referral partner
                </a>
              </div>
              <div className="track">
                <p className="t-label">Community banks &amp; credit unions</p>
                <h3>Offer families a safer check without building it.</h3>
                <div className="kv">
                  <span className="lbl">Your goal</span>
                  <p>Deepen relationships with aging members and their families, and cut the fraud losses that come with paper.</p>
                </div>
                <div className="kv">
                  <span className="lbl">Today</span>
                  <p>Check fraud and elder exploitation drive losses and compliance work, while caregivers and adult children drift to other institutions.</p>
                </div>
                <p className="with-label">With Fidura</p>
                <ul className="tlist">
                  <li>
                    <CheckSvg />
                    Give members a modern way to write a check online that you didn&rsquo;t have to build.
                  </li>
                  <li>
                    <CheckSvg />
                    Your client&rsquo;s account number never appears on a Fidura check, which removes a common way checks are altered.
                  </li>
                  <li>
                    <CheckSvg />
                    Recipients can choose a bank deposit, which helps keep funds in your institution.
                  </li>
                  <li>
                    <CheckSvg />
                    Payouts settle by bank transfer to the account your member chooses.
                  </li>
                  <li>
                    <CheckSvg />
                    Co-branded materials position your branch as the safe choice for families.
                  </li>
                </ul>
                <a className="btn btn-outline" href="#partner-form">
                  Start a conversation
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* MUTUAL BENEFIT */}
        <section className="sec bg-tint">
          <div className="wrap">
            <div className="sec-head center" style={{ margin: "0 auto 40px" }}>
              <span className="eyebrow" style={{ justifyContent: "center" }}>
                A partnership that works both ways
              </span>
              <h2>Everyone gains, including the client in the middle.</h2>
            </div>
            <div className="value-grid">
              <div className="value-col">
                <p className="vl">What your clients get</p>
                <p>Safer payments, human support, and proof on every payment, from a name they already trust: yours.</p>
              </div>
              <div className="value-col">
                <p className="vl">What you get</p>
                <p>Stronger relationships, fewer fraud headaches, and a service you can stand behind, at no cost to recommend.</p>
              </div>
            </div>
            <div className="why-row">
              <div className="why">
                <CheckSvg />
                <span>
                  <b>Referral-first.</b> No quotas, no lock-in. Recommend when it fits the client.
                </span>
              </div>
              <div className="why">
                <CheckSvg />
                <span>
                  <b>Free to recommend.</b> Partnering costs you nothing to set up.
                </span>
              </div>
              <div className="why">
                <CheckSvg />
                <span>
                  <b>Built for your clients.</b> Designed for fiduciary and older-adult money movement.
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* WHAT PARTNERS GET */}
        <section className="sec" id="partners-get">
          <div className="wrap">
            <div className="sec-head" style={{ marginBottom: 44 }}>
              <span className="eyebrow">For referral partners</span>
              <h2>What partners get</h2>
              <p>Everything you need to refer a client</p>
            </div>
            <ul className="pg-grid">
              <li className="pg-card">
                <span className="pg-ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" focusable="false">
                    <path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    <path d="M14 10a4 4 0 00-5.7 0l-3 3A4 4 0 0011 18.7l1-1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </span>
                <h3>A co-branded link</h3>
                <p>Clients you send land on a page with your name and go straight to sign-up.</p>
              </li>
              <li className="pg-card">
                <span className="pg-ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" focusable="false">
                    <rect x="3" y="6" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.8" />
                    <path d="M7 11h6M7 14h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </span>
                <h3>A printed hand-off card</h3>
                <p>A card you can hand a client at the end of a meeting.</p>
                <div className="pg-art">
                  <TodoMark owner="product">hand-off card art from WEB 11.2</TodoMark>
                </div>
              </li>
              <li className="pg-card">
                <span className="pg-ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" focusable="false">
                    <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.8" />
                    <path d="M3 8l9 6 9-6" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                  </svg>
                </span>
                <h3>A co-marketing kit</h3>
                <p>Email copy, a one-page explainer and a newsletter blurb, as web pages.</p>
              </li>
              <li className="pg-card">
                <span className="pg-ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" focusable="false">
                    <path d="M7 3h8l4 4v14H7z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                    <path d="M10 12h6M10 16h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </span>
                <h3>Clear referral terms</h3>
                {REFERRAL_TERMS ? (
                  <p>{REFERRAL_TERMS}</p>
                ) : (
                  <p>
                    <TodoMark owner="partner">referral terms, Billy to confirm</TodoMark>
                  </p>
                )}
              </li>
            </ul>
            <div className="pg-contact">
              {PARTNER_CONTACT ? (
                <>
                  <p className="pg-contact-name">{PARTNER_CONTACT.name}, partnerships</p>
                  <p className="pg-contact-role">{PARTNER_CONTACT.role}</p>
                  <p className="pg-contact-lines">
                    <a href={`tel:${PARTNER_CONTACT.phone.replace(/[^0-9+]/g, "")}`}>{PARTNER_CONTACT.phone}</a>
                    <span aria-hidden="true"> &middot; </span>
                    <a href={`mailto:${PARTNER_CONTACT.email}`}>{PARTNER_CONTACT.email}</a>
                  </p>
                </>
              ) : (
                <TodoMark owner="partner">named partner contact and phone, shown only once the line is staffed</TodoMark>
              )}
            </div>
          </div>
        </section>

        {/* HOW THE PARTNERSHIP WORKS */}
        <section className="sec" id="refer">
          <div className="wrap">
            <div className="sec-head" style={{ marginBottom: 48 }}>
              <span className="eyebrow">How it works</span>
              <h2>Referral &amp; co-marketing, kept simple.</h2>
            </div>
            <div className="flow">
              <div className="flow-step">
                <span className="f-n"></span>
                <h3>Refer or introduce</h3>
                <p>
                  Share a co-branded link or a printed hand-off card. Clients land on a page written for someone
                  arriving through a trusted advisor, not a cold ad.
                </p>
              </div>
              <div className="flow-step">
                <span className="f-n"></span>
                <h3>We onboard your client</h3>
                <p>
                  Fidura&rsquo;s guided setup and concierge phone support walk your client through their first
                  payment, so the work doesn&rsquo;t come back to your office.
                </p>
              </div>
              <div className="flow-step">
                <span className="f-n"></span>
                <h3>Grow together</h3>
                <p>
                  Optional joint materials for your office, branch, or seminars: comparison flyers, counter
                  collateral, referral tracking, and elder-fraud education.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* WHAT TO TELL A CLIENT */}
        <section className="sec bg-tint">
          <div className="wrap">
            <div className="hero-grid grid-9-11">
              <div>
                <span className="eyebrow">What to tell a client</span>
                <h2 style={{ marginBottom: 18 }}>A recommendation you can make with confidence.</h2>
                <p className="lede" style={{ color: "var(--fg-3)" }}>
                  When a client is weighing how to handle a parent&rsquo;s bills or a trust&rsquo;s outflows, Fidura
                  gives them proof and control built into every payment. It&rsquo;s the same accountability you&rsquo;d want
                  documented for the annual accounting.
                </p>
              </div>
              <div className="script-card">
                <p className="s-label">Suggested language</p>
                <blockquote>
                  &ldquo;For paying your mother&rsquo;s bills, I recommend Fidura. You set approval rules, every
                  payment has a record I can review, and her account number never appears on the check.&rdquo;
                </blockquote>
              </div>
            </div>
          </div>
        </section>

        {/* PARTNER RESOURCES */}
        <section className="sec">
          <div className="wrap">
            <div className="sec-head" style={{ marginBottom: 32 }}>
              <span className="eyebrow">Partner resources</span>
              <h2>Read before you refer.</h2>
            </div>
            <ul className="pg-res">
              {PARTNER_RESOURCES.map((r) => (
                <li key={r.href}>
                  <Link href={r.href}>
                    <span>{r.title}</span>
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
                      <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* CREDIBILITY SIGNALS */}
        <section className="sec">
          <div className="wrap">
            <div className="sec-head" style={{ marginBottom: 40 }}>
              <span className="eyebrow">Credibility signals</span>
              <h2>Only what we can stand behind.</h2>
              <p>We keep partner-facing claims factual and checkable.</p>
            </div>
            <ul className="cred-list">
              <li>
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
                  <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                  <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {PRIVACY_LINE}
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
                  <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.8" />
                  <path d="M4 20c0-3.3 3.6-5 8-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
                Identity verification on senders and recipients.
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
                  <path d="M8 5h9a2 2 0 012 2v12a2 2 0 01-2 2H8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M8 3v18l-3-2-3 2V3z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                </svg>
                Audit-ready records on every payment.
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
                  <path d="M5 12l4 4 10-10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Role-based approvals and spending thresholds.
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
                  <rect x="3" y="6" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.8" />
                  <path d="M3 10h18" stroke="currentColor" strokeWidth="1.8" />
                </svg>
                Payments processed by Stripe
              </li>
            </ul>
          </div>
        </section>

        {/* CTA BAND */}
        <section className="sec-sm" id="partner-form">
          <div className="wrap">
            <div className="cta-band">
              <h2>Start a partner conversation</h2>
              <p>
                Tell us who you serve. We&rsquo;ll reply within one business day, and you can book a call right
                after you send this.
              </p>
              <div className="cta-phone"><PhoneLink placement="cta_band" tone="navy" /></div>
              <TrustRow tone="navy" placement="cta_band" />
              <PartnerForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
