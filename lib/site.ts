/** Change the brand name here and it updates everywhere. */
export const BRAND = "[BrandName]";
export const BRAND_FULL = `${BRAND}.ai`;

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

/** Falls back to the lead form until a scheduler link is set. */
export const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL || "/#audit";

export const NAV_LINKS = [
  { id: "capabilities", label: "Capabilities" },
  { id: "impact", label: "Impact" },
  { id: "how-it-works", label: "How It Works" },
] as const;
