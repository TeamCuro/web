import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(".next/server/app/compare.html", "utf8");
const table = html.match(/<table[\s\S]*?<\/table>/)?.[0] ?? "";
const text = (s: string) => s.replace(/<!--.*?-->/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

test("one comparison table with 6 option headers and 9 row headers", () => {
  assert.ok(table, "table present");
  const cols = [...table.matchAll(/<th[^>]*scope="col"[^>]*>([\s\S]*?)<\/th>/g)].map((m) => text(m[1]));
  assert.deepEqual(cols.slice(1), [
    "Fidura",
    "Personal check",
    "Money order",
    "Cashier’s check",
    "Venmo and Zelle",
    "True Link",
  ]);
  assert.equal(cols.length, 7);
  assert.equal([...table.matchAll(/<th[^>]*scope="row"/g)].length, 9);
});

test("no empty cells", () => {
  const cells = [...table.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)];
  assert.equal(cells.length, 54);
  for (const c of cells) assert.notEqual(text(c[1]), "", "empty td");
});
