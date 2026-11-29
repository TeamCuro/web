// House style check (FE-129): no em dashes in site copy.
//
//   node scripts/check-em-dash.mjs            -> scan app/, components/, lib/ in the working tree
//   node scripts/check-em-dash.mjs --staged   -> scan only staged files (used by .githooks/pre-commit)
//   node scripts/check-em-dash.mjs --built    -> scan prerendered output in .next/server/app (run after build)
//
// Flags the literal character and its encoded forms (&mdash;, &#8212;, &#x2014;, \u2014, \u{2014}).
// En dashes are allowed (ranges such as "Mon-Fri" written with an en dash).
// Exits 1 and prints path:line:col for every hit.

import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, relative, sep } from "node:path";

const ROOT = process.cwd();
const SOURCE_DIRS = ["app", "components", "lib"];
const SOURCE_EXTS = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".css", ".md", ".mdx", ".json", ".txt"]);
const BUILT_DIR = join(".next", "server", "app");
const BUILT_EXTS = new Set([".html", ".rsc", ".body", ".meta"]);

// Built without a literal em dash so this file never trips the check itself.
const EM_DASH = String.fromCharCode(0x2014);
const PATTERN = new RegExp(
  [EM_DASH, "&mdash;", "&#0*8212;", "&#x0*2014;", "\\\\u2014", "\\\\u\\{0*2014\\}"].join("|"),
  "gi",
);

const mode = process.argv.includes("--built") ? "built" : process.argv.includes("--staged") ? "staged" : "source";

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
    if (!existsSync(BUILT_DIR)) {
      console.error(`check-em-dash: ${BUILT_DIR} not found. Run \`npm run build\` first.`);
      process.exit(1);
    }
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

const files = collect();
const hits = [];
for (const file of files) {
  const lines = file.read().split(/\r?\n/);
  lines.forEach((line, i) => {
    for (const m of line.matchAll(PATTERN)) {
      const start = Math.max(0, m.index - 60);
      const snippet = line.slice(start, m.index + m[0].length + 60).trim();
      hits.push(`${file.path}:${i + 1}:${m.index + 1}: em dash found: ${snippet}`);
    }
  });
}

const scope = mode === "built" ? "built files" : mode === "staged" ? "staged files" : "source files";
if (hits.length) {
  for (const h of hits) console.error(h);
  console.error(`\ncheck-em-dash: ${hits.length} em dash${hits.length === 1 ? "" : "es"} in ${scope}.`);
  console.error("Use a period, comma, or colon instead (house style, FE-129).");
  process.exit(1);
}
console.log(`check-em-dash: OK, 0 em dashes in ${files.length} ${scope}.`);
