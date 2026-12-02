import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PhoneLink from "@/components/PhoneLink";
import LiveLink from "@/components/LiveLink";
import TodoMark from "@/components/TodoMark";
import { FACTS, addressLines, isPlaceholder } from "@/lib/factBlock";
import { FOUNDER } from "@/content/founder";

export const metadata: Metadata = {
  title: "About Fidura (formerly CuroPay) | Fidura",
  description:
    "Fidura (formerly CuroPay) is an independent company in Huntsville, Alabama. Meet the founder and see who runs Fidura and how to reach us.",
};

function FoundingDate() {
  if (isPlaceholder(FACTS.foundingDate)) return <TodoMark owner="billy">founding date</TodoMark>;
  const d = new Date(`${FACTS.foundingDate}T12:00:00Z`);
  return <>{d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}</>;
}

export default function AboutPage() {
  const founder = FACTS.founders[0];
  return (
    <div className="curopay-site">
      <Header active="/about" />
      <main id="main" tabIndex={-1}>
        <section className="hero">
          <div className="wrap wrap-narrow">
            <span className="eyebrow">About</span>
            <h1 className="promise">About Fidura</h1>
            <p className="lede">
              {FACTS.independence} {FACTS.positioning}
            </p>
          </div>
        </section>

        <section className="sec-sm bg-tint">
          <div className="wrap wrap-narrow">
            <h2>Company facts</h2>
            <div className="route-card">
              <dl className="ab-facts">
                <div>
                  <dt>Legal name</dt>
                  <dd>{FACTS.legalName}</dd>
                </div>
                <div>
                  <dt>Address</dt>
                  <dd>
                    {addressLines()[0]}
                    <br />
                    {addressLines()[1]}
                  </dd>
                </div>
                <div>
                  <dt>Founded</dt>
                  <dd>
                    <FoundingDate />
                  </dd>
                </div>
                <div>
                  <dt>Phone</dt>
                  <dd>
                    <PhoneLink placement="about_facts" />
                  </dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={FACTS.email.href}>{FACTS.email.address}</a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section className="sec-sm">
          <div className="wrap wrap-narrow">
            <h2>Founder</h2>
            <div className="ab-founder">
              {founder.photo ? (
                <Image
                  src={founder.photo.src}
                  width={founder.photo.width}
                  height={founder.photo.height}
                  alt={founder.photo.alt}
                  sizes="(max-width: 600px) 100vw, 280px"
                  className="ab-photo"
                />
              ) : (
                <div className="au-photo-ph ab-photo" role="img" aria-label={`Placeholder for a photo of ${founder.name} to come`}>
                  <TodoMark owner="billy">founder photo</TodoMark>
                </div>
              )}
              <div>
                <h3>{founder.name}</h3>
                <p className="ab-role">{founder.role}</p>
                <p>{isPlaceholder(founder.bio) ? <TodoMark owner="billy">founder bio</TodoMark> : founder.bio}</p>
              </div>
            </div>
            <p>{FOUNDER.note ?? <TodoMark owner="billy">Billy&apos;s founder story</TodoMark>}</p>
          </div>
        </section>

        <section className="sec-sm">
          <div className="wrap">
            <div className="cta-band">
              <h2>Questions about Fidura?</h2>
              <p>Call us, send a message, or read how Fidura keeps money safe.</p>
              <div className="cta-row">
                <PhoneLink placement="about_cta" tone="navy" />
              </div>
              <p className="ab-links">
                <Link href="/contact">Contact us</Link>
                {" · "}
                <LiveLink href="/security">How Fidura keeps money safe</LiveLink>
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
