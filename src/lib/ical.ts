/** Nights (YYYY-MM-DD) covered by VEVENTs in an iCal feed; DTEND is exclusive. */
export function bookedNights(ics: string): Set<string> {
  const out = new Set<string>();
  for (const ev of ics.split("BEGIN:VEVENT").slice(1)) {
    const s = /DTSTART[^:\n]*:(\d{8})/.exec(ev)?.[1];
    const e = /DTEND[^:\n]*:(\d{8})/.exec(ev)?.[1];
    if (!s) continue;
    const d = new Date(Date.UTC(+s.slice(0, 4), +s.slice(4, 6) - 1, +s.slice(6, 8)));
    const end = e ? new Date(Date.UTC(+e.slice(0, 4), +e.slice(4, 6) - 1, +e.slice(6, 8))) : new Date(d.getTime() + 864e5);
    for (let i = 0; d < end && i < 800; i++) { out.add(d.toISOString().slice(0, 10)); d.setUTCDate(d.getUTCDate() + 1); }
  }
  return out;
}

/** A night is fully booked only when every room feed has it blocked. */
export function fullyBooked(feeds: Set<string>[]): string[] {
  const [first, ...rest] = feeds;
  if (!first) return [];
  return [...first].filter(d => rest.every(f => f.has(d))).sort();
}
