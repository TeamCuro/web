import Link from "next/link";
import LiveLink from "@/components/LiveLink";
import FaqDisclosure from "@/components/home/FaqDisclosure";
import { HOME_FAQ, type HomeFaqItem } from "@/content/home-faq";
import { gatedText } from "@/content/gated";

function Answer({ item, text }: { item: HomeFaqItem; text: string }) {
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

// Only approved answers render; the whole section stays hidden until at least one is approved.
export default function HomeFaq() {
  const shown = HOME_FAQ.flatMap((item) => {
    const text = gatedText(item.answerGate);
    return text ? [{ item, text }] : [];
  });
  if (shown.length === 0) return null;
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
          <style>{"@layer base{.hm-faq-ans[hidden]{display:block!important}}"}</style>
        </noscript>
        <div className="hm-faq">
          {shown.map(({ item, text }) =>
            item.key ? (
              <div className="hm-faq-open" key={item.id}>
                <h3>{item.question}</h3>
                <div className="hm-faq-ans">
                  <Answer item={item} text={text} />
                </div>
              </div>
            ) : (
              <FaqDisclosure key={item.id} id={item.id} question={item.question}>
                <Answer item={item} text={text} />
              </FaqDisclosure>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
