import { formatSourceDate, getApprovedStat } from "@/lib/claimsLibrary";

// Renders an Approved statistic from compliance/claims-library.md: exact wording plus its primary source link.
// Server component. Throws at build time when the ID is missing or not Approved.
export default function Stat({ id }: { id: string }) {
  const stat = getApprovedStat(id);
  return (
    <span className="stat" data-stat-id={id}>
      {stat.wording}{" "}
      <a className="stat-src" href={stat.url} target="_blank" rel="noopener noreferrer">
        Source: {stat.publisher}, {formatSourceDate(stat.sourceDate)}
      </a>
    </span>
  );
}
