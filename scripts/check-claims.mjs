// Claims check (FE-130): keep unapproved claims off the site.
//
//   node scripts/check-claims.mjs            -> scan app/, components/, lib/ in the working tree
//   node scripts/check-claims.mjs --staged   -> scan only staged files (used by .githooks/pre-commit)
//   node scripts/check-claims.mjs --built    -> scan prerendered output in .next/server/app (run after build)
//   node scripts/check-claims.mjs --launch   -> also fail while any counsel decision is still Pending (combine with any mode)
//   node scripts/check-claims.mjs --packet <path>  -> read the counsel table from another file (for testing)
//   node scripts/check-claims.mjs --library <path> -> read the claims library from another file (for testing)
//
// Three rule sets:
//   1. Always banned ("Never on the site" in the packet): FDIC, bank level, KYC verified, user counts,
//      and "certified" in any form until counsel rules on C01.
//   2. The "## Claims for counsel" table in compliance/claims-review.md (the counsel packet). Each row's Search pattern is a
//      case-insensitive regex. Decision Remove: every match fails. Reword: matches warn. Approve or Pending: ignored.
//   3. The claims library, compliance/claims-library.md (FE-131). It is validated on every run (unique S-IDs, https source URL,
//      valid source date, known status, valid "Not statistics" regexes). Rule "unsourced statistic": any stat-shaped text (a percent,
//      "N times more", a dollar amount in millions/billions) fails unless a "Not statistics" pattern covers it. Statistics must come
//      from the library via <Stat id="S01" />. In --built mode the text of each .html page is checked after removing every Approved
//      library wording, and each removed wording must sit next to its source URL in the same page. CSS files are skipped.
// compliance/, docs/ and scripts/ are never scanned (the packet and this file contain the words on purpose).
// Exits 1 and prints path:line:col for every failing hit.

import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, relative, sep } from "node:path";
import { parseLibrary } from "./lib/claims-library.mjs";
import { readTable } from "./lib/md-table.mjs";

const ROOT = process.cwd();
const SOURCE_DIRS = ["app", "components", "lib"];
const SOURCE_EXTS = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".css", ".md", ".mdx", ".json", ".txt"]);
const BUILT_DIR = join(".next", "server", "app");
const BUILT_EXTS = new Set([".html", ".rsc", ".body", ".meta"]);
const DEFAULT_PACKET = join("compliance", "claims-review.md");
const DEFAULT_LIBRARY = join("compliance", "claims-library.md");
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
const libraryIdx = args.indexOf("--library");
const libraryPath = libraryIdx >= 0 ? args[libraryIdx + 1] : DEFAULT_LIBRARY;
if (libraryIdx >= 0 && (!libraryPath || libraryPath.startsWith("--"))) fail("--library needs a file path.");

// Stat-shaped text (FE-131). A hit is a statistic unless a "Not statistics" pattern covers it.
const NUM_WORDS = "two|three|four|five|six|seven|eight|nine|ten";
const STAT_SHAPES = [
  /\d+(?:\.\d+)?\s?%/gi,
  /\d+(?:\.\d+)?\s+percent\b/gi,
  /\b\d+(?:\.\d+)?\s?per\s?cent\b/gi,
  /\b(?:\d+(?:\.\d+)?|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|fifteen|sixteen|twenty|fifty|hundred)\s+times\s+(?:more|less|as|likelier|higher|lower|greater)\b/gi,
  /\b\d+(?:\.\d+)?x\s+(?:more|less|as)\b/gi,
  /\b\d+(?:\.\d+)?[\s-]fold\b/gi,
  new RegExp(`\\b(?:\\d+|one|${NUM_WORDS})\\s+in\\s+(?:\\d+|${NUM_WORDS})\\b`, "gi"),
  /\$\d[\d,.]*\s?(?:million|billion|trillion)\b/gi,
  /\$\d[\d,.]*\s?[MBK]\b/gi,
  /\$\d[\d,.]*\s?(?:bn|mn)\b/gi,
  /\b\d[\d,.]*\s+(?:million|billion|trillion)\b/gi,
  /\$\d{1,3}(?:,\d{3}){2,}/gi,
];

function fail(msg) {
  console.error(`check-claims: ${msg}`);
  process.exit(1);
}

