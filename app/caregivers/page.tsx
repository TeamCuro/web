import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import RegisterLink from "@/components/RegisterLink";
import Footer from "@/components/Footer";
import { ClosingCallout, ClosingSignupActions } from "@/components/ClosingCallout";
import TrustRow from "@/components/TrustRow";
import AudienceFaq from "@/components/AudienceFaq";
import { CAREGIVERS, CAREGIVER_FAQ } from "@/content/audience";
import { FLAGS } from "@/lib/flags";
import { socialImage } from "@/lib/seo";

const caregiverHero = {
  url: "/illustrations/caregiver-hero.webp",
  width: 1600,
  height: 1200,
  alt: "A daughter and her older mother review a home care bill together at a kitchen table.",
};

export const metadata: Metadata = {
  ...CAREGIVERS.meta,
  ...socialImage(caregiverHero),
};

export default function CaregiversPage() {
  return (
    <div className="curopay-site">
      <Header active="/caregivers" persona="caregiver" />
      <main id="main" className="caregivers" tabIndex={-1}>
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <h1 className="promise">{CAREGIVERS.hero.h1}</h1>
              <p className="lede">{CAREGIVERS.hero.body}</p>
              <div className="cta-row" id="signup">
                <RegisterLink className="btn btn-primary btn-lg" persona="caregiver" />
                <Link className="hero-link" href="/contact">
                  {CAREGIVERS.hero.contactLabel}
                </Link>
              </div>
              <TrustRow placement="caregivers_hero" phoneLabel={CAREGIVERS.hero.phoneLabel} />
            </div>

            <Image
              className="cg-hero-photo"
              src={caregiverHero.url}
              alt={caregiverHero.alt}
              width={caregiverHero.width}
              height={caregiverHero.height}
              sizes="(max-width: 900px) calc(100vw - 48px), (max-width: 1120px) 43vw, 483px"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </section>

        <section className="sec-sm bg-tint" aria-labelledby="cg-workflow-h">
          <div className="wrap">
            <div className="sec-head cg-workflow-heading">
              <h2 id="cg-workflow-h">{CAREGIVERS.workflow.h2}</h2>
            </div>
            <ol className="hm-steps" role="list">
              {CAREGIVERS.workflow.steps.map((step) => (
                <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
            <div className="cg-details">
              <Link className="hero-link" href="/pricing">{CAREGIVERS.workflow.pricingLabel}</Link>
              <Link className="hero-link" href="/compare">{CAREGIVERS.workflow.compareLabel}</Link>
            </div>
            <figure className="cg-record">
              <Image
                src="/illustrations/caregiver-payment-history.webp"
                alt=""
                width={1448}
                height={1086}
                sizes="(max-width: 624px) calc(100vw - 48px), 576px"
              />
              <div className="sr-only">
                <p>{CAREGIVERS.record.title}. {CAREGIVERS.record.sampleLabel}.</p>
                <ul>
                  {CAREGIVERS.record.rows.map((row) => (
                    <li key={row.payee}>{row.payee}, {row.amount}. Sent by {row.sender}.</li>
                  ))}
                </ul>
              </div>
              <figcaption>{CAREGIVERS.record.body}</figcaption>
            </figure>
          </div>
        </section>

        {FLAGS.approvalsEnabled && (
          <section className="sec-sm" aria-labelledby="cg-approval-h">
            <div className="wrap wrap-narrow">
              <h2 id="cg-approval-h">{CAREGIVERS.approval.h2}</h2>
              <p>{CAREGIVERS.approval.body}</p>
              <p>{CAREGIVERS.approval.sample}</p>
            </div>
          </section>
        )}

        <AudienceFaq items={CAREGIVER_FAQ} heading={CAREGIVERS.faq.h2} idPrefix="cg" />

        <ClosingCallout
          heading={CAREGIVERS.closing.h2}
          description={CAREGIVERS.closing.body}
          note={CAREGIVERS.closing.price}
        >
          <ClosingSignupActions
            persona="caregiver"
            secondary={{ href: "/contact", label: CAREGIVERS.hero.contactLabel }}
          />
        </ClosingCallout>

        <section className="sec-sm">
          <div className="wrap wrap-narrow center">
            <p className="cg-partner">{CAREGIVERS.partnerLink.text}</p>
            <Link className="hero-link" href="/partners">
              {CAREGIVERS.partnerLink.button}
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
