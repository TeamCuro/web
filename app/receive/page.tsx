import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LiveLink from "@/components/LiveLink";
import PhoneLink from "@/components/PhoneLink";
import QrPicture from "@/components/QrPicture";
import TodoMark from "@/components/TodoMark";
import FaqDetails from "@/components/FaqDetails";
import { FAQ_SETS, faqsByIds } from "@/lib/faqs";
import { INSTANT_PAYOUT_LABEL, PAYOUT_TIMING, STANDARD_PAYOUT_CENTS, formatUsd } from "@/lib/pricing";

export const metadata: Metadata = {
  title: "Got a Fidura Check? How to Get Paid | Fidura",
  description:
    "Scan the code on your Fidura check, make sure the page is on fidurapay.com, and choose a free bank deposit or instant pay to a debit card. No account needed.",
};

// Verified: the U.S. Postal Inspection Service publishes a "Quishing" page warning that scammers
// use QR codes (printed, emailed or texted) to send people to fake websites.
const USPIS_QUISHING = "https://www.uspis.gov/news/scam-article/quishing";

function Timing({ value, label }: { value: string | null; label: string }) {
  // TODO(product): confirm payout timing for each option (PAYOUT_TIMING in lib/pricing.ts)
  return (
    <li>
      <strong>{label}:</strong> {value ?? <TodoMark owner="product">confirm payout timing</TodoMark>}
    </li>
  );
}

export default function ReceivePage() {
  const faqs = faqsByIds(FAQ_SETS.receive.ids);
  return (
    <div className="curopay-site">
      <Header active="/receive" />
      <main id="main" tabIndex={-1}>
        <section className="hero">
          <div className="wrap wrap-narrow">
            <span className="eyebrow">Getting paid</span>
            <h1 className="promise">Got a Fidura check?</h1>
            <p className="lede">Here&rsquo;s how to get your money.</p>
            <div className="rcv-callout" role="note">
              <p>
                <strong>You don&rsquo;t need a Fidura account.</strong> You do need a bank account or a debit card to
                receive the money.
              </p>
            </div>
          </div>
        </section>

        <section className="sec-sm" aria-labelledby="how-h">
          <div className="wrap wrap-narrow">
            <h2 id="how-h">How to get paid</h2>
            <ol className="rcv-steps">
              <li className="rcv-step">
                <span className="rcv-num" aria-hidden="true">1</span>
                <div className="rcv-body">
                  <h3>Scan the code</h3>
                  <p>Open your phone&rsquo;s camera and point it at the square code on the check. Tap the link that appears.</p>
                  <QrPicture size={120} label="Sample QR code, like the one printed on a Fidura check" className="rcv-qr" />
                </div>
              </li>
              <li className="rcv-step">
                <span className="rcv-num" aria-hidden="true">2</span>
                <div className="rcv-body">
                  <h3>Check the address bar says fidurapay.com</h3>
                  <p>
                    At the top of your screen, the web address should say <strong>fidurapay.com</strong>. If it says
                    anything else, stop. Do not type in any details.{" "}
                    <a href="#is-this-check-real">Is this check real?</a>
                  </p>
                </div>
              </li>
              <li className="rcv-step">
                <span className="rcv-num" aria-hidden="true">3</span>
                <div className="rcv-body">
                  <h3>Choose how to get paid</h3>
                  <div className="rcv-opts">
                    <div className="rcv-opt">
                      <h4>Standard bank deposit</h4>
                      <p className="rcv-fee">
                        <strong>Free</strong> ({formatUsd(STANDARD_PAYOUT_CENTS)})
                      </p>
                      <p>Money goes into your bank account.</p>
                    </div>
                    <div className="rcv-opt">
                      <h4>Instant pay to a debit card</h4>
                      <p className="rcv-fee">
                        <strong>{INSTANT_PAYOUT_LABEL} fee</strong>, taken from your payment
                      </p>
                      <p>Money goes to your debit card.</p>
                    </div>
                  </div>
                </div>
              </li>
              <li className="rcv-step">
                <span className="rcv-num" aria-hidden="true">4</span>
                <div className="rcv-body">
                  <h3>When the money arrives</h3>
                  <ul className="rcv-timing">
                    <Timing value={PAYOUT_TIMING.standard} label="Standard bank deposit" />
                    <Timing value={PAYOUT_TIMING.instant} label="Instant pay to a debit card" />
                  </ul>
                </div>
              </li>
            </ol>
          </div>
        </section>

        <section className="sec-sm bg-tint" id="is-this-check-real" aria-labelledby="real-h">
          <div className="wrap wrap-narrow">
            <h2 id="real-h">Is this check real?</h2>
            <p className="rcv-p">
              Scammers sometimes put fake QR codes on mail and packages. The code sends you to a copy of a real website
              to steal your details. The U.S. Postal Inspection Service has warned about these QR code scams.
            </p>
            <p className="au-src">
              <a href={USPIS_QUISHING} target="_blank" rel="noopener noreferrer">
                Source: U.S. Postal Inspection Service, &ldquo;Quishing&rdquo; (opens in a new tab)
              </a>
            </p>
            <h3>How to check</h3>
            <ul className="rcv-list">
              <li>The code must open a page on <strong>fidurapay.com</strong>. Look at the address bar.</li>
              <li>Check that the sender&rsquo;s name and the amount match what you expect.</li>
              <li>If you are not sure, call us before you enter anything.</li>
            </ul>
            <p className="rcv-p">
              <LiveLink href="/security#qr-code">How the code on a Fidura check works</LiveLink>
            </p>
            <p className="rcv-p">
              <PhoneLink placement="receive_real" />
            </p>
          </div>
        </section>

        <section className="sec-sm" aria-labelledby="faq-h">
          <div className="wrap wrap-narrow">
            <h2 id="faq-h">Questions from people getting paid</h2>
            <FaqDetails entries={faqs} openIds={FAQ_SETS.receive.open} />
            <p className="rcv-p rcv-call">
              Still stuck? <PhoneLink placement="receive_faq" />
            </p>
          </div>
        </section>

        <section className="sec-sm bg-tint" aria-labelledby="more-h">
          <div className="wrap wrap-narrow">
            <h2 id="more-h">Need a person?</h2>
            <p className="rcv-p">
              <PhoneLink placement="receive_bottom" />
            </p>
            <ul className="rcv-links">
              <li><Link href="/help">Help center</Link></li>
              <li><Link href="/security">How Fidura keeps money safe</Link></li>
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
