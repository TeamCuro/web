import { QR_D } from "@/components/home/HeroCheck";

interface QrPictureProps {
  /** Rendered width and height in px. */
  size: number;
  /** When given, the picture is an image with this accessible name; otherwise it is decorative. */
  label?: string;
  className?: string;
}

/** The same sample QR art as the Fidura check, at any size. */
export default function QrPicture({ size, label, className }: QrPictureProps) {
  return (
    <svg
      className={["au-qr", className].filter(Boolean).join(" ")}
      width={size}
      height={size}
      viewBox="-1 -1 27 27"
      shapeRendering="crispEdges"
      focusable="false"
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      <rect x="-1" y="-1" width="27" height="27" fill="#fff" />
      <path d={QR_D} fill="#092C4C" />
    </svg>
  );
}
