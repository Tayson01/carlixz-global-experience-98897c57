// Single source of truth for property facts. Values marked "confirm" come from the
// Booking.com listing and must be reconfirmed by the owner before launch.

/** Public site origin, e.g. "https://www.carla-maria-s-hause.de". Current published origin; replace when the owner connects the official domain:
 *  canonicals, hreflang and the sitemap then use the address the site is opened on. */
export const SITE_URL = "https://carlamx.lovable.app";

export const BOOKING_URL = "https://www.booking.com/Share-We4qG9";
/** Direct Booking.com property page (resolved from the share link); accepts checkin/checkout/guest params and shows live availability. */
export const BOOKING_HOTEL_URL = "https://www.booking.com/hotel/de/noblesse-hause.html";

/** Manual snapshot supplied in the owner’s brief; never presented as a live feed. */
/** iCal export links from the Booking.com extranet (one per room type). Empty = live sync not configured yet; the calendar says so instead of inventing occupancy. */
export const BOOKING_ICAL_URLS: string[] = [];

export const BOOKING_REVIEW = { score: 8.4, count: 107 } as const;

export const PROPERTY = {
  name: "Carla Maria S Hause",
  street: "Alte Steige 9",
  postalCode: "72501",
  city: "Gammertingen",
  region: "Baden-Württemberg",
  country: "DE",
  /** confirm */
  rooms: 8,
  checkInFrom: "14:00",
  checkInUntil: "22:00",
  checkOutUntil: "10:00",
  quietFrom: "21:00",
  quietUntil: "08:00",
  /** Languages the host speaks, per Booking.com (confirm). */
  languages: ["de", "en", "hu", "it", "ro"],
} as const;

/** Owner contact and legal data. null = not provided yet; the site hides or marks the field. */
export const OWNER: {
  phone: string | null;
  email: string | null;
  operatorName: string | null;
  operatorAddress: string | null;
  vatId: string | null;
} = {
  phone: null,
  email: null,
  operatorName: null,
  operatorAddress: null,
  vatId: null,
};

export const FULL_ADDRESS = `${PROPERTY.street}, ${PROPERTY.postalCode} ${PROPERTY.city}`;
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${PROPERTY.name}, ${FULL_ADDRESS}`)}`;
export const MAP_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(FULL_ADDRESS + ", Germany")}&output=embed`;

/** Absolute URL when the domain is known, otherwise the relative path. */
export const abs = (path: string) => (SITE_URL ? new URL(path, SITE_URL).href : path);

export const SEO_TITLE_MAX = 60;
export const SEO_DESC_MIN = 70;
export const SEO_DESC_MAX = 160;
