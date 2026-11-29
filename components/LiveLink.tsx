import Link from "next/link";
import type { ReactNode } from "react";
import { isLive } from "@/lib/routes";

interface LiveLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
}

/** Link only when the route has shipped; otherwise the same text as plain content. */
export default function LiveLink({ href, className, children }: LiveLinkProps) {
  if (isLive(href)) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return <span className={className}>{children}</span>;
}
