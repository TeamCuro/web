"use client";

import { SUPPORT_PHONE } from "@/lib/contact";
import { trackEvent } from "@/lib/analytics";

export default function FeaturePhone() {
  return (
    <a
      className="hm-fc-phone"
      href={SUPPORT_PHONE.href}
      onClick={() => trackEvent("phone_click", { placement: "home_features" })}
    >
      {SUPPORT_PHONE.display}
    </a>
  );
}
