import Link from "next/link";
import type { ReactNode } from "react";
import { isLive } from "@/lib/routes";

interface LiveLinkProps {
  href: string;
  className?: string;
  /** Shown after the text when the route is not live yet. */
  pendingNote?: string;
  children: ReactNode;
}

/** Link only when the route has shipped; otherwise the same text as plain content. */
export default function LiveLink({ href, className, pendingNote = "coming soon", children }: LiveLinkProps) {
  if (isLive(href)) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <span className="live-link-pending">
      {children} <span className="live-link-note">({pendingNote})</span>
    </span>
  );
}
