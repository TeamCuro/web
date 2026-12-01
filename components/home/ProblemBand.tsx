import Image from "next/image";
import { gatedText } from "@/content/gated";
import { findApprovedStat, formatSourceDate, type LibraryStat } from "@/lib/claimsLibrary";

// Figure to emphasise per statistic id. The fact is the library wording, printed once; the figure is the part of that
// wording matched here, so it can never drift from the approved text. A wording that stops matching fails the build.
const FIGURES: ReadonlyArray<{ id: string; pattern: RegExp }> = [
  { id: "S01", pattern: /\d+ times\b/ },
  { id: "S02", pattern: /\$\d+ million\b/ },
  { id: "S04", pattern: /\$[\d.]+ billion\b/ },
];

// Only Approved library entries render. Pending ones are skipped, so no empty grid when none are ready.
const FACTS = FIGURES.flatMap(({ id, pattern }) => {
  const stat = findApprovedStat(id);
  if (!stat) return [];
  const m = pattern.exec(stat.wording);
  if (!m) throw new Error(`Statistic ${id} wording no longer matches ${pattern} in the figure map of components/home/ProblemBand.tsx. Update the pattern to the new wording.`);
  return [{ id, before: stat.wording.slice(0, m.index), figure: m[0], after: stat.wording.slice(m.index + m[0].length), stat }];
}) satisfies ReadonlyArray<{ id: string; before: string; figure: string; after: string; stat: LibraryStat }>;

export default function ProblemBand() {
  return (
    <section className="sec bg-tint" id="why" aria-labelledby="problem-h">
      <div className="wrap">
        <div className="hm-prob-head">
          <div className="hm-prob-copy">
            <span className="eyebrow">Why it matters</span>
            <h2 id="problem-h">Paper checks in the mail are easy to steal and change.</h2>
            <p>
              A Fidura check has a code the person you pay can scan to get paid.
              {gatedText("privacyLine") && <> {gatedText("privacyLine")}</>}
            </p>
          </div>
          <div className="hm-prob-illus">
            <Image
              src="/illustrations/mail-check.svg"
              alt="Illustration: a check going into a mailbox, the way most checks still travel."
              width={240}
              height={160}
              sizes="(max-width: 900px) 160px, 240px"
              unoptimized
            />
          </div>
        </div>
        {FACTS.length > 0 && (
          <ul className="hm-facts">
            {FACTS.map(({ id, before, figure, after, stat }) => (
              <li key={id} className="hm-fact" data-stat-id={id}>
                <p>
                  {before}
                  <span className="hm-fig">{figure}</span>
                  {after}
                </p>
                <a className="hm-fact-src" href={stat.url} target="_blank" rel="noopener noreferrer">
                  {stat.publisher}, {formatSourceDate(stat.sourceDate)}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
