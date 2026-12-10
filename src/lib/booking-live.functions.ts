import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { fetchLiveRooms } from "./booking-live.server";

const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
export const getLiveRooms = createServerFn({ method: "GET" })
  .inputValidator(d => z.object({ checkin: day, checkout: day, adults: z.number().int().min(1).max(16), rooms: z.number().int().min(1).max(8), lang: z.enum(["de", "en", "ro"]), fresh: z.boolean().optional() }).refine(v => v.checkout > v.checkin).parse(d))
  .handler(async ({ data }) => {
    try { return await fetchLiveRooms(data); }
    catch (e) { console.error("Live rooms error", e); return { rooms: [], available: false, fetchedAt: null, error: "unavailable" }; }
  });
