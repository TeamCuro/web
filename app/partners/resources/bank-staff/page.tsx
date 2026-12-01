import type { Metadata } from "next";
import PartnerResourcePage from "@/components/PartnerResourcePage";
import { PARTNER_RESOURCES } from "@/lib/partner-resources";

const resource = PARTNER_RESOURCES.find((r) => r.slug === "bank-staff")!;

export const metadata: Metadata = {
  title: "A guide for bank and credit union staff | Fidura",
  robots: { index: false },
};

export default function Page() {
  return <PartnerResourcePage resource={resource} />;
}
