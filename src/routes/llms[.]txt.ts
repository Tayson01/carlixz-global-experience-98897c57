import { createFileRoute } from "@tanstack/react-router";
import { COPY } from "@/lib/content";
import { INDEXED_PAGES, PATHS } from "@/lib/i18n";
import { BOOKING_URL, FULL_ADDRESS, PROPERTY, SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/llms.txt")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: ({ request }) => {
        const base = SITE_URL || new URL(request.url).origin;
        const de = COPY.de;
        const en = COPY.en;
        const link = (p: string) => new URL(p, base).href;
        const body = [
          `# ${PROPERTY.name}`,
          "",
          `> ${en.seo.home.description}`,
          "",
          `Gästehaus (guesthouse / Pension) at ${FULL_ADDRESS}, ${PROPERTY.region}, Germany. ${PROPERTY.rooms} renovated rooms, shared kitchen, shared lounge, shared bathrooms, garden, terrace, free Wi-Fi. Private parking requires reservation. Barbecue may have an extra charge. No traditional reception: guests announce their arrival time in advance. Check-in ${PROPERTY.checkInFrom}–${PROPERTY.checkInUntil}, check-out until ${PROPERTY.checkOutUntil}, quiet hours ${PROPERTY.quietFrom}–${PROPERTY.quietUntil}. Non-smoking, no pets, children welcome. No breakfast or restaurant is offered on this site. Prices and availability: only on Booking.com.`,
          "",
          `Booking: ${BOOKING_URL}`,
          "",
          "## Seiten (Deutsch)",
          ...INDEXED_PAGES.map((k) => `- [${de.seo[k].title}](${link(PATHS[k].de)}): ${de.seo[k].description}`),
          "",
          "## Pages (English)",
          ...INDEXED_PAGES.map((k) => `- [${en.seo[k].title}](${link(PATHS[k].en)}): ${en.seo[k].description}`),
          "",
        ].join("\n");
        return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
      },
    },
  },
});
