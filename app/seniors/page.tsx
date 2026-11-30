import type { Metadata } from "next";
import Header from "@/components/Header";
import RegisterLink from "@/components/RegisterLink";
import Footer from "@/components/Footer";
import TrustRow from "@/components/TrustRow";
import { FiduraCheck } from "@/components/home/HeroCheck";
import { SENIORS } from "@/content/audience";
import { SUPPORT_PHONE } from "@/lib/contact";
import { PRIVACY_LINE } from "@/lib/messaging";

export const metadata: Metadata = {
  title: "A Safer Way to Mail a Check | Fidura",
  description:
    "Keep mailing checks the way you always have, now much harder to cash if stolen, with verified identity and a real person to call.",
};

export default function SeniorsPage() {
  return (
    <div className="curopay-site senior">
      <Header active="/seniors" persona="senior" />
      <main id="main" tabIndex={-1}>
        {/* HERO */}
        <section className="hero">
          <div className="wrap">
            <div className="hero-grid hero-grid-even">
              <div>
                <span className="eyebrow">{SENIORS.hero.eyebrow}</span>
                <h1 className="promise">{SENIORS.hero.h1}</h1>
                <p className="lede">{SENIORS.hero.lede}</p>
                <div className="cta-row" id="signup">
                  <RegisterLink className="btn btn-primary btn-lg" persona="senior" />
                </div>
                <p className="call-line">
                  {SENIORS.hero.callBefore}
                  <a href={SUPPORT_PHONE.href}>{SUPPORT_PHONE.display}</a>
                  {SENIORS.hero.callAfter}
                </p>
                <ul className="hero-trust" role="list" aria-label="Why you can trust Fidura">
                  <li>
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><path d="M8.8 12l2.3 2.3 4.2-4.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    <span>Verified identity</span>
                  </li>
                  <li>
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><path d="M8.8 12l2.3 2.3 4.2-4.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    <span>A real person to call</span>
                  </li>
                </ul>
              </div>
              <figure className="hm-hero-visual au-check-fig">
                <div className="hm-hv-box" role="img" aria-label={SENIORS.hero.checkAria}>
                  <div aria-hidden="true" className="hm-hv-front">
                    <FiduraCheck />
                  </div>
                </div>
              </figure>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS (simplified, larger) */}
        <section className="sec">
          <div className="wrap">
            <div className="sec-head center" style={{ marginBottom: 56 }}>
              <h2>Three simple steps.</h2>
            </div>
            <div className="steps">
              <div className="step">
                <span className="step-n"></span>
                <h3>Write your check</h3>
                <p>Enter who it&rsquo;s for and the amount. {PRIVACY_LINE}</p>
              </div>
              <div className="step">
                <span className="step-n"></span>
                <h3>Print or mail it</h3>
                <p>Print it at home and mail it, or hand it over in person. Each check has a QR mark that proves it&rsquo;s real.</p>
              </div>
              <div className="step">
                <span className="step-n"></span>
                <h3>Know it arrived</h3>
                <p>You&rsquo;ll get a confirmation when it&rsquo;s claimed. No more wondering whether it was paid.</p>
              </div>
            </div>
          </div>
        </section>

        {/* PROOF POINTS */}
        <section className="sec bg-tint">
          <div className="wrap">
            <div className="sec-head center" style={{ marginBottom: 48 }}>
              <span className="eyebrow" style={{ justifyContent: "center" }}>
                Why it&rsquo;s safer
              </span>
              <h2>What every Fidura check gives you.</h2>
            </div>
            <div className="proof-grid">
              <div className="proof">
                <span className="p-icon">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
                    <rect x="4" y="4" width="16" height="16" rx="3" stroke="currentColor" strokeWidth="1.8" />
                    <path d="M8 8h3v3H8zM13 13h3v3h-3zM13 8h3M8 13v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </span>
                <h3>A printable, QR-backed check</h3>
                <p>The familiar paper check you already trust, now with a secure code that proves it&rsquo;s genuine.</p>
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
                <p>Every check is tied to a verified identity, so a stolen check can&rsquo;t simply be cashed by someone else.</p>
              </div>
              <div className="proof">
                <span className="p-icon">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
                    <path
                      d="M4 6.5A2.5 2.5 0 016.5 4h1.7c.5 0 .9.3 1 .8l.7 2.4c.1.5-.1 1-.5 1.2l-1.2.8a11 11 0 004.6 4.6l.8-1.2c.3-.4.8-.6 1.2-.5l2.4.7c.5.1.8.5.8 1v1.7a2.5 2.5 0 01-2.5 2.5A13.5 13.5 0 014 6.5z"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <h3>A real person to call</h3>
                <p>Not sure about something? Call and talk to a person. We&rsquo;ll walk you through it, step by step.</p>
              </div>
            </div>
          </div>
        </section>

        {/* OBJECTION */}
        <section className="sec">
          <div className="wrap">
            <div className="sec-head center" style={{ marginBottom: 44 }}>
              <h2>&ldquo;Is this still safe, the way a check is safe?&rdquo;</h2>
            </div>
            <div className="objection">
              <div className="q">
                <p className="q-label">A fair question</p>
                <p>
                  You&rsquo;ve trusted checks your whole life. You want to know this is the same thing, not a
                  confusing new app that could go wrong.
                </p>
              </div>
              <div className="a">
                <p className="a-label">Yes, and safer</p>
                <p>
                  It&rsquo;s the same familiar check you already know how to use. The difference is that it&rsquo;s
                  now fraud-protected and identity-verified, so it&rsquo;s far harder to steal or fake. And if you
                  ever get stuck, a real person is one phone call away.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA BAND */}
        <section className="sec-sm">
          <div className="wrap">
            <div className="cta-band">
              <h2>Print your first verified check.</h2>
              <p className="au-price">{SENIORS.band.price}</p>
              <p>{SENIORS.band.body}</p>
              <div className="cta-row">
                <RegisterLink className="btn btn-white btn-lg" persona="senior" />
              </div>
              <p className="call-line au-call-navy">
                {SENIORS.hero.callBefore}
                <a href={SUPPORT_PHONE.href}>{SUPPORT_PHONE.display}</a>
                {SENIORS.hero.callAfter}
              </p>
              <TrustRow tone="navy" placement="cta_band" />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
