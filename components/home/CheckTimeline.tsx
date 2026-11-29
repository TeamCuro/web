"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface CheckTimelineProps {
  children: ReactNode;
}

// Server HTML is fully visible. On mount, unless reduced motion is requested or the
// timeline is already on screen, hide it (opacity/transform only) and reveal once in view.
export default function CheckTimeline({ children }: CheckTimelineProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof IntersectionObserver === "undefined") return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) return;

    el.classList.add("hm-tl-ready");
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.classList.add("hm-tl-in");
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="hm-tl">
      {children}
    </div>
  );
}
