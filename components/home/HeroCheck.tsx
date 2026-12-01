import { ACTIVE_HERO_VISUAL, type HeroVisualId } from "@/content/hero";
import { isApproved } from "@/content/gated";
import { FLAGS } from "@/lib/flags";

const showPrivacy = isApproved("privacyLine");
const PRIVACY_ALT = showPrivacy ? " The Fidura check leaves off your account number." : "";
const FIDURA_ALT = `Sample Fidura check payable to Sunrise Home Care for $250. The recipient scans the QR code to get paid.${PRIVACY_ALT}`;
const COMPARISON_ALT = `Sample regular check beside a sample Fidura check. The recipient scans the QR code on the Fidura check to get paid.${PRIVACY_ALT}`;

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
export const QR_D = qrPath();

export function FiduraCheck({ className }: { className?: string }) {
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
        <div className="hm-chk-notes">
          <span className="hm-chk-qr-note">Recipient scans this code</span>
          {FLAGS.identityChecksLive && <span>Sender verified &middot; Maria L.</span>}
          {showPrivacy && <span>No account number on the check</span>}
        </div>
      </div>
    </div>
  );
}

function RegularCheck() {
  return (
    <div className="hm-chk">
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
      <div className="hm-hv-box" role="img" aria-label={FIDURA_ALT}>
        <div aria-hidden="true" className="hm-hv-front">
          <FiduraCheck />
        </div>
      </div>
    </figure>
  );
}
