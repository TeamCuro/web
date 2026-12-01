import type { Metadata } from "next";
import PartnerResourcePage from "@/components/PartnerResourcePage";
import { PARTNER_RESOURCES } from "@/lib/partner-resources";

const resource = PARTNER_RESOURCES.find((r) => r.slug === "annual-accounting")!;

export const metadata: Metadata = {
  title: "Records for an annual accounting | Fidura",
  robots: { index: false },
};

export default function Page() {
  return <PartnerResourcePage resource={resource} />;
}
