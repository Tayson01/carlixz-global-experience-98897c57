import { COPY } from "./content";
import { PATHS, type Lang, type PageKey, INDEXED_PAGES } from "./i18n";
import cover from "@/assets/gallery/house-01-lg.webp?url";
import { abs, BOOKING_URL, PROPERTY, SITE_URL } from "./site";

const OG_LOCALE: Record<Lang, string> = { de: "de_DE", en: "en_GB", ro: "ro_RO" };

export function lodgingLd(lang: Lang) {
  const c = COPY[lang];
  return {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "@id": abs("/#lodging"),
    name: PROPERTY.name,
    description: c.seo.home.description,
    url: abs(PATHS.home[lang]),
    ...(SITE_URL ? { image: abs(cover) } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: PROPERTY.street,
      postalCode: PROPERTY.postalCode,
      addressLocality: PROPERTY.city,
      addressRegion: PROPERTY.region,
      addressCountry: PROPERTY.country,
    },
    checkinTime: PROPERTY.checkInFrom,
    checkoutTime: PROPERTY.checkOutUntil,
    numberOfRooms: PROPERTY.rooms,
    petsAllowed: false,
    smokingAllowed: false,
    knowsLanguage: PROPERTY.languages,
    amenityFeature: c.amenities.items
      .filter((a) => a.icon !== "nosmoke" && a.icon !== "parking")
      .map((a) => ({ "@type": "LocationFeatureSpecification", name: a.title, value: true })),
    sameAs: [BOOKING_URL],
  };
}

function breadcrumbLd(page: PageKey, lang: Lang) {
  const c = COPY[lang];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: c.nav.home, item: abs(PATHS.home[lang]) },
      { "@type": "ListItem", position: 2, name: c.seo[page].title.split(" | ")[0], item: abs(PATHS[page][lang]) },
    ],
  };
}

/** Full head() for one page in one language: title, description, canonical, hreflang, OG and JSON-LD. */
export function pageHead(page: PageKey, lang: Lang) {
  const { title, description } = COPY[lang].seo[page];
  const url = abs(PATHS[page][lang]);
  const indexed = lang !== "ro" && INDEXED_PAGES.includes(page);
  const ld: object[] =
    page === "home"
      ? [
          lodgingLd(lang),
          { "@context": "https://schema.org", "@type": "WebSite", name: PROPERTY.name, url: abs(PATHS.home[lang]), inLanguage: lang },
        ]
      : [
          { "@context": "https://schema.org", "@type": "WebPage", name: title, url, inLanguage: lang, about: { "@id": abs("/#lodging") } },
          breadcrumbLd(page, lang),
        ];
  return {
    meta: [
      { title },
      { name: "description", content: description },
      ...(indexed ? [] : [{ name: "robots", content: "noindex, follow" }]),
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:locale", content: OG_LOCALE[lang] },
      { property: "og:type", content: "website" },
      ...(SITE_URL ? [{ property: "og:image", content: abs(cover) }, { name: "twitter:image", content: abs(cover) }] : []),
    ],
    links: [
      { rel: "canonical", href: url },
      { rel: "alternate", hrefLang: "de-DE", href: abs(PATHS[page].de) },
      { rel: "alternate", hrefLang: "en", href: abs(PATHS[page].en) },
      { rel: "alternate", hrefLang: "x-default", href: abs(PATHS[page].de) },
    ],
    scripts: ld.map((x) => ({ type: "application/ld+json", children: JSON.stringify(x) })),
  };
}
