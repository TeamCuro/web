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

test("cost row has a link in every competitor cell", () => {
  const row = table.match(/<tbody[\s\S]*?<tr>([\s\S]*?)<\/tr>/)?.[1] ?? "";
  const cells = [...row.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map((m) => m[1]);
  assert.equal(cells.length, 6);
  for (const c of cells.slice(1)) assert.match(c, /<a [^>]*href="https:\/\//);
  assert.match(cells[0], /href="\/pricing"/);
});

test("page says when it was last reviewed", () => {
  assert.match(text(html), /Last reviewed November 2026\./);
});

test("one h1 with the exact heading", () => {
  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => text(m[1]).replace(/’/g, "'"));
  assert.deepEqual(h1s, ["Fidura vs cashier's checks, money orders, Zelle, and True Link"]);
});

test("the three comparison headings are h2", () => {
  const h2s = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => text(m[1]).replace(/’/g, "'"));
  for (const h of [
    "Fidura vs. cashier's checks and money orders",
    "Fidura vs. Venmo and Zelle",
    "Fidura vs. True Link",
  ]) {
    assert.ok(h2s.includes(h), h);
  }
});

test("removed phrases are gone", () => {
  const lower = html.toLowerCase();
  for (const bad of ["only one built", "p2p", "no recourse", "certified"]) assert.ok(!lower.includes(bad), bad);
});

test("no literal unicode escapes leak into the page", () => {
  assert.ok(!html.includes("\\u20"), "literal \\u20 found");
});

test("source link names are unique per target and say they open a new tab", () => {
  const links = [...html.matchAll(/<a [^>]*class="cmpx-src"[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)].map((m) => ({
    href: m[1],
    name: text(m[2]),
  }));
  assert.ok(links.length >= 8);
  const byName = new Map<string, string>();
  for (const l of links) {
    assert.match(l.name, /\(opens in new tab\)$/);
    assert.equal(byName.get(l.name) ?? l.href, l.href, `name reused for different targets: ${l.name}`);
    byName.set(l.name, l.href);
  }
  const hrefs = new Set(links.map((l) => l.href));
  assert.ok(byName.size >= hrefs.size);
});

test("verdict icon and colour follow good or bad, not the word", () => {
  const rows = [...table.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map((m) => m[1]).filter((r) => /scope="row"/.test(r));
  for (const r of rows) {
    const first = [...r.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)][0][1];
    if (/rt-verdict/.test(first)) assert.match(first, /class="rt-yes"/, text(r).slice(0, 40));
  }
  const acct = rows.find((r) => /account number on it/.test(r)) ?? "";
  const check = [...acct.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)][1][1];
  assert.match(check, /class="rt-no"/);
});

test("Fidura phone support cell links the number with tel:", () => {
  const row = [...table.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map((m) => m[1]).find((r) => /Phone support/.test(r)) ?? "";
  const first = [...row.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)][0][1];
  assert.match(first, /<a [^>]*href="tel:\+12562131733"/);
});
