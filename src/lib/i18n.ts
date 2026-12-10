export type Lang = "de" | "en" | "ro";
export type PageKey = "home" | "rooms" | "gallery" | "location" | "faq" | "contact" | "imprint" | "privacy";

/** URL of every page in both languages. German lives at the root, English under /en/. */
export const PATHS = {
  home: { de: "/", en: "/en/", ro: "/ro/" },
  rooms: { de: "/zimmer", en: "/en/rooms", ro: "/ro/camere" },
  gallery: { de: "/galerie", en: "/en/gallery", ro: "/ro/galerie" },
  location: { de: "/lage", en: "/en/location", ro: "/ro/locatie" },
  faq: { de: "/faq", en: "/en/faq", ro: "/ro/intrebari" },
  contact: { de: "/kontakt", en: "/en/contact", ro: "/ro/contact" },
  imprint: { de: "/impressum", en: "/en/imprint", ro: "/ro/informatii-legale" },
  privacy: { de: "/datenschutz", en: "/en/privacy", ro: "/ro/confidentialitate" },
} as const satisfies Record<PageKey, Record<Lang, string>>;

export const PAGE_KEYS = Object.keys(PATHS) as PageKey[];
/** Legal pages stay out of the sitemap and carry noindex until the owner's data is filled in. */
export const INDEXED_PAGES: PageKey[] = ["home", "rooms", "gallery", "location", "faq", "contact"];

export const langFromPath = (pathname: string): Lang => (/^\/ro(\/|$)/.test(pathname) ? "ro" : /^\/en(\/|$)/.test(pathname) ? "en" : "de");
