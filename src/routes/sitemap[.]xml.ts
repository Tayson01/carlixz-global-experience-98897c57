import { createFileRoute } from "@tanstack/react-router";
import { INDEXED_PAGES, PATHS } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";
import { hreflangSitemapXML } from "@/lib/sitemap";

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: ({ request }) => {
        // Until the owner's domain is set, the sitemap uses the address the site is opened on.
        const base = SITE_URL || new URL(request.url).origin;
        const xml = hreflangSitemapXML(base, INDEXED_PAGES.map((k) => PATHS[k]));
        return new Response(xml, { headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" } });
      },
    },
  },
});
