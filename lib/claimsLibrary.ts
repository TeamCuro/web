// Server-side reader for compliance/claims-library.md (FE-131). Call only from server components.
// Parsing and validation live in scripts/lib/claims-library.mjs, the same module scripts/check-claims.mjs uses.
import { readFileSync } from "node:fs";
import path from "node:path";
import { parseLibrary } from "../scripts/lib/claims-library.mjs";

export type LibraryStat = {
  id: string;
  wording: string;
  publisher: string;
  url: string;
  sourceDate: string;
  status: string;
  notes: string;
};

const LIBRARY_FILE = "compliance/claims-library.md";
let cache: LibraryStat[] | null = null;

function load(): LibraryStat[] {
  if (cache && process.env.NODE_ENV !== "development") return cache;
  const markdown = readFileSync(path.join(process.cwd(), "compliance", "claims-library.md"), "utf8");
  const { stats, errors } = parseLibrary(markdown, LIBRARY_FILE);
  if (errors.length) throw new Error(`${LIBRARY_FILE} is invalid:\n${errors.join("\n")}`);
  cache = stats.map(({ id, wording, publisher, url, sourceDate, status, notes }) => ({ id, wording, publisher, url, sourceDate, status, notes }));
  return cache;
}

export function getApprovedStat(id: string): LibraryStat {
  const stat = load().find((s) => s.id === id);
  if (!stat) throw new Error(`Statistic ${id} is not in ${LIBRARY_FILE}. Add it there before using <Stat id="${id}" />.`);
  if (stat.status !== "Approved") {
    throw new Error(`Statistic ${id} in ${LIBRARY_FILE} has status "${stat.status}", not "Approved". Only Approved statistics may be published.`);
  }
  return stat;
}

// Non-throwing lookup for optional placements: the statistic when it exists and is Approved, otherwise null.
export function findApprovedStat(id: string): LibraryStat | null {
  const stat = load().find((s) => s.id === id);
  return stat && stat.status === "Approved" ? stat : null;
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

// YYYY-MM-DD and YYYY-MM become "Month YYYY"; a bare YYYY stays as is.
export function formatSourceDate(sourceDate: string): string {
  const [year, month] = sourceDate.split("-");
  return month ? `${MONTHS[Number(month) - 1]} ${year}` : year;
}
