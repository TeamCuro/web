import Link from "next/link";
import { ClosingCallout } from "./ClosingCallout";
import Footer from "./Footer";
import PartnerNav from "./PartnerNav";
import TodoMark from "./TodoMark";
import type { PartnerResource } from "@/lib/partner-resources";

export default function PartnerResourcePage({ resource }: { resource: PartnerResource }) {
  return (
    <div className="curopay-site">
      <PartnerNav ctaHref="/partners#partner-form" />
      <main id="main" tabIndex={-1}>
        <section className="sec">
          <div className="wrap pg-article">
            <p className="pg-back">
              <Link href="/partners">Back to partners</Link>
            </p>
            <span className="eyebrow">Partner resources</span>
            <h1>{resource.title}</h1>
            <p className="lede">{resource.intro}</p>
            <p>
              <TodoMark owner="partner">full copy pending</TodoMark>
            </p>
          </div>
        </section>
        <ClosingCallout heading="Start a partner conversation">
          <Link className="btn btn-primary btn-lg closing-callout-primary" href="/partners#partner-form">
            Become a partner
          </Link>
        </ClosingCallout>
      </main>
      <Footer />
    </div>
  );
}
