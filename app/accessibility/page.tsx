import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PhoneLink from "@/components/PhoneLink";
import TodoMark from "@/components/TodoMark";
import { SUPPORT_EMAIL, SUPPORT_PHONE } from "@/lib/contact";
import { SUPPORT_PROMISES } from "@/lib/support";

export const metadata: Metadata = {
  title: "Accessibility Statement | Fidura",
  description:
    "Fidura aims to meet WCAG 2.2 AA. See what we've done, what we're still fixing, and how to reach a real person for accessibility help by phone, email, or form.",
};

const LAST_REVIEWED = "2026-12-02";
const LAST_REVIEWED_LABEL = "December 2, 2026";

const DONE = [
  "A skip link at the top of every page that jumps to the main content.",
  "A visible focus outline on links, buttons, and form fields, so keyboard users can see where they are.",
  "Large, readable body text.",
  "One main heading per page, with headings in order.",
  "Comparison tables that turn into stacked cards on small screens.",
  "Forms with labels, required-field markers, and a summary of anything that needs fixing.",
  "Questions and answers you can read without JavaScript.",
  "Phone numbers you can tap to call.",
  "Layouts built to avoid sideways scrolling on narrow screens.",
];

export default function AccessibilityPage() {
  return (
    <div className="curopay-site">
      <Header active="/accessibility" />
      <main id="main" tabIndex={-1}>
        <section className="hero">
          <div className="wrap wrap-narrow">
            <span className="eyebrow">Accessibility</span>
            <h1 className="promise">Accessibility statement</h1>
            <p className="lede">
              Fidura wants everyone to be able to use fidurapay.com, including people who use screen readers,
              magnifiers, or only a keyboard.
            </p>
            <p className="a11y-reviewed">
              Last reviewed: <time dateTime={LAST_REVIEWED}>{LAST_REVIEWED_LABEL}</time>
            </p>
          </div>
        </section>

        <section className="sec-sm">
          <div className="wrap wrap-narrow a11y-body">
            <p>
              This statement covers fidurapay.com, the Fidura marketing site. The Fidura app at app.fidurapay.com:{" "}
              {/* TODO(product): confirm app accessibility statement scope */}
              <TodoMark owner="product">confirm app accessibility statement scope</TodoMark>
            </p>

            <h2>Our target</h2>
            <p>
              We aim to meet the{" "}
              <a href="https://www.w3.org/TR/WCAG22/" rel="noopener noreferrer">
                Web Content Accessibility Guidelines (WCAG) 2.2
              </a>{" "}
              at level AA. We are still checking the site against that target, so some pages may fall short.
            </p>

            <h2>What we&apos;ve done</h2>
            <ul className="a11y-list">
              {DONE.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h2>Known limitations</h2>
            <ul className="a11y-list">
              <li>
                Some photos and app screens are still placeholders. They carry a text description saying a real
                image is coming. We will replace them and write proper descriptions. {/* TODO(product): WEB 11.1, FE-180 */}
                <TodoMark owner="product">replace placeholder photos and app screens (WEB 11.1, FE-180)</TodoMark>
              </li>
              <li>
                The founder video is not on the site yet. When it is added, it will have captions and a transcript.
              </li>
              <li>
                {/* TODO(product): add findings from the FE-110 accessibility audit */}
                <TodoMark owner="product">add findings from the FE-110 accessibility audit</TodoMark>
              </li>
            </ul>

            <h2>Get accessibility help</h2>
            <p>If something on this site is hard to use, tell us and we will help.</p>
            <ul className="a11y-list">
              <li>
                Call <PhoneLink placement="accessibility_help" />. {SUPPORT_PROMISES.realPerson}.
              </li>
              <li>
                Email <a href={SUPPORT_EMAIL.href}>{SUPPORT_EMAIL.address}</a>.
              </li>
              <li>
                Use the <Link href="/contact">contact form</Link> and choose {SUPPORT_PROMISES.accessibility} as your
                topic.
              </li>
            </ul>
            <p>{SUPPORT_PROMISES.replyTime}.</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
