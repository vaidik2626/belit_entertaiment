/**
 * Company identity, contact details and navigation.
 * Only verified information lives here. Anything unconfirmed is `null`
 * and the UI shows an honest fallback instead of invented details.
 */

function resolveSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}

export const site = {
  name: "BeLit Entertainment",
  shortName: "BeLit",
  url: resolveSiteUrl(),
  tagline: "Celebrity & Sports Management",
  description:
    "BeLit Entertainment is a Mumbai-based entertainment and talent management company for celebrity and sports management, artist development, brand collaborations, live shows and concerts.",
  services: [
    "Celebrity & Sports Management",
    "Artist Development",
    "Brand Collaborations",
    "Live Shows",
    "Concerts",
  ],
  yearsOfPartnerships: 14,
  location: {
    city: "Mumbai",
    region: "Maharashtra",
    country: "India",
    countryCode: "IN",
    label: "Mumbai, India",
  },
  instagram: {
    handle: "@belit_entertainment",
    url: "https://www.instagram.com/belit_entertainment/",
  },
  /** Set to the official business email once confirmed, e.g. "hello@domain.com" */
  email: null as string | null,
  /** Set to the official business phone once confirmed, e.g. "+91 98xxxxxxx" */
  phone: null as string | null,
} as const;

export const nav = [
  { label: "Home", href: "/#top", id: "top" },
  { label: "About", href: "/#about", id: "about" },
  { label: "What We Do", href: "/#services", id: "services" },
  { label: "Our Work", href: "/#work", id: "work" },
  { label: "Talent", href: "/#talent", id: "talent" },
  { label: "Contact", href: "/#contact", id: "contact" },
] as const;
