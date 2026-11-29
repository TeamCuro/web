import type { NextConfig } from "next";
import { APP_URL } from "./lib/register";

const isDev = process.env.NODE_ENV === "development";

// Origins the browser may contact. Keep minimal: partner-bank security reviews scan this policy.
const APP_ORIGIN = new URL(APP_URL).origin; // app.fidurapay.com (curo.local in dev)
const FORMSUBMIT_ORIGIN = "https://formsubmit.co"; // lib/formsubmit.ts fetch POST
// PostHog US Cloud (Epic 10): event ingestion and static assets (array.js, recorder, surveys).
const POSTHOG_INGEST_ORIGIN = "https://us.i.posthog.com";
const POSTHOG_ASSETS_ORIGIN = "https://us-assets.i.posthog.com";

const contentSecurityPolicy = [
  "default-src 'self'",
  // 'unsafe-inline' is required: the App Router inlines hydration/flight scripts (self.__next_f)
  // into static HTML. Nonces would force dynamic rendering of every page; hashes change each build.
  // 'unsafe-eval' is dev-only, for React debugging.
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} ${POSTHOG_ASSETS_ORIGIN}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  `connect-src 'self' ${FORMSUBMIT_ORIGIN} ${APP_ORIGIN} ${POSTHOG_INGEST_ORIGIN} ${POSTHOG_ASSETS_ORIGIN}`,
  "worker-src 'self' blob:",
  "frame-src 'none'",
  // frame-ancestors 'none' plus X-Frame-Options DENY block clickjacking (legacy browsers ignore frame-ancestors).
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
  `form-action 'self' ${APP_ORIGIN}`,
  // Dev serves http://localhost, so only upgrade in builds.
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=63072000" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
          },
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
        ],
      },
    ];
  },
};

export default nextConfig;
