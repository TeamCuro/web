import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (route: string) => readFileSync(`.next/server/app/${route}.html`, "utf8");
const toText = (h: string) =>
  h
    .replace(/<!--.*?-->/g, "")
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;/g, "'")
    .replace(/\s+/g, " ")
    .trim();

const html = read("help");
const main = html.slice(html.indexOf("<main"), html.indexOf("</main>"));
const plain = toText(html);
const TOPICS = [
  "Getting started",
  "Sending a check",
  "Receiving a check",
  "Fees",
  "Security and ID",
  "Caregivers and approvals",
  "Account and sign in",
];

test("title and single h1", () => {
  assert.match(html, /<title>Help &amp; FAQs \| Fidura<\/title>/);
  assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1);
});

test("seven topic h2s in order", () => {
  const h2s = [...html.matchAll(/<h2[^>]*>(.*?)<\/h2>/g)].map((m) => toText(m[1]));
  const idx = TOPICS.map((t) => h2s.indexOf(t));
  idx.forEach((i, n) => assert.ok(i >= 0, `${TOPICS[n]} present`));
  assert.deepEqual(idx, [...idx].sort((a, b) => a - b));
});

test("topic nav links to each section", () => {
  const nav = html.match(/<nav[^>]*aria-label="Help topics"[\s\S]*?<\/nav>/)?.[0] ?? "";
  assert.equal((nav.match(/<a href="#[a-z-]+"/g) ?? []).length, 7);
});

test("each topic section has at least two details", () => {
  for (const id of ["getting-started", "sending", "receiving", "fees", "security", "caregivers", "account"]) {
    const m = html.match(new RegExp(`<section[^>]*id="${id}"[\\s\\S]*?</section>`));
    assert.ok(m, `${id} section`);
    assert.ok((m[0].match(/<details\b/g) ?? []).length >= 2, `${id} has >= 2 details`);
  }
});

test("details use native semantics, no headings inside summary", () => {
  for (const s of html.matchAll(/<summary[^>]*>([\s\S]*?)<\/summary>/g)) assert.doesNotMatch(s[1], /<h[1-6]/);
  assert.match(html, /<details class="help-q" id="q-gs-what">/);
});

test("specific answers present", () => {
  assert.match(plain, /Your account number never appears on the check\./);
  assert.match(plain, /Payments are processed by Stripe\./);
  assert.match(plain, /Make sure the address bar shows fidurapay\.com/);
  assert.match(plain, /Fidura is not a bank\./);
});

test("unconfirmed payout timing renders a visible todo", () => {
  assert.match(plain, /TODO\(product\): confirm standard bank deposit payout timing/);
});

test("contact block at top and bottom", () => {
  assert.ok((main.match(/href="tel:\+12562131733"/g) ?? []).length >= 2);
  assert.ok((main.match(/mailto:support@fidurapay\.com/g) ?? []).length >= 2);
  assert.ok((main.match(/href="\/contact"/g) ?? []).length >= 2);
  assert.match(plain, /Accessibility help:/);
  assert.match(plain, /We reply within one business day\./);
});

test("no FAQPage JSON-LD on /help", () => {
  assert.doesNotMatch(html, /FAQPage/);
});

test("pricing FAQ text matches the shared source", () => {
  const p = read("pricing");
  const t = toText(p);
  const answers = [
    "No. There are no subscriptions, monthly fees, or signup fees.",
    "No. Every fee is shown before you confirm a payment, so you see the exact cost up front.",
    "Pay from your bank account. Checks paid from your bank account and standard bank deposits are free.",
    "The person you pay, only if they choose instant payout to a debit card (1.5% fee). It comes out of their payment.",
    "We’re not publishing that fee yet. When it’s available, you’ll see the exact cost before you confirm the payment.",
  ];
  for (const a of answers) {
    assert.ok(t.includes(a), `visible: ${a}`);
    assert.ok(p.includes(JSON.stringify(a).slice(1, -1).replace(/[’]/g, "’")), `json-ld: ${a}`);
  }
});

test("caregivers answer is shared between /caregivers and /help", () => {
  const s = "Fidura does not independently verify that a power of attorney is still valid.";
  assert.ok(toText(read("caregivers")).includes(s));
  assert.ok(plain.includes(s));
});