function loadClaims() {
  if (!existsSync(packetPath)) fail(`counsel packet ${packetPath} not found.`);
  let table;
  try {
    table = readTable(readFileSync(packetPath, "utf8"), TABLE_HEADING, ["ID", "Search pattern", "Decision"], packetPath);
  } catch (e) {
    fail(e.message);
  }

  const claims = [];
  const errors = [];
  errors.push(...table.errors);
  for (const { line: lineNo, cells } of table.rows) {
    const id = cells["ID"];
    const raw = cells["Search pattern"].replace(/^`+|`+$/g, "").trim();
    const decisionCell = cells["Decision"].trim();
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

function loadLibrary() {
  if (!existsSync(libraryPath)) fail(`claims library ${libraryPath} not found.`);
  const lib = parseLibrary(readFileSync(libraryPath, "utf8"), libraryPath);
  if (lib.errors.length) {
    for (const e of lib.errors) console.error(e);
    fail(`${lib.errors.length} problem${lib.errors.length === 1 ? "" : "s"} in the claims library.`);
  }
  return lib;
}

// A tag, allowing > inside quoted attribute values.
const TAG = /<(?:[^>"']|"[^"]*"|'[^']*')*>/g;

function decodeEntities(t) {
  return t
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

// Visible text of a built page: scripts, styles, and tags removed, entities decoded.
function htmlText(html) {
  return decodeEntities(
    html
      .replace(/<script\b[\s\S]*?<\/script>/gi, "")
      .replace(/<style\b[\s\S]*?<\/style>/gi, "")
      .replace(TAG, ""),
  );
}

// Text carried in attributes (meta content, alt, aria-label, title) of a built page, one value per line.
function attrText(html) {
  const bare = html.replace(/<script\b[\s\S]*?<\/script>/gi, "").replace(/<style\b[\s\S]*?<\/style>/gi, "");
  const out = [];
  for (const tag of bare.match(TAG) ?? []) {
    for (const m of tag.matchAll(/\s(?:content|alt|aria-label|title)=(?:"([^"]*)"|'([^']*)')/gi)) out.push(decodeEntities(m[1] ?? m[2]));
  }
  return out.join("\n");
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
const library = loadLibrary();
const approved = library.stats.filter((st) => st.status === "Approved");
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
let statHits = 0;

// FE-131: flag stat-shaped text that is not covered by a "Not statistics" pattern.
function scanStats(path, text) {
  text.split(/\r?\n/).forEach((line, i) => {
    const spans = library.notStats.flatMap((n) => [...line.matchAll(n.pattern)].map((m) => [m.index, m.index + m[0].length]));
    const seen = [];
    for (const shape of STAT_SHAPES) {
      for (const m of line.matchAll(shape)) {
        const end = m.index + m[0].length;
        if (seen.some(([a, b]) => m.index < b && a < end) || spans.some(([a, b]) => a <= m.index && end <= b)) continue;
        seen.push([m.index, end]);
        const snippet = line.slice(Math.max(0, m.index - 60), end + 60).trim();
        hits.push(`${path}:${i + 1}:${m.index + 1}: unsourced statistic: ${snippet}`);
        statHits++;
      }
    }
  });
}
for (const file of files) {
  const content = file.read();
  const lines = content.split(/\r?\n/);
  if (mode === "built") {
    if (extname(file.path) === ".html") {
      let text = `${htmlText(content)}\n${attrText(content)}`;
      for (const st of approved) {
        if (!text.includes(st.wording)) continue;
        text = text.split(st.wording).join("");
        if (!content.includes(st.url) && !content.includes(st.url.replace(/&/g, "&amp;"))) {
          hits.push(`${file.path}: statistic ${st.id} rendered without its source link (${st.url}). Render it with <Stat id="${st.id}" />.`);
        }
      }
      scanStats(file.path, text);
    }
  } else if (extname(file.path) !== ".css") scanStats(file.path, content);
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
const libCounts = Object.entries(
  library.stats.reduce((acc, st) => ({ ...acc, [st.status.toLowerCase()]: (acc[st.status.toLowerCase()] ?? 0) + 1 }), {}),
)
  .map(([label, n]) => `${n} ${label}`)
  .join(", ");
const summary = `${claims.length} claim${claims.length === 1 ? "" : "s"}: ${counts}; ${library.stats.length} statistic${library.stats.length === 1 ? "" : "s"}: ${libCounts}`;
const pending = claims.filter((c) => c.decision === "pending").map((c) => c.id);

for (const w of warnings) console.error(`warning: ${w}`);
if (warnings.length) console.error(`\ncheck-claims: ${warnings.length} warning${warnings.length === 1 ? "" : "s"} for claims counsel asked to reword.`);

let failed = false;
if (hits.length) {
  for (const h of hits) console.error(h);
  console.error(`\ncheck-claims: ${hits.length} banned claim${hits.length === 1 ? "" : "s"} or unsourced statistic${hits.length === 1 ? "" : "s"} in ${scope} (${summary}).`);
  if (hits.length > statHits) console.error(`See ${packetPath} (FE-130). Remove the claim or use the approved wording.`);
  if (statHits) {
    console.error(
      `${statHits} unsourced statistic${statHits === 1 ? "" : "s"} (FE-131): use <Stat id="..." /> with an Approved entry from ${libraryPath}, or list Fidura prices and UI mocks under "Not statistics".`,
    );
  }
  failed = true;
}
if (launch && pending.length) {
  console.error(`check-claims: counsel decision missing: ${pending.join(", ")}. Every claim needs a decision before launch.`);
  failed = true;
}
if (failed) process.exit(1);
console.log(`check-claims: OK, 0 banned claims or unsourced statistics in ${files.length} ${scope} (${summary}).${launch ? " Launch check passed." : ""}`);
