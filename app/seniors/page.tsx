import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import RegisterLink from "@/components/RegisterLink";
import Footer from "@/components/Footer";
import PhoneLink from "@/components/PhoneLink";
import { ClosingCallout, ClosingSignupActions } from "@/components/ClosingCallout";
import HeroCheck from "@/components/home/HeroCheck";
import AudienceFaq from "@/components/AudienceFaq";
import { SENIORS, SENIOR_FAQ } from "@/content/audience";
import { findApprovedStat, formatSourceDate } from "@/lib/claimsLibrary";
import { gatedText } from "@/content/gated";
import { defaultOpenGraph, defaultTwitter } from "@/lib/seo";
import { SUPPORT_PROMISES } from "@/lib/support";

export const metadata: Metadata = {
  ...SENIORS.meta,
  openGraph: { ...defaultOpenGraph, images: [] },
  twitter: { ...defaultTwitter, card: "summary", images: [] },
};

// FinCEN's statistic stays off the page until approved in the claims library.
const fincen = findApprovedStat("S03");

export default function SeniorsPage() {
  const privacy = gatedText("privacyLine");

  return (
    <div className="curopay-site senior">
      <Header active="/seniors" persona="senior" />
      <main id="main" tabIndex={-1}>
        <section className="hero senior-hero">
          <div className="wrap hero-grid hero-grid-even">
            <div>
              <h1 className="promise">{SENIORS.hero.h1}</h1>
              <p className="lede">{SENIORS.hero.lede}</p>
              <div className="cta-row sr-actions" id="signup">
                <RegisterLink className="btn btn-primary btn-lg" persona="senior" />
                <PhoneLink placement="seniors_hero" block />
              </div>
            </div>
            <div className="sr-check">
              <HeroCheck visual="fidura-check" />
              <p>{SENIORS.hero.sampleNote}</p>
            </div>
          </div>
        </section>

        <section className="sec-sm bg-tint" aria-labelledby="sr-steps-h">
          <div className="wrap">
            <div className="sec-head sr-section-heading">
              <h2 id="sr-steps-h">{SENIORS.steps.h2}</h2>
            </div>
            <ol className="hm-steps" role="list">
              {SENIORS.steps.items.map((step) => (
                <li key={step.id} id={step.id}>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
            <div className="sr-help">
              <p>{SENIORS.steps.help} {SUPPORT_PROMISES.realPerson}.</p>
              <PhoneLink placement="seniors_recipient_help" />
            </div>
            <div className="sr-links">
              <Link className="hero-link" href="/pricing">{SENIORS.steps.pricingLabel}</Link>
              <Link className="hero-link" href="/compare">{SENIORS.steps.compareLabel}</Link>
            </div>
          </div>
        </section>

        <section className="sec-sm" aria-labelledby="mail-theft-h">
          <div className="wrap wrap-narrow sr-mail">
            <h2 id="mail-theft-h">{SENIORS.mailTheft.h2}</h2>
            <p>{SENIORS.mailTheft.body}{privacy && <> {privacy}</>}</p>
            {fincen && (
              <p className="sr-stat" data-stat-id="S03">
                {fincen.wording}{" "}
                <a href={fincen.url}>{fincen.publisher}, {formatSourceDate(fincen.sourceDate)}</a>
              </p>
            )}
            <a className="hero-link" href={SENIORS.mailTheft.sourceHref}>{SENIORS.mailTheft.sourceLabel}</a>
          </div>
        </section>

        <AudienceFaq items={SENIOR_FAQ} heading={SENIORS.faq.h2} idPrefix="sr" />

        <ClosingCallout heading={SENIORS.band.h2} description={SENIORS.band.body}>
          <ClosingSignupActions persona="senior" />
        </ClosingCallout>
      </main>
      <Footer />
    </div>
  );
}
