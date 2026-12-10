import type { LiveRoom } from "./booking-live.server";

const clean = (x: string) => x.replace(/\*\*/g, "").replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/\s+/g, " ").trim();
const lines = (cell: string) => cell.split(/<br\s*\/?>/i).map(clean).filter(l => l && l !== "-" && l !== "•");

/** Parses the Booking.com availability table from Firecrawl markdown (fast path, no LLM). Prices are ignored on purpose. */
export function parseRoomTable(md: string): LiveRoom[] {
  const rows = md.split("\n").filter(r => r.startsWith("|") && r.includes("<br>"));
  const rooms: LiveRoom[] = [];
  for (const row of rows) {
    const cells = row.split("|").slice(1, -1);
    if (cells.length < 3) continue;
    const first = cells[0]!;
    const opt = lines(cells[2]!);
    const named = /^\s*\[[^\]]+\]\(/.test(first);
    if (named) {
      const l = lines(first);
      const room: LiveRoom = { name: l[0]!, maxAdults: 0, sizeM2: 0, beds: "", facilities: [], roomsLeft: 0, notice: "", options: [] };
      let i = 1, afterCap = false;
      const bedsArr: string[] = [];
      for (; i < l.length; i++) {
        const x = l[i]!;
        if (!afterCap) {
          if (/m²/.test(x)) room.sizeM2 = Number(x.match(/\d+/)?.[0] ?? 0);
          else if (x.endsWith(":")) afterCap = true;
          else if (/\d/.test(x) && x.length < 32) room.roomsLeft = Number(x.match(/\d+/)?.[0] ?? 0);
          else room.notice = room.notice ? `${room.notice} ${x}` : x;
          continue;
        }
        if (x.endsWith(":")) continue;
        if (!room.maxAdults && /^\d+\b/.test(x)) { room.maxAdults = Number(x.match(/\d+/)![0]); continue; }
        const raw = first.split(/<br\s*\/?>/i).find(c => clean(c) === x) ?? "";
        if (/^\s*-\s/.test(raw)) bedsArr.push(x.replace(/^-\s*/, ""));
        else if (!room.facilities.includes(x)) room.facilities.push(x);
      }
      room.beds = bedsArr.join(", ");
      rooms.push(room);
    }
    const room = rooms[rooms.length - 1];
    if (!room || !opt.length) continue;
    const heads = opt.map((o, k) => (o.startsWith("###") ? k : -1)).filter(k => k >= 0);
    const after = (n: number) => (heads[n] !== undefined ? opt.slice(heads[n]! + 1, heads[n + 1] ?? opt.length) : []);
    room.options.push({ policy: opt[0]!, meals: after(0).join(" "), cancellation: after(1).join(" "), payment: after(2).filter(x => x.length < 40)[0] ?? "" });
  }
  return rooms.filter(r => r.name);
}
