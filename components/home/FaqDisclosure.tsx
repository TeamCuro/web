"use client";

import { useState, type ReactNode } from "react";

interface FaqDisclosureProps {
  id: string;
  question: string;
  children: ReactNode;
}

/** Secondary FAQ item. The answer is passed in from the server, so it is always in the HTML. */
export default function FaqDisclosure({ id, question, children }: FaqDisclosureProps) {
  const [open, setOpen] = useState(false);
  const btnId = `faq-${id}-btn`;
  const panelId = `faq-${id}-panel`;
  return (
    <div className="hm-faq-q">
      <h3>
        <button type="button" id={btnId} aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((o) => !o)}>
          <span>{question}</span>
          <span className="hm-faq-pm" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d={open ? "M5 12h14" : "M12 5v14M5 12h14"} />
            </svg>
          </span>
        </button>
      </h3>
      <div id={panelId} role="region" aria-labelledby={btnId} className="hm-faq-ans" hidden={!open}>
        {children}
      </div>
    </div>
  );
}
