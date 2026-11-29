// Shared markdown-table reader (FE-130 counsel packet, FE-131 claims library).
// Used by scripts/check-claims.mjs and lib/claimsLibrary.ts, so there is one parser.

// Split a markdown table row on unescaped "|". "\|" inside a cell becomes a literal "|".
export function splitRow(line) {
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

// Read the first table under an exact heading line.
// Returns { rows, errors }. Each row is { line, cells } with cells keyed by header text
// (a header that matches a required column, case-insensitively, is keyed by the required name).
// errors are "path:line: ..." strings for rows with the wrong cell count (those rows are skipped).
// Structural problems (missing heading, table, column, or separator row) throw an Error.
export function readTable(markdown, heading, requiredColumns, path) {
  const lines = markdown.split(/\r?\n/);
  const start = lines.findIndex((l) => l.trim() === heading);
  if (start < 0) throw new Error(`heading "${heading}" not found in ${path}.`);

  let i = start + 1;
  while (i < lines.length && !lines[i].trim().startsWith("|")) {
    if (lines[i].trim().startsWith("#")) throw new Error(`no table under "${heading}" in ${path}.`);
    i++;
  }
  if (i >= lines.length) throw new Error(`no table under "${heading}" in ${path}.`);

  const rawHeader = splitRow(lines[i]);
  const keys = rawHeader.map((h) => requiredColumns.find((r) => r.toLowerCase() === h.toLowerCase()) ?? h);
  for (const name of requiredColumns) {
    if (!keys.includes(name)) throw new Error(`column "${name}" missing from the table in ${path}.`);
  }

  const sepRow = lines[i + 1] ? splitRow(lines[i + 1]) : [];
  if (!sepRow.length || !sepRow.every((c) => /^:?-{3,}:?$/.test(c))) throw new Error(`table header in ${path} has no separator row.`);

  const rows = [];
  const errors = [];
  for (let j = i + 2; j < lines.length && lines[j].trim().startsWith("|"); j++) {
    const cells = splitRow(lines[j]);
    const line = j + 1;
    if (cells.length !== keys.length) {
      errors.push(`${path}:${line}: expected ${keys.length} cells, found ${cells.length} (escape a literal "|" as "\\|").`);
      continue;
    }
    rows.push({ line, cells: Object.fromEntries(keys.map((k, n) => [k, cells[n]])) });
  }
  return { rows, errors };
}
