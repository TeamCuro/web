import { ACTIVE_HERO_VISUAL, type HeroVisualId } from "@/content/hero";

const FIDURA_ALT =
  "Sample data. A Fidura check with a QR code the person you pay scans to deposit it, and no account or routing numbers printed on it.";
const COMPARISON_ALT =
  "Sample data. A regular check with account and routing numbers printed along the bottom, beside a Fidura check with a QR code and no account or routing numbers.";

// Decorative QR-like pattern: three finder squares plus fixed pseudo-random modules.
const QR_SIZE = 25;
function qrPath(): string {
  const inFinder = (x: number, y: number) => (x < 8 && y < 8) || (x > 16 && y < 8) || (x < 8 && y > 16);
  let d = "";
  let seed = 7;
  for (let y = 0; y < QR_SIZE; y++) {
    for (let x = 0; x < QR_SIZE; x++) {
      let on: boolean;
      if (inFinder(x, y)) {
        const fx = x < 8 ? x : x - 18;
        const fy = y < 8 ? y : y - 18;
        const ring = Math.max(Math.abs(fx - 3), Math.abs(fy - 3));
        on = ring === 3 || ring <= 1;
        if (fx === 7 || fy === 7 || fx < 0 || fy < 0) on = false;
      } else {
        seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff;
        on = seed % 100 < 48;
      }
      if (on) d += `M${x} ${y}h1v1h-1z`;
    }
  }
  return d;
}
const QR_D = qrPath();

function FiduraCheck({ className }: { className?: string }) {
  return (
    <div className={["hm-chk", className].filter(Boolean).join(" ")}>
      <span className="hm-chk-tag">Sample check</span>
      <div className="hm-chk-top">
        <span className="hm-chk-bn">
          <svg aria-hidden="true" width="24" height="24" viewBox="0 0 34 34" focusable="false">
            <rect x="1" y="1" width="32" height="32" rx="9" fill="#092C4C" />
            <text x="17" y="23.5" textAnchor="middle" style={{ fontFamily: "var(--font-heading)" }} fontSize="18" fontWeight="800" fill="#fff">
              F
            </text>
          </svg>
          Fidura
        </span>
        <span className="hm-chk-no">Fidura No. 1042</span>
      </div>
      <div className="hm-chk-row">
        <span className="hm-chk-lbl">Pay to</span>
        <span className="hm-chk-val">Sunrise Home Care</span>
        <span className="hm-chk-amt">$250.00</span>
      </div>
      <div className="hm-chk-row">
        <span className="hm-chk-lbl">Memo</span>
        <span className="hm-chk-val hm-chk-val-light">Home care, March</span>
      </div>
      <div className="hm-chk-foot">
        <svg className="hm-chk-qr" viewBox="-1 -1 27 27" shapeRendering="crispEdges" aria-hidden="true" focusable="false">
          <rect x="-1" y="-1" width="27" height="27" fill="#fff" />
          <path d={QR_D} fill="#092C4C" />
        </svg>
        <div>
          <div className="hm-chk-sig">Sender verified &middot; Maria L.</div>
          <div className="hm-chk-blank" aria-hidden="true" />
        </div>
      </div>
      <span className="hm-callout hm-callout-scan">Scan to deposit</span>
      <span className="hm-callout hm-callout-none">No account numbers here</span>
    </div>
  );
}

function RegularCheck() {
  return (
    <div className="hm-chk hm-chk-reg">
      <span className="hm-chk-tag">Sample check</span>
      <div className="hm-chk-top">
        <span className="hm-chk-bn">First Sample Bank</span>
        <span className="hm-chk-no">No. 1041</span>
      </div>
      <div className="hm-chk-row">
        <span className="hm-chk-lbl">Pay to</span>
        <span className="hm-chk-val">Sample Payee</span>
        <span className="hm-chk-amt">$250.00</span>
      </div>
      <div className="hm-chk-micr">000000000 &nbsp; 000000000000 &nbsp; 1041</div>
    </div>
  );
}

export default function HeroCheck({ visual = ACTIVE_HERO_VISUAL }: { visual?: HeroVisualId }) {
  if (visual === "comparison") {
    return (
      <figure className="hm-hero-visual" data-hero-visual="comparison">
        <div className="hm-hv-box hm-hv-compare" role="img" aria-label={COMPARISON_ALT}>
          <div className="hm-hv-back" aria-hidden="true">
            <RegularCheck />
          </div>
          <div className="hm-hv-front" aria-hidden="true">
            <FiduraCheck />
          </div>
        </div>
        <figcaption className="hm-hv-cap">A regular check shows your account and routing numbers.</figcaption>
      </figure>
    );
  }
  return (
    <figure className="hm-hero-visual" data-hero-visual="fidura-check">
      <div className="hm-hv-box hm-hv-single" role="img" aria-label={FIDURA_ALT}>
        <div aria-hidden="true" className="hm-hv-front">
          <FiduraCheck />
        </div>
      </div>
      <figcaption className="hm-hv-cap">Sample check. Final render coming (WEB 11.2).</figcaption>
    </figure>
  );
}
