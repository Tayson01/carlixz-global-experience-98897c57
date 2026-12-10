import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, BedDouble, CalendarCheck, Check, Lock, Star, Wifi, Car, Trees, ArrowRight, ChevronLeft, ChevronRight, Coffee, CreditCard, Loader2, Maximize2, Minus, Plus, RefreshCw, Users, X } from "lucide-react";
import { COPY } from "@/lib/content";
import { PATHS, type Lang } from "@/lib/i18n";
import { BOOKING_HOTEL_URL, BOOKING_REVIEW, PROPERTY } from "@/lib/site";
import { getAvailability, type Availability } from "@/lib/availability.functions";
import { getLiveRooms } from "@/lib/booking-live.functions";
import type { LiveRoom, LiveRooms } from "@/lib/booking-live.server";
import type { AvailSearch } from "@/lib/availability-route";
import { PageLayout } from "@/components/haus/Layout";
import { BookingLogo, Photo } from "@/components/haus/ui";
import { photo } from "@/lib/gallery";
import { cn } from "@/lib/utils";

/** Browser-side cache of live reads: quick result first, then a fresh Booking.com read replaces it silently. */
const liveCache = new Map<string, Promise<LiveRooms>>();
const freshCache = new Map<string, Promise<LiveRooms>>();
type LQ = { checkin: string; checkout: string; adults: number; rooms: number; lang: Lang };
const qKey = (q: LQ) => `${q.checkin}|${q.checkout}|${q.adults}|${q.rooms}|${q.lang}`;
function quickRooms(q: LQ) { const k = qKey(q); let p = liveCache.get(k); if (!p) { p = getLiveRooms({ data: q }); p.catch(() => liveCache.delete(k)); liveCache.set(k, p); } return p; }
function freshRooms(q: LQ, force = false) { const k = qKey(q); let p = freshCache.get(k); if (!p || force) { p = getLiveRooms({ data: { ...q, fresh: true } }); p.catch(() => freshCache.delete(k)); freshCache.set(k, p); } return p; }

const iso = (d: Date) => d.toISOString().slice(0, 10);
const add = (d: string, n: number) => { const x = new Date(`${d}T12:00:00Z`); x.setUTCDate(x.getUTCDate() + n); return iso(x); };
const nightsBetween = (a: string, b: string) => Math.round((Date.parse(`${b}T12:00:00Z`) - Date.parse(`${a}T12:00:00Z`)) / 864e5);
const locale = (l: Lang) => (l === "de" ? "de-DE" : l === "ro" ? "ro-RO" : "en-GB");

function monthDays(y: number, m: number) {
  const first = new Date(Date.UTC(y, m, 1));
  const lead = (first.getUTCDay() + 6) % 7;
  const count = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  return { lead, days: Array.from({ length: count }, (_, i) => iso(new Date(Date.UTC(y, m, i + 1)))) };
}

