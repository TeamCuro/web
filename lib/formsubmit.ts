// FormSubmit alias for info@fidurapay.com (activated). Using the alias keeps the address
// out of the client bundle.
const FORMSUBMIT_ENDPOINT = "https://formsubmit.co/ajax/1882ef500fdb4cae148944414f5c9e15";

export type FormSubmitResult = { ok: true } | { ok: false; message: string };

/** Partner lead with clearly named keys so each answer appears as its own line in the FormSubmit email. */
export interface PartnerLead {
  name: string;
  company: string;
  role: string;
  state: string;
  approximate_clients: string;
  email: string;
  phone: string;
}

export function submitPartnerLead(lead: PartnerLead): Promise<FormSubmitResult> {
  return submitLead({ ...lead, _subject: "New Fidura Partner Inquiry" });
}

/**
 * Shared FormSubmit.co integration used by every lead form on the site
 * (waitlist, contact, partner). FormSubmit's ajax endpoint returns
 * inconsistent JSON shapes across accounts/setups, so success is treated
 * as "2xx and not an explicit failure" rather than requiring a specific
 * payload shape.
 */
export async function submitLead(payload: Record<string, unknown>): Promise<FormSubmitResult> {
  // Form-encoded body with only safelisted headers makes this a CORS "simple request":
  // no OPTIONS preflight, so one round trip to FormSubmit instead of two. FormSubmit sits
  // behind Cloudflare and intermittently answers 522/timeouts without CORS headers, which
  // the browser reports as a CORS error and fetch rejects with a TypeError.
  const body = new URLSearchParams();
  for (const [key, value] of Object.entries(payload)) {
    if (value !== undefined && value !== null) body.append(key, String(value));
  }
  const send = () =>
    fetch(FORMSUBMIT_ENDPOINT, {
      method: "POST",
      headers: { Accept: "application/json" },
      body,
    });

  try {
    let response: Response;
    try {
      response = await send();
    } catch {
      // Network-level failure (outage, 522 without CORS headers): retry once after a short pause.
      await new Promise((resolve) => setTimeout(resolve, 1500));
      response = await send();
    }

    const rawResponse = await response.text();
    let result: Record<string, unknown> | null = null;
    if (rawResponse) {
      try {
        result = JSON.parse(rawResponse) as Record<string, unknown>;
      } catch {
        result = null;
      }
    }

    const success = result?.success;
    const explicitFailure = success === false || success === "false";
    const explicitSuccess =
      success === true || success === "true" || success === 1 || success === "1" || success === "success";

    if (!response.ok || explicitFailure) {
      const message =
        typeof result?.message === "string" && result.message.trim()
          ? result.message
          : "Something went wrong. Please try again.";
      return { ok: false, message };
    }

    if (explicitSuccess || response.ok) {
      return { ok: true };
    }

    return { ok: false, message: "Something went wrong. Please try again." };
  } catch (error) {
    console.error("Form submission failed", error);
    return { ok: false, message: "Something went wrong. Please try again." };
  }
}
