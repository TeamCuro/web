import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import JsonLd from "@/components/JsonLd";
import { SUPPORT_EMAIL, SUPPORT_PHONE } from "@/lib/contact";
import { FACTS, addressLines } from "@/lib/factBlock";
import { SIGN_IN_URL } from "@/lib/register";
import { SUPPORT_PROMISES } from "@/lib/support";
import { contactPageSchema } from "@/lib/schema";

const TITLE = "Contact Fidura: Call (256) 213-1733 or Email Support";
const DESCRIPTION =
  `Contact Fidura by phone at (256) 213-1733, Mon-Fri 8am-8pm ET, or email ${SUPPORT_EMAIL.address}. ${SUPPORT_PROMISES.realPerson}.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
};

export default function ContactPage() {
  return (
    <div className="curopay-site">
      <JsonLd data={contactPageSchema({ name: TITLE, description: DESCRIPTION })} />
      <Header active="/contact" />
      <main id="main" tabIndex={-1}>
        {/* HERO */}
        <section className="hero" style={{ paddingBottom: 40 }}>
          <div className="wrap wrap-narrow center" style={{ margin: "0 auto" }}>
            <span className="eyebrow" style={{ justifyContent: "center" }}>
              Contact
            </span>
            <h1 className="promise" style={{ maxWidth: "none" }}>
              Get in touch.
            </h1>
            <p className="lede" style={{ margin: "0 auto" }}>
              Questions that aren&rsquo;t about a specific payment or a partnership? Send them our way. If you
              already use Fidura or you&rsquo;re exploring a partnership, the shortcuts below will get you an
              answer faster.
            </p>
          </div>
        </section>

        <section className="sec-sm">
          <div className="wrap">
            <div className="contact-grid">
              {/* LEFT: ways to reach us */}
              <div>
                <div className="cmethod">
                  <span className="ic">
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
                      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.8" />
                      <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <div>
                    <h2>Email us</h2>
                    <p>
                      <a href={SUPPORT_EMAIL.href} style={{ textDecoration: "underline" }}>
                        {SUPPORT_EMAIL.address}
                      </a>
                      <br />
                      {SUPPORT_PROMISES.replyTime}.
                    </p>
                  </div>
                </div>
                <div className="cmethod">
                  <span className="ic">
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
                      <path
                        d="M4 6.5A2.5 2.5 0 016.5 4h1.7c.5 0 .9.3 1 .8l.7 2.4c.1.5-.1 1-.5 1.2l-1.2.8a11 11 0 004.6 4.6l.8-1.2c.3-.4.8-.6 1.2-.5l2.4.7c.5.1.8.5.8 1v1.7a2.5 2.5 0 01-2.5 2.5A13.5 13.5 0 014 6.5z"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <div>
                    <h2>Call us</h2>
                    <p>
                      <a href={SUPPORT_PHONE.href} style={{ textDecoration: "underline" }}>
                        {SUPPORT_PHONE.display}
                      </a>
                      <br />
                      {SUPPORT_PROMISES.realPerson}, {SUPPORT_PHONE.hours}.
                    </p>
                  </div>
                </div>
                <div className="cmethod">
                  <span className="ic">
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
                      <path d="M12 21s7-5.2 7-11a7 7 0 10-14 0c0 5.8 7 11 7 11z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                      <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.8" />
                    </svg>
                  </span>
                  <div>
                    <h2>Mailing address</h2>
                    <p>
                      {FACTS.legalName}
                      <br />
                      {addressLines()[0]}
                      <br />
                      {addressLines()[1]}
                    </p>
                  </div>
                </div>
                <div className="route-card">
                  <h2>Looking for something specific?</h2>
                  <div className="rline">
                    <span>Already a Fidura user</span>
                    <a href={SIGN_IN_URL}>Sign in ›</a>
                  </div>
                  <div className="rline">
                    <span>Attorney, bank, or CU</span>
                    <Link href="/partners">Become a partner ›</Link>
                  </div>
                  <div className="rline">
                    <span>New to Fidura</span>
                    <Link href="/#how">See how it works ›</Link>
                  </div>
                  <div className="rline">
                    <span>Is this message really from Fidura?</span>
                    <Link href="/security#verify-messages">Check here ›</Link>
                  </div>
                  <div className="rline">
                    <span>Questions about using Fidura</span>
                    <Link href="/help">Help &amp; FAQs ›</Link>
                  </div>
                </div>
              </div>

              {/* RIGHT: general inquiry form */}
              <div className="form-card">
                <div className="cf-verify">
                  <p>
                    Not sure a message is really from Fidura? <Link href="/security#verify-messages">Here&rsquo;s how to check</Link>.
                    We will never ask for your password or verification code.
                  </p>
                  <ul className="cf-promises" role="list">
                    <li>{SUPPORT_PROMISES.realPerson}.</li>
                    <li>{SUPPORT_PROMISES.replyTime}.</li>
                    <li>{SUPPORT_PROMISES.accessibility} (choose it as your topic)</li>
                  </ul>
                </div>
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
