/**
 * SINGLE SOURCE OF TRUTH FOR THE BUSINESS.
 * Change these values and the whole site updates — nav, footer, WhatsApp, call
 * buttons, map, schema.org metadata.
 */

export const site = {
  brand: "Brownie Atelier",
  brandShort: "Atelier",
  tagline: "Small-batch brownies, baked to order.",
  description:
    "Small-batch, slow-baked brownies from a one-person kitchen in Mumbai. Chocolate walnut, Belgian milk with white chocolate drizzle, red velvet and more — baked to order, delivered the same day.",

  /** Owner's number in plain, human format (used for display). */
  phoneDisplay: "+91 91678 68179",
  /** Same number, digits only, with country code (used for tel: and wa.me). */
  phoneE164: "919167868179",

  email: "hello@brownieatelier.in",
  instagram: "https://instagram.com/", // ← paste the real profile URL

  /**
   * Google Maps. No API key needed — this uses the free embed endpoint.
   * Replace `mapQuery` with the exact address (or a Google Maps Plus Code)
   * and both the embedded map and the "Get directions" button follow.
   */
  mapQuery: "Mazgaon, Mumbai, Maharashtra 400010",
  addressLines: ["Home Kitchen — Pickup by appointment", "Mazgaon, Mumbai 400010"],

  hours: [
    { day: "Monday – Friday", time: "10:00 – 20:00" },
    { day: "Saturday – Sunday", time: "09:00 – 22:00" },
  ],

  /** Orders below this get a flat delivery fee; above it, delivery is free. */
  freeDeliveryAbove: 999,
  deliveryFee: 60,

  /** Scroll-linked hero image sequence. */
  sequence: {
    frameCount: 90,
    /** Frames live in /public/sequence. Swap `svg` → `jpg` after you drop in real photos. */
    ext: "svg",
    path: (i: number, ext: string) =>
      `/sequence/frame_${String(i + 1).padStart(4, "0")}.${ext}`,
  },
} as const;

export const mapEmbedSrc = `https://www.google.com/maps?q=${encodeURIComponent(
  site.mapQuery
)}&output=embed`;

export const mapDirectionsHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  site.mapQuery
)}`;

export const telHref = `tel:+${site.phoneE164}`;

/** Generic WhatsApp link — used by the floating button and the contact block. */
export function waHref(message: string) {
  return `https://wa.me/${site.phoneE164}?text=${encodeURIComponent(message)}`;
}

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/menu", label: "Menu" },
] as const;
