"use client";

import { SUPPORT_PHONE } from "@/lib/contact";
import { trackEvent } from "@/lib/analytics";

interface FeaturePhoneProps {
  placement?: string;
  className?: string;
}

export default function FeaturePhone({ placement = "home_features", className = "hm-fc-phone" }: FeaturePhoneProps) {
  return (
    <a
      className={className}
      href={SUPPORT_PHONE.href}
      onClick={() => trackEvent("phone_click", { placement })}
    >
      {SUPPORT_PHONE.display}
    </a>
  );
}
