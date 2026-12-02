import FaqAnswer from "@/components/FaqAnswer";
import FaqDisclosure from "@/components/home/FaqDisclosure";
import type { FaqEntry } from "@/lib/faqs";

interface AudienceFaqProps {
  items: FaqEntry[];
  /** Ids of items that render expanded; the rest are disclosures. */
  openIds: readonly string[];
  eyebrow: string;
  heading: string;
  /** Prefix for the heading id (`<prefix>-faq-h`). Item ids are already unique per page. */
  idPrefix: string;
}

export default function AudienceFaq({ items, openIds, eyebrow, heading, idPrefix }: AudienceFaqProps) {
  const headingId = `${idPrefix}-faq-h`;
  return (
    <section className="sec" id={`${idPrefix}-faq`} aria-labelledby={headingId}>
      <div className="wrap">
        <div className="sec-head center" style={{ margin: "0 auto 40px" }}>
          <span className="eyebrow" style={{ justifyContent: "center" }}>
            {eyebrow}
          </span>
          <h2 id={headingId}>{heading}</h2>
        </div>
        <noscript>
          <style>{"@layer base{.hm-faq-ans[hidden]{display:block!important}}"}</style>
        </noscript>
        <div className="hm-faq au-faq">
          {items.map((item) =>
            openIds.includes(item.id) ? (
              <div className="hm-faq-open" key={item.id}>
                <h3>{item.question}</h3>
                <div className="hm-faq-ans">
                  <FaqAnswer answer={item.answer} />
                </div>
              </div>
            ) : (
              <FaqDisclosure key={item.id} id={item.id} question={item.question}>
                <FaqAnswer answer={item.answer} />
              </FaqDisclosure>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
