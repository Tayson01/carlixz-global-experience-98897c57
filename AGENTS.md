<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Property facts, Booking.com link, owner contact/legal data and SITE_URL live only in src/lib/site.ts; null owner fields are hidden or shown as "pending", so nothing is invented and a domain move is one line.
- All visible text lives in src/lib/content.ts as a German object with an English object typed `Copy`, so a missing translation is a type error.
- German pages sit at the root and English under /en/ (PATHS in src/lib/i18n.ts); each URL has its own small route file passing `lang`. Temporary Romanian review pages under /ro/ are prerendered but noindex and excluded from sitemap and public hreflang alternates, so they do not become a promoted search language.
- Every page's head comes from pageHead() in src/lib/seo.ts (title, description, canonical, hreflang de-DE/en/x-default, OG, JSON-LD), so SEO stays uniform; tests in src/lib/site.test.ts guard lengths and alternates.
- Sitemap is built from INDEXED_PAGES with hreflang alternates; legal pages stay noindex and out of the sitemap until the owner's data is filled in.
- The action color and display font are semantic tokens in src/styles.css so the reference-inspired visual direction stays consistent across pages.
- All booking actions use BookingLink (new tab to Booking.com); there is no own booking system, calendar or prices.
- Google Maps loads only after a click (MapEmbed), so no data goes to Google without consent (DSGVO).
- Photos are the owner's real photos as local 640/1280 WebP files in src/assets/gallery, listed with category in src/lib/gallery.ts; page slots pick ids in src/lib/images.ts, so adding a photo is one row plus two files and Git imports need no external asset service.
- Fonts are self-hosted via @fontsource (Cormorant Garamond for display headings/wordmark, Manrope for body text); no third-party font CSS.
- All public pages are prerendered from prerenderPaths(); the router uses trailingSlash "preserve" because prerender requests pages with a trailing slash.


- The hospitality identity uses an authentic full-photo opening, light editorial sections and semantic ivory/forest accent tokens across all pages; mobile gallery teasers scroll horizontally and desktop uses staggered editorial columns.

- Homepage FAQ uses FaqExplorer (category chips, two card columns, one open answer); categories map by item index (CAT_OF), so keep FAQ item order identical across languages.

- Homepage keeps a curated, non-repeating journey: hero, about, spaces explorer, amenities, stay guide, surroundings, booking, FAQ, contact; photos repeat only in the gallery page, so the homepage never feels like a catalogue.
- On mobile the homepage adds sticky jump chips and a smart booking dock (HomeMobile.tsx) that hides while scrolling down; section IDs used by the chips must stay stable.
- HomeMotion wraps each page via PageLayout with one-shot Web Animations, mutation-aware gallery reveals and scroll-only desktop depth; keep SSR content visible, cancel for reduced motion, and never hijack scrolling.
- Header uses transparent home overlay and scroll-triggered compact styling; the mobile menu remains mounted with inert/aria-hidden while closed, so transitions preserve keyboard access.
- Hospitality motion uses CSS for finite cover zoom, page arrival and microinteractions, and existing Web Animations for staggered reveals; avoid new animation dependencies and preserve Booking.com/photo/map behaviour.

- Booking review values are a manual snapshot in site.ts, labelled as non-live; never add AggregateRating.
- The gallery preserves all original assets and supports user-directed zoom, swipe, keyboard arrows and trapped modal focus.

- Language selection uses the shared Radix dropdown with country flags and page-specific PATHS, ensuring keyboard, focus and dismissal behaviour remain accessible.

- Header is a three-column grid with the wordmark centred (split nav on xl, menu button left on smaller screens); language flags are inline SVG because emoji flags render as letters on Windows.
- Parallax layers use .photo-depth with optional data-speed, driven by HomeMotion on desktop only.
- Homepage contact uses ContactShowcase (Speedline-style card grid: consent map card, Booking.com message and route cards, times, host languages); no phone/email shown until the owner provides them.
- One continuous grid/glow backdrop on main; sections stay transparent and borderless so no seams appear between them.
- BookingBand is a "stay pass" (pass-* classes: step timeline, dark ticket, photo stub); rule icons and allowed/not-allowed badges map by rule index (RULE_ICONS, RULE_OK), so keep rule order identical across languages and update RULE_OK when a rule changes.
- Availability page (/verfuegbarkeit, /en/availability, /ro/disponibilitate) is noindex and outside PATHS; booked nights come only from Booking.com iCal feeds in BOOKING_ICAL_URLS (server fn), never invented; a night is booked only when every feed blocks it.
- Availability rooms: live Firecrawl markdown parsed in booking-parse.ts (LLM fallback); quick read, then fresh.
