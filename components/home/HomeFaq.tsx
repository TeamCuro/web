import FaqAnswer from "@/components/FaqAnswer";
import FaqDisclosure from "@/components/home/FaqDisclosure";
import { GATED, isApproved } from "@/content/gated";
import { FAQ_SETS, faqsByIds } from "@/lib/faqs";

// Only approved answers render; the whole section stays hidden until at least one is approved.
export default function HomeFaq() {
  const shown = faqsByIds(FAQ_SETS.home.ids).filter((entry) => entry.gate && isApproved(entry.gate) && GATED[entry.gate].text != null);
  if (shown.length === 0) return null;
  const openIds: readonly string[] = FAQ_SETS.home.open;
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
          {shown.map((entry) =>
            openIds.includes(entry.id) ? (
              <div className="hm-faq-open" key={entry.id}>
                <h3>{entry.question}</h3>
                <div className="hm-faq-ans">
                  <FaqAnswer answer={entry.answer} />
                </div>
              </div>
            ) : (
              <FaqDisclosure key={entry.id} id={entry.id} question={entry.question}>
                <FaqAnswer answer={entry.answer} />
              </FaqDisclosure>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
