import Link from "next/link";
import { useId, type ReactNode } from "react";
import PhoneLink from "@/components/PhoneLink";
import RegisterLink from "@/components/RegisterLink";
import type { Persona } from "@/lib/register";

interface ClosingCalloutProps {
  heading: string;
  description?: ReactNode;
  note?: ReactNode;
  children: ReactNode;
  id?: string;
  variant?: "form";
}

export function ClosingCallout({ heading, description, note, children, id, variant }: ClosingCalloutProps) {
  const headingId = useId();
  const panelClass = variant === "form" ? "closing-callout closing-callout--form" : "closing-callout";

  return (
    <section className="sec-sm" id={id} aria-labelledby={headingId}>
      <div className="wrap">
        <div className={panelClass}>
          <div className="closing-callout-copy">
            <h2 id={headingId}>{heading}</h2>
            {description && <div className="closing-callout-description">{description}</div>}
            {note && <div className="closing-callout-note">{note}</div>}
          </div>
          <div className="closing-callout-actions">{children}</div>
        </div>
      </div>
    </section>
  );
}

interface ClosingSignupActionsProps {
  persona?: Persona;
  secondary?: { href: string; label: string };
}

export function ClosingSignupActions({ persona, secondary }: ClosingSignupActionsProps) {
  return (
    <>
      <RegisterLink className="btn btn-primary closing-callout-primary" persona={persona} />
      {secondary && (
        <Link className="closing-callout-secondary" href={secondary.href}>
          {secondary.label}
        </Link>
      )}
      <PhoneLink placement="cta_band" block />
    </>
  );
}
