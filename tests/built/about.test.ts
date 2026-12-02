import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(".next/server/app/about.html", "utf8");
const plain = html.replace(/<!--.*?-->/g, "").replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();

test("title", () => {
  assert.match(html, /<title>About Fidura \(formerly CuroPay\) \| Fidura<\/title>/);
});

test("independence sentence, legal name and address", () => {
  assert.match(plain, /Fidura \(formerly CuroPay\) is an independent company based in Huntsville, Alabama\./);
  assert.match(plain, /Curo Co LLC/);
  assert.match(plain, /600 Boulevard South/);
  assert.match(plain, /Huntsville, AL 35802/);
});

test("founding date is a visible billy TodoMark; founder name shown", () => {
  const clean = html.replace(/<!--.*?-->/g, "");
  assert.match(clean, /<dt>Founded<\/dt><dd><span class="todo-mark" data-todo="billy">TODO\(billy\): founding date<\/span>/);
  assert.match(plain, /Billy Rowan/);
});

test("exactly one h1", () => {
  assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1);
});

test("footer fact line and support email", () => {
  const footer = html.slice(html.indexOf("<footer"));
  assert.match(footer, /Curo Co LLC · 600 Boulevard South, Ste 104, Huntsville, AL 35802/);
  assert.match(footer, /support@fidurapay\.com/);
});

test("Organization JSON-LD", () => {
  assert.ok(html.includes('"legalName":"Curo Co LLC"'));
  assert.ok(html.includes('"alternateName":"CuroPay"'));
  assert.ok(html.includes('"email":"support@fidurapay.com"'));
  const ld = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join("\n");
  assert.ok(ld.length > 0);
  assert.ok(!ld.includes("TODO_"));
  assert.ok(!ld.includes("foundingDate"));
});
