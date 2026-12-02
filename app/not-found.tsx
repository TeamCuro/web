import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PhoneLink from "@/components/PhoneLink";
import LiveLink from "@/components/LiveLink";
import { defaultOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Page not found | Fidura",
  description: "We can't find that page. Try one of the links below, or call us and a real person will help.",
  robots: { index: false, follow: true },
  openGraph: (({ url: _url, ...rest }) => rest)(defaultOpenGraph),
  alternates: { canonical: null },
};

const LINKS = [
  { href: "/caregivers", label: "For caregivers and fiduciaries" },
  { href: "/seniors", label: "For seniors" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact us" },
];

export default function NotFound() {
  return (
    <div className="curopay-site">
      <Header />
      <main id="main" tabIndex={-1}>
        <section className="hero">
          <div className="wrap wrap-narrow">
            <span className="eyebrow">Page not found</span>
            <h1 className="promise">We can&apos;t find that page</h1>
            <p className="lede">The link may be old or mistyped. These pages should get you where you need to go.</p>
          </div>
        </section>
        <section className="sec-sm">
          <div className="wrap wrap-narrow">
            <ul className="nf-links">
              <li>
                <Link href="/">Fidura home</Link>
              </li>
              {LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
              <li>
                <LiveLink href="/help">Help</LiveLink>
              </li>
            </ul>
            <p className="nf-call">
              Prefer to talk to someone? <PhoneLink placement="not_found" />
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
