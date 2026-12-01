// Static partner-program config. The site has no env vars by design.

export const PARTNER_ROLES = ["Elder law attorney", "CPA", "Fiduciary", "Bank or credit union", "Other"] as const;

export const US_STATES = [
  "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut", "Delaware",
  "District of Columbia", "Florida", "Georgia", "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas",
  "Kentucky", "Louisiana", "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota", "Mississippi",
  "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire", "New Jersey", "New Mexico", "New York",
  "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island",
  "South Carolina", "South Dakota", "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "Washington",
  "West Virginia", "Wisconsin", "Wyoming",
] as const;

export const CLIENT_RANGES = ["Under 25", "25–100", "100–1,000", "Over 1,000"] as const;

// TODO(scheduler): scheduling tool not chosen (shared with FE-147)
export const PARTNER_BOOKING_URL: string | null = null;

// Set to one plain sentence once confirmed. While null the page shows a visible TODO.
export const REFERRAL_TERMS: string | null = null;

export interface PartnerContact {
  name: string;
  role: string;
  phone: string;
  email: string;
}

// Set only once the partner line is staffed. While null the page shows a visible TODO.
export const PARTNER_CONTACT: PartnerContact | null = null;
