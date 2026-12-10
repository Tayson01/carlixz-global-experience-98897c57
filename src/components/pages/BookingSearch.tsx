import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { AVAIL_PATH } from "@/lib/availability-route";
import { BedDouble, CalendarDays, Search, Users } from "lucide-react";
import { COPY } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
import { PROPERTY } from "@/lib/site";
import { BookingLogo } from "@/components/haus/ui";

const iso = (d: Date) => d.toISOString().slice(0, 10);
const addDays = (d: string, n: number) => { const x = new Date(`${d}T12:00:00Z`); x.setUTCDate(x.getUTCDate() + n); return iso(x); };

/** Availability bar: collects dates/guests and opens the availability page (calendar + Booking.com handoff); no own booking logic. */
export function BookingSearch({ lang }: { lang: Lang }) {
  const t = COPY[lang].search;
  const today = iso(new Date());
  const [checkIn, setIn] = useState(() => addDays(today, 1));
  const [checkOut, setOut] = useState(() => addDays(today, 2));
  const [guests, setGuests] = useState(2);
  const [rooms, setRooms] = useState(1);
  const navigate = useNavigate();
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const out = checkOut > checkIn ? checkOut : addDays(checkIn, 1);
    void navigate({ to: AVAIL_PATH[lang], search: { checkin: checkIn, checkout: out, guests, rooms } });
  };
  const num = (n: number) => Array.from({ length: n }, (_, i) => i + 1);
  return (
    <form onSubmit={submit} aria-label={t.label} className="booking-search">
      <label className="bs-field"><span className="bs-label">{t.checkIn}</span><span className="bs-control"><CalendarDays aria-hidden className="bs-icon" /><input type="date" required min={today} value={checkIn} onChange={e => { setIn(e.target.value); if (checkOut <= e.target.value) setOut(addDays(e.target.value, 1)); }} /></span></label>
      <label className="bs-field"><span className="bs-label">{t.checkOut}</span><span className="bs-control"><CalendarDays aria-hidden className="bs-icon" /><input type="date" required min={addDays(checkIn, 1)} value={checkOut} onChange={e => setOut(e.target.value)} /></span></label>
      <label className="bs-field bs-small"><span className="bs-label">{t.guests}</span><span className="bs-control"><Users aria-hidden className="bs-icon" /><select value={guests} onChange={e => setGuests(Number(e.target.value))}>{num(16).map(n => <option key={n} value={n}>{n}</option>)}</select></span></label>
      <label className="bs-field bs-small"><span className="bs-label">{t.rooms}</span><span className="bs-control"><BedDouble aria-hidden className="bs-icon" /><select value={rooms} onChange={e => setRooms(Number(e.target.value))}>{num(PROPERTY.rooms).map(n => <option key={n} value={n}>{n}</option>)}</select></span></label>
      <button type="submit" className="bs-submit"><Search aria-hidden className="size-4" />{t.submit}<BookingLogo /></button>
      <p className="bs-note">{t.note}</p>
    </form>
  );
}
