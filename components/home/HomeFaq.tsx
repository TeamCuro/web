import Link from "next/link";
import LiveLink from "@/components/LiveLink";
import FaqDisclosure from "@/components/home/FaqDisclosure";
import { HOME_FAQ, type HomeFaqItem } from "@/content/home-faq";
import { gatedText } from "@/content/gated";
import { SUPPORT_PHONE } from "@/lib/contact";

function Answer({ item }: { item: HomeFaqItem }) {
  const text = gatedText(item.answerGate);
  if (!text) {
    return (
      <p>
        We&rsquo;re finishing this answer. Call{" "}
        <a className="hm-link" href={SUPPORT_PHONE.href}>
          {SUPPORT_PHONE.display}
        </a>{" "}
        and a real person will walk you through it.
      </p>
    );
  }
  const l = item.link;
  return (
    <p>
      {text}
      {l && (
        <>
          {" "}
          {l.live ? (
            <Link className="hm-link" href={l.href}>
              {l.label}
            </Link>
          ) : (
            <LiveLink className="hm-link" href={l.href}>
              {l.label}
            </LiveLink>
          )}
        </>
      )}
    </p>
  );
}

export default function HomeFaq() {
  return (
    <section className="sec" id="s-faq" aria-labelledby="hm-faq-h">
      <div className="wrap">
        <div className="sec-head center" style={{ margin: "0 auto 40px" }}>
          <span className="eyebrow" style={{ justifyContent: "center" }}>
            Questions
          </span>
          <h2 id="hm-faq-h">What people ask before they sign up</h2>
        </div>
        <noscript>
          <style>{".hm-faq-ans[hidden]{display:block}"}</style>
        </noscript>
        <div className="hm-faq">
          {HOME_FAQ.map((item) =>
            item.key ? (
              <div className="hm-faq-open" key={item.id}>
                <h3>{item.question}</h3>
                <div className="hm-faq-ans">
                  <Answer item={item} />
                </div>
              </div>
            ) : (
              <FaqDisclosure key={item.id} id={item.id} question={item.question}>
                <Answer item={item} />
              </FaqDisclosure>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
