import Link from "next/link";
import LiveLink from "@/components/LiveLink";
import QrPicture from "@/components/QrPicture";
import TodoMark from "@/components/TodoMark";
import FaqDisclosure from "@/components/home/FaqDisclosure";
import { SUPPORT_PHONE } from "@/lib/contact";
import type { AudienceFaqItem, FaqPart } from "@/content/audience";

/** True when part j follows a non-whitespace-ending part in the same paragraph. */
function needsSpace(parts: FaqPart[], j: number): boolean {
  if (j === 0) return false;
  const prev = parts[j - 1];
  return typeof prev !== "string" || !/\s$/.test(prev);
}

function Part({ part, spaceBefore }: { part: FaqPart; spaceBefore?: boolean }) {
  if (typeof part === "string") return <>{part}</>;
  if ("todo" in part)
    return (
      <>
        {spaceBefore ? " " : null}
        <TodoMark owner={part.todo}>{part.text}</TodoMark>
      </>
    );
  if ("qr" in part)
    return (
      <>
        {spaceBefore ? " " : null}
        <QrPicture size={48} />
      </>
    );
  if ("tel" in part) return <a href={SUPPORT_PHONE.href}>{SUPPORT_PHONE.display}</a>;
  return part.live ? (
    <Link className="hm-link" href={part.href}>
      {part.label}
    </Link>
  ) : (
    <LiveLink className="hm-link" href={part.href}>
      {part.label}
    </LiveLink>
  );
}

function Answer({ paragraphs }: { paragraphs: FaqPart[][] }) {
  return (
    <>
      {paragraphs.map((parts, i) => (
        <p key={i}>
          {parts.map((part, j) => (
            <Part key={j} part={part} spaceBefore={needsSpace(parts, j)} />
          ))}
        </p>
      ))}
    </>
  );
}

interface AudienceFaqProps {
  items: AudienceFaqItem[];
  eyebrow?: string;
  heading: string;
  /** Prefix for the heading id (`<prefix>-faq-h`). Item ids are already unique per page. */
  idPrefix: string;
}

export default function AudienceFaq({ items, eyebrow, heading, idPrefix }: AudienceFaqProps) {
  const headingId = `${idPrefix}-faq-h`;
  return (
    <section className="sec" id={`${idPrefix}-faq`} aria-labelledby={headingId}>
      <div className="wrap">
        <div className="sec-head center" style={{ margin: "0 auto 40px" }}>
          {eyebrow && (
            <span className="eyebrow" style={{ justifyContent: "center" }}>
              {eyebrow}
            </span>
          )}
          <h2 id={headingId}>{heading}</h2>
        </div>
        <noscript>
          <style>{"@layer base{.hm-faq-ans[hidden]{display:block!important}}"}</style>
        </noscript>
        <div className="hm-faq au-faq">
          {items.map((item) =>
            item.open ? (
              <div className="hm-faq-open" key={item.id}>
                <h3>{item.question}</h3>
                <div className="hm-faq-ans">
                  <Answer paragraphs={item.answer} />
                </div>
              </div>
            ) : (
              <FaqDisclosure key={item.id} id={item.id} question={item.question}>
                <Answer paragraphs={item.answer} />
              </FaqDisclosure>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
