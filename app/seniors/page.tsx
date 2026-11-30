import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import RegisterLink from "@/components/RegisterLink";
import Footer from "@/components/Footer";
import TrustRow from "@/components/TrustRow";
import LiveLink from "@/components/LiveLink";
import QrPicture from "@/components/QrPicture";
import { findApprovedStat, formatSourceDate } from "@/lib/claimsLibrary";
import { FiduraCheck } from "@/components/home/HeroCheck";
import { SENIORS } from "@/content/audience";
import { SUPPORT_PHONE } from "@/lib/contact";

export const metadata: Metadata = {
  title: "A Safer Way to Mail a Check | Fidura",
  description:
    "Keep mailing checks the way you always have, now much harder to cash if stolen, with verified identity and a real person to call.",
};

// Statistics render only when Approved in compliance/claims-library.md (both are Pending counsel today).
const fincen = findApprovedStat("S03");
// The large numeral is the part of the SSA wording matched here, so it cannot drift from the approved text.
const SSA_FIGURE = /\d+ times\b/;
const ssa = (() => {
  const stat = findApprovedStat("S01");
  if (!stat) return null;
  const m = SSA_FIGURE.exec(stat.wording);
  if (!m) throw new Error(`Statistic S01 wording no longer matches ${SSA_FIGURE} in app/seniors/page.tsx. Update the pattern to the new wording.`);
  return { stat, numeral: m[0].replace(/\s*times$/, "\u00d7"), before: stat.wording.slice(0, m.index), figure: m[0], after: stat.wording.slice(m.index + m[0].length) };
})();

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8 12.3l2.8 2.8L16.2 9.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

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

        {/* MAIL THEFT AND CHECK WASHING */}
        <section className="sec bg-tint" aria-labelledby="mail-theft-h">
          <div className="wrap">
            <div className="sec-head center" style={{ marginBottom: 48 }}>
              <span className="eyebrow" style={{ justifyContent: "center" }}>
                {SENIORS.mailTheft.eyebrow}
              </span>
              <h2 id="mail-theft-h">{SENIORS.mailTheft.h2}</h2>
            </div>
            <div className="au-two">
              <div className="au-card au-card-white">
                <h3>{SENIORS.mailTheft.usedTitle}</h3>
                <ol className="au-used" role="list">
                  {SENIORS.mailTheft.usedSteps.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ol>
                <p className="au-src">
                  <a href={SENIORS.mailTheft.sourceHref} target="_blank" rel="noopener noreferrer">
                    {SENIORS.mailTheft.sourceLabel}
                  </a>
                </p>
                {/* COUNSEL: C15-adjacent placement; FinCEN statistic S03 renders only once Approved in the claims library */}
                {fincen && (
                  <p className="au-fact" data-stat-id="S03">
                    {fincen.wording}{" "}
                    <a href={fincen.url} target="_blank" rel="noopener noreferrer">
                      {fincen.publisher}, {formatSourceDate(fincen.sourceDate)}
                    </a>
                  </p>
                )}
              </div>
              <div className="au-card au-card-green">
                <h3>{SENIORS.mailTheft.changesTitle}</h3>
                <ul className="au-checklist" role="list">
                  <li>
                    <CheckIcon />
                    <span>{SENIORS.mailTheft.changesPrivacy}</span>
                  </li>
                  <li>
                    <CheckIcon />
                    <span>
                      {SENIORS.mailTheft.changesCodeBefore} <QrPicture size={56} className="au-qr-inline" />
                    </span>
                  </li>
                  <li>
                    <CheckIcon />
                    <span>{SENIORS.mailTheft.changesVerified}</span>
                  </li>
                </ul>
              </div>
            </div>
            <p className="au-links">
              <Link href="/pricing">{SENIORS.mailTheft.costLink}</Link>
              <span aria-hidden="true"> &middot; </span>
              <Link href="/compare">{SENIORS.mailTheft.compareLink}</Link>
            </p>
            {/* COUNSEL: C15. SSA statistic S01 renders only once Approved in the claims library. */}
            {ssa && (
              <div className="au-ssa" data-stat-id="S01">
                <span className="au-ssa-fig" aria-hidden="true">
                  {ssa.numeral}
                </span>
                <div>
                  <p className="au-ssa-lead">{SENIORS.mailTheft.ssaLead}</p>
                  <p>
                    {ssa.before}
                    {ssa.figure}
                    {ssa.after}
                  </p>
                  <a href={ssa.stat.url} target="_blank" rel="noopener noreferrer">
                    {ssa.stat.publisher}, {formatSourceDate(ssa.stat.sourceDate)}
                  </a>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* WHAT TO SCAN */}
        <section className="sec" aria-labelledby="scan-h">
          <div className="wrap">
            <div className="sec-head center" style={{ marginBottom: 48 }}>
              <h2 id="scan-h">{SENIORS.scan.h2}</h2>
            </div>
            <div className="au-scan">
              <figure className="au-scan-fig">
                <QrPicture size={200} label={SENIORS.scan.aria} className="au-qr-big" />
                <figcaption>
                  <strong>{SENIORS.scan.label}</strong>
                  <span>{SENIORS.scan.sub}</span>
                </figcaption>
              </figure>
              <blockquote className="au-quote">
                <p className="au-quote-q">&ldquo;{SENIORS.scan.question}&rdquo;</p>
                <p>{SENIORS.scan.answer}</p>
                <p className="au-quote-link">
                  <LiveLink href="/receive">{SENIORS.scan.receiveLink}</LiveLink>
                </p>
              </blockquote>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS (simplified, larger) */}
        <section className="sec bg-tint">
          <div className="wrap">
            <div className="sec-head center" style={{ marginBottom: 56 }}>
              <h2>{SENIORS.steps.h2}</h2>
            </div>
            <div className="steps">
              <div className="step">
                <span className="step-n"></span>
                <h3>{SENIORS.steps.one.title}</h3>
                <p>{SENIORS.steps.one.body}</p>
              </div>
              <div className="step">
                <span className="step-n"></span>
                <h3>{SENIORS.steps.two.title}</h3>
                <p>{SENIORS.steps.two.body}</p>
                <QrPicture size={64} className="au-qr-step" />
              </div>
              <div className="step">
                <span className="step-n"></span>
                <h3>{SENIORS.steps.three.title}</h3>
                <p>{SENIORS.steps.three.body}</p>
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
              <p className="call-line">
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
