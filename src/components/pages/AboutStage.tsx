import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, MapPin, Star } from "lucide-react";
import { COPY } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
import { BOOKING_REVIEW, PROPERTY } from "@/lib/site";
import { photo } from "@/lib/gallery";
import { BookingLink, Photo } from "@/components/haus/ui";
import { cn } from "@/lib/utils";

const SHOT_IDS = ["rooms-06", "lounge-13", "garden-07"] as const;

/** Homepage "Das Gästehaus": light card bento matching contact/FAQ, with a fanned photo stack the guest can shuffle. */
export function AboutStage({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  const b = c.boutique;
  const fmt = new Intl.NumberFormat(lang, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const score = fmt.format(BOOKING_REVIEW.score);
  const alts = [c.rooms.images[0]!.alt, c.experience.items[2]!.subtitle, c.garden.imgAlt];
  const shots = SHOT_IDS.map((id, i) => ({ id, img: photo(id), alt: alts[i]!, label: b.aboutShots[i]! }));
  const words = c.about.title.split(" ");
  const titleA = words.slice(0, -2).join(" ");
  const titleB = words.slice(-2).join(" ");
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const n = shots.length;
  const go = (d: number) => setActive(a => (a + d + n) % n);
  const touchX = useRef<number | null>(null);
  // Presentation only: the bento comes alive once it scrolls into view (score counts up, dials and lines draw in).
  const colRef = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  const [counted, setCounted] = useState<number | null>(null);
  useEffect(() => {
    const el = colRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    let raf = 0;
    const io = new IntersectionObserver(entries => {
      if (!entries.some(e => e.isIntersecting)) return;
      io.disconnect();
      setLive(true);
      if (reduce) return;
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min((t - t0) / 1600, 1);
        setCounted(p < 1 ? BOOKING_REVIEW.score * (1 - Math.pow(1 - p, 3)) : null);
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.2 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  const glow = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = (e.target as HTMLElement).closest<HTMLElement>("[data-glow]");
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    el.style.setProperty("--rx", `${(y / r.height - 0.5) * -9}deg`);
    el.style.setProperty("--ry", `${(x / r.width - 0.5) * 9}deg`);
  };
  const lead = c.about.text[0] ?? "";
  const names: Record<string, string> = { de: "Deutsch", en: "English", hu: "Magyar", it: "Italiano", ro: "Română" };

  return (
    <section id="unterkunft" className="about-stage editorial-section relative">
      <div className="container-page">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="eyebrow mx-auto">{b.house}</p>
          <h2 className="editorial-title mt-5">{titleA} <em className="text-accent">{titleB}</em></h2>
          <p className="contact-status mx-auto mt-6"><MapPin aria-hidden className="size-3.5 text-accent" />{b.aboutPlace}</p>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-[1.1fr_1fr] lg:gap-5">
          <div className="contact-card reveal flex flex-col justify-center p-3 sm:p-4">
            <div className="about-fan" role="group" aria-label={b.house}
              onKeyDown={e => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
              onTouchStart={e => { touchX.current = e.touches[0]?.clientX ?? null; }}
              onTouchEnd={e => { const x = e.changedTouches[0]?.clientX; if (touchX.current !== null && x !== undefined && Math.abs(x - touchX.current) > 40) go(x < touchX.current ? 1 : -1); touchX.current = null; }}>
              <span className="about-pill" aria-hidden><Star className="size-3.5 fill-current" />{score}</span>
              {shots.map((s, i) => {
                const pos = (i - active + n) % n;
                return (
                  <button key={s.id} type="button" data-pos={pos} aria-pressed={pos === 0} aria-label={s.label} onClick={() => setActive(i)} className="about-fan-card">
                    <Photo img={s.img} alt={pos === 0 ? s.alt : ""} sizes="(min-width:1024px) 40vw, 85vw" />
                    <span className="about-fan-tag">0{i + 1} · {s.label}</span>
                  </button>
                );
              })}
            </div>
            <div className="about-nav">
              <button type="button" className="about-arrow" aria-label="←" onClick={() => go(-1)}><ChevronLeft className="size-4" /></button>
              <div className="about-chips">
                {shots.map((s, i) => (
                  <button key={s.id} type="button" aria-pressed={active === i} onClick={() => setActive(i)} className="about-chip">{s.label}</button>
                ))}
              </div>
              <button type="button" className="about-arrow" aria-label="→" onClick={() => go(1)}><ChevronRight className="size-4" /></button>
            </div>
            <div className="about-progress" aria-hidden><span style={{ width: `${((active + 1) / n) * 100}%` }} /></div>
          </div>

          <div ref={colRef} data-live={live} onPointerMove={glow} className="about-bento grid content-start gap-4 lg:gap-5">
            <div className="about-sig reveal p-6 sm:p-8" data-glow>
              <span className="about-sig-glow" aria-hidden />
              <span className="about-sig-spot" aria-hidden />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="about-sig-label"><span className="about-sig-dot" aria-hidden />{c.about.label}</p>
                <span className="about-sig-place"><MapPin aria-hidden className="size-3.5" />{PROPERTY.city}</span>
              </div>
              <p className="about-sig-quote mt-6">{lead.split(" ").map((w, i) => <span key={i} className="about-sig-word" style={{ animationDelay: `${i * 55}ms` }}>{w} </span>)}</p>
              {c.about.text.length > 1 && (
                <div id="about-more" className="faq-x-body" style={{ gridTemplateRows: open ? "1fr" : "0fr", visibility: open ? "visible" : "hidden" }}>
                  <div className="overflow-hidden">{c.about.text.slice(1).map(t => <p key={t} className="about-sig-text mt-3 text-sm leading-relaxed">{t}</p>)}</div>
                </div>
              )}
              <div className="mt-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
                {c.about.text.length > 1 && (
                  <button type="button" className="about-sig-more" aria-expanded={open} aria-controls="about-more" onClick={() => setOpen(o => !o)}>
                    {open ? b.aboutLess : b.aboutMore}<span className="about-sig-more-icon" aria-hidden><ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} /></span>
                  </button>
                )}
                <p className="about-sig-sign" aria-hidden>
                  <span>{PROPERTY.name}</span>
                  <svg viewBox="0 0 220 22" preserveAspectRatio="none"><path d="M3 15 C 38 3, 66 21, 108 11 S 176 3, 217 13" pathLength="1" /></svg>
                </p>
              </div>
              <div className="about-sig-langs mt-7 flex flex-wrap items-center gap-2 pt-5" aria-label={c.contact.langs}>
                <span className="about-sig-label mr-1">{c.contact.langs}</span>
                {PROPERTY.languages.map(l => <span key={l} className="about-sig-chip">{names[l] ?? l}</span>)}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:gap-4 lg:gap-5">
              <div className="about-stat is-score reveal p-3 sm:p-5" data-n="01" data-glow>
                <div className="about-ring"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" /><circle className="about-ring-progress" cx="50" cy="50" r="44" pathLength="100" style={{ strokeDasharray: `${(counted ?? BOOKING_REVIEW.score) * 10} 100` }} /></svg><Star aria-hidden className="size-4 fill-current sm:size-5" /></div>
                <p className="about-stat-label mt-3 sm:mt-4">Booking.com</p>
                <p className="about-stat-value"><span className="sr-only">{score}</span><span aria-hidden>{counted === null ? score : fmt.format(counted)}</span><span className="about-stat-unit">/ 10</span></p>
                <p className="about-stat-note">{BOOKING_REVIEW.count} {b.reviewCount}</p>
              </div>
              <div className="about-stat reveal p-3 sm:p-5" data-n="02" data-glow>
                <Dial from={PROPERTY.checkInFrom} until={PROPERTY.checkInUntil} />
                <p className="about-stat-label mt-3 sm:mt-4">{c.contact.checkIn}</p>
                <p className="about-stat-value">{PROPERTY.checkInFrom}</p>
                <p className="about-stat-note">– {PROPERTY.checkInUntil}</p>
                <span className="about-range is-both" aria-hidden><span /></span>
              </div>
              <div className="about-stat reveal p-3 sm:p-5" data-n="03" data-glow>
                <Dial from={PROPERTY.checkOutUntil} />
                <p className="about-stat-label mt-3 sm:mt-4">{c.contact.checkOut}</p>
                <p className="about-stat-value">{PROPERTY.checkOutUntil}</p>
                <p className="about-stat-note" aria-hidden>&nbsp;</p>
                <span className="about-range" aria-hidden><span /></span>
              </div>
            </div>

            <div className="about-ticket reveal">
              <div className="about-ticket-stub" aria-hidden>
                <span className="about-ticket-pin"><MapPin className="size-5" strokeWidth={1.6} /></span>
                <span className="about-ticket-code">{PROPERTY.postalCode}</span>
              </div>
              <address className="about-ticket-main not-italic">
                <span className="contact-label block">{c.contact.address}</span>
                <span className="about-ticket-street">{PROPERTY.street}</span>
                <span className="about-ticket-city">{PROPERTY.postalCode} {PROPERTY.city}</span>
              </address>
              <div className="about-ticket-actions">
                <BookingLink lang={lang}>{c.cta.book}<ArrowUpRight className="size-4" /></BookingLink>
                <a href="#erleben" className="about-ticket-link">{c.rooms.more}<ArrowRight className="size-4" /></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Decorative 12-hour dial: the hand points at `from`, the gold arc runs until `until`. */
function Dial({ from, until }: { from: string; until?: string }) {
  const angle = (t: string) => { const [h = "0", m = "0"] = t.split(":"); return (Number(h) % 12) * 30 + Number(m) * 0.5; };
  const a = angle(from);
  const span = until ? (angle(until) - a + 360) % 360 : 0;
  return (
    <span className="about-dial" aria-hidden style={{ "--a": `${a}deg` } as CSSProperties}>
      <svg viewBox="0 0 100 100">
        <circle className="about-dial-face" cx="50" cy="50" r="46" />
        <circle className="about-dial-ticks" cx="50" cy="50" r="38" pathLength="120" />
        {span > 0 && <circle className="about-dial-arc" cx="50" cy="50" r="46" pathLength="360" strokeDasharray={`${span} 360`} transform={`rotate(${a - 90} 50 50)`} />}
        <line className="about-dial-hand" x1="50" y1="52" x2="50" y2="20" />
        <circle className="about-dial-pin" cx="50" cy="50" r="4.5" />
      </svg>
    </span>
  );
}
