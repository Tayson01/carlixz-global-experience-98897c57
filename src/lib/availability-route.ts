import { COPY } from "./content";
import type { Lang } from "./i18n";

export type AvailSearch = { checkin?: string; checkout?: string; guests?: number; rooms?: number };
const day = (v: unknown) => (typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : undefined);
const int = (v: unknown) => { const n = Number(v); return Number.isFinite(n) && n > 0 ? Math.floor(n) : undefined; };

export function availabilitySearch(search: Record<string, unknown>): AvailSearch {
  const out: AvailSearch = {};
  const ci = day(search["checkin"]), co = day(search["checkout"]), g = int(search["guests"]), r = int(search["rooms"]);
  if (ci) out.checkin = ci; if (co) out.checkout = co; if (g) out.guests = g; if (r) out.rooms = r;
  return out;
}

export const AVAIL_PATH: Record<Lang, "/verfuegbarkeit" | "/en/availability" | "/ro/disponibilitate"> = { de: "/verfuegbarkeit", en: "/en/availability", ro: "/ro/disponibilitate" };

export function availabilityHead(lang: Lang) {
  const t = COPY[lang].avail;
  return { meta: [{ title: t.seoTitle }, { name: "description", content: t.seoDesc }, { name: "robots", content: "noindex, follow" }, { property: "og:title", content: t.seoTitle }, { property: "og:description", content: t.seoDesc }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] };
}
