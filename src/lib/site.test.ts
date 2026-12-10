import { describe, expect, it } from "vitest";
import { COPY } from "./content";
import { INDEXED_PAGES, langFromPath, PAGE_KEYS, PATHS } from "./i18n";
import { prerenderPaths } from "./prerender-pages";
import { pageHead } from "./seo";
import { BOOKING_URL, SITE_URL, SEO_DESC_MAX, SEO_DESC_MIN, SEO_TITLE_MAX } from "./site";
import { GALLERY } from "./gallery";
import { hreflangSitemapXML } from "./sitemap";

describe("languages", () => {
  it("German lives at the root and English under /en/ for every page", () => {
    for (const k of PAGE_KEYS) {
      expect(PATHS[k].de.startsWith("/en")).toBe(false);
      expect(PATHS[k].en.startsWith("/en/")).toBe(true);
      expect(langFromPath(PATHS[k].de)).toBe("de");
      expect(langFromPath(PATHS[k].en)).toBe("en");
    }
  });
  it("both languages have the same FAQ and amenity entries", () => {
    expect(COPY.en.faq.items.length).toBe(COPY.de.faq.items.length);
    expect(COPY.en.amenities.items.map((a) => a.icon)).toEqual(COPY.de.amenities.items.map((a) => a.icon));
  });
  it("temporary Romanian has its own pages and matches the existing property details", () => {
    for (const k of PAGE_KEYS) {
      expect(PATHS[k].ro.startsWith("/ro/")).toBe(true);
      expect(langFromPath(PATHS[k].ro)).toBe("ro");
    }
    expect(COPY.ro.faq.items.length).toBe(COPY.de.faq.items.length);
    expect(COPY.ro.amenities.items.map(a => a.icon)).toEqual(COPY.de.amenities.items.map(a => a.icon));
  });
});

describe("SEO", () => {
  it("every page has a unique title and description of search-friendly length in both languages", () => {
    const titles = new Set<string>();
    for (const lang of ["de", "en"] as const)
      for (const k of PAGE_KEYS) {
        const { title, description } = COPY[lang].seo[k];
        expect(title.length, title).toBeLessThanOrEqual(SEO_TITLE_MAX);
        expect(description.length, description).toBeGreaterThanOrEqual(SEO_DESC_MIN);
        expect(description.length, description).toBeLessThanOrEqual(SEO_DESC_MAX);
        titles.add(title);
      }
    expect(titles.size).toBe(PAGE_KEYS.length * 2);
  });
  it("home uses the requested German title", () => {
    expect(COPY.de.seo.home.title).toBe("Gästehaus in Gammertingen | Carla Maria S Hause");
  });
  it("each page links its own canonical plus de-DE, en and x-default alternates", () => {
    const h = pageHead("rooms", "en");
    expect(h.links).toContainEqual({ rel: "canonical", href: `${SITE_URL}/en/rooms` });
    expect(h.links).toContainEqual({ rel: "alternate", hrefLang: "de-DE", href: `${SITE_URL}/zimmer` });
    expect(h.links).toContainEqual({ rel: "alternate", hrefLang: "x-default", href: `${SITE_URL}/zimmer` });
  });
  it("home structured data is a LodgingBusiness without invented ratings", () => {
    const json = pageHead("home", "de").scripts.map((s) => s.children).join();
    expect(json).toContain('"LodgingBusiness"');
    expect(json).not.toContain("aggregateRating");
  });
  it("Romanian review pages are noindex and not advertised as search alternates", () => {
    for (const page of PAGE_KEYS) {
      expect(pageHead(page, "ro").meta).toContainEqual({ name: "robots", content: "noindex, follow" });
      expect(pageHead(page, "de").links.some(link => link.href.includes("/ro/"))).toBe(false);
      expect(pageHead(page, "en").links.some(link => link.href.includes("/ro/"))).toBe(false);
    }
    expect(hreflangSitemapXML("https://example.com", INDEXED_PAGES.map(k => PATHS[k]))).not.toContain("/ro/");
  });
});

describe("pages and sitemap", () => {
  it("preserves all 111 unique original photographs with both responsive sources", () => {
    expect(GALLERY).toHaveLength(111);
    expect(new Set(GALLERY.map(p => p.id)).size).toBe(111);
    expect(GALLERY.every(p => p.sm.length > 0 && p.lg.length > 0)).toBe(true);
  });
  it("canonical URLs consistently use the actual published origin", () => {
    for (const lang of ["de", "en", "ro"] as const)
      for (const page of PAGE_KEYS)
        expect(pageHead(page,lang).links).toContainEqual({rel:"canonical",href: new URL(PATHS[page][lang],SITE_URL).href});
  });
  it("prerenders public languages and the temporary Romanian review pages", () => {
    expect(prerenderPaths().length).toBe(PAGE_KEYS.length * 3);
  });
  it("sitemap lists indexed pages in both languages with hreflang alternates", () => {
    const xml = hreflangSitemapXML("https://example.com", INDEXED_PAGES.map((k) => PATHS[k]));
    expect(xml.match(/<url>/g)?.length).toBe(INDEXED_PAGES.length * 2);
    expect(xml).toContain('hreflang="de-DE" href="https://example.com/zimmer"');
    expect(xml).not.toContain("impressum");
  });
  it("booking goes to the official Booking.com listing", () => {
    expect(BOOKING_URL).toBe("https://www.booking.com/Share-We4qG9");
  });
});
