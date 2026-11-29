// Claims check (FE-130): keep unapproved claims off the site.
//
//   node scripts/check-claims.mjs            -> scan app/, components/, lib/ in the working tree
//   node scripts/check-claims.mjs --staged   -> scan only staged files (used by .githooks/pre-commit)
//   node scripts/check-claims.mjs --built    -> scan prerendered output in .next/server/app (run after build)
//   node scripts/check-claims.mjs --launch   -> also fail while any counsel decision is still Pending (combine with any mode)
//   node scripts/check-claims.mjs --packet <path>  -> read the counsel table from another file (for testing)
//
// Two rule sets:
//   1. Always banned ("Never on the site" in the packet): FDIC, bank level, KYC verified, user counts,
//      and "certified" in any form until counsel rules on C01.
//   2. The "## Claims for counsel" table in compliance/claims-review.md (the counsel packet). Each row's Search pattern is a
//      case-insensitive regex. Decision Remove: every match fails. Reword: matches warn. Approve or Pending: ignored.
// compliance/, docs/ and scripts/ are never scanned (the packet and this file contain the words on purpose).
// Exits 1 and prints path:line:col for every failing hit.

import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, relative, sep } from "node:path";

const ROOT = process.cwd();
const SOURCE_DIRS = ["app", "components", "lib"];
const SOURCE_EXTS = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".css", ".md", ".mdx", ".json", ".txt"]);
const BUILT_DIR = join(".next", "server", "app");
const BUILT_EXTS = new Set([".html", ".rsc", ".body", ".meta"]);
const DEFAULT_PACKET = join("compliance", "claims-review.md");
const TABLE_HEADING = "## Claims for counsel";
const DECISIONS = { pending: "pending", approve: "approved", reword: "reword", remove: "remove" };

// Rule set 1: never on the site, whatever counsel says.
const BANNED = [
  { name: "FDIC", pattern: /\bFDIC\b/gi },
  { name: "pass-through insurance", pattern: /\bpass[\s-]+through\s+insur/gi },
  { name: "bank level", pattern: /\bbank[\s-]+level\b/gi },
  { name: "KYC verified", pattern: /\bKYC[\s-]+verified\b/gi },
  { name: "certified (interim, C01)", pattern: /certif/gi },
  // A marketing-scale figure (100+, 10,000, 10k, 2.5 million, 50+) before a people noun.
  // Small bare numbers are allowed so UI mocks like "3 members" do not trip it.
  {
    name: "user count",
    pattern:
      /\b(?:\d{1,3}(?:,\d{3})+|\d{3,}|\d+(?:\.\d+)?\s*(?:k|m|million|thousand)\b|\d+(?=\+))\+?\s+(?:happy\s+|active\s+|satisfied\s+)?(?:users|customers|families|members|caregivers|seniors|people)\b/gi,
  },
  {
    name: "user count",
    pattern: /\b(?:trusted|used|loved|chosen)\s+by\s+(?:over\s+|more\s+than\s+|nearly\s+|almost\s+)?(?:\d|thousands|millions|hundreds|tens\s+of\s+thousands)/gi,
  },
];

const args = process.argv.slice(2);
const mode = args.includes("--built") ? "built" : args.includes("--staged") ? "staged" : "source";
const launch = args.includes("--launch");
const packetIdx = args.indexOf("--packet");
const packetPath = packetIdx >= 0 ? args[packetIdx + 1] : DEFAULT_PACKET;
if (packetIdx >= 0 && (!packetPath || packetPath.startsWith("--"))) fail("--packet needs a file path.");

function fail(msg) {
  console.error(`check-claims: ${msg}`);
  process.exit(1);
}

// Split a markdown table row on unescaped "|". "\|" inside a cell becomes a literal "|".
function splitRow(line) {
  let s = line.trim();
  if (s.startsWith("|")) s = s.slice(1);
  if (s.endsWith("|") && !s.endsWith("\\|")) s = s.slice(0, -1);
  const cells = [];
  let cur = "";
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "\\" && s[i + 1] === "|") {
      cur += "|";
      i++;
    } else if (s[i] === "|") {
      cells.push(cur.trim());
      cur = "";
    } else cur += s[i];
  }
  cells.push(cur.trim());
  return cells;
}

