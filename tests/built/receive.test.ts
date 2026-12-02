import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(".next/server/app/receive.html", "utf8");
const main = html.slice(html.indexOf("<main"), html.indexOf("</main>"));
const text = (s: string) => s.replace(/<!--.*?-->/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const plain = text(html);

test("title and single h1", () => {
  assert.match(html, /<title>Got a Fidura Check\? How to Get Paid \| Fidura<\/title>/);
  const h1s = html.match(/<h1\b[\s\S]*?<\/h1>/g) ?? [];
  assert.equal(h1s.length, 1);
  assert.equal(text(h1s[0]), "Got a Fidura check?");
});

test("callout and key copy", () => {
  assert.match(plain, /fidurapay\.com/);
  assert.match(plain, /bank account or a debit card/);
  assert.match(plain, /Fidura account/);
});

test("four numbered steps", () => {
  const ol = html.match(/<ol class="rcv-steps">[\s\S]*?<\/ol>/)?.[0] ?? "";
  assert.equal((ol.match(/<li class="rcv-step">/g) ?? []).length, 4);
  for (const h of ["Scan the code", "When the money arrives"]) assert.ok(plain.includes(h), h);
});

test("payout options and fees", () => {
  assert.match(plain, /Standard bank deposit/);
  assert.match(plain, /\$0|Free/);
  assert.match(plain, /Instant pay to a debit card/);
  assert.match(plain, /1\.5%/);
  assert.doesNotMatch(plain, /1\.5% of/);
});

test("timing is a visible todo, not a claim", () => {
  assert.match(plain, /TODO\(product\): confirm payout timing/);
});

test("is-this-check-real section with USPIS source and security link", () => {
  assert.match(html, /<section[^>]*\bid="is-this-check-real"/);
  assert.ok(html.includes('href="#is-this-check-real"'));
  assert.ok(html.includes('href="https://www.uspis.gov/news/scam-article/quishing"'));
  assert.ok(html.includes('href="/security#qr-code"'));
});

test("recipient FAQ questions", () => {
  assert.match(plain, /Questions from people getting paid/);
  for (const q of ["What if I don.t have a smartphone\\?", "What if the code doesn.t open fidurapay\\.com\\?", "Who do I call\\?"]) {
    assert.match(plain, new RegExp(q));
  }
  assert.match(html, /<details class="help-q"/);
});

test("tel link and help/security links", () => {
  assert.ok(main.includes('href="tel:+12562131733"'));
  assert.ok(main.includes('href="/help"'));
});

test("home and seniors link /receive for real", () => {
  for (const f of ["index", "seniors"]) {
    const h = readFileSync(`.next/server/app/${f}.html`, "utf8");
    const m = h.slice(h.indexOf("<main"), h.indexOf("</main>"));
    assert.ok(m.includes('href="/receive"'), f);
  }
});
