import FaqAnswer from "@/components/FaqAnswer";
import type { FaqEntry } from "@/lib/faqs";

/** Native <details> FAQ list (no JS). Each item gets id `q-<entry.id>` for deep links. */
export default function FaqDetails({ entries, openIds = [] }: { entries: readonly FaqEntry[]; openIds?: readonly string[] }) {
  return (
    <div className="help-qs">
      {entries.map((entry) => (
        <details className="help-q" id={`q-${entry.id}`} key={entry.id} open={openIds.includes(entry.id) || undefined}>
          <summary>
            <span className="help-sum">{entry.question}</span>
          </summary>
          <div className="help-ans">
            <FaqAnswer answer={entry.answer} />
          </div>
        </details>
      ))}
    </div>
  );
}
