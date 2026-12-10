import { createServerFn } from "@tanstack/react-start";
import { BOOKING_ICAL_URLS } from "./site";
import { bookedNights, fullyBooked } from "./ical";

export type Availability = { configured: boolean; booked: string[]; updatedAt: string | null; error: string | null };

export const getAvailability = createServerFn({ method: "GET" }).handler(async (): Promise<Availability> => {
  if (!BOOKING_ICAL_URLS.length) return { configured: false, booked: [], updatedAt: null, error: null };
  try {
    const feeds = await Promise.all(BOOKING_ICAL_URLS.map(async u => {
      const r = await fetch(u, { headers: { Accept: "text/calendar" } });
      if (!r.ok) throw new Error(`iCal ${r.status}`);
      return bookedNights(await r.text());
    }));
    return { configured: true, booked: fullyBooked(feeds), updatedAt: new Date().toISOString(), error: null };
  } catch (e) {
    console.error("Availability sync failed", e);
    return { configured: true, booked: [], updatedAt: null, error: "unavailable" };
  }
});
