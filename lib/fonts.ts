import { Montserrat, Roboto } from "next/font/google";

export const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
});

// Roboto (body text) is not preloaded so Montserrat (H1, the LCP element) gets the only font preload; this removed ~2.6 s simulated-LCP outlier runs in Lighthouse.
export const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  preload: false,
  variable: "--font-roboto",
});
