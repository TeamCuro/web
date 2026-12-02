import Link from "next/link";
import LiveLink from "@/components/LiveLink";
import QrPicture from "@/components/QrPicture";
import TodoMark from "@/components/TodoMark";
import { SUPPORT_PHONE } from "@/lib/contact";
import type { FaqPart } from "@/lib/faqs";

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

/** Renders an FAQ answer (paragraphs of parts) as <p> elements. */
export default function FaqAnswer({ answer }: { answer: FaqPart[][] }) {
  return <Answer paragraphs={answer} />;
}
