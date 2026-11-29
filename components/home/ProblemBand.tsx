import Image from "next/image";
import { findApprovedStat, formatSourceDate, type LibraryStat } from "@/lib/claimsLibrary";

// Big numeral per statistic id (S01, S02, S04). Presentational only: the fact itself is the library wording.
// Each numeral is split into prefix, figure and suffix and drawn with CSS from data attributes (aria-hidden),
// so the page carries the figure once, in the library wording with its source link.
const NUMERALS: ReadonlyArray<{ id: string; prefix: string; figure: string; suffix: string }> = [
  { id: "S01", prefix: "", figure: "16", suffix: "×" },
  { id: "S02", prefix: "$", figure: "688", suffix: "M+" },
  { id: "S04", prefix: "$", figure: "7.7", suffix: "B" },
];

// Only Approved library entries render. Pending ones are skipped, so no empty grid when none are ready.
const FACTS = NUMERALS.flatMap((n) => {
  const stat = findApprovedStat(n.id);
  return stat ? [{ ...n, stat }] : [];
}) satisfies ReadonlyArray<{ id: string; prefix: string; figure: string; suffix: string; stat: LibraryStat }>;

export default function ProblemBand() {
  return (
    <section className="sec bg-tint" id="why" aria-labelledby="problem-h">
      <div className="wrap">
        <div className="hm-prob-head">
          <div className="hm-prob-copy">
            <span className="eyebrow">Why it matters</span>
            <h2 id="problem-h">Paper checks in the mail are easy to steal and change.</h2>
            <p>That&rsquo;s why we leave your account number off the check and add a code that shows it&rsquo;s real.</p>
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
            {FACTS.map(({ id, prefix, figure, suffix, stat }) => (
              <li key={id} className="hm-fact" data-stat-id={id}>
                <span className="hm-num" aria-hidden="true" data-p={prefix} data-n={figure} data-s={suffix} />
                <p>{stat.wording}</p>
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
