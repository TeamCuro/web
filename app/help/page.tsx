import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FaqDetails from "@/components/FaqDetails";
import HelpContact from "@/components/HelpContact";
import { FAQ_TOPICS, faqsByTopic } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "Help & FAQs | Fidura",
  description:
    "Answers about sending and receiving Fidura checks, fees, security and ID, caregivers and approvals, and your account. Or call or email a real person.",
};

export default function HelpPage() {
  return (
    <div className="curopay-site">
      <Header active="/help" />
      <main id="main" tabIndex={-1}>
        <section className="hero">
          <div className="wrap wrap-narrow">
            <span className="eyebrow">Help</span>
            <h1 className="promise">Help &amp; FAQs</h1>
            <p className="lede">Find an answer below, or talk to a real person.</p>
            <HelpContact placement="help_top" heading="Talk to a person" />
          </div>
        </section>

        <section className="sec-sm bg-tint">
          <div className="wrap wrap-narrow">
            <nav aria-label="Help topics">
              <ul className="help-topics">
                {FAQ_TOPICS.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`}>{t.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </section>

        {FAQ_TOPICS.map((t) => (
          <section className="sec-sm" id={t.id} key={t.id} aria-labelledby={`${t.id}-h`}>
            <div className="wrap wrap-narrow">
              <h2 id={`${t.id}-h`}>{t.label}</h2>
              <FaqDetails entries={faqsByTopic(t.id)} />
            </div>
          </section>
        ))}

        <section className="sec-sm bg-tint">
          <div className="wrap wrap-narrow">
            <HelpContact placement="help_bottom" heading="Still need help?" />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
