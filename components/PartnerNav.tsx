"use client";

import { useState } from "react";
import Header from "./Header";
import PartnerModal from "./PartnerModal";

// The CTA is a real link to the inline form; with JS a plain click opens the modal instead.
export default function PartnerNav({ ctaHref = "#partner-form" }: { ctaHref?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Header
        active="/partners"
        persona="partner"
        ctaLabel="Become a partner"
        ctaHref={ctaHref}
        onCtaClick={() => setOpen(true)}
      />
      <PartnerModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
