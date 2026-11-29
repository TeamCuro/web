// Parser and validator for compliance/claims-library.md (FE-131).
// Shared by scripts/check-claims.mjs and lib/claimsLibrary.ts, so the build and the checker agree.
import { readTable } from "./md-table.mjs";

export const STATS_HEADING = "## Statistics";
export const NOT_STATS_HEADING = "## Not statistics";
export const STAT_COLUMNS = ["ID", "Exact wording", "Publisher", "Primary source URL", "Source date", "Verified", "Status", "Notes"];
export const STATUSES = ["Approved", "Pending counsel", "Hold", "Internal only", "Retired"];

function validDate(s) {
  const m = /^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?$/.exec(s);
  if (!m) return false;
  const [, y, mo, d] = m;
  if (mo !== undefined && (+mo < 1 || +mo > 12)) return false;
  if (d !== undefined) {
    const dt = new Date(Date.UTC(+y, +mo - 1, +d));
    if (dt.getUTCMonth() !== +mo - 1 || dt.getUTCDate() !== +d) return false;
  }
  return true;
}

// Returns { stats, notStats, errors }. errors are "path:line: ..." strings; empty means the file is valid.
export function parseLibrary(markdown, path) {
  const errors = [];
  const stats = [];
  const notStats = [];

  let table = null;
  try {
    table = readTable(markdown, STATS_HEADING, STAT_COLUMNS, path);
  } catch (e) {
    errors.push(e.message);
  }
  if (table) {
    errors.push(...table.errors);
    const seen = new Map();
    for (const { line, cells: c } of table.rows) {
      const id = c["ID"];
      if (!/^S\d{2}$/.test(id)) errors.push(`${path}:${line}: ID "${id}" must look like S01.`);
      else if (seen.has(id)) errors.push(`${path}:${line}: duplicate ID ${id} (first used on line ${seen.get(id)}).`);
      else seen.set(id, line);
      if (!c["Exact wording"]) errors.push(`${path}:${line}: ${id} has no exact wording.`);
      if (!c["Publisher"]) errors.push(`${path}:${line}: ${id} has no publisher.`);
      if (!/^https:\/\/\S+$/.test(c["Primary source URL"])) errors.push(`${path}:${line}: ${id} source URL "${c["Primary source URL"]}" must start with https://.`);
      if (!validDate(c["Source date"])) errors.push(`${path}:${line}: ${id} source date "${c["Source date"]}" must be YYYY, YYYY-MM, or YYYY-MM-DD.`);
      if (!STATUSES.includes(c["Status"])) errors.push(`${path}:${line}: ${id} status "${c["Status"]}" must be one of ${STATUSES.join(", ")}.`);
      stats.push({
        id,
        wording: c["Exact wording"],
        publisher: c["Publisher"],
        url: c["Primary source URL"],
        sourceDate: c["Source date"],
        status: c["Status"],
        notes: c["Notes"],
        line,
      });
    }
    if (!table.rows.length) errors.push(`${path}: the table under "${STATS_HEADING}" has no rows.`);
  }

  let ns = null;
  try {
    ns = readTable(markdown, NOT_STATS_HEADING, ["Pattern", "Why"], path);
  } catch (e) {
    errors.push(e.message);
  }
  if (ns) {
    errors.push(...ns.errors);
    for (const { line, cells: c } of ns.rows) {
      const source = c["Pattern"].replace(/^`+|`+$/g, "").trim();
      if (!source) {
        errors.push(`${path}:${line}: "Not statistics" row has no pattern.`);
        continue;
      }
      try {
        notStats.push({ source, why: c["Why"], line, pattern: new RegExp(source, "gi") });
      } catch (e) {
        errors.push(`${path}:${line}: "Not statistics" pattern is not a valid regex: ${e.message}`);
      }
    }
  }
  return { stats, notStats, errors };
}
