import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LiveLink from "@/components/LiveLink";
import PhoneLink from "@/components/PhoneLink";
import QrPicture from "@/components/QrPicture";
import TodoMark from "@/components/TodoMark";
import FaqAnswer from "@/components/FaqAnswer";
import { faqById } from "@/lib/faqs";
import { FLAGS } from "@/lib/flags";
import { GATED } from "@/content/gated";
import { CAREGIVERS } from "@/content/audience";
import { SECURITY_LINE } from "@/lib/trust";
import { SUPPORT_EMAIL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "How Fidura Keeps Your Money Safe | Fidura",
  description:
    "Fidura is not a bank. See who holds your money, how your account number stays off the check, how to spot a real Fidura check or message, and how to report fraud.",
};

const SECTIONS = [
  { id: "who-holds-your-money", label: "Who holds your money" },
  { id: "account-number", label: "How your account number stays off the check" },
  { id: "qr-code", label: "How the code works, and how to check a check is real" },
  { id: "identity", label: "Why we verify every sender's identity" },
  { id: "never-ask", label: "What Fidura will never ask for" },
  { id: "verify-messages", label: "How to check a message is really from us" },
  { id: "report-fraud", label: "How to report fraud" },
] as const;

function Head({ n, id, children }: { n: number; id: string; children: React.ReactNode }) {
  return (
    <h2 id={`${id}-h`} className="sx-h">
      <span className="sx-num" aria-hidden="true">{n}</span>
      <span>{children}</span>
    </h2>
  );
}

function label(id: (typeof SECTIONS)[number]["id"]) {
  return SECTIONS.find((s) => s.id === id)!.label;
}

export default function SecurityPage() {
  const account = faqById("sc-account");
  return (
    <div className="curopay-site">
      <Header active="/security" />
      <main id="main" tabIndex={-1}>
        <section className="hero">
          <div className="wrap wrap-narrow">
            <span className="eyebrow">Security</span>
            <h1 className="promise">How Fidura keeps money safe</h1>
            <p className="lede">
              Who holds your money, what stays off the check, and how to tell a real Fidura check or message from a fake one.
            </p>
          </div>
        </section>

        <section className="sec-sm bg-tint">
          <div className="wrap wrap-narrow">
            <nav aria-label="On this page">
              <p className="sx-nav-title">On this page</p>
              <ol className="sx-nav">
                {SECTIONS.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`}>{s.label}</a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </section>

        <section className="sec-sm sx-sec" id="who-holds-your-money" aria-labelledby="who-holds-your-money-h">
          <div className="wrap wrap-narrow">
            <Head n={1} id="who-holds-your-money">{label("who-holds-your-money")}</Head>
            <div className="sx-body">
              {/* COUNSEL REVIEW: fund-holding language */}
              <p>{GATED.notABank.text}</p>
              <p>{GATED.faqWhoHolds.text}</p>
              <p>
                In plain terms: when you send a payment, Stripe and its partner financial institutions handle the money
                between you and the person you pay.
              </p>
            </div>
          </div>
        </section>

        <section className="sec-sm sx-sec bg-tint" id="account-number" aria-labelledby="account-number-h">
          <div className="wrap wrap-narrow">
            <Head n={2} id="account-number">{label("account-number")}</Head>
            <div className="sx-body">
              {/* COUNSEL REVIEW: account number never appears on the check (PRIVACY_LINE via sc-account) */}
              <FaqAnswer answer={account.answer} />
            </div>
          </div>
        </section>

        <section className="sec-sm sx-sec" id="qr-code" aria-labelledby="qr-code-h">
          <div className="wrap wrap-narrow">
            <Head n={3} id="qr-code">{label("qr-code")}</Head>
            <div className="sx-body sx-qr">
              <QrPicture size={120} className="sx-qr-pic" />
              <div>
                <p>
                  Scanning the code on a Fidura check opens a page on fidurapay.com for that check. Before you enter
                  anything, look at the address bar. It must show fidurapay.com.
                </p>
                <p>
                  If it shows anything else, even an address that looks close, close the page and call us at{" "}
                  <PhoneLink placement="security_qr" />.
                </p>
                <p>
                  <LiveLink href="/receive">What the person you pay sees</LiveLink>
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="sec-sm sx-sec bg-tint" id="identity" aria-labelledby="identity-h">
          <div className="wrap wrap-narrow">
            <Head n={4} id="identity">{label("identity")}</Head>
            <div className="sx-body">
              {/* COUNSEL: Terms 3.2 (sender identity verification wording) */}
              <p className="sx-key">{CAREGIVERS.safety.idItem}</p>
              {!FLAGS.identityChecksLive && <p>Identity checks begin at launch.</p>}
              <p>
                This stops someone from sending money in your name, and it helps trace a stolen check back to the person
                who sent it.
              </p>
            </div>
          </div>
        </section>

        <section className="sec-sm sx-sec" id="never-ask" aria-labelledby="never-ask-h">
          <div className="wrap wrap-narrow">
            <Head n={5} id="never-ask">{label("never-ask")}</Head>
            <div className="sx-body">
              <p className="sx-key">{SECURITY_LINE}</p>
              <p>No one from Fidura will ask you to:</p>
              <ul className="sx-list">
                <li>Read back a code we sent you.</li>
                <li>Move money to &ldquo;keep it safe.&rdquo;</li>
                <li>Pay with gift cards.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="sec-sm sx-sec bg-tint" id="verify-messages" aria-labelledby="verify-messages-h">
          <div className="wrap wrap-narrow">
            <Head n={6} id="verify-messages">{label("verify-messages")}</Head>
            <div className="sx-body">
              <ul className="sx-list">
                <li>Do not click links in a message you are unsure about.</li>
                <li>
                  Type fidurapay.com into your browser yourself, or call <PhoneLink placement="security_verify" />. Use
                  the number on this page, not one in the message.
                </li>
                <li>{SECURITY_LINE}</li>
              </ul>
              {/* TODO(product): confirm the email and text sender addresses Fidura uses */}
              <p>
                <TodoMark owner="product">confirm the email and text sender addresses Fidura uses</TodoMark>
              </p>
            </div>
          </div>
        </section>

        <section className="sec-sm sx-sec" id="report-fraud" aria-labelledby="report-fraud-h">
          <div className="wrap wrap-narrow">
            <Head n={7} id="report-fraud">{label("report-fraud")}</Head>
            <div className="sx-body">
              <p>If something looks wrong, tell us.</p>
              <ul className="sx-list sx-contact">
                <li>
                  Call <PhoneLink placement="security_fraud" />.
                </li>
                <li>
                  Email <a href={SUPPORT_EMAIL.href}>{SUPPORT_EMAIL.address}</a>.
                </li>
                <li>
                  Or use the <Link href="/contact">contact form</Link>.
                </li>
              </ul>
              <p>Tell us about the check or message, and what happened.</p>
            </div>
          </div>
        </section>

        <section className="sec-sm bg-tint">
          <div className="wrap wrap-narrow">
            <p className="sx-more">
              More answers: <LiveLink href="/help">Help &amp; FAQs</LiveLink> or <Link href="/contact">contact us</Link>.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