function loadClaims() {
  if (!existsSync(packetPath)) fail(`counsel packet ${packetPath} not found.`);
  const lines = readFileSync(packetPath, "utf8").split(/\r?\n/);
  const start = lines.findIndex((l) => l.trim() === TABLE_HEADING);
  if (start < 0) fail(`heading "${TABLE_HEADING}" not found in ${packetPath}.`);

  let i = start + 1;
  while (i < lines.length && !lines[i].trim().startsWith("|")) {
    if (lines[i].trim().startsWith("#")) fail(`no table under "${TABLE_HEADING}" in ${packetPath}.`);
    i++;
  }
  if (i >= lines.length) fail(`no table under "${TABLE_HEADING}" in ${packetPath}.`);

  const header = splitRow(lines[i]).map((h) => h.toLowerCase());
  const col = (name) => {
    const idx = header.indexOf(name.toLowerCase());
    if (idx < 0) fail(`column "${name}" missing from the table in ${packetPath}.`);
    return idx;
  };
  const cId = col("ID");
  const cPattern = col("Search pattern");
  const cDecision = col("Decision");

  const sepRow = lines[i + 1] ? splitRow(lines[i + 1]) : [];
  if (!sepRow.length || !sepRow.every((c) => /^:?-{3,}:?$/.test(c))) fail(`table header in ${packetPath} has no separator row.`);

  const claims = [];
  const errors = [];
  for (let j = i + 2; j < lines.length && lines[j].trim().startsWith("|"); j++) {
    const cells = splitRow(lines[j]);
    const lineNo = j + 1;
    if (cells.length !== header.length) {
      errors.push(`${packetPath}:${lineNo}: expected ${header.length} cells, found ${cells.length} (escape a literal "|" as "\\|").`);
      continue;
    }
    const id = cells[cId];
    const raw = cells[cPattern].replace(/^`+|`+$/g, "").trim();
    const decisionCell = cells[cDecision].trim();
    const decision = decisionCell === "" ? "pending" : decisionCell.toLowerCase();
    if (!id) errors.push(`${packetPath}:${lineNo}: row has no ID.`);
    if (!(decision in DECISIONS)) {
      errors.push(`${packetPath}:${lineNo}: claim ${id} has decision "${decisionCell}". Use Pending, Approve, Reword, or Remove.`);
    }
    if (!raw) errors.push(`${packetPath}:${lineNo}: claim ${id} has no search pattern.`);
    let pattern = null;
    if (raw) {
      try {
        pattern = new RegExp(raw, "gi");
      } catch (e) {
        errors.push(`${packetPath}:${lineNo}: claim ${id} search pattern is not a valid regex: ${e.message}`);
      }
    }
    claims.push({ id, decision, pattern });
  }
  if (errors.length) {
    for (const e of errors) console.error(e);
    fail(`${errors.length} problem${errors.length === 1 ? "" : "s"} in the counsel table.`);
  }
  if (!claims.length) fail(`the table under "${TABLE_HEADING}" in ${packetPath} has no rows.`);
  return claims;
}

function walk(dir, exts, out = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, exts, out);
    else if (exts.has(extname(name))) out.push(full);
  }
  return out;
}

function inSourceDirs(path) {
  return SOURCE_DIRS.some((d) => path === d || path.startsWith(d + "/"));
}

function collect() {
  if (mode === "built") {
    if (!existsSync(BUILT_DIR)) fail(`${BUILT_DIR} not found. Run \`npm run build\` first.`);
    return walk(BUILT_DIR, BUILT_EXTS).map((p) => ({ path: relative(ROOT, p), read: () => readFileSync(p, "utf8") }));
  }
  if (mode === "staged") {
    const out = execFileSync("git", ["diff", "--cached", "--name-only", "--diff-filter=ACMR", "-z"], { encoding: "utf8" });
    return out
      .split("\0")
      .filter((p) => p && inSourceDirs(p) && SOURCE_EXTS.has(extname(p)))
      .map((p) => ({ path: p, read: () => execFileSync("git", ["show", `:${p}`], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 }) }));
  }
  return SOURCE_DIRS.filter((d) => existsSync(d))
    .flatMap((d) => walk(d, SOURCE_EXTS))
    .map((p) => ({ path: p.split(sep).join("/"), read: () => readFileSync(p, "utf8") }));
}

const claims = loadClaims();
const rules = [
  ...BANNED.map((r) => ({ pattern: r.pattern, level: "error", label: `banned claim (${r.name})` })),
  ...claims
    .filter((c) => c.decision === "remove" || c.decision === "reword")
    .map((c) => ({
      pattern: c.pattern,
      level: c.decision === "remove" ? "error" : "warn",
      label: c.decision === "remove" ? `claim ${c.id} marked Remove by counsel` : `claim ${c.id} marked Reword by counsel, update the copy`,
    })),
];

const files = collect();
const hits = [];
const warnings = [];
for (const file of files) {
  const lines = file.read().split(/\r?\n/);
  lines.forEach((line, i) => {
    for (const rule of rules) {
      for (const m of line.matchAll(rule.pattern)) {
        const start = Math.max(0, m.index - 60);
        const snippet = line.slice(start, m.index + m[0].length + 60).trim();
        (rule.level === "error" ? hits : warnings).push(`${file.path}:${i + 1}:${m.index + 1}: ${rule.label}: ${snippet}`);
      }
    }
  });
}

const scope = mode === "built" ? "built files" : mode === "staged" ? "staged files" : "source files";
const counts = Object.entries(DECISIONS)
  .map(([d, label]) => [label, claims.filter((c) => c.decision === d).length])
  .filter(([, n]) => n)
  .map(([label, n]) => `${n} ${label}`)
  .join(", ");
const summary = `${claims.length} claim${claims.length === 1 ? "" : "s"}: ${counts}`;
const pending = claims.filter((c) => c.decision === "pending").map((c) => c.id);

for (const w of warnings) console.error(`warning: ${w}`);
if (warnings.length) console.error(`\ncheck-claims: ${warnings.length} warning${warnings.length === 1 ? "" : "s"} for claims counsel asked to reword.`);

let failed = false;
if (hits.length) {
  for (const h of hits) console.error(h);
  console.error(`\ncheck-claims: ${hits.length} banned claim${hits.length === 1 ? "" : "s"} in ${scope} (${summary}).`);
  console.error(`See ${packetPath} (FE-130). Remove the claim or use the approved wording.`);
  failed = true;
}
if (launch && pending.length) {
  console.error(`check-claims: counsel decision missing: ${pending.join(", ")}. Every claim needs a decision before launch.`);
  failed = true;
}
if (failed) process.exit(1);
console.log(`check-claims: OK, 0 banned claims in ${files.length} ${scope} (${summary}).${launch ? " Launch check passed." : ""}`);