export function AvailabilityPage({ lang, search }: { lang: Lang; search: AvailSearch }) {
  const t = COPY[lang].avail;
  const s = COPY[lang].search;
  const [today, setToday] = useState("");
  const [inD, setIn] = useState(search.checkin ?? "");
  const [outD, setOut] = useState(search.checkout ?? "");
  const [guests, setGuests] = useState(search.guests ?? 2);
  const [rooms, setRooms] = useState(Math.min(search.rooms ?? 1, PROPERTY.rooms));
  const [data, setData] = useState<Availability | null>(null);
  const [offset, setOffset] = useState(0);
  const [step, setStep] = useState(-1);
  const timers = useRef<number[]>([]);
  const [sheet, setSheet] = useState(false);
  const [room, setRoom] = useState("");
  useEffect(() => {
    if (!sheet) return;
    const prev = document.body.style.overflow; document.body.style.overflow = "hidden";
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setSheet(false); };
    window.addEventListener("keydown", k);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", k); };
  }, [sheet]);
  // warm the live Booking.com read as soon as dates are complete, so the room sheet opens fast
  useEffect(() => { if (inD && outD && outD > inD) { const q = { checkin: inD, checkout: outD, adults: guests, rooms, lang }; quickRooms(q).catch(() => {}); freshRooms(q).catch(() => {}); } }, [inD, outD, guests, rooms, lang]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  useEffect(() => {
    const now = iso(new Date()); setToday(now);
    if (!search.checkin || search.checkin < now) { setIn(add(now, 1)); setOut(add(now, 2)); }
    getAvailability().then(setData).catch(() => setData({ configured: true, booked: [], updatedAt: null, error: "unavailable" }));
  }, [search.checkin]);

  const booked = useMemo(() => new Set(data?.booked ?? []), [data]);
  const n = inD && outD ? nightsBetween(inD, outD) : 0;
  const conflict = n > 0 && Array.from({ length: n }, (_, i) => add(inD, i)).some(d => booked.has(d));

  const pick = (d: string) => {
    if (booked.has(d) && (!inD || outD)) return;
    if (!inD || outD || d <= inD) { setIn(d); setOut(""); return; }
    setOut(d);
  };

  const openRooms = () => { if (inD && outD && !conflict) { setRoom(""); setSheet(true); } };
  const go = (name = "") => {
    if (!inD || !outD || conflict) return;
    setRoom(name); setSheet(false);
    const q = new URLSearchParams({ checkin: inD, checkout: outD, group_adults: String(guests), no_rooms: String(rooms), group_children: "0", selected_currency: "EUR", lang: lang === "de" ? "de" : lang === "ro" ? "ro" : "en-gb" });
    const url = `${BOOKING_HOTEL_URL}?${q}#availability`;
    const fast = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ms = fast ? 250 : 750;
    setStep(0);
    timers.current = t.steps.map((_, i) => window.setTimeout(() => setStep(i), i * ms));
    timers.current.push(window.setTimeout(() => window.location.assign(url), t.steps.length * ms));
  };
  const cancel = () => { timers.current.forEach(clearTimeout); timers.current = []; setStep(-1); };

  const base = today ? new Date(`${today}T12:00:00Z`) : null;
  const months = base ? [0, 1].map(k => { const d = new Date(Date.UTC(base.getUTCFullYear(), base.getUTCMonth() + offset + k, 1)); return { y: d.getUTCFullYear(), m: d.getUTCMonth() }; }) : [];
  const fmt = (d: string, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(locale(lang), { ...o, timeZone: "UTC" }).format(new Date(`${d}T12:00:00Z`));
  const weekdays = Array.from({ length: 7 }, (_, i) => fmt(add("2024-01-01", i), { weekday: "narrow" }));

  return (
    <PageLayout lang={lang} page="rooms" overlayHeader={false}>
      <section className="avail-hero" aria-labelledby="avail-title">
        <div className="avail-hero-photo photo-depth" aria-hidden><Photo img={photo("house-01")} alt="" sizes="100vw" eager /></div>
        <div className="container-page relative py-8 sm:py-14">
          <Link to={PATHS.home[lang]} className="avail-back"><ArrowLeft className="size-4" />{t.back}</Link>
          <p className="avail-kicker mt-8">{t.heroKicker}</p>
          <h1 id="avail-title" className="mt-2 font-serif text-5xl leading-[.95] sm:text-7xl">{t.title}</h1>
          <p className="mt-4 max-w-lg text-sm leading-relaxed opacity-90 sm:text-base">{t.intro}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="avail-badge"><Star className="size-3.5 fill-current" /><b>{BOOKING_REVIEW.score.toLocaleString(locale(lang))}</b> · {BOOKING_REVIEW.count} {t.reviews}</span>
            {t.perks.map((p, i) => { const I = [Wifi, Car, Trees][i] ?? Check; return <span key={p} className="avail-badge"><I className="size-3.5" />{p}</span>; })}
          </div>
          <ol className="avail-flow mt-8" aria-label={t.yourTrip}>
            {t.flow.map((f, i) => { const at = step >= 0 ? 2 : outD ? 1 : 0; return (
              <li key={f} className={cn(i < at && "is-done", i === at && "is-now")}><span className="avail-flow-dot">{i < at ? <Check className="size-3" /> : i + 1}</span>{f}</li>
            ); })}
          </ol>
        </div>
      </section>
      <section className="avail-stage container-page pb-28 pt-8 sm:pb-16">
        <div className="grid gap-8 lg:grid-cols-[1.35fr_.65fr] lg:items-start">
          <div className="avail-panel reveal">
            <p className="eyebrow flex items-center gap-2"><span className={cn("avail-live-dot", data?.configured && !data.error && "is-on")} aria-hidden />{t.eyebrow}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
              <span className="flex items-center gap-2"><span className="avail-key" />{t.legendFree}</span>
              <span className="flex items-center gap-2"><span className="avail-key is-booked"><X className="size-3" /></span>{t.legendBooked}</span>
              <span className="flex items-center gap-2"><span className="avail-key is-sel" />{t.legendSel}</span>
            </div>
            <p className="avail-sync mt-4 flex items-center gap-2 text-xs" role="status">
              {!data ? <Loader2 className="size-3.5 animate-spin" /> : <RefreshCw className="size-3.5" />}
              {!data ? "…" : data.configured && !data.error ? `${t.synced} · ${t.syncedAt} ${data.updatedAt ? new Date(data.updatedAt).toLocaleTimeString(locale(lang), { hour: "2-digit", minute: "2-digit" }) : ""}` : t.notSynced}
            </p>

            <div className="mt-7 flex items-center justify-between">
              <button type="button" className="avail-nav" aria-label={t.prev} disabled={offset === 0} onClick={() => setOffset(o => Math.max(0, o - 1))}><ChevronLeft className="size-4" /></button>
              <button type="button" className="avail-nav" aria-label={t.next} disabled={offset >= 10} onClick={() => setOffset(o => o + 1)}><ChevronRight className="size-4" /></button>
            </div>
            <div className="mt-3 grid gap-8 md:grid-cols-2">
              {months.map(({ y, m }) => { const { lead, days } = monthDays(y, m); return (
                <div key={`${y}-${m}`} className="avail-month">
                  <p className="avail-month-title">{fmt(iso(new Date(Date.UTC(y, m, 1))), { month: "long", year: "numeric" })}</p>
                  <div className="grid grid-cols-7 gap-1 text-center text-[.65rem] uppercase tracking-widest text-muted-foreground">{weekdays.map((w, i) => <span key={i}>{w}</span>)}</div>
                  <div className="mt-2 grid grid-cols-7 gap-1">
                    {Array.from({ length: lead }, (_, i) => <span key={`l${i}`} />)}
                    {days.map((d, i) => {
                      const past = d < today, isB = booked.has(d), start = d === inD, end = d === outD, mid = !!outD && d > inD && d < outD;
                      return (
                        <button key={d} type="button" disabled={past} onClick={() => pick(d)} style={{ animationDelay: `${i * 12}ms` }}
                          aria-label={`${fmt(d, { day: "numeric", month: "long" })}${isB ? ` – ${t.legendBooked}` : ""}`} aria-pressed={start || end}
                          className={cn("avail-day", past && "is-past", isB && "is-booked", (start || end) && "is-edge", mid && "is-mid")}>
                          <span>{Number(d.slice(8))}</span>{isB && !past && <X aria-hidden className="avail-x" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ); })}
            </div>
          </div>

          <aside className="avail-summary reveal lg:sticky lg:top-28">
            <div className="avail-summary-photo"><Photo img={photo("rooms-06")} alt={PROPERTY.name} sizes="(min-width:1024px) 30vw, 100vw" /></div>
            <div className="p-6">
              <p className="font-serif text-2xl">{PROPERTY.name}</p>
              <p className="text-xs text-muted-foreground">{PROPERTY.street}, {PROPERTY.city}</p>
              <div className="avail-pass mt-5">
                <div><p>{s.checkIn}</p><b>{inD ? fmt(inD, { day: "numeric", month: "short" }) : "—"}</b><span>{inD ? fmt(inD, { weekday: "long" }) : ""}</span></div>
                <div className="avail-pass-mid" aria-hidden><i /><span key={n}>{n > 0 ? `${n} ${n === 1 ? t.night : t.nights}` : "…"}</span><i /></div>
                <div className="text-right"><p>{s.checkOut}</p><b>{outD ? fmt(outD, { day: "numeric", month: "short" }) : "—"}</b><span>{outD ? fmt(outD, { weekday: "long" }) : t.pick}</span></div>
              </div>
              <div className="mt-3 space-y-2">
                <Stepper icon={<Users className="size-4" />} label={s.guests} value={guests} min={1} max={16} onChange={setGuests} />
                <Stepper icon={<BedDouble className="size-4" />} label={s.rooms} value={rooms} min={1} max={PROPERTY.rooms} onChange={setRooms} />
              </div>
              {conflict && <p className="avail-conflict mt-3 text-sm" role="alert">{t.conflict}</p>}
              <button type="button" onClick={openRooms} disabled={!outD || conflict || step >= 0} className="bs-submit mt-6 w-full justify-center">{t.pickRoom}<ArrowUpRight className="size-4" /><BookingLogo /></button>
            </div>
          </aside>
        </div>
        {outD && !conflict && step < 0 && !sheet && (
          <div className="avail-dock lg:hidden">
            <div className="min-w-0"><p className="truncate text-sm font-semibold">{fmt(inD, { day: "numeric", month: "short" })} → {fmt(outD, { day: "numeric", month: "short" })}</p><p className="text-xs opacity-75">{n} {n === 1 ? t.night : t.nights} · {guests} {t.guests}</p></div>
            <button type="button" onClick={openRooms} className="bs-submit shrink-0">{t.pickRoom}<ArrowUpRight className="size-4" /></button>
          </div>
        )}
      </section>

      {sheet && createPortal(
        <div className="avail-sheet-wrap" onClick={e => { if (e.target === e.currentTarget) setSheet(false); }}>
          <div className="avail-sheet" role="dialog" aria-modal="true" aria-labelledby="avail-sheet-title">
            <div className="avail-sheet-grip" aria-hidden />
            <header className="avail-sheet-head">
              <div className="min-w-0">
                <p className="avail-kicker">{t.sheetKicker}</p>
                <h2 id="avail-sheet-title" className="mt-1 font-serif text-3xl leading-tight sm:text-4xl">{t.sheetTitle}</h2>
                <p className="mt-2 flex flex-wrap gap-2 text-xs">
                  <span className="avail-fact"><CalendarCheck className="size-3" />{fmt(inD, { day: "numeric", month: "short" })} → {fmt(outD, { day: "numeric", month: "short" })} · {n} {n === 1 ? t.night : t.nights}</span>
                  <span className="avail-fact"><Users className="size-3" />{guests} {t.guests}</span>
                  <span className="avail-fact"><BedDouble className="size-3" />{rooms} {t.rooms}</span>
                </p>
              </div>
              <button type="button" autoFocus onClick={() => setSheet(false)} className="avail-nav shrink-0" aria-label={t.close}><X className="size-4" /></button>
            </header>
            <div className="avail-sheet-body">
              <RoomsForDates inD={inD} outD={outD} guests={guests} rooms={rooms} range={`${fmt(inD, { day: "numeric", month: "short" })} → ${fmt(outD, { day: "numeric", month: "short" })}`} lang={lang} onChoose={go} disabled={step >= 0} />
            </div>
            <footer className="avail-sheet-foot">
              <p className="flex items-center gap-2 text-xs text-muted-foreground"><Lock className="size-3.5" />{t.secure}</p>
              <button type="button" onClick={() => go()} className="editorial-link text-sm">{t.skip}<ArrowUpRight className="size-4" /></button>
            </footer>
          </div>
        </div>, document.body
      )}

      {step >= 0 && createPortal(
        <div className="avail-loader" role="dialog" aria-modal="true" aria-live="polite" aria-label={t.handoffTitle}>
          <div className="avail-loader-glow" aria-hidden />
          <div className="avail-bridge" aria-hidden>
            <div className="avail-bridge-node"><BookingLogo className="avail-loader-mark" /><span>{PROPERTY.name}</span></div>
            <div className="avail-bridge-line"><i /><i /><i /><ArrowRight className="avail-bridge-arrow" /></div>
            <div className="avail-bridge-node"><span className="bcom-logo">Booking<span>.com</span></span><span>booking.com</span></div>
          </div>
          <h2 className="mt-10 text-center font-serif text-3xl sm:text-4xl">{t.handoffTitle}</h2>
          <p className="mt-2 max-w-sm text-center text-sm opacity-80">{t.handoffSub}</p>
          <div className="avail-ticket mt-7">
            <div><p>{s.checkIn}</p><b>{inD ? fmt(inD, { weekday: "short", day: "numeric", month: "short" }) : ""}</b></div>
            <div><p>{s.checkOut}</p><b>{outD ? fmt(outD, { weekday: "short", day: "numeric", month: "short" }) : ""}</b></div>
            <div><p>{s.guests}</p><b>{guests}</b></div>
            <div><p>{s.rooms}</p><b>{rooms}</b></div>
          </div>
          {room && <p className="avail-chosen mt-3"><BedDouble className="size-4" />{t.chosen}: <b>{room}</b></p>}
          <ol className="mt-7 w-full max-w-xs space-y-3">
            {t.steps.map((label, i) => (
              <li key={label} className={cn("avail-step", i < step && "is-done", i === step && "is-now")}>
                <span className="avail-step-dot" aria-hidden>{i < step && <Check className="size-3" />}</span>{label}
              </li>
            ))}
          </ol>
          <div className="avail-loader-bar" aria-hidden><span style={{ width: `${((step + 1) / t.steps.length) * 100}%` }} /></div>
          <p className="mt-5 flex items-center gap-2 text-xs opacity-75"><Lock className="size-3.5" />{t.secure}</p>
          <button type="button" onClick={cancel} className="avail-cancel mt-4">{t.cancelHint}</button>
        </div>, document.body
      )}
    </PageLayout>
  );
}

/** Local photo sets shown next to live Booking.com room types, by position. */
const ROOM_SETS = [["rooms-14", "rooms-15", "rooms-16", "bath-04", "rooms-17"], ["rooms-06", "rooms-07", "rooms-08", "rooms-01", "rooms-02"], ["rooms-20", "rooms-21", "rooms-22", "rooms-23", "rooms-24"]];

/** Live room types, rooms left and rate details from Booking.com for the chosen dates (Firecrawl, server-side); no prices. */
function RoomsForDates({ lang, range, inD, outD, guests, rooms, onChoose, disabled }: { lang: Lang; range: string; inD: string; outD: string; guests: number; rooms: number; onChoose: (name: string) => void; disabled: boolean }) {
  const t = COPY[lang].avail;
  const ref = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState<LiveRooms | null>(null);
  const [syncing, setSyncing] = useState(true);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    let on = true; setSyncing(true);
    const q = { checkin: inD, checkout: outD, adults: guests, rooms, lang };
    const fail: LiveRooms = { rooms: [], available: false, fetchedAt: null, error: "unavailable" };
    if (!tick) quickRooms(q).then(v => { if (on) setLive(cur => (cur && cur.fetchedAt && v.fetchedAt && cur.fetchedAt > v.fetchedAt ? cur : v)); }).catch(() => {});
    freshRooms(q, tick > 0).then(v => { if (!on) return; setSyncing(false); setLive(cur => (v.error && cur?.rooms.length ? cur : v)); }).catch(() => { if (on) { setSyncing(false); setLive(cur => cur ?? fail); } });
    return () => { on = false; };
  }, [inD, outD, guests, rooms, lang, tick]);
  const at = live?.fetchedAt ? new Date(live.fetchedAt).toLocaleTimeString(locale(lang), { hour: "2-digit", minute: "2-digit" }) : null;
  return (
    <div ref={ref} className="avail-rooms scroll-mt-24">
      <p className="eyebrow flex items-center gap-2"><span className={cn("avail-live-dot", live && !live.error && "is-on")} aria-hidden />{t.liveAt} · {range}</p>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
        <p className="text-sm text-muted-foreground">{t.roomsIntro.split(".")[0]}.</p>
        {live && <button type="button" onClick={() => setTick(n => n + 1)} className={cn("avail-refresh", syncing && "is-syncing")}><RefreshCw className="size-3.5" />{at ? `${t.updated} ${at} · ` : ""}{t.refresh}</button>}
      </div>
      <div role="status" aria-live="polite">
        {!live && <div className="avail-room-track mt-6">{[0, 1, 2].map(i => <div key={i} className="avail-room avail-skeleton" />)}<p className="sr-only">{t.liveLoading}</p></div>}
        {!live && <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground"><Loader2 className="size-4 animate-spin" />{t.liveLoading}</p>}
        {live?.error && <p className="avail-conflict mt-6 text-sm">{t.liveErr}</p>}
        {live && !live.error && !live.rooms.length && <p className="avail-conflict mt-6 text-sm">{t.liveNone}</p>}
      </div>
      {live && live.rooms.length > 0 && (
        <div className="avail-room-track mt-6">
          {live.rooms.map((room, i) => <RoomCard key={room.name + i} room={room} set={ROOM_SETS[i % ROOM_SETS.length]!} i={i} onChoose={onChoose} disabled={disabled} lang={lang} />)}
        </div>
      )}
    </div>
  );
}

function RoomCard({ room, set, i, onChoose, disabled, lang }: { room: LiveRoom; set: string[]; i: number; onChoose: (name: string) => void; disabled: boolean; lang: Lang }) {
  const t = COPY[lang].avail;
  const [k, setK] = useState(0);
  return (
    <article className="avail-room" style={{ animationDelay: `${i * 90}ms` }}>
      <div className="avail-room-photo">
        <Photo img={photo(set[k]!)} alt={room.name} sizes="(min-width:1024px) 30vw, 80vw" />
        <div className="avail-room-thumbs">{set.map((id, j) => <button key={id} type="button" aria-label={`${j + 1} / ${set.length} ${t.photos}`} aria-current={j === k} onClick={() => setK(j)}><Photo img={photo(id)} alt="" sizes="64px" /></button>)}</div>
      </div>
      <div className="p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="avail-pill is-free"><span className="dot" />{t.stFree}</span>
          {room.roomsLeft > 0 && <span className={cn("avail-left", room.roomsLeft === 1 && "is-last")}><span className="avail-left-ring" aria-hidden />{room.roomsLeft === 1 ? t.left1 : t.leftN.replace("{n}", String(room.roomsLeft))}</span>}
        </div>
        <p className="mt-3 font-serif text-2xl leading-tight">{room.name}</p>
        {room.notice && <p className="avail-notice mt-3">{room.notice}</p>}
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold">
          {room.maxAdults > 0 && <span className="inline-flex items-center gap-1.5"><Users className="size-3.5 text-primary" />{room.maxAdults} {t.sleeps}</span>}
          {room.sizeM2 > 0 && <span className="inline-flex items-center gap-1.5"><Maximize2 className="size-3.5 text-primary" />{room.sizeM2} m²</span>}
          {room.beds && <span className="inline-flex items-center gap-1.5"><BedDouble className="size-3.5 text-primary" />{room.beds}</span>}
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">{room.facilities.map(f => <span key={f} className="avail-fact">{f}</span>)}</div>
        {room.options.length > 0 && <p className="mt-5 text-[.65rem] font-bold uppercase tracking-[.18em] text-muted-foreground">{t.optTitle}</p>}
        <ul className="mt-2 space-y-2">
          {room.options.map((o, j) => (
            <li key={j} className="avail-option is-info">
              <p className="text-sm font-semibold">{o.policy}</p>
              {o.cancellation && <p className="mt-1 text-xs text-muted-foreground line-clamp-3">{o.cancellation}</p>}
              <div className="mt-2 flex flex-wrap gap-1.5">
                {o.payment && <span className="avail-fact"><CreditCard className="size-3" />{o.payment}</span>}
                {o.meals && <span className="avail-fact"><Coffee className="size-3" />{o.meals}</span>}
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[.7rem] text-muted-foreground">{t.noPrice}</p>
        <button type="button" onClick={() => onChoose(room.name)} disabled={disabled} className="bs-submit mt-4 w-full justify-center">{t.choose}<ArrowUpRight className="size-4" /></button>
      </div>
    </article>
  );
}

function Stepper({ icon, label, value, min, max, onChange }: { icon: ReactNode; label: string; value: number; min: number; max: number; onChange: (n: number) => void }) {
  return (
    <div className="avail-stepper" role="group" aria-label={label}>
      <span className="avail-stepper-icon" aria-hidden>{icon}</span>
      <span className="min-w-0 flex-1 truncate text-sm font-semibold">{label}</span>
      <button type="button" aria-label={`${label} −`} disabled={value <= min} onClick={() => onChange(Math.max(min, value - 1))}><Minus className="size-4" /></button>
      <output key={value} aria-live="polite" className="avail-stepper-val">{value}</output>
      <button type="button" aria-label={`${label} +`} disabled={value >= max} onClick={() => onChange(Math.min(max, value + 1))}><Plus className="size-4" /></button>
    </div>
  );
}
